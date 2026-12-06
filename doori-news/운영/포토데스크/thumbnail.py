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

    if not ticker or person:  # 코인 기사가 아니거나 인물이 오른쪽에 서면 큰 코인은 빼고(작은 코인 배지는 compose 에서)
        return img
    # 큰 코인: 진짜 로고(코인게코)가 있으면 로고 메달, 없으면 금빛 코인에 기호
    cx, cy, r = 1260, 320, 215  # 제목(아래)과 안 겹치게 위쪽
    logo_medal(img, ticker, cx, cy, r)
    d = ImageDraw.Draw(img)
    if mood == "down":  # 빨간 하락 화살표
        d.polygon([(1490, 420), (1580, 420), (1535, 540)], fill=MOOD_COL["down"])
        d.rectangle([1518, 320, 1552, 425], fill=MOOD_COL["down"])
    elif mood == "up":
        d.polygon([(1490, 260), (1580, 260), (1535, 140)], fill=MOOD_COL["up"])
        d.rectangle([1518, 255, 1552, 360], fill=MOOD_COL["up"])
    return img


def logo_medal(img, ticker: str, cx: int, cy: int, r: int):
    """빛나는 메달 위에 진짜 코인 로고. 로고를 못 받으면 금빛 코인에 기호 글자."""
    try:
        from sources import coin_logo
        logo = coin_logo(ticker)
    except Exception:
        logo = None
    glow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(glow).ellipse([cx - r - 90, cy - r - 90, cx + r + 90, cy + r + 90], fill=200)
    img.paste((150, 110, 20), (0, 0), glow.filter(ImageFilter.GaussianBlur(70)))
    d = ImageDraw.Draw(img)
    d.ellipse([cx - r + 12, cy - r + 20, cx + r + 12, cy + r + 20], fill=(70, 48, 6))  # 두께
    for k in range(r, 0, -2):  # 금빛 테두리 → 안쪽은 진한 남색 유리
        t = k / r
        if t > 0.86:
            col = (int(255 - 40 * (1 - t) * 6), int(220 - 50 * (1 - t) * 6), int(110 - 60 * (1 - t) * 6))
        else:
            col = (int(14 + 30 * t), int(22 + 34 * t), int(48 + 60 * t))
        d.ellipse([cx - k, cy - k, cx + k, cy + k], fill=col)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(255, 240, 170), width=6)
    # 유리 반사
    hl = Image.new("L", (W, H), 0)
    ImageDraw.Draw(hl).ellipse([cx - r * 0.7, cy - r * 0.8, cx + r * 0.5, cy - r * 0.1], fill=60)
    img.paste((255, 255, 255), (0, 0), hl.filter(ImageFilter.GaussianBlur(30)))
    if logo is not None:
        size = int(r * 1.25)
        lg = logo.resize((size, size), Image.LANCZOS)
        shadow = Image.new("L", (W, H), 0)
        shadow.paste(lg.getchannel("A"), (cx - size // 2 + 8, cy - size // 2 + 10))
        img.paste((0, 0, 0), (0, 0), shadow.filter(ImageFilter.GaussianBlur(8)))
        img.paste(lg, (cx - size // 2, cy - size // 2), lg)
    else:
        f = font("anton", int(r * 0.68) if len(ticker) <= 3 else int(r * 0.48))
        tw = d.textlength(ticker, font=f)
        d.text((cx - tw / 2, cy - r * 0.5), ticker, font=f, fill=(255, 220, 90), stroke_width=4, stroke_fill=(60, 40, 5))


def place_photo(img, photo, credit: str, mood: str):
    """기사 속 인물의 실제 사진을 오른쪽에: 얼굴 찾아 세로로 자르고, 왼쪽·아래를 어둠으로 녹임, 출처 표시."""
    pw, ph = 760, H
    fx, fy, fw, fh = None, None, None, None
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
    # 얼굴이 세로 자르기의 위 35% 쯤, 얼굴 폭이 자르기 폭의 40% 쯤
    cw = min(photo.width, int(fw / 0.40))
    ch = min(photo.height, int(cw * ph / pw))
    cw = int(ch * pw / ph)
    x0 = max(0, min(photo.width - cw, fx + fw // 2 - cw // 2))
    y0 = max(0, min(photo.height - ch, fy + fh // 2 - int(ch * 0.33)))
    crop = photo.crop((x0, y0, x0 + cw, y0 + ch)).resize((pw, ph), Image.LANCZOS)
    mask = Image.new("L", (pw, ph), 255)
    md = ImageDraw.Draw(mask)
    for x in range(260):  # 왼쪽 녹임
        md.line([(x, 0), (x, ph)], fill=int(255 * (x / 260) ** 1.6))
    m2 = Image.new("L", (pw, ph), 255)
    m2d = ImageDraw.Draw(m2)
    for y in range(ph - 260, ph):  # 아래 녹임
        m2d.line([(0, y), (pw, y)], fill=int(255 * ((ph - y) / 260) ** 1.2))
    from PIL import ImageChops
    mask = ImageChops.multiply(mask, m2)
    img.paste(crop, (W - pw, 0), mask)
    # 방향 색 빛줄 (사진 왼쪽 가장자리)
    d = ImageDraw.Draw(img)
    if credit:
        fc = font(500, 18)
        tw = d.textlength(credit, font=fc)
        d.text((W - tw - 18, H - 34), credit, font=fc, fill=(220, 220, 220), stroke_width=2, stroke_fill=(0, 0, 0))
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


def compose_ark(bg, lines3, tag: str, ticker: str, mood: str, date: str, person=None, photo=None):
    """도리아크 채널식: 위는 그림, 아래 절반은 검정, 굵은 3줄 제목(흰·초록·노랑), 오른쪽 인물/마스코트."""
    img = bg.convert("RGB")
    # 아래쪽 검정 그라데이션 (글자 자리)
    g = Image.new("L", (1, H))
    for y in range(H):
        g.putpixel((0, y), int(255 * min(1.0, max(0.0, (y / H - 0.28) / 0.30)) ** 0.9))
    img = Image.composite(Image.new("RGB", (W, H), (0, 0, 0)), img, g.resize((W, H)))
    if photo is not None:
        img = place_photo(img, photo[0], photo[1], mood)
        if ticker:  # 인물 사진 왼쪽 위에 작은 로고 메달
            logo_medal(img, ticker, 880, 250, 110)
        person = None
    elif person is not None:
        img = place_person(img, person, ticker, mood)
    d = ImageDraw.Draw(img)

    # 왼쪽 위: DooriNews 표시 + 분류 띠
    fp = font(800, 30)
    d.rounded_rectangle([40, 34, 40 + d.textlength("DooriNews", font=fp) + 64, 88], radius=12, fill=(0, 0, 0))
    d.ellipse([56, 49, 80, 73], fill=GREEN)
    d.text((92, 40), "DooriNews", font=fp, fill=WHITE)
    tx = 40 + d.textlength("DooriNews", font=fp) + 80
    pill(d, tx, 36, tag.upper(), font(700, 28), GREEN, WHITE)

    # 3줄 제목: 줄마다 따로 크기 맞춤 (최대 폭 안에서 가장 크게)
    maxw = 1000 if (person is not None or photo is not None) else 1480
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
    a = ap.parse_args()

    person = pick_person(a.person, a.mood, a.slug)
    photo = None
    if a.person_name:
        sys.path.insert(0, HERE)
        from sources import person_photo
        photo = person_photo(a.person_name)  # (사진, 출처) 또는 None → 없으면 코인 로고로
    bg, code = None, 3
    if a.scene and not a.no_gpt:
        bg = gpt_background(a.scene)
        code = 0 if bg is not None else 3
    if bg is None:
        bg = default_background(a.ticker, a.mood, person is not None or photo is not None)
    try:
        print(("GPT 배경: " if code == 0 else "기본 배경: ") + save(compose_ark(bg, [x.strip().upper() for x in a.lines.split("|") if x.strip()][:3], a.tag, a.ticker, a.mood, a.date, person, photo)
               if a.style == "ark" else compose(bg, a.title, a.tag, a.ticker, a.mood, a.date, person), a.slug))
        return code
    except Exception as e:
        print(f"썸네일 실패: {e}")
        return 2


if __name__ == "__main__":
    sys.exit(main())
