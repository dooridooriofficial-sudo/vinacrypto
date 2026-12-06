"""도리 뉴스 썸네일 만들기 — OpenAI 이미지 API (GPT 이미지).

사용법:  python3 doori-news/운영/thumbnail.py <slug> "<장면 설명(영어)>" [코인 기호] [up|down|flat]
         예) thumbnail.py xrp-0-775 "a cracked gold coin on a red chart" XRP down
결과:    doori-news/public/thumbs/<slug>.jpg  (16:9, 300KB 이하)  → 기사에 image: "/thumbs/<slug>.jpg"
순서:    1) GPT 이미지 (OpenAI API)  2) 실패하면 도리 뉴스 기본 카드(코인 기호·차트 방향)를 직접 그린다.
끝 코드: 0 = GPT 이미지, 3 = 기본 카드로 만듦 (기록.md 에 "썸네일: 기본 카드"), 2 = 둘 다 실패

API 키는 코드·파일·채팅에 적지 않는다. 클라우드 환경의 네트워크 비밀(api.openai.com)로 저장돼 있으면
프록시가 요청에 키를 넣어 준다. 그래서 여기서는 자리만 채우는 값을 보낸다.
모델은 OPENAI_IMAGE_MODEL 환경 변수로 바꿀 수 있다 (기본 gpt-image-1).
"""
import base64
import io
import json
import os
import sys
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # doori-news/
STYLE = (
    "Premium editorial thumbnail for a crypto news article, 16:9.\n"
    "Scene: {scene}.\n"
    "Style: cinematic lighting, deep black and navy background, gold and emerald green (#2f9e44) accents, "
    "high-end 3D render, glossy metal and glass reflections, shallow depth of field.\n"
    "Composition: main subject on the left third, clean negative space on the right.\n"
    "No text, no letters, no numbers, no real people's faces, no real company logos."
)


FONT_DIR = "/usr/share/fonts/truetype/dejavu/"


def font(size: int, bold: bool = True):
    from PIL import ImageFont

    for name in (("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"), "DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(FONT_DIR + name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def fallback_card(ticker: str, mood: str):
    """GPT 이미지를 못 받을 때: 남색·검정 바탕, 금빛 코인, 차트 빛줄기, DooriNews 표시."""
    import math
    import random
    from PIL import Image, ImageDraw, ImageFilter

    W, H = 1600, 900
    rnd = random.Random(ticker + mood)
    img = Image.new("RGB", (W, H))
    d = ImageDraw.Draw(img)
    for y in range(H):  # 세로 그라데이션 남색 → 검정
        t = y / H
        d.line([(0, y), (W, y)], fill=(int(14 * (1 - t) + 4 * t), int(22 * (1 - t) + 6 * t), int(48 * (1 - t) + 12 * t)))

    line_col = {"up": (47, 158, 68), "down": (214, 48, 49)}.get(mood, (212, 175, 55))
    # 차트 빛줄기 (오른쪽 → 화면 전체)
    pts, y = [], H * (0.72 if mood == "up" else 0.3 if mood == "down" else 0.5)
    for i in range(0, 21):
        x = 380 + i * 62
        drift = {"up": -22, "down": 22}.get(mood, 0)
        if mood == "down" and i > 14:
            drift = 2  # 바닥에서 평평해짐
        y = max(80, min(H - 80, y + drift + rnd.uniform(-28, 28)))
        pts.append((x, y))
    glow = Image.new("RGB", (W, H))
    gd = ImageDraw.Draw(glow)
    gd.line(pts, fill=line_col, width=22, joint="curve")
    glow = glow.filter(ImageFilter.GaussianBlur(26))
    img = Image.composite(glow, img, glow.convert("L").point(lambda v: min(255, v * 2)))
    d = ImageDraw.Draw(img)
    d.line(pts, fill=tuple(min(255, c + 60) for c in line_col), width=5, joint="curve")
    for gx in range(0, W, 100):  # 옅은 격자
        d.line([(gx, 0), (gx, H)], fill=(30, 40, 70), width=1)

    # 금빛 코인 (왼쪽 3분의 1)
    cx, cy, r = 430, 450, 250
    halo = Image.new("L", (W, H), 0)
    ImageDraw.Draw(halo).ellipse([cx - r - 70, cy - r - 70, cx + r + 70, cy + r + 70], fill=150)
    halo = halo.filter(ImageFilter.GaussianBlur(60))
    img.paste((120, 90, 20), (0, 0), halo)
    d = ImageDraw.Draw(img)
    for k in range(r, 0, -2):  # 금속 느낌 방사형 그라데이션
        t = k / r
        col = (int(255 - 70 * t), int(214 - 80 * t), int(90 - 60 * t))
        off = int((1 - t) * 40)
        d.ellipse([cx - k - off // 2, cy - k - off, cx + k - off // 2, cy + k - off], fill=col)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(255, 236, 160), width=8)
    d.ellipse([cx - r + 34, cy - r + 34, cx + r - 34, cy + r - 34], outline=(150, 110, 30), width=5)
    f = font(150 if len(ticker) <= 3 else 110)
    tw = d.textlength(ticker, font=f)
    d.text((cx - tw / 2 + 4, cy - 82), ticker, font=f, fill=(110, 78, 10))
    d.text((cx - tw / 2, cy - 86), ticker, font=f, fill=(255, 245, 205))
    if mood == "down":  # 금 간 코인
        crack = [(cx + 40, cy - r + 10), (cx + 5, cy - 90), (cx + 45, cy - 30), (cx - 10, cy + 60), (cx + 20, cy + 140)]
        d.line(crack, fill=(60, 30, 5), width=6)

    # 도리 뉴스 표시
    d.rectangle([W - 330, H - 92, W - 40, H - 40], fill=(47, 158, 68))
    d.text((W - 312, H - 86), "DooriNews", font=font(38), fill=(255, 255, 255))
    return img


def save(img, slug: str) -> str:
    out = os.path.join(ROOT, "public", "thumbs", f"{slug}.jpg")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    for q in (85, 78, 70, 62, 55):
        buf = io.BytesIO()
        img.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
        if buf.tell() <= 300_000:
            break
    with open(out, "wb") as f:
        f.write(buf.getvalue())
    return f"{out} ({buf.tell() // 1024}KB) → image: \"/thumbs/{slug}.jpg\""


def main() -> int:
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    slug, scene = sys.argv[1], sys.argv[2]
    ticker = (sys.argv[3] if len(sys.argv) > 3 else "₿").upper()[:5]
    mood = sys.argv[4] if len(sys.argv) > 4 else "flat"
    if "--fallback-only" not in sys.argv:
        code = gpt_image(slug, scene)
        if code == 0:
            return 0
    try:
        print("기본 카드: " + save(fallback_card(ticker, mood), slug))
        return 3
    except Exception as e:
        print(f"기본 카드도 실패: {e}")
        return 2


def gpt_image(slug: str, scene: str) -> int:
    body = {
        "model": os.environ.get("OPENAI_IMAGE_MODEL", "gpt-image-1"),
        "prompt": STYLE.format(scene=scene),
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
    except urllib.error.HTTPError as e:
        print(f"썸네일 실패: HTTP {e.code} {e.read()[:300].decode(errors='replace')}")
        return 2
    except Exception as e:  # 네트워크 막힘 등
        print(f"썸네일 실패: {e}")
        return 2

    from PIL import Image

    raw = base64.b64decode(data["data"][0]["b64_json"])
    print("GPT 이미지: " + save(Image.open(io.BytesIO(raw)).convert("RGB"), slug))
    return 0


if __name__ == "__main__":
    sys.exit(main())
