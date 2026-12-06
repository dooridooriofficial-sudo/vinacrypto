"""도리 뉴스 → 텔레그램 알림. GitHub Actions(.github/workflows/doori-news-telegram.yml)가 push 때마다 실행한다.

두 곳으로 보낸다 (채팅 ID가 비어 있으면 그쪽은 건너뜀):
  - 상황실 (TELEGRAM_ROOM_CHAT_ID): 발행인 도리만 보는 방. 기록.md 에 새로 생긴 줄(직원 업무 보고)과 새 기사.
  - 공개 채널 (TELEGRAM_PUBLIC_CHAT_ID): 베트남 독자용 채널. 새로 발행된 기사만.

토큰은 TELEGRAM_BOT_TOKEN (GitHub 저장소 Secrets). 코드나 파일에 적지 않는다.
사용법: python3 telegram_notify.py <이전 커밋> <새 커밋>   (--dry-run 이면 보내지 않고 출력만)
"""
import json
import os
import re
import subprocess
import sys
import urllib.parse
import urllib.request

NEWS = "doori-news/lib/news.ts"
LOG = "doori-news/운영/기록.md"
SITE = os.environ.get("DOORI_NEWS_URL") or "https://claude.ai/artifact/63gqwqBHvtujxwviijG61Y"


def git_show(rev: str, path: str) -> str:
    try:
        return subprocess.run(["git", "show", f"{rev}:{path}"], capture_output=True, text=True, check=True).stdout
    except subprocess.CalledProcessError:
        return ""


def articles(src: str) -> dict:
    """lib/news.ts 에서 slug → {title, excerpt, kind, locale} 를 뽑는다."""
    out = {}
    for block in re.split(r"\n  \{\n", src):
        slug = re.search(r'"?slug"?: "([^"]+)"', block)
        title = re.search(r'"?title"?: "((?:[^"\\]|\\.)*)"', block)
        if not (slug and title):
            continue
        excerpt = re.search(r'"?excerpt"?: "((?:[^"\\]|\\.)*)"', block)
        kind = re.search(r'"?kind"?: "(\w+)"', block)
        locale = re.search(r'"?locale"?: "([\w-]+)"', block)
        out[slug.group(1)] = {
            "title": json.loads(f'"{title.group(1)}"'),
            "excerpt": json.loads(f'"{excerpt.group(1)}"') if excerpt else "",
            "kind": kind.group(1) if kind else "",
            "locale": locale.group(1) if locale else "",
        }
    return out


def new_log_lines(before: str, after: str) -> list:
    old = set(before.splitlines())
    return [l[2:].strip() for l in after.splitlines() if l.startswith("- ") and l not in old]


def send(token: str, chat: str, text: str, dry: bool) -> None:
    if dry or not token:
        print(f"[{chat or '(채팅 없음)'}]\n{text}\n")
        return
    data = urllib.parse.urlencode({"chat_id": chat, "text": text, "disable_web_page_preview": "false"}).encode()
    urllib.request.urlopen(f"https://api.telegram.org/bot{token}/sendMessage", data=data, timeout=30).read()


def main() -> None:
    args = [a for a in sys.argv[1:] if a != "--dry-run"]
    dry = "--dry-run" in sys.argv
    before, after = args[0], args[1]
    token = os.environ.get("TELEGRAM_BOT_TOKEN", "")
    room = os.environ.get("TELEGRAM_ROOM_CHAT_ID", "")
    public = os.environ.get("TELEGRAM_PUBLIC_CHAT_ID", "")

    old, new = articles(git_show(before, NEWS)), articles(git_show(after, NEWS))
    fresh = [(s, a) for s, a in new.items() if s not in old]

    for slug, a in fresh:
        link = f"{SITE}#{slug}" if "claude.ai" in SITE else f"{SITE}/{a['locale']}/news/{slug}"
        post = f"{a['title']}\n\n{a['excerpt']}\n\n👉 {link}"
        if public:
            send(token, public, post, dry)
        if room:
            send(token, room, f"📰 새 기사 발행 ({a['kind']})\n\n{post}", dry)

    if room:
        lines = new_log_lines(git_show(before, LOG), git_show(after, LOG))
        if lines:
            send(token, room, "🏢 도리 뉴스 편집국\n\n" + "\n".join(f"• {l}" for l in lines), dry)

    print(f"새 기사 {len(fresh)}건, 상황실 {'켜짐' if room else '꺼짐'}, 공개 채널 {'켜짐' if public else '꺼짐'}")


if __name__ == "__main__":
    main()
