"""포토 데스크 소재 가져오기 — 인물 사진(위키미디어, 자유 이용 허락만)과 코인 로고(코인게코 공식 이미지).

  person_photo("Brad Garlinghouse") → (PIL 이미지, "Ảnh: <작가> / Wikimedia Commons (CC BY 2.0)") 또는 None
  coin_logo("XRP")                  → PIL 이미지(RGBA) 또는 None

받은 것은 `인물/사진/`, `로고/` 에 저장해 두고 다음부터 다시 쓴다 (출처는 같은 이름의 .json).
규칙: 실존 인물은 실제 사진만 (AI로 얼굴 만들지 않음). 저작권 있는 사진(공정 이용 파일)은 쓰지 않는다.
"""
import html
import io
import json
import os
import re
import subprocess
import urllib.parse

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
UA = "DooriNewsThumbnailBot/1.0 (https://doorinews.com; contact@doorinews.com)"  # 위키미디어 규칙: 연락처 있는 UA
FREE = re.compile(r"^(CC BY(-SA)?( \d\.\d)?|CC0|Public domain|PD.*|CC-BY.*|CC-BY-SA.*)", re.I)


def _get(url: str, binary: bool = False):
    import time
    for wait in (0, 5, 20):  # 요청 제한(429)이면 잠깐 쉬고 다시
        time.sleep(wait)
        r = subprocess.run(["curl", "-sL", "-m", "30", "-A", UA, "-w", "\n%{http_code}", url], capture_output=True)
        body, _, code = r.stdout.rpartition(b"\n")
        if r.returncode == 0 and code == b"200" and body:
            return body if binary else body.decode("utf-8", "replace")
        if code not in (b"429", b"503"):
            return None
    return None


def _slug(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def person_photo(name: str):
    folder = os.path.join(HERE, "인물", "사진")
    os.makedirs(folder, exist_ok=True)
    base = os.path.join(folder, _slug(name))
    if os.path.exists(base + ".jpg") and os.path.exists(base + ".json"):
        return Image.open(base + ".jpg").convert("RGB"), json.load(open(base + ".json"))["credit"]

    q = _get("https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=name"
             "&redirects=1&titles=" + urllib.parse.quote(name))
    if not q:
        return None
    try:
        pages = json.loads(q).get("query", {}).get("pages", {})
    except ValueError:
        return None
    fname = next((p.get("pageimage") for p in pages.values() if p.get("pageimage")), None)
    if not fname:
        print(f"인물 사진 없음: {name} (위키백과 대표 사진 없음)")
        return None
    # 파일 정보는 위키백과 API 로 묻는다 (위키미디어 공용 파일이면 imagerepository 가 "shared")
    info = _get("https://en.wikipedia.org/w/api.php?action=query&format=json&prop=imageinfo"
                "&iiprop=url|extmetadata&titles=" + urllib.parse.quote("File:" + fname))
    try:
        pages = json.loads(info or "{}").get("query", {}).get("pages", {})
    except ValueError:
        print(f"인물 사진 실패: {name} — 위키 응답 오류(요청 제한일 수 있음)")
        return None
    page = next(iter(pages.values()), {})
    ii = (page.get("imageinfo") or [None])[0]
    if not ii or page.get("imagerepository") != "shared":
        print(f"인물 사진 못 씀: {name} — 위키미디어 공용 파일이 아님 (저작권 있는 사진일 수 있음)")
        return None
    meta = ii.get("extmetadata", {})
    lic = meta.get("LicenseShortName", {}).get("value", "")
    if not FREE.match(lic):
        print(f"인물 사진 못 씀: {name} — 이용 허락 '{lic}'")
        return None
    artist = re.sub(r"<[^>]+>", "", html.unescape(meta.get("Artist", {}).get("value", ""))).strip()[:40] or "Wikimedia"
    url = ii["url"].split("?")[0]  # upload.wikimedia.org 원본 → 1280px 축소판 주소로 바꿈
    m = re.match(r"(https://upload\.wikimedia\.org/wikipedia/commons)/(\w/\w\w)/(.+)$", url)
    if m and not url.lower().endswith((".svg", ".tif", ".tiff")):
        url = f"{m.group(1)}/thumb/{m.group(2)}/{urllib.parse.quote(urllib.parse.unquote(m.group(3)))}/1280px-{urllib.parse.quote(urllib.parse.unquote(m.group(3)))}"  # 위키미디어는 정해진 폭(1280 등)만 허용
    data = _get(url, binary=True) or _get(ii["url"].split("?")[0], binary=True)
    if not data:
        return None
    img = Image.open(io.BytesIO(data)).convert("RGB")
    credit = f"Ảnh: {artist} / Wikimedia Commons ({lic})"
    img.save(base + ".jpg", quality=90)
    json.dump({"name": name, "file": fname, "license": lic, "artist": artist, "credit": credit,
               "source": ii.get("descriptionurl", "")}, open(base + ".json", "w"), ensure_ascii=False, indent=1)
    return img, credit


def coin_logo(symbol: str):
    folder = os.path.join(HERE, "로고")
    os.makedirs(folder, exist_ok=True)
    path = os.path.join(folder, _slug(symbol) + ".png")
    if os.path.exists(path):
        return Image.open(path).convert("RGBA")
    q = _get("https://api.coingecko.com/api/v3/search?query=" + urllib.parse.quote(symbol))
    if not q:
        return None
    coins = json.loads(q).get("coins", [])
    exact = [c for c in coins if c.get("symbol", "").upper() == symbol.upper() and c.get("market_cap_rank")]
    pick = sorted(exact, key=lambda c: c["market_cap_rank"])[:1] or coins[:1]
    if not pick:
        return None
    data = _get(pick[0]["large"], binary=True)
    if not data:
        return None
    img = clean_logo(Image.open(io.BytesIO(data)).convert("RGBA"))
    img.save(path)
    return img


def article_image(url: str):
    """원문 기사의 대표 이미지(og:image). 출처 표기는 thumbnail.py 가 붙인다."""
    page = _get(url)
    if not page:
        return None
    m = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)', page) or \
        re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']', page)
    if not m:
        return None
    data = _get(html.unescape(m.group(1)), binary=True)
    return Image.open(io.BytesIO(data)).convert("RGB") if data else None


def clean_logo(img):
    """네모 바탕이 있는 로고(예: 흰 바탕에 검은 XRP)는 바탕을 지우고, 어두운 글리프는 흰색으로 바꿔 남색 메달 위에서 보이게."""
    px = img.load()
    w, h = img.size
    i_, j_ = int(w * 0.1), int(h * 0.1)  # 둥근 모서리 안쪽 점들
    corners = [px[i_, j_], px[w - 1 - i_, j_], px[i_, h - 1 - j_], px[w - 1 - i_, h - 1 - j_]]
    if all(c[3] > 200 for c in corners) and max(map(max, [c[:3] for c in corners])) - min(map(min, [c[:3] for c in corners])) < 40:  # 네 곳이 같은 색 = 네모 바탕
        bg = tuple(sum(c[i] for c in corners) // 4 for i in range(3))
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                dist = abs(r - bg[0]) + abs(g - bg[1]) + abs(b - bg[2])
                px[x, y] = (r, g, b, 0 if dist < 60 else min(a, int(255 * min(1, (dist - 60) / 80))))
    # 남은 글리프가 거의 검정·회색뿐이면 흰색으로
    vis = [(r, g, b) for (r, g, b, a) in img.getdata() if a > 128]
    if vis:
        lum = sum(0.3 * r + 0.59 * g + 0.11 * b for r, g, b in vis) / len(vis)
        sat = sum(max(c) - min(c) for c in vis) / len(vis)
        if lum < 160 and sat < 40:
            img = Image.merge("RGBA", (*[Image.new("L", img.size, 255)] * 3, img.getchannel("A")))
    return img


if __name__ == "__main__":
    import sys
    if len(sys.argv) > 2 and sys.argv[1] == "person":
        r = person_photo(" ".join(sys.argv[2:]))
        print(r[1] if r else "없음")
    elif len(sys.argv) > 2 and sys.argv[1] == "logo":
        r = coin_logo(sys.argv[2])
        print(r.size if r else "없음")
