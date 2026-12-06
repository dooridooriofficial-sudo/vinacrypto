"""도리 뉴스 포토 데스크 — 썸네일 틀(템플릿).

모든 썸네일은 같은 틀을 쓴다 (`운영/포토데스크/README.md`):
  왼쪽: 분류 띠 + 코인 띠 → 큰 제목(강조어는 금색) → DooriNews 표시·날짜
  오른쪽: 배경 그림 (GPT 이미지, 없으면 기본 배경)
  바닥: 도리 초록 줄

사용법:
  python3 doori-news/운영/포토데스크/thumbnail.py <slug> \
      --title "XRP về lại [0,775 USD]: đáy thật hay còn giảm?" \
      --tag "THỊ TRƯỜNG" --ticker XRP --mood down \
      --scene "a cracked gold coin resting on a red chart line that flattens into a floor" \
      [--date 06.12.2026] [--no-gpt]
  제목의 [ ] 안 글자는 금색으로 강조된다. 제목은 베트남어로 8~10단어 이내 (부들이가 교열한 것).

결과: doori-news/public/thumbs/<slug>.jpg (1600x900, 300KB 이하) → 기사에 image: "/thumbs/<slug>.jpg"
끝 코드: 0 = GPT 배경, 3 = 기본 배경, 2 = 실패

GPT 이미지: OpenAI 이미지 API. 키는 클라우드 환경의 네트워크 비밀(api.openai.com)로만 둔다.
프록시가 요청에 진짜 키를 넣으므로 여기서는 자리만 채우는 값을 보낸다. 모델은 OPENAI_IMAGE_MODEL (기본 gpt-image-1).
"""
import argparse
import base64
import datetime
import io
import json
import os
import random
import re
import sys
import urllib.error
import urllib.request

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))  # doori-news/
W, H = 1600, 900

GREEN = (47, 158, 68)
GOLD = (242, 193, 78)
WHITE = (255, 255, 255)
NAVY = (8, 14, 32)
MOOD_COL = {"up": (46, 204, 113), "down": (231, 76, 60), "flat": GOLD}

GPT_PROMPT = (
    "Premium editorial background image for a crypto news thumbnail, 16:9.\n"
    "Scene: {scene}.\n"
    "Style: cinematic lighting, deep black and navy tones, gold and emerald green accents, "
    "high-end 3D render or photoreal, glossy metal and glass reflections, shallow depth of field.\n"
    "Composition: main subject on the RIGHT half of the frame; the LEFT half must be dark, calm and empty "
    "(a headline will be placed there).\n"
    "No text, no letters, no numbers, no real people's faces, no real company logos."
)


def font(weight, size: int):
    name = "Anton-400.ttf" if weight == "anton" else f"BeVietnamPro-{weight}.ttf"
    return ImageFont.truetype(os.path.join(HERE, "fonts", name), size)


# ---------- 배경 ----------

def gpt_background(scene: str):
    body = {
        "model": os.environ.get("OPENAI_IMAGE_MODEL", "gpt-image-1"),
        "prompt": GPT_PROMPT.format(scene=scene),
        "size": "1536x1024",
        "quality": os.environ.get("OPENAI_IMAGE_QUALITY", "medium"),
        "n": 1,
    }
    req = urllib.request.Request(
        "https://api.openai.com/v1/images/generations",
        data=json.dumps(body).encode(),
        headers={
            "Content-Type": "application/json",
            "Authorization": "Bearer " + os.environ.get("OPENAI_API_KEY", "proxy-injects-real-key"),
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            data = json.load(r)
        img = Image.open(io.BytesIO(base64.b64decode(data["data"][0]["b64_json"]))).convert("RGB")
    except urllib.error.HTTPError as e:
        print(f"GPT 배경 실패: HTTP {e.code} {e.read()[:200].decode(errors='replace')}")
        return None
    except Exception as e:
        print(f"GPT 배경 실패: {e}")
        return None
    # 1536x1024 → 1600x900 로 채우기
    scale = max(W / img.width, H / img.height)
    img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    x, y = (img.width - W) // 2, (img.height - H) // 2
    return img.crop((x, y, x + W, y + H))


def default_background(ticker: str, mood: str):
    """GPT 가 없을 때: 남색 바탕 + 빛망울 + 오른쪽 캔들 차트 + 큰 코인 실루엣."""
    rnd = random.Random(ticker + mood)
    col = MOOD_COL.get(mood, GOLD)
    img = Image.new("RGB", (W, H), NAVY)
    d = ImageDraw.Draw(img)
    for y in range(H):
        t = y / H
        d.line([(0, y), (W, y)], fill=(int(16 - 10 * t), int(26 - 16 * t), int(58 - 40 * t)))

    # 빛망울 (보케)
    bokeh = Image.new("RGB", (W, H))
    bd = ImageDraw.Draw(bokeh)
    for _ in range(26):
        r = rnd.randint(20, 90)
        x, y = rnd.randint(700, W), rnd.randint(0, H)
        c = rnd.choice([GOLD, col, (60, 90, 170)])
        bd.ellipse([x - r, y - r, x + r, y + r], fill=tuple(int(v * rnd.uniform(0.25, 0.6)) for v in c))
    bokeh = bokeh.filter(ImageFilter.GaussianBlur(18))
    img = Image.blend(img, Image.eval(Image.composite(bokeh, img, bokeh.convert("L")), lambda v: v), 0.0)
    img = Image.composite(bokeh, img, bokeh.convert("L").point(lambda v: min(255, v * 3)))

    # 캔들 차트 (오른쪽)
    chart = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    cd = ImageDraw.Draw(chart)
    price = H * (0.35 if mood == "down" else 0.7 if mood == "up" else 0.5)
    step = {"up": -16, "down": 16}.get(mood, 0)
    for i in range(30):
        x = 760 + i * 28
        if mood == "down" and i > 21:
            step = 1
        o = price
        c = price + step + rnd.uniform(-26, 26)
        hi, lo = min(o, c) - rnd.uniform(6, 30), max(o, c) + rnd.uniform(6, 30)
        k = (46, 204, 113, 170) if c < o else (231, 76, 60, 170)
        cd.line([(x, hi), (x, lo)], fill=k, width=2)
        cd.rectangle([x - 8, min(o, c), x + 8, max(o, c) + 2], fill=k)
        price = max(120, min(H - 120, c))
    img.paste(chart.filter(ImageFilter.GaussianBlur(1.2)), (0, 0), chart)

    if not ticker:  # 코인 기사가 아니면 코인 없이 차트·빛망울만
        return img
    # 큰 금빛 코인 (오른쪽, 빛나는 3D 느낌)
    cx, cy, r = 1250, 430, 250
    glow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(glow).ellipse([cx - r - 90, cy - r - 90, cx + r + 90, cy + r + 90], fill=200)
    img.paste((150, 110, 20), (0, 0), glow.filter(ImageFilter.GaussianBlur(70)))
    d = ImageDraw.Draw(img)
    d.ellipse([cx - r + 14, cy - r + 22, cx + r + 14, cy + r + 22], fill=(90, 60, 8))  # 두께
    for k in range(r, 0, -2):
        t = k / r
        off = int((1 - t) * 50)
        d.ellipse([cx - k - off // 2, cy - k - off, cx + k - off // 2, cy + k - off],
                  fill=(int(255 - 60 * t), int(222 - 75 * t), int(110 - 80 * t)))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(255, 240, 170), width=8)
    d.ellipse([cx - r + 32, cy - r + 32, cx + r - 32, cy + r - 32], outline=(170, 120, 25), width=6)
    f = font("anton", 170 if len(ticker) <= 3 else 120)
    tw = d.textlength(ticker, font=f)
    d.text((cx - tw / 2 + 5, cy - 120), ticker, font=f, fill=(120, 80, 10))
    d.text((cx - tw / 2, cy - 126), ticker, font=f, fill=(255, 248, 215))
    if mood == "down":  # 금 간 코인 + 빨간 화살표
        d.line([(cx + 150, cy - r + 50), (cx + 120, cy - 150), (cx + 170, cy - 110), (cx + 135, cy - 60)], fill=(60, 25, 5), width=8)
        d.line([(cx - 120, cy + r - 40), (cx - 90, cy + 140), (cx - 140, cy + 110)], fill=(60, 25, 5), width=7)
        d.polygon([(1440, 600), (1560, 600), (1500, 760)], fill=MOOD_COL["down"])
        d.rectangle([1478, 470, 1522, 605], fill=MOOD_COL["down"])
    elif mood == "up":
        d.polygon([(1440, 300), (1560, 300), (1500, 140)], fill=MOOD_COL["up"])
        d.rectangle([1478, 295, 1522, 430], fill=MOOD_COL["up"])
    return img


# ---------- 틀 ----------

def wrap_title(d, title: str, f, maxw: int):
    """[강조] 표시를 살리며 줄바꿈. 반환: 줄마다 단어 목록, 단어는 [(글자, 강조?), ...] 조각들."""
    words, hl = [], False
    for raw in title.split():
        pieces = []
        for tok in re.split(r"(\[|\])", raw):
            if tok == "[":
                hl = True
            elif tok == "]":
                hl = False
            elif tok:
                pieces.append((tok, hl))
        if pieces:
            words.append(pieces)
    plain = lambda ws: " ".join("".join(t for t, _ in w) for w in ws)
    lines, cur = [], []
    for w in words:
        if cur and d.textlength(plain(cur + [w]), font=f) > maxw:
            lines.append(cur)
            cur = [w]
        else:
            cur.append(w)
    if cur:
        lines.append(cur)
    return lines


def pill(d, x, y, text, f, fill, fg, outline=None):
    tw = d.textlength(text, font=f)
    box = [x, y, x + tw + 36, y + 50]
    d.rounded_rectangle(box, radius=10, fill=fill, outline=outline, width=3 if outline else 0)
    d.text((x + 18, y + 8), text, font=f, fill=fg)
    return box[2]


def compose(bg, title: str, tag: str, ticker: str, mood: str, date: str):
    img = bg.convert("RGB")
    # 왼쪽 어둡게 (글자 자리)
    shade = Image.new("L", (W, 1))
    for x in range(W):
        t = x / W
        shade.putpixel((x, 0), int(245 * max(0.0, 1 - t / 0.68) ** 1.15))
    shade = shade.resize((W, H))
    img = Image.composite(Image.new("RGB", (W, H), (4, 8, 20)), img, shade)
    # 아래 비네트
    vig = Image.new("L", (1, H))
    for y in range(H):
        vig.putpixel((0, y), int(170 * max(0.0, (y / H - 0.62) / 0.38)))
    img = Image.composite(Image.new("RGB", (W, H), (2, 4, 10)), img, vig.resize((W, H)))

    d = ImageDraw.Draw(img)
    X = 88
    # 분류 띠 + 코인 띠
    fp = font(700, 28)
    nx = pill(d, X, 92, tag.upper(), fp, GREEN, WHITE)
    if ticker:
        mc = MOOD_COL.get(mood, GOLD)
        tx0 = nx + 14
        tw = d.textlength(ticker.upper(), font=fp)
        extra = 34 if mood != "flat" else 0
        d.rounded_rectangle([tx0, 92, tx0 + tw + 36 + extra, 142], radius=10, outline=mc, width=3)
        d.text((tx0 + 18, 100), ticker.upper(), font=fp, fill=mc)
        if mood != "flat":  # 오름·내림 삼각형 (글꼴에 ▲▼ 가 없어서 직접 그림)
            cx, cy = tx0 + 18 + tw + 22, 117
            tri = [(cx - 9, cy - 6), (cx + 9, cy - 6), (cx, cy + 8)] if mood == "down" else [(cx - 9, cy + 6), (cx + 9, cy + 6), (cx, cy - 8)]
            d.polygon(tri, fill=mc)

    # 제목: 굵은 압축 글꼴(Anton) 대문자, 검은 테두리, 최대 3줄 (베트남 유튜브식 크게)
    title = title.upper()
    maxw = 900
    for size in (150, 136, 122, 110, 98, 88):
        ft = font("anton", size)
        lines = wrap_title(d, title, ft, maxw)
        if len(lines) <= 3 and len(lines) * size * 1.12 <= 520:
            break
    lh = int(size * 1.12)
    y0 = 165 + (H - 130 - 165 - lh * len(lines)) // 2  # 띠와 DooriNews 사이 가운데
    d.rectangle([X - 30, y0 + 10, X - 22, y0 + lh * len(lines) - 14], fill=GOLD)
    for i, line in enumerate(lines):
        x = X
        for j, word in enumerate(line):
            for k, (text, hl) in enumerate(word):
                if k == len(word) - 1 and j < len(line) - 1:
                    text += " "
                d.text((x + 6, y0 + i * lh + 8), text, font=ft, fill=(0, 0, 0))  # 그림자
                d.text((x, y0 + i * lh), text, font=ft, fill=(255, 214, 10) if hl else WHITE,
                       stroke_width=max(4, size // 28), stroke_fill=(0, 0, 0))
                x += d.textlength(text, font=ft)

    # DooriNews 표시 + 날짜
    by = H - 118
    d.ellipse([X, by + 10, X + 26, by + 36], fill=GREEN)
    d.text((X + 40, by), "DooriNews", font=font(800, 40), fill=WHITE)
    d.text((X + 40 + d.textlength("DooriNews", font=font(800, 40)) + 22, by + 10), date, font=font(500, 28), fill=(170, 180, 200))
    # 바닥 초록 줄
    d.rectangle([0, H - 12, W, H], fill=GREEN)
    d.rectangle([0, H - 12, 360, H], fill=GOLD)
    return img


def save(img, slug: str) -> str:
    out = os.path.join(ROOT, "public", "thumbs", f"{slug}.jpg")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    for q in (88, 82, 76, 70, 62):
        buf = io.BytesIO()
        img.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
        if buf.tell() <= 300_000:
            break
    with open(out, "wb") as f:
        f.write(buf.getvalue())
    return f"{out} ({buf.tell() // 1024}KB) → image: \"/thumbs/{slug}.jpg\""


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--title", required=True)
    ap.add_argument("--tag", default="TIN NÓNG")
    ap.add_argument("--ticker", default="")
    ap.add_argument("--mood", choices=["up", "down", "flat"], default="flat")
    ap.add_argument("--scene", default="")
    ap.add_argument("--date", default=datetime.date.today().strftime("%d.%m.%Y"))
    ap.add_argument("--no-gpt", action="store_true")
    a = ap.parse_args()

    bg, code = None, 3
    if a.scene and not a.no_gpt:
        bg = gpt_background(a.scene)
        code = 0 if bg is not None else 3
    if bg is None:
        bg = default_background(a.ticker, a.mood)
    try:
        print(("GPT 배경: " if code == 0 else "기본 배경: ") + save(compose(bg, a.title, a.tag, a.ticker, a.mood, a.date), a.slug))
        return code
    except Exception as e:
        print(f"썸네일 실패: {e}")
        return 2


if __name__ == "__main__":
    sys.exit(main())
