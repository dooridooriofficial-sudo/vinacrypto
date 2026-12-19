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
sys.path.insert(0, HERE)
ROOT = os.path.dirname(os.path.dirname(HERE))  # doori-news/
W, H = 1600, 900

GREEN = (47, 158, 68)
GOLD = (242, 193, 78)
WHITE = (255, 255, 255)
NAVY = (8, 14, 32)
MOOD_COL = {"up": (46, 204, 113), "down": (231, 76, 60), "flat": GOLD}

GPT_PROMPT = (
    "Thumbnail background illustration for a Vietnamese crypto news video, 16:9.\n"
    "Scene: {scene}.\n"
    "Style: vibrant, slightly cartoonish high-detail digital illustration (semi-3D, glossy), dense dramatic collage: "
    "shiny crypto coins, gold, glowing charts, flags or city skyline as fits the scene, strong rim lighting, saturated colors.\n"
    "Composition: all important elements in the TOP 55% and on the RIGHT side; the bottom 40% fades to dark/black "
    "(three lines of headline text will be placed there).\n"
    "No text, no letters, no numbers, no real people, no real company logos."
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


def default_background(ticker: str, mood: str, person: bool = False):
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

    if not ticker or person:  # 코인 기사가 아니거나 인물 사진이 오른쪽에 서면 큰 로고는 빼고
        return img
    return img  # 큰 로고는 compose_ark 에서 어둠 위에 얹는다 (가려지지 않게)


def big_logo(img, ticker: str, cx: int, cy: int, size: int):
    """오른쪽 큰 로고: 메달 틀 없이 로고 자체 + 뒤쪽 부드러운 빛 + 아래 그림자 (자연스럽게 떠 있는 느낌)."""
    logo = _logo(ticker)
    if logo is None:
        logo = _ticker_coin(ticker, size)
    lg = logo.resize((size, size), Image.LANCZOS)
    a = lg.getchannel("A")
    glow = Image.new("L", (W, H), 0)
    glow.paste(a.resize((int(size * 1.5),) * 2), (cx - int(size * 0.75), cy - int(size * 0.75)))
    img.paste(_avg_color(lg), (0, 0), glow.filter(ImageFilter.GaussianBlur(90)).point(lambda v: int(v * 0.55)))
    sh = Image.new("L", (W, H), 0)
    sh.paste(a, (cx - size // 2 + 14, cy - size // 2 + 22))
    img.paste((0, 0, 0), (0, 0), sh.filter(ImageFilter.GaussianBlur(18)).point(lambda v: int(v * 0.6)))
    img.paste(lg, (cx - size // 2, cy - size // 2), lg)


def _logo(ticker: str):
    try:
        from sources import coin_logo
        return coin_logo(ticker)
    except Exception:
        return None


def _ticker_coin(ticker: str, size: int):
    """로고를 못 받았을 때: 금빛 원에 기호 글자."""
    c = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(c)
    d.ellipse([0, 0, size - 1, size - 1], fill=(240, 190, 60, 255))
    f = font("anton", int(size * (0.34 if len(ticker) <= 3 else 0.24)))
    tw = d.textlength(ticker, font=f)
    d.text(((size - tw) / 2, size * 0.27), ticker, font=f, fill=(70, 45, 5))
    return c


def _avg_color(lg):
    px = [(r, g, b) for r, g, b, a in [lg.resize((40, 40)).getpixel((i % 40, i // 40)) for i in range(1600)] if a > 128]
    if not px:
        return GOLD
    c = tuple(sum(p[i] for p in px) // len(px) for i in range(3))
    if max(c) < 90:  # 검은·회색 로고면 은은한 흰빛
        return (200, 210, 230)
    return c


def _smooth(t: float) -> float:
    t = min(1.0, max(0.0, t))
    return t * t * (3 - 2 * t)


def place_photo(img, photo, credit: str, mood: str):
    """기사 속 인물의 실제 사진: 같은 사진을 흐리게 깔아 화면 전체를 채우고, 오른쪽에 선명한 얼굴을
    넓고 부드러운 녹임으로 얹는다 (중간에 툭 끊기는 경계 없음). 출처는 오른쪽 아래."""
    fx = None
    try:
        import cv2
        import numpy as np
        g = cv2.cvtColor(np.array(photo), cv2.COLOR_RGB2GRAY)
        cas = cv2.CascadeClassifier(os.path.join(HERE, "models", "haarcascade_frontalface_default.xml"))
        faces = cas.detectMultiScale(g, 1.1, 6, minSize=(int(photo.width * 0.06),) * 2)
        if len(faces):
            fx, fy, fw, fh = max(faces, key=lambda f: f[2] * f[3])
    except Exception:
        pass
    if fx is None:  # 얼굴을 못 찾으면 가운데 위쪽
        fw = fh = int(min(photo.size) * 0.35)
        fx, fy = (photo.width - fw) // 2, int(photo.height * 0.18)

    # (1) 바탕: 같은 사진을 화면 가득 → 크게 흐리고 어둡게 (색감만 남김)
    sc = max(W / photo.width, H / photo.height)
    full = photo.resize((int(photo.width * sc) + 1, int(photo.height * sc) + 1), Image.LANCZOS)
    cx = int((fx + fw / 2) * sc)
    x0 = max(0, min(full.width - W, cx - int(W * 0.72)))
    back = full.crop((x0, 0, x0 + W, H)).filter(ImageFilter.GaussianBlur(28))
    back = Image.blend(back, Image.new("RGB", (W, H), (6, 10, 24)), 0.55)
    img = Image.blend(img, back, 0.85)

    # (2) 선명한 인물: 얼굴이 위 38% 쯤, 얼굴 폭이 자르기 폭의 30% 쯤
    pw, ph = 1000, H
    cw = min(photo.width, int(fw / 0.30))
    ch = min(photo.height, int(cw * ph / pw))
    cw = int(ch * pw / ph)
    x0 = max(0, min(photo.width - cw, fx + fw // 2 - cw // 2))
    y0 = max(0, min(photo.height - ch, fy + fh // 2 - int(ch * 0.36)))
    crop = photo.crop((x0, y0, x0 + cw, y0 + ch)).resize((pw, ph), Image.LANCZOS)
    col = Image.new("L", (pw, 1))
    for x in range(pw):  # 왼쪽 45% 에 걸쳐 천천히 녹임
        col.putpixel((x, 0), int(255 * _smooth(x / (pw * 0.45))))
    img.paste(crop, (W - pw, 0), col.resize((pw, ph)))

    return img


def draw_credit(img, credit: str):
    d = ImageDraw.Draw(img)
    fc = font(500, 18)
    tw = d.textlength(credit, font=fc)
    d.text((W - tw - 18, H - 34), credit, font=fc, fill=(210, 210, 210), stroke_width=2, stroke_fill=(0, 0, 0))


def shade(img):
    """글자 자리 어둡게: 아래는 천천히 짙어지고, 왼쪽도 살짝. 딱 끊기는 선 없이."""
    v = Image.new("L", (1, H))
    for y in range(H):
        v.putpixel((0, y), int(235 * _smooth((y / H - 0.30) / 0.55)))
    h = Image.new("L", (W, 1))
    for x in range(W):
        h.putpixel((x, 0), int(150 * (1 - _smooth(x / (W * 0.62)))))
    from PIL import ImageChops
    m = ImageChops.lighter(v.resize((W, H)), h.resize((W, H)))
    return Image.composite(Image.new("RGB", (W, H), (0, 0, 0)), img, m)


def top_cluster(img, tag: str, ticker: str, mood: str, small_logo: bool = True):
    """왼쪽 위 묶음: 1줄 DooriNews + 분류 / 2줄 진짜 로고 + 큰 기호 + 방향 칩. 빈 곳 없이 자연스럽게."""
    d = ImageDraw.Draw(img)
    fp = font(800, 30)
    d.rounded_rectangle([40, 34, 40 + d.textlength("DooriNews", font=fp) + 64, 88], radius=12, fill=(0, 0, 0))
    d.ellipse([56, 49, 80, 73], fill=GREEN)
    d.text((92, 40), "DooriNews", font=fp, fill=WHITE)
    pill(d, 40 + d.textlength("DooriNews", font=fp) + 80, 36, tag.upper(), font(700, 28), GREEN, WHITE)
    if not ticker:
        return img
    x, y, s = 44, 116, 118
    tx = x
    if small_logo:  # 오른쪽에 큰 로고가 없을 때만 (사진 기사)
        logo = _logo(ticker) or _ticker_coin(ticker, s)
        lg = logo.resize((s, s), Image.LANCZOS)
        sh = Image.new("L", (W, H), 0)
        sh.paste(lg.getchannel("A"), (x + 6, y + 8))
        img.paste((0, 0, 0), (0, 0), sh.filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(v * 0.7)))
        img.paste(lg, (x, y), lg)
        tx = x + s + 26
    d = ImageDraw.Draw(img)
    ft = font("anton", 112)
    d.text((tx + 4, y - 8 + 6), ticker.upper(), font=ft, fill=(0, 0, 0))
    d.text((tx, y - 8), ticker.upper(), font=ft, fill=WHITE)
    tx += d.textlength(ticker.upper(), font=ft) + 26
    if mood in ("up", "down"):
        mc = MOOD_COL[mood]
        cy = y + s // 2
        d.rounded_rectangle([tx, cy - 40, tx + 80, cy + 40], radius=16, fill=mc)
        if mood == "up":
            d.polygon([(tx + 18, cy + 16), (tx + 62, cy + 16), (tx + 40, cy - 20)], fill=WHITE)
        else:
            d.polygon([(tx + 18, cy - 16), (tx + 62, cy - 16), (tx + 40, cy + 20)], fill=WHITE)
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


def compose(bg, title: str, tag: str, ticker: str, mood: str, date: str, person=None):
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

    if person is not None:
        img = place_person(img, person, ticker, mood)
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
    maxw = 860
    for size in (175, 160, 146, 132, 118, 104, 92):
        ft = font("anton", size)
        lines = wrap_title(d, title, ft, maxw)
        if len(lines) <= 3 and len(lines) * size * 1.12 <= 520:
            break
    lh = int(size * 1.12)
    y0 = 165 + (H - 130 - 165 - lh * len(lines)) // 2  # 띠와 DooriNews 사이 가운데
    d.rectangle([X - 30, y0 + 10, X - 22, y0 + lh * len(lines) - 14], fill=GOLD)
    box_col = {"up": (22, 150, 60), "down": (214, 32, 39)}.get(mood)  # 강조어 띠 색 (평이면 노란 글자만)
    for i, line in enumerate(lines):
        # 1) 강조 띠: 오름=초록, 내림=빨강 기울어진 띠 위에 흰 글자 (베트남 인기 썸네일 방식)
        if box_col:
            x = X
            for j, word in enumerate(line):
                for k, (text, hl) in enumerate(word):
                    seg = text + (" " if k == len(word) - 1 and j < len(line) - 1 else "")
                    tw = d.textlength(text, font=ft)
                    if hl:
                        cap = d.textbbox((0, 0), "H", font=ft)  # 대문자 높이에 맞춤
                        top, bot = y0 + i * lh + cap[1] - size * 0.07, y0 + i * lh + cap[3] + size * 0.07
                        sl = size * 0.12
                        d.polygon([(x - 16 + sl, top), (x + tw + 16 + sl, top), (x + tw + 16, bot), (x - 16, bot)], fill=box_col)
                    x += d.textlength(seg, font=ft)
        # 2) 글자
        x = X
        for j, word in enumerate(line):
            for k, (text, hl) in enumerate(word):
                if k == len(word) - 1 and j < len(line) - 1:
                    text += " "
                col = WHITE if (box_col or not hl) else (255, 214, 10)
                d.text((x + 6, y0 + i * lh + 8), text, font=ft, fill=(0, 0, 0))  # 그림자
                d.text((x, y0 + i * lh), text, font=ft, fill=col, stroke_width=max(4, size // 28), stroke_fill=(0, 0, 0))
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


POSE_FOR_MOOD = {"down": ["soc", "lo"], "up": ["vui", "soc"], "flat": ["nghi", "vui"]}


def pick_person(arg: str, mood: str, slug: str):
    """--person: none | auto | 파일 경로. auto 는 인물/<자세>.png 중 방향에 맞는 것 (없으면 인물 없이)."""
    if arg == "none":
        return None
    if arg != "auto":
        return Image.open(arg).convert("RGBA")
    folder = os.path.join(HERE, "인물")
    poses = [p for p in POSE_FOR_MOOD.get(mood, ["nghi"]) if os.path.exists(os.path.join(folder, f"{p}.png"))]
    if not poses:
        return None
    pose = poses[sum(map(ord, slug)) % len(poses)]  # 같은 방향이어도 기사마다 번갈아
    return Image.open(os.path.join(folder, f"{pose}.png")).convert("RGBA")


def place_person(img, person, ticker: str, mood: str):
    """오른쪽에 인물(배경 없는 PNG)을 세우고, 뒤에 빛 테두리, 어깨 옆에 작은 코인 배지."""
    ph = 860
    person = person.resize((round(person.width * ph / person.height), ph), Image.LANCZOS)
    px = min(W - person.width + 40, 1290 - person.width // 2)
    py = H - 12 - ph
    rim = Image.new("RGB", (W, H), MOOD_COL.get(mood, GOLD))
    a = Image.new("L", (W, H), 0)
    a.paste(person.getchannel("A"), (px, py))
    img = Image.composite(rim, img, a.filter(ImageFilter.GaussianBlur(22)).point(lambda v: min(255, int(v * 1.4))))
    if ticker:  # 작은 코인 배지
        d = ImageDraw.Draw(img)
        cx, cy, r = px - 30, 260, 105  # 인물 왼쪽 위 (제목과 안 겹치게)
        d.ellipse([cx - r + 6, cy - r + 10, cx + r + 6, cy + r + 10], fill=(90, 60, 8))
        for k in range(r, 0, -2):
            t = k / r
            d.ellipse([cx - k, cy - k - int((1 - t) * 20), cx + k, cy + k - int((1 - t) * 20)],
                      fill=(int(255 - 60 * t), int(222 - 75 * t), int(110 - 80 * t)))
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(255, 240, 170), width=5)
        f = font("anton", 72 if len(ticker) <= 3 else 52)
        tw = d.textlength(ticker, font=f)
        d.text((cx - tw / 2, cy - 52), ticker, font=f, fill=(255, 248, 215), stroke_width=2, stroke_fill=(120, 80, 10))
    img.paste(person, (px, py), person)
    return img


ARK_COLORS = [(255, 255, 255), (57, 230, 80), (255, 214, 10)]  # 1줄 흰색, 2줄 초록, 3줄 노랑 (도리아크 방식)


def compose_ark(bg, lines3, tag: str, ticker: str, mood: str, date: str, person=None, photo=None, logo_in_bg=False):
    """도리아크 채널식: 그림 위에 부드러운 어둠(아래·왼쪽), 왼쪽 위 로고·기호 묶음, 굵은 3줄 제목(흰·초록·노랑), 오른쪽 인물/마스코트."""
    img = bg.convert("RGB")
    side = person is not None or photo is not None  # 오른쪽에 사람이 서는가
    if photo is not None:
        img = place_photo(img, photo[0], photo[1], mood)
        person = None
    elif person is not None:
        img = place_person(img, person, ticker, mood)
    img = shade(img)
    if logo_in_bg and not side:  # 오른쪽 큰 진짜 로고 (어둠 위에 얹어 또렷하게)
        big_logo(img, ticker, 1290, 380, 440)
    img = top_cluster(img, tag, ticker, mood, small_logo=side or not logo_in_bg)
    d = ImageDraw.Draw(img)

    # 3줄 제목: 줄마다 따로 크기 맞춤 (최대 폭 안에서 가장 크게)
    maxw = 1000 if side else (1060 if logo_in_bg else 1480)  # 큰 로고가 있으면 그 자리 비움
    y = H - 60
    sizes = []
    for line in lines3:
        for size in (150, 138, 126, 116, 106, 96, 88, 80, 72):
            if d.textlength(line, font=font(800, size)) <= maxw:
                break
        sizes.append(size)
    common = min(sizes)  # 세 줄 크기를 비슷하게
    sizes = [min(s_, int(common * 1.15)) for s_ in sizes]
    heights = [int(s_ * 1.22) for s_ in sizes]
    y = H - 40 - sum(heights)
    for i, line in enumerate(lines3):
        ft = font(800, sizes[i])
        col = ARK_COLORS[i % 3]
        d.text((58 + 6, y + 8), line, font=ft, fill=(0, 0, 0), stroke_width=sizes[i] // 12, stroke_fill=(0, 0, 0))
        d.text((58, y), line, font=ft, fill=col, stroke_width=sizes[i] // 14, stroke_fill=(0, 0, 0))
        y += heights[i]
    if photo is not None and photo[1]:
        draw_credit(img, photo[1])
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
    ap.add_argument("--title", default="", help="v3 틀: 한 줄 제목, [강조]")
    ap.add_argument("--lines", default="", help="도리아크 틀(기본): '1줄|2줄|3줄' 흰·초록·노랑")
    ap.add_argument("--style", choices=["ark", "v3"], default="ark")
    ap.add_argument("--tag", default="TIN NÓNG")
    ap.add_argument("--ticker", default="")
    ap.add_argument("--mood", choices=["up", "down", "flat"], default="flat")
    ap.add_argument("--scene", default="")
    ap.add_argument("--date", default=datetime.date.today().strftime("%d.%m.%Y"))
    ap.add_argument("--no-gpt", action="store_true")
    ap.add_argument("--person", default="none", help="마스코트: none | auto (인물/<자세>.png) | PNG 경로")
    ap.add_argument("--person-name", default="", help="기사 속 실존 인물 영어 이름 (위키백과 표제어). 자유 이용 사진이 있으면 오른쪽에")
    ap.add_argument("--from-article", default="", help="원문 기사 주소: 그 기사의 대표 이미지(og:image)를 16:9로 잘라 출처만 달아 그대로 씀")
    ap.add_argument("--credit", default="", help="--from-article 이미지에 출처 글자를 넣고 싶을 때만 (기본: 안 넣음)")
    a = ap.parse_args()
    if a.from_article:
        sys.path.insert(0, HERE)
        from sources import article_image
        im = article_image(a.from_article)
        if im is None:
            print("원문 대표 이미지 없음")
            return 2
        sc = max(W / im.width, H / im.height)
        im = im.resize((int(im.width * sc) + 1, int(im.height * sc) + 1), Image.LANCZOS)
        x0, y0 = (im.width - W) // 2, (im.height - H) // 2
        im = im.crop((x0, y0, x0 + W, y0 + H))
        if a.credit:  # 발행인 지시(2026-12-06): 기본은 출처 글자 없이
            draw_credit(im, "Ảnh: " + a.credit)
        print("원문 이미지: " + save(im, a.slug))
        return 0

    person = pick_person(a.person, a.mood, a.slug)
    photo = None
    if a.person_name:
        sys.path.insert(0, HERE)
        from sources import person_photo
        photo = person_photo(a.person_name)  # (사진, 출처) 또는 None → 없으면 코인 로고로
    bg, code, logo_in_bg = None, 3, False
    if a.scene and not a.no_gpt:
        bg = gpt_background(a.scene)
        code = 0 if bg is not None else 3
    if bg is None:
        bg = default_background(a.ticker, a.mood, person is not None or photo is not None)
        logo_in_bg = bool(a.ticker) and person is None and photo is None
    try:
        print(("GPT 배경: " if code == 0 else "기본 배경: ") + save(compose_ark(bg, [x.strip().upper() for x in a.lines.split("|") if x.strip()][:3], a.tag, a.ticker, a.mood, a.date, person, photo, logo_in_bg)
               if a.style == "ark" else compose(bg, a.title, a.tag, a.ticker, a.mood, a.date, person), a.slug))
        return code
    except Exception as e:
        print(f"썸네일 실패: {e}")
        return 2


if __name__ == "__main__":
    raise SystemExit("중단된 도구입니다 (2026-12-18). 기사 이미지는 운영/포토데스크/cover.py 하나로만 만듭니다.")
    sys.exit(main())
