"""국제 매체 최신 기사 목록 (이슈 헌터 슈퍼 시바 1용): CoinDesk · Cointelegraph · Decrypt · The Block.

사용법: python3 운영/intl_feed.py [시간=12] [--all]
최근 N시간 기사를 최신순으로: 시간(UTC), [매체], 코인 표시, 제목, 주소, 요약 첫 문장.
기본은 도리 뉴스가 다루는 코인(주력 XRP·XLM·HBAR·SHIB·BTC / 담당 BCH·TRX·BNB·ETC)이 들어간 기사만. --all 이면 전부.

읽는 주소 (2026-12-14 실제 응답 확인)
- CoinDesk      https://feeds.feedburner.com/CoinDesk  ← 공식 RSS(www.coindesk.com/arc/outboundfeeds/rss/)는 봇 차단(429)이라 미러를 읽는다
- Cointelegraph https://cointelegraph.com/rss
- Decrypt       https://decrypt.co/feed
- The Block     https://www.theblock.co/rss.xml

수집 실패는 숨기지 않는다. 맨 아래 "수집 상태"에 매체별 성공/실패와 건수를 찍는다.
그래야 "새 이슈 없음(0건)"과 "피드가 죽어서 0건"을 구분할 수 있다.
"""
import html
import re
import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

UA = "Mozilla/5.0 (DooriNews issue board)"
TIMEOUT = 30

SOURCES = [
    # (매체 이름, [주소 후보...]) — 앞 주소가 실패하면 다음 주소를 시도한다
    ("CoinDesk", ["https://feeds.feedburner.com/CoinDesk", "https://www.coindesk.com/arc/outboundfeeds/rss/"]),
    ("Cointelegraph", ["https://cointelegraph.com/rss"]),
    ("Decrypt", ["https://decrypt.co/feed"]),
    ("The Block", ["https://www.theblock.co/rss.xml"]),
]

# (티커, 등급, 찾는 말). \b 대신 "영문·숫자 아닌 것"을 경계로 쓰는 이유는 kr_feed.py 주석과 같다(한글도 \w 이기 때문).
def token(word: str) -> str:
    """티커: 대소문자 무시, 앞뒤가 영문·숫자가 아니면 잡는다 (XRPL·XRPUSD 는 제외)."""
    return rf"(?i:(?<![A-Za-z0-9]){word}(?![A-Za-z0-9]))"


def proper(word: str) -> str:
    """영문 이름: 대문자로 시작하는 표기만 잡는다 (ripple effect · stellar growth 를 빼기 위해)."""
    return rf"(?<![A-Za-z]){word}(?![A-Za-z])"


COINS = [
    ("XRP", "주력", rf"{token('XRP')}|리플|{proper('Ripple')}"),
    ("XLM", "주력", rf"{token('XLM')}|스텔라|{proper('Stellar')}"),
    ("HBAR", "주력", rf"{token('HBAR')}|헤데라|{proper('Hedera')}"),
    ("SHIB", "주력", rf"{token('SHIB')}|시바이누|시바\s?이누|(?i:(?<![A-Za-z])shiba(?![A-Za-z]))"),
    ("BTC", "주력", rf"{token('BTC')}|비트코인(?!\s?캐시)|(?i:(?<![A-Za-z])bitcoin(?![A-Za-z])(?!\s?cash))"),
    ("BCH", "담당", rf"{token('BCH')}|비트코인\s?캐시|(?i:(?<![A-Za-z])bitcoin\s?cash)"),
    ("TRX", "담당", rf"{token('TRX')}|트론|(?i:(?<![A-Za-z])tron(?![A-Za-z]))"),
    ("BNB", "담당", rf"{token('BNB')}|비엔비|{proper('BNB')}\s?Chain|{proper('Binance')}\s?Coin"),
    ("ETC", "담당", r"(?i:이더리움\s?클래식|Ethereum\s?Classic)|(?<![A-Za-z])ETC(?![A-Za-z.])"),
]


def clean(t: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", t or ""))).strip()


def tags(text: str) -> str:
    return ", ".join(f"{t}({g})" for t, g, pat in COINS if re.search(pat, text))


def when_of(item) -> datetime | None:
    """pubDate 우선, 없으면 dc:date. 둘 다 없으면 None(버리지 않고 현재 시각으로 둔다)."""
    for tag in ("pubDate", "{http://purl.org/dc/elements/1.1/}date"):
        raw = item.findtext(tag)
        if not raw:
            continue
        for parse in (parsedate_to_datetime, lambda s: datetime.fromisoformat(s.strip())):
            try:
                dt = parse(raw)
                return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)
            except (TypeError, ValueError):
                continue
    return None


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/rss+xml,application/xml;q=0.9,*/*;q=0.8"})
    with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
        return r.read().decode("utf-8", "replace")


def read_source(name: str, urls: list[str], since: datetime):
    """(최근 기사 rows, 이 매체 전체 기사 수, 오류 문자열) 을 돌려준다."""
    last_error = ""
    for url in urls:
        try:
            text = fetch(url)
        except Exception as e:  # noqa: BLE001 — 한 주소 장애로 스크립트 전체를 멈추지 않는다(URLError·HTTPException·IncompleteRead 등)
            last_error = f"{url} 열기 실패 — {e}"
            continue
        try:
            root = ET.fromstring(text.encode("utf-8"))
        except ET.ParseError as e:
            last_error = f"{url} XML 아님 — {e}"
            continue
        items = list(root.iter("item"))
        rows = []
        for it in items:
            when = when_of(it)
            if when and when < since:
                continue
            title = clean(it.findtext("title"))
            desc = clean(it.findtext("description")) or clean(it.findtext("{http://purl.org/rss/1.0/modules/content/}encoded"))
            link = (it.findtext("link") or "").split("?")[0]
            if not title or not link:
                continue
            rows.append((when or datetime.now(timezone.utc), name, title, link, desc))
        return rows, len(items), ""
    return [], 0, last_error or "주소 없음"


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    hours = float(args[0]) if args else 12
    show_all = "--all" in sys.argv
    since = datetime.now(timezone.utc) - timedelta(hours=hours)

    all_rows, status = [], []
    for name, urls in SOURCES:
        began = time.monotonic()
        rows, total, error = read_source(name, urls, since)
        took = time.monotonic() - began
        all_rows += rows
        if error:
            status.append(f"{name} 실패({error})")
        else:
            status.append(f"{name} {total}건 중 최근 {hours:g}시간 {len(rows)}건 ({took:.1f}s)")

    picked = []
    for when, src, title, link, desc in sorted(all_rows, reverse=True):
        coins = tags(title + " " + desc)
        if coins or show_all:
            picked.append((when, src, title, link, desc, coins))

    print(f"국제 매체, 최근 {hours:g}시간: {len(picked)}건" + ("" if show_all else " (다루는 코인 들어간 것만)") + "\n")
    for when, src, title, link, desc, coins in picked:
        print(f"- {when:%m-%d %H:%M} UTC | [{src}] {title}")
        print(f"  코인: {coins or '-'}")
        print(f"  {link}")
        if desc:
            first = re.split(r"(?<=[.!?])\s", desc, maxsplit=1)[0][:220]
            print(f"  {first}")
        print()

    print("수집 상태")
    for line in status:
        print(f"- {line}")
    failed = [s for s in status if "실패" in s]
    if failed:
        print("\n⚠️ 수집 실패한 매체가 있습니다. 이번에 그 매체 기사가 0건인 것은 '새 이슈 없음'이 아니라 '피드 장애'입니다.")


if __name__ == "__main__":
    main()
