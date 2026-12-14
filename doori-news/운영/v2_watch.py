#!/usr/bin/env python3
"""도리뉴스 v2 — PC 로컬 수집기 (XRP · SHIB · XLM · 포트폴리오10 전용 감시판).

무엇을 하나
  1) 해외 매체 RSS를 읽어 최근 N시간 기사를 모은다 (Times Tabloid 우선, 그다음 국제 4곳).
  2) v2 섹션 기준(XRP / SHIB / XLM / PORTFOLIO)으로 코인을 태깅한다.
  3) 이미 본 링크는 `운영/수집/v2/seen.json` 에 남겨 다시 쓰지 않는다.
  4) 결과를 `운영/수집/v2/YYYY-MM-DD.json` (기계용) 과 `.md` (사람이 읽는 이슈 브리핑) 로 저장한다.

무엇을 하지 않나
  - 사이트(`lib/news.ts`)를 절대 건드리지 않는다. 발행은 편집국(승인 → 브로니)만 한다.
  - 원문 본문을 저장하지 않는다. 제목·주소·요약 한 줄만 남긴다(저작권).
  - 유료/로그인 페이지를 긁지 않는다. 공개 RSS 만 읽는다.

사용법 (도리님 PC, 파이썬 3.10 이상, 추가 설치 없음)
  python 운영\\v2_watch.py                # 최근 12시간
  python 운영\\v2_watch.py --hours 24
  python 운영\\v2_watch.py --dry-run      # 저장 없이 화면에만
  python 운영\\v2_watch.py --section shib # 한 섹션만

PC 예약 실행: 운영/PC-로컬-수집기-설계.md 참고 (작업 스케줄러에 3시간마다).
"""
from __future__ import annotations

import argparse
import html
import json
import re
import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent          # doori-news/
OUT_DIR = ROOT / "운영" / "수집" / "v2"
SEEN_PATH = OUT_DIR / "seen.json"

UA = "Mozilla/5.0 (compatible; DooriNewsBot/2.0; +https://doorinews.com)"
TIMEOUT = 30
PAUSE = 1.2  # 매체 사이 간격(초). 한꺼번에 몰아 치지 않는다.

# ── 매체 ────────────────────────────────────────────────────────────────────
# priority: 1 = 도리뉴스 1순위(Times Tabloid), 2 = 국제 매체
FEEDS = [
    {"name": "Times Tabloid", "url": "https://timestabloid.com/feed/", "priority": 1},
    {"name": "CoinDesk", "url": "https://feeds.feedburner.com/CoinDesk", "priority": 2},
    {"name": "Cointelegraph", "url": "https://cointelegraph.com/rss", "priority": 2},
    {"name": "Decrypt", "url": "https://decrypt.co/feed", "priority": 2},
    {"name": "The Block", "url": "https://www.theblock.co/rss.xml", "priority": 2},
]

# ── 코인 사전 ────────────────────────────────────────────────────────────────
# v2 섹션: xrp · shib · xlm 은 전용 페이지가 있고, 나머지는 PORTFOLIO(10종) 섹션으로 모인다.
# 티커는 영문·숫자 경계로만 잡아 "XRPLE" 같은 오탐을 막고, 고유명사는 대소문자를 구분한다.
COINS = {
    "XRP": {"section": "xrp", "ticker": r"\bXRP\b", "names": [r"\bRipple\b", r"\bXRPL\b", r"XRP Ledger"]},
    "SHIB": {"section": "shib", "ticker": r"\bSHIB\b", "names": [r"\bShiba Inu\b", r"\bShibarium\b", r"\bSHIBARIUM\b"]},
    "XLM": {"section": "xlm", "ticker": r"\bXLM\b", "names": [r"\bStellar\b", r"\bStellar Lumens\b"]},
    "BTC": {"section": "portfolio", "ticker": r"\bBTC\b", "names": [r"\bBitcoin\b"]},
    "ETH": {"section": "portfolio", "ticker": r"\bETH\b", "names": [r"\bEthereum\b"]},
    "ADA": {"section": "portfolio", "ticker": r"\bADA\b", "names": [r"\bCardano\b"]},
    "BCH": {"section": "portfolio", "ticker": r"\bBCH\b", "names": [r"\bBitcoin Cash\b"]},
    "BNB": {"section": "portfolio", "ticker": r"\bBNB\b", "names": [r"\bBinance Coin\b"]},
    "TRX": {"section": "portfolio", "ticker": r"\bTRX\b", "names": [r"\bTRON\b"]},
    "ETC": {"section": "portfolio", "ticker": r"\bETC\b", "names": [r"\bEthereum Classic\b"]},
}

# 기사 한 편이 여러 코인을 다루면 앞의 셋을 섹션으로 쓴다(전용 섹션이 우선).
SECTION_ORDER = ["xrp", "shib", "xlm", "portfolio"]

# 이슈로 보지 않는 것: 가격 리캡·광고·모음
SKIP = [
    r"\bprice prediction\b", r"\bprediction\b", r"\bweekly recap\b", r"\broundup\b",
    r"\bsponsored\b", r"\bpress release\b", r"\bgiveaway\b", r"\bpromo\b",
    r"\bprice analysis\b", r"\btechnical analysis\b",
]


def clean(text: str) -> str:
    text = re.sub(r"<[^>]+>", " ", text or "")
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/rss+xml, application/xml, text/xml"})
    with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
        return r.read()


def parse_feed(raw: bytes):
    root = ET.fromstring(raw)
    ns = {"atom": "http://www.w3.org/2005/Atom"}
    items = []
    for it in root.iter("item"):  # RSS 2.0
        items.append({
            "title": clean(it.findtext("title")),
            "link": (it.findtext("link") or "").strip(),
            "when": it.findtext("pubDate"),
            "summary": clean(it.findtext("description")),
            "category": ", ".join(clean(c.text) for c in it.findall("category") if c.text),
        })
    for it in root.iter("{http://www.w3.org/2005/Atom}entry"):  # Atom
        link = ""
        for l in it.findall("atom:link", ns):
            if l.get("rel") in (None, "alternate"):
                link = l.get("href", "")
        items.append({
            "title": clean(it.findtext("atom:title", default="", namespaces=ns)),
            "link": link,
            "when": it.findtext("atom:updated", default="", namespaces=ns) or it.findtext("atom:published", default="", namespaces=ns),
            "summary": clean(it.findtext("atom:summary", default="", namespaces=ns)),
            "category": "",
        })
    return items


def when_of(value: str) -> datetime | None:
    if not value:
        return None
    try:
        dt = parsedate_to_datetime(value)
    except (TypeError, ValueError):
        try:
            dt = datetime.fromisoformat(value.replace("Z", "+00:00"))
        except ValueError:
            return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def coins_in(text: str) -> list[str]:
    found = []
    for ticker, rule in COINS.items():
        if re.search(rule["ticker"], text) or any(re.search(n, text) for n in rule["names"]):
            found.append(ticker)
    return found


def sections_of(tickers: list[str]) -> list[str]:
    secs = {COINS[t]["section"] for t in tickers}
    return [s for s in SECTION_ORDER if s in secs]


def skipped(title: str) -> bool:
    low = title.lower()
    return any(re.search(p, low) for p in SKIP)


def load_seen() -> set[str]:
    if SEEN_PATH.exists():
        try:
            return set(json.loads(SEEN_PATH.read_text(encoding="utf-8")))
        except json.JSONDecodeError:
            return set()
    return set()


def save_seen(seen: set[str]) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    # 최근 5,000개만 남긴다(파일이 무한히 커지지 않게)
    SEEN_PATH.write_text(json.dumps(sorted(seen)[-5000:], ensure_ascii=False, indent=0), encoding="utf-8")


def main() -> int:
    ap = argparse.ArgumentParser(description="도리뉴스 v2 로컬 수집기")
    ap.add_argument("--hours", type=float, default=12, help="최근 몇 시간 기사까지 볼지 (기본 12)")
    ap.add_argument("--section", choices=["xrp", "shib", "xlm", "portfolio"], help="한 섹션만")
    ap.add_argument("--dry-run", action="store_true", help="저장하지 않고 화면에만")
    ap.add_argument("--limit", type=int, default=40, help="한 매체에서 최대 몇 건")
    args = ap.parse_args()

    since = datetime.now(timezone.utc) - timedelta(hours=args.hours)
    seen = load_seen()
    rows: list[dict] = []
    status: list[tuple[str, int, str]] = []

    for feed in FEEDS:
        try:
            items = parse_feed(get(feed["url"]))[: args.limit]
        except (urllib.error.URLError, urllib.error.HTTPError, ET.ParseError, TimeoutError, OSError) as e:
            status.append((feed["name"], 0, f"실패 — {type(e).__name__}"))
            time.sleep(PAUSE)
            continue

        fresh = 0
        for it in items:
            when = when_of(it["when"])
            if when is None or when < since or not it["link"] or not it["title"]:
                continue
            if skipped(it["title"]):
                continue
            hit = coins_in(f"{it['title']} {it['summary']}")
            if not hit:
                continue
            secs = sections_of(hit)
            if args.section and args.section not in secs:
                continue
            if it["link"] in seen:
                continue
            fresh += 1
            rows.append({
                "source": feed["name"],
                "priority": feed["priority"],
                "title": it["title"],
                "url": it["link"],
                "published": when.isoformat(),
                "coins": hit,
                "sections": secs,
                "summary": it["summary"][:300],
                "category": it["category"],
                "status": "후보",
            })
        status.append((feed["name"], fresh, "정상" if fresh else "새 이슈 없음" if items else "피드 비어 있음"))
        time.sleep(PAUSE)

    rows.sort(key=lambda r: (r["priority"], r["published"]), reverse=False)
    rows.sort(key=lambda r: r["published"], reverse=True)

    # 섹션별 묶음
    by_section: dict[str, list[dict]] = {s: [r for r in rows if s in r["sections"]] for s in SECTION_ORDER}

    print(f"\n도리뉴스 v2 수집 — 최근 {args.hours:g}시간 · 후보 {len(rows)}건 · {datetime.now(timezone.utc):%Y-%m-%d %H:%M} UTC")
    print("─" * 66)
    for name, n, note in status:
        print(f"  {name:<15} {n:>3}건   {note}")
    print("─" * 66)
    for s, label in [("xrp", "XRP"), ("shib", "SHIB"), ("xlm", "XLM"), ("portfolio", "PORTFOLIO 10")]:
        print(f"  {label:<12} {len(by_section[s])}건")
    print()

    for r in rows[:15]:
        print(f"· [{r['source']}] {r['title']}")
        print(f"  {r['published'][:16].replace('T', ' ')} · {', '.join(r['coins'])} · 섹션 {','.join(r['sections'])}")
        print(f"  {r['url']}")

    if args.dry_run:
        print("\n(--dry-run: 저장하지 않았습니다)")
        return 0

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    day = datetime.now().strftime("%Y-%m-%d")
    data_path = OUT_DIR / f"{day}.json"
    md_path = OUT_DIR / f"{day}.md"

    data_path.write_text(json.dumps({"generated": datetime.now(timezone.utc).isoformat(), "hours": args.hours, "status": status, "items": rows}, ensure_ascii=False, indent=1), encoding="utf-8")

    lines = [f"# v2 이슈 후보 — {day}", "", f"- 수집 시각: {datetime.now(timezone.utc):%Y-%m-%d %H:%M} UTC / 최근 {args.hours:g}시간", f"- 후보: **{len(rows)}건**", ""]
    lines.append("| 매체 | 건수 | 상태 |")
    lines.append("|---|---|---|")
    for name, n, note in status:
        lines.append(f"| {name} | {n} | {note} |")
    lines.append("")
    for s, label in [("xrp", "XRP 전용"), ("shib", "SHIB 전용"), ("xlm", "XLM 전용"), ("portfolio", "포트폴리오 10")]:
        lines.append(f"## {label} — {len(by_section[s])}건")
        if not by_section[s]:
            lines.append("_새 후보 없음._")
            lines.append("")
            continue
        for r in by_section[s]:
            lines.append(f"- **{r['title']}**  ")
            lines.append(f"  {r['source']} · {r['published'][:16].replace('T', ' ')} · {', '.join(r['coins'])}  ")
            lines.append(f"  <{r['url']}>  ")
            if r["summary"]:
                lines.append(f"  > {r['summary'][:200]}")
        lines.append("")
    lines.append("---")
    lines.append("다음 단계(편집국): ① 사실 확인 → ② 도리님 영상에서 연결할 시각(양자 대비·기관 테이블·포트폴리오10) 1개 고르기 → ③ 오리지널 재작성(복붙 금지) → ④ VI/JA/ZH-TW → ⑤ 그래픽 자체 제작.")
    md_path.write_text("\n".join(lines), encoding="utf-8")

    save_seen(seen | {r["url"] for r in rows})
    print(f"\n저장: {data_path.relative_to(ROOT)}")
    print(f"브리핑: {md_path.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
