"""도리 뉴스 썸네일 만들기 — OpenAI 이미지 API (GPT 이미지).

사용법:  python3 doori-news/운영/thumbnail.py <slug> "<장면 설명(영어)>"
결과:    doori-news/public/thumbs/<slug>.jpg  (16:9, 300KB 이하)  → 기사에 image: "/thumbs/<slug>.jpg"
끝 코드: 0 = 만듦, 2 = 키 없음·실패 (썸네일 없이 발행하고 기록.md 에 "썸네일 대기")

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


def main() -> int:
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    slug, scene = sys.argv[1], sys.argv[2]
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

    raw = base64.b64decode(data["data"][0]["b64_json"])
    from PIL import Image

    img = Image.open(io.BytesIO(raw)).convert("RGB")
    out = os.path.join(ROOT, "public", "thumbs", f"{slug}.jpg")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    for q in (85, 78, 70, 62, 55):
        buf = io.BytesIO()
        img.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
        if buf.tell() <= 300_000:
            break
    with open(out, "wb") as f:
        f.write(buf.getvalue())
    print(f"썸네일 만듦: {out} ({buf.tell() // 1024}KB) → image: \"/thumbs/{slug}.jpg\"")
    return 0


if __name__ == "__main__":
    sys.exit(main())
