"""한국 매체 최신 기사 목록 (이슈 헌터 슈퍼 시바 2용): 블록미디어(RSS) + 블루밍비트(첫 화면).

사용법: python3 운영/kr_feed.py [시간=6] [--all]
최근 N시간 기사를 최신순으로: 시간(UTC), [매체], 코인 표시, 제목, 주소, 요약 첫 문장.
기본은 도리 뉴스가 다루는 코인(주력 XRP·XLM·HBAR·SHIB·BTC / 담당 BCH·TRX·BNB·ETC)이 들어간 기사만. --all 이면 전부.
토큰포스트는 자동 읽기를 막아 두어 여기서 읽지 않는다 — 발행인이 `자료/` 에 넣어 주면 그걸 쓴다.
"""
import html
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

UA = "Mozilla/5.0 (DooriNews issue board)"
COINS = [  # (티커, 등급, 찾는 말)
    ("XRP", "주력", r"XRP|리플"), ("XLM", "주력", r"XLM|스텔라"), ("HBAR", "주력", r"HBAR|헤데라"),
    ("SHIB", "주력", r"SHIB|시바이누|시바 ?이누"), ("BTC", "주력", r"BTC|비트코인(?!\s?캐시)"),
    ("BCH", "담당", r"BCH|비트코인\s?캐시"), ("TRX", "담당", r"TRX|트론"), ("BNB", "담당", r"\bBNB\b|비엔비"),
    ("ETC", "담당", r"\bETC\b|이더리움\s?클래식"),
]


def get(url: str) -> str:
    r = subprocess.run(["curl", "-sL", "-m", "30", "-A", UA, url], capture_output=True)
    return r.stdout.decode("utf-8", "replace")


def clean(t: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", t or ""))).strip()


def tag(text: str) -> str:
    hits = [f"{t}({g})" for t, g, pat in COINS if re.search(pat, text)]
    return ", ".join(hits)


def blockmedia(since):
    rows = []
    try:
        root = ET.fromstring(get("https://www.blockmedia.co.kr/feed").encode())
    except ET.ParseError:
        return rows
    for it in root.iter("item"):
        when = parsedate_to_datetime(it.findtext("pubDate"))
        if when < since:
            continue
        title, desc = clean(it.findtext("title")), clean(it.findtext("description"))
        desc = re.sub(r"^\[블록미디어[^\]]*\]\s*", "", desc)
        link = (it.findtext("link") or "").split("?")[0]
        rows.append((when, "블록미디어", title, link, desc))
    return rows


def bloomingbit(since):
    rows = []
    ids = sorted(set(re.findall(r"/feed/news/(\d+)", get("https://bloomingbit.io/"))), reverse=True)[:30]
    for i in ids:
        url = f"https://bloomingbit.io/feed/news/{i}"
        page = get(url)
        t = re.search(r'property="og:title" content="([^"]*)"', page)
        d = re.search(r'property="og:description" content="([^"]*)"', page)
        w = re.search(r"입력\s*</[^>]+>\s*<[^>]+>\s*(오전|오후) (\d+):(\d+) · (\d{4})\. (\d\d)\. (\d\d)", page) or \
            re.search(r"(오전|오후) (\d+):(\d+) · (\d{4})\. (\d\d)\. (\d\d)", page)
        if not t:
            continue
        when = None
        if w:
            ap, hh, mm, y, mo, dd = w.groups()
            hh = int(hh) % 12 + (12 if ap == "오후" else 0)
            when = datetime(int(y), int(mo), int(dd), hh, int(mm), tzinfo=timezone(timedelta(hours=9))).astimezone(timezone.utc)
        if when and when < since:
            continue
        rows.append((when or datetime.now(timezone.utc), "블루밍비트", clean(t.group(1)).strip('"'), url, clean(d.group(1)) if d else ""))
    return rows


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    hours = float(args[0]) if args else 6
    show_all = "--all" in sys.argv
    since = datetime.now(timezone.utc) - timedelta(hours=hours)
    rows = blockmedia(since) + bloomingbit(since)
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
        print(f"  {re.split(r'(?<=[.다])\s', desc, maxsplit=1)[0][:200]}\n")


if __name__ == "__main__":
    main()
