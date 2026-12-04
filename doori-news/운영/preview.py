"""도리 뉴스 베트남어 미리보기 만들기.

실행 중인 사이트(npx next start -p 3100)에서 /vi/ 페이지를 모두 따라가며 저장해,
claude.ai 미리보기(아티팩트)에 그대로 올릴 수 있는 HTML 파일 묶음으로 만든다.

사용법 (doori-news 폴더에서):
  npm ci && npx next build && (npx next start -p 3100 &) && sleep 6
  python3 운영/preview.py <저장할 빈 폴더>

결과: index.html(=뉴스 첫 화면) 과 페이지별 .html. 링크는 서로를 가리키도록 바뀐다.
미리보기 주소: https://claude.ai/artifact/63gqwqBHvtujxwviijG61Y (slug 28ddbc4a-2c64-4bce-a7fc-3d6be73cd62b)
"""
import re
import sys
import urllib.request
from pathlib import Path

BASE = "http://localhost:3100"
START = "/vi/news"
BANNER = '<div style="background:#2f9e44;color:#fff;font:13px/1.4 sans-serif;padding:8px 16px;text-align:center">미리보기 · 베트남어 페이지만 담겨 있습니다</div>'


def file_name(path: str) -> str:
    if path == START:
        return "index.html"
    name = path.removeprefix("/vi/")
    name = re.sub(r"[/?=&]+", "-", name).strip("-")
    return f"{name}.html"


def get(path: str) -> str:
    return urllib.request.urlopen(BASE + path).read().decode()


def main(out_dir: str) -> None:
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    css: dict[str, str] = {}
    seen, queue, pages = {START}, [START], {}
    while queue:
        path = queue.pop(0)
        html = get(path)
        pages[path] = html
        for href in re.findall(r'href="(/vi/[^"#]*)"', html):
            href = href.replace("&amp;", "&")
            if href not in seen:
                seen.add(href)
                queue.append(href)

    def fix_href(m: re.Match) -> str:
        h = m.group(1).replace("&amp;", "&")
        if h in pages:
            return f'href="{file_name(h)}"'
        if re.match(r"^/(ja|zh-tw)/", h) or h == "/" or h.startswith("/?"):
            return 'href="index.html"'
        return m.group(0)

    def inline(m: re.Match) -> str:
        href = m.group(1)
        if href not in css:
            css[href] = get(href)
        return f"<style>{css[href]}</style>"

    for path, html in pages.items():
        html = re.sub(r'<link rel="stylesheet" href="(/_next/[^"]+)"[^>]*/?>', inline, html)
        html = re.sub(r"<script\b[^>]*>.*?</script>", "", html, flags=re.S)
        html = re.sub(r'<link rel="preload"[^>]*/?>', "", html)
        html = re.sub(r'href="([^"]*)"', fix_href, html)
        html = re.sub(r"(<body[^>]*>)", r"\1" + BANNER, html, count=1)
        (out / file_name(path)).write_text(html)
    print(f"{len(pages)} pages -> {out}")
    for path in sorted(pages):
        print(f"  {file_name(path)}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "preview")
