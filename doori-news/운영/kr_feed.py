"""한국 매체 최신 기사 목록 (이슈 헌터 슈퍼 시바 2용): 블록미디어(RSS) + 블루밍비트(RSS).

사용법: python3 운영/kr_feed.py [시간=6] [--all] [--source=블루밍비트]
최근 N시간 기사를 최신순으로: 시간(UTC), [매체], 코인 표시, 제목, 주소, 요약 첫 문장.
기본은 도리 뉴스가 다루는 코인(주력 XRP·XLM·HBAR·SHIB·BTC / 담당 BCH·TRX·BNB·ETC)이 들어간 기사만. --all 이면 전부.
토큰포스트는 자동 읽기를 막아 두어 여기서 읽지 않는다 — 발행인이 `자료/` 에 넣어 주면 그걸 쓴다.

2026-12-14 바뀐 것
- 블루밍비트를 첫 화면 긁기에서 **공식 RSS(https://bloomingbit.io/rss.xml)** 로 바꿨다.
  (첫 화면 긁기는 화면 구조가 바뀌면 조용히 0건이 됐고, 실제로 1주차에 한 번도 쓰이지 않았다)
- 수집 실패를 빈 목록으로 삼키지 않고, 맨 아래 "수집 상태"에 매체별 성공/실패·건수를 찍는다.
  → "새 이슈 없음(0건)"과 "피드 장애로 0건"을 구분할 수 있다.
- 코인 키워드에 영문·한글 표기를 함께 넣고 대소문자 혼용을 허용했다(XLM·HBAR·SHIB·BCH·ETC 보강).
  ETC 는 영문 "etc." 와 헷갈리지 않게 대문자만 잡는다.
"""
import html
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

UA = "Mozilla/5.0 (DooriNews issue board)"
TIMEOUT = 30

BLOCKMEDIA_FEED = "https://www.blockmedia.co.kr/feed"
BLOOMINGBIT_FEED = "https://bloomingbit.io/rss.xml"

# (티커, 등급, 찾는 말)
# \b 대신 앞뒤를 "영문·숫자만" 막는 이유: 파이썬 정규식에서 한글도 \w 라서
# \bXRP\b 는 "XRP가"를 못 잡는다. 한글 조사가 붙은 표기를 잡으려면 영문·숫자만 경계로 삼아야 한다.
# 고유명사(Ripple·Stellar)는 소문자 일반 단어("ripple effect", "stellar growth")와 헷갈져 대문자만 잡는다.
def token(word: str) -> str:
    """티커: 대소문자 무시, 앞뒤가 영문·숫자가 아니면 잡는다 (XRPL·XRPUSD 는 제외)."""
    return rf"(?i:(?<![A-Za-z0-9]){word}(?![A-Za-z0-9]))"


def proper(word: str) -> str:
    """영문 이름: 대문자로 시작하는 표기만 잡는다 (Ripple's 는 잡고, ripple effect 는 빼기 위해)."""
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


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/rss+xml,application/xml;q=0.9,*/*;q=0.8"})
    with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
        return r.read().decode("utf-8", "replace")


def clean(t: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", t or ""))).strip()


def tag(text: str) -> str:
    hits = [f"{t}({g})" for t, g, pat in COINS if re.search(pat, text)]
    return ", ".join(hits)


def when_of(item) -> datetime | None:
    raw = item.findtext("pubDate") or item.findtext("{http://purl.org/dc/elements/1.1/}date")
    if not raw:
        return None
    try:
        dt = parsedate_to_datetime(raw)
    except (TypeError, ValueError):
        try:
            dt = datetime.fromisoformat(raw.strip())
        except ValueError:
            return None
    return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)


def read_feed(name: str, url: str, since: datetime):
    """(최근 기사 rows, 매체 전체 기사 수, 오류 문자열). 오류가 있으면 rows 는 빈 목록이다."""
    try:
        text = fetch(url)
    except Exception as e:  # noqa: BLE001 — 한 매체 장애로 스크립트 전체를 멈추지 않는다(URLError·HTTPException·IncompleteRead·Timeout 등)
        return [], 0, f"{url} 열기 실패 — {e}"
    try:
        root = ET.fromstring(text.encode("utf-8"))
    except ET.ParseError as e:
        return [], 0, f"{url} XML 아님 — {e}"

    items = list(root.iter("item"))
    rows = []
    for it in items:
        when = when_of(it)
        if when and when < since:
            continue
        title = clean(it.findtext("title"))
        link = (it.findtext("link") or "").split("?")[0]
        if not title or not link:
            continue
        desc = clean(it.findtext("description"))
        if name == "블록미디어":
            desc = re.sub(r"^\[블록미디어[^\]]*\]\s*", "", desc)
        rows.append((when or datetime.now(timezone.utc), name, title, link, desc))

    # 블루밍비트 RSS 는 제목·주소·시각만 준다. 기사 화면의 og:description 을 최대 15건까지만 읽어 요약을 채운다.
    # (한 건이 실패해도 그 기사만 요약 없이 남기고 계속 간다)
    if name == "블루밍비트":
        filled = []
        for i, (when, src, title, link, desc) in enumerate(rows):
            if not desc and i < 15:
                try:
                    page = fetch(link)
                    m = re.search(r'property="og:description" content="([^"]*)"', page)
                    if m:
                        desc = clean(m.group(1))
                except Exception:  # noqa: BLE001 — 요약 한 건 못 채우는 것은 치명적이지 않다
                    pass
            filled.append((when, src, title, link, desc))
        rows = filled

    return rows, len(items), ""


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    hours = float(args[0]) if args else 6
    show_all = "--all" in sys.argv
    only = next((a.split("=", 1)[1] for a in sys.argv[1:] if a.startswith("--source=")), "")
    since = datetime.now(timezone.utc) - timedelta(hours=hours)

    sources = [("블록미디어", BLOCKMEDIA_FEED), ("블루밍비트", BLOOMINGBIT_FEED)]
    if only:
        sources = [s for s in sources if s[0] == only]
        if not sources:
            print(f"알 수 없는 매체: {only} (블록미디어 · 블루밍비트 중 하나)")
            return

    rows, status = [], []
    for name, url in sources:
        got, total, error = read_feed(name, url, since)
        rows += got
        status.append(f"{name} 실패({error})" if error else f"{name} {total}건 중 최근 {hours:g}시간 {len(got)}건")

    out = []
    for when, src, title, link, desc in sorted(rows, reverse=True):
        coins = tag(title + " " + desc)
        if coins or show_all:
            out.append((when, src, title, link, desc, coins))

    print(f"한국 매체, 최근 {hours:g}시간: {len(out)}건" + ("" if show_all else " (다루는 코인 들어간 것만)") + "\n")
    for when, src, title, link, desc, coins in out:
        print(f"- {when:%m-%d %H:%M} UTC | [{src}] {title}")
        print(f"  코인: {coins or '-'}")
        print(f"  {link}")
        if desc:
            first = re.split(r"(?<=[.!?다])\s", desc, maxsplit=1)[0][:200]
            print(f"  {first}")
        print()

    print("수집 상태")
    for line in status:
        print(f"- {line}")
    if any("실패" in s for s in status):
        print("\n⚠️ 수집 실패한 매체가 있습니다. 그 매체 기사가 0건인 것은 '새 이슈 없음'이 아니라 '피드 장애'입니다.")


if __name__ == "__main__":
    main()
