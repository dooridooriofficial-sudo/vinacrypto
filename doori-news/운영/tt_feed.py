"""Times Tabloid 최신 기사 목록 (이슈 헌터 슈퍼 시바용).

사용법: python3 운영/tt_feed.py [시간=24]
최근 N시간 안에 올라온 기사를 최신순으로 출력한다: 시간(UTC), 제목, 분류, 주소, 요약 첫 문장.
"""
import html
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

FEED = "https://timestabloid.com/feed/"


def clean(text: str) -> str:
    text = re.sub(r"<[^>]+>", " ", text or "")
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def main(hours: float) -> None:
    req = urllib.request.Request(FEED, headers={"User-Agent": "Mozilla/5.0 (DooriNews issue board)"})
    root = ET.fromstring(urllib.request.urlopen(req, timeout=30).read())
    since = datetime.now(timezone.utc) - timedelta(hours=hours)
    rows = []
    for item in root.iter("item"):
        when = parsedate_to_datetime(item.findtext("pubDate"))
        if when < since:
            continue
        cats = [c.text for c in item.findall("category") if c.text]
        summary = clean(item.findtext("description"))
        first = re.split(r"(?<=[.!?])\s", summary, maxsplit=1)[0][:220]
        rows.append((when, clean(item.findtext("title")), cats, item.findtext("link"), first))
    print(f"Times Tabloid, 최근 {hours:g}시간: {len(rows)}건\n")
    for when, title, cats, link, first in sorted(rows, reverse=True):
        print(f"- {when:%m-%d %H:%M} UTC | {title}")
        print(f"  분류: {', '.join(cats) or '-'}")
        print(f"  {link}")
        print(f"  {first}\n")


if __name__ == "__main__":
    main(float(sys.argv[1]) if len(sys.argv) > 1 else 24)
