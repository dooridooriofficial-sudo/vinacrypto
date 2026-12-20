#!/usr/bin/env python3
"""도리 뉴스 기사 이미지 — 유일한 제작 도구 (2026-12-18 통일).

배경은 원본 밝기 그대로 선명하게, 코인 로고는 그림의 빈자리에 작게. 글자는 넣지 않는다.
  python3 운영/포토데스크/cover.py --list                         최근에 안 쓴 배경 보기
  python3 운영/포토데스크/cover.py <slug> --event <사건이름> --art <배경> --logo xrp --maker 포토데스크
같은 사건의 다른 언어 기사는 --event 와 --art 를 같게 준다.
제작 기록을 운영/검문소/검수/<slug>.json 에 남긴다. 이미지를 다시 만들면 이전 검수는 지워진다.
"""
import argparse, json, os
import cv2
import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
ART, LOGO = os.path.join(HERE, "아트"), os.path.join(HERE, "로고")
REC = os.path.join(ROOT, "운영", "검문소", "검수")
W, H = 1600, 900
LOGOS = {"shib": "shib-1200.png", "xlm": "xlm-white-1200.png", "xrp": "xrp-white-1200.png", "btc": "btc-1200.png",
         "eth": "eth-1200.png", "bnb": "bnb-1200.png", "trx": "trx-1200.png"}
# 로고 중심(가로, 세로 비율)과 지름. 기본은 왼쪽 빈자리, 주인공이 왼쪽·가운데인 배경만 따로.
SPOT = {"ja-th-1": (0.50, 0.24, 230), "l8-1": (0.83, 0.25, 230), "OsLDe3Y4B_Q-2": (0.20, 0.45, 280),
        "ja-tax-2": (0.15, 0.76, 230), "ja-zX-3": (0.16, 0.80, 220), "ja-zX-1": (0.40, 0.24, 230), "ja-ty-1": (0.38, 0.24, 230),
        "ja-tax-3": (0.17, 0.72, 250), "vi-sNZgkC8QBGI": (0.20, 0.72, 270), "ja-mm-1": (0.18, 0.74, 260)}


def render(art, logo, out):
    img = cv2.imdecode(np.fromfile(os.path.join(ART, art + ".jpg"), np.uint8), cv2.IMREAD_COLOR)
    img = cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA)
    lut = np.clip(255 * (np.arange(256) / 255.0) ** 0.88, 0, 255).astype(np.uint8)  # 어두운 곳만 살짝 밝게
    base = Image.fromarray(cv2.cvtColor(cv2.LUT(img, lut), cv2.COLOR_BGR2RGB)).convert("RGBA")
    if logo:
        x, y, d = SPOT.get(art, (0.20, 0.50, 300))
        em = Image.open(os.path.join(LOGO, LOGOS[logo])).convert("RGBA").resize((d, d), Image.LANCZOS)
        pos = (int(W * x - d / 2), int(H * y - d / 2))
        pad = 60
        sh = Image.new("RGBA", (d + 2 * pad, d + 2 * pad), (0, 0, 0, 0))
        a = Image.new("L", sh.size, 0)
        a.paste(em.getchannel("A").point(lambda v: int(v * 0.75)), (pad, pad))
        sh.putalpha(a.filter(ImageFilter.GaussianBlur(20)))
        base.alpha_composite(sh, (max(0, pos[0] - pad), max(0, pos[1] - pad + 8)))
        base.alpha_composite(em, pos)
    base.convert("RGB").save(out, "JPEG", quality=90, subsampling=0, progressive=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug", nargs="?")
    ap.add_argument("--event"); ap.add_argument("--art"); ap.add_argument("--logo", choices=sorted(LOGOS))
    ap.add_argument("--maker", default="포토데스크"); ap.add_argument("--list", action="store_true")
    ap.add_argument("--sample", help="기사에 넣지 않고 이 경로에 시안만 저장")
    a = ap.parse_args()
    arts = sorted(f[:-4] for f in os.listdir(ART) if f.endswith(".jpg"))
    if a.list:
        base = json.load(open(os.path.join(ROOT, "운영", "검문소", "기준선.json"), encoding="utf8"))["recentArt"]
        rec = [json.load(open(os.path.join(REC, f), encoding="utf8")) for f in os.listdir(REC) if f.endswith(".json")]
        rec.sort(key=lambda r: r.get("made", ""), reverse=True)
        used = list(dict.fromkeys((r["event"], r["art"]) for r in rec))
        used = ([x[1] for x in used] + base)[:12]
        print("쓸 수 있는 배경:", ", ".join(x for x in arts if x not in used))
        return
    if a.art not in arts:
        ap.error("--art 는 --list 에 나온 이름")
    if a.sample:
        return render(a.art, a.logo, a.sample)
    if not (a.slug and a.event):
        ap.error("slug 와 --event 필요")
    out = os.path.join(ROOT, "public", "thumbs", a.slug + ".jpg")
    render(a.art, a.logo, out)
    from datetime import datetime, timezone
    with open(os.path.join(REC, a.slug + ".json"), "w", encoding="utf8") as f:
        json.dump({"event": a.event, "art": a.art, "logo": a.logo, "maker": a.maker,
                   "made": datetime.now(timezone.utc).isoformat()}, f, ensure_ascii=False, indent=2)
    print("저장:", out, "— 다음: 다른 실행이 이미지와 본문을 보고 gate.mjs review")


if __name__ == "__main__":
    main()
