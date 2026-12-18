#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""도리뉴스 '고급 사양' 기사 썸네일 — 에디토리얼 조명 + 선명한 코인 엠블럼 (2026-12-15 도리님 지시).

도리님: "기사 썸네일도 그 고급 사양(깊이감 있는 에디토리얼 조명·고해상도·세련된 구도)으로 뽑고,
        기사에 맞게 감각적으로 코인 로고를 넣되 로고 퀄리티가 떨어지지 않게 선명한 고화질 로고로."

기존 editorial-thumbs.py (글자 없는 아트만) 를 대체하지 않고, **주력 코인 새 기사**에 쓰는 상위 규격이다.

무엇이 다른가
  · 1600×900 JPEG q88 4:4:4 (editorial-thumbs 는 1280×720 q85) — 고해상도
  · 배경 아트를 스튜디오 조명처럼 등급(grading)한다: 어둡게 + 브랜드 색 컬러 그레이드 + 비네트 + 필름 그레인
  · 코인 로고를 **SVG 원본 → 1200px 렌더** 로 넣는다(250px PNG 확대 금지). 로고 뒤 브랜드 색 백라이트,
    바닥 그림자, 테두리 림라이트, 아래 잔상(reflection)으로 깊이를 준다
  · 글자 박스는 넣지 않는다 — 카드가 이미 제목을 크게 보여 준다(2026-12-14 결정 그대로)

쓰는 법
  cd doori-news && python3 운영/포토데스크/premium-thumbs.py --slug <기사 slug> [--logo shib|xlm|xrp|btc|...]
  기본 logo 는 기사 slug 로 자동 판별. 결과: public/thumbs/<slug>.jpg

로고 자산
  로고/svg/*.svg  — 원본 벡터(cryptologos.cc, 브랜드 공식 마크 계열)
  로고/<코인>-1200.png — 위 SVG 를 sharp 로 1200px 렌더한 것. 새 코인은 이 두 단계만 하면 된다.
"""

import argparse
import math
import os
import re
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))          # doori-news/
ART_DIR = os.path.join(HERE, "아트")
LOGO_DIR = os.path.join(HERE, "로고")
SVG_DIR = os.path.join(LOGO_DIR, "svg")
THUMB_DIR = os.path.join(ROOT, "public", "thumbs")
NEWS_TS = os.path.join(ROOT, "lib", "news.ts")

W, H = 1600, 900

# 코인별 브랜드 색 (백라이트·컬러 그레이드용) + 로고 파일 + 로고 색 처리
COINS = {
    "shib": {"file": "shib-1200.png", "tint": (255, 138, 30), "recolor": None},
    "xlm": {"file": "xlm-white-1200.png", "tint": (140, 96, 255), "recolor": None},
    "xrp": {"file": "xrp-white-1200.png", "tint": (40, 170, 220), "recolor": None},
    "btc": {"file": "btc-1200.png", "tint": (247, 147, 26), "recolor": None},
    "eth": {"file": "eth-1200.png", "tint": (120, 140, 255), "recolor": None},
    "bnb": {"file": "bnb-1200.png", "tint": (240, 185, 11), "recolor": None},
    "trx": {"file": "trx-1200.png", "tint": (230, 60, 60), "recolor": None},
}

# 기사별 구도. emblem = (중심 x 비율, 중심 y 비율, 지름 px)
LAYOUTS = {
    # SHIB · 시바리움 인프라: 금빛 시바 동상 아트(좌) + SHIB 엠블럼(우)
    "default_shib": {"art": "ja-zX-3", "emblem": (0.745, 0.455, 470), "grade": 0.62},
    # XLM · 스텔라 결제/기관: 야금빛 결제 아트(좌) + 흰 XLM 마크(우)
    "default_xlm": {"art": "ja-mm-1", "emblem": (0.745, 0.455, 470), "grade": 0.60},
    # BTC · 기업 재무/기관 매수: 기업 타워 + 금화 바닥 아트(좌) + BTC 엠블럼(우)
    "default_btc": {"art": "l8-1", "emblem": (0.745, 0.455, 470), "grade": 0.60},
    # BTC · 손실 물량 11년 최고 + 매크로 충격: 노을 진 수면 위에 무너진 금괴(하락) 아트 + BTC 엠블럼(우)
    "btc_loss": {"art": "vi-sNZgkC8QBGI", "emblem": (0.745, 0.455, 470), "grade": 0.60},
    # BTC · 15년 휴면 코인 사상 최대 이동 + 양자 보안 이전: 양자 회로에 균열 간 금화 아트(우) + BTC 엠블럼(좌)
    "btc_dormant": {"art": "1-quantum", "emblem": (0.230, 0.447, 455), "grade": 0.45},
    # XRP · 미 상원 조사·백악관 연회장 기부 소명: 금빛 인장과 문서 아트(좌) + XRP 엠블럼(우)
    "xrp_senate": {"art": "ja-mm-2", "emblem": (0.745, 0.455, 470), "grade": 0.60},
    # C53 (2026-12-16) — Franklin Templeton 스테이블코인 준비금 MMF(XRPL·Stellar): 금고 아트 + 흰 XLM(주력, 우)·XRP(보조, 좌) 두 엠블럼
    "xrp_xlm_ft_reserve": {"art": "ja-mm-1", "grade": 0.55,
        "emblems": [("xlm", (0.755, 0.455, 430)), ("xrp", (0.30, 0.60, 250))]},
    # C54 (2026-12-16) — Grayscale 양자 준비도 비교 차트: 양자 회로·균열 금화 아트 + XRP(주력, 좌상)·BTC(보조, 하단 중앙) 두 엠블럼
    "xrp_btc_quantum": {"art": "1-quantum", "grade": 0.58,
        "emblems": [("xrp", (0.245, 0.435, 400)), ("btc", (0.465, 0.765, 200))]},
    # C55 (2026-12-16) — OpenAI Codex·칭화대 ECDLP 논문: AI 두뇌 아트(좌) + BTC 엠블럼(우)
    "btc_ai_ecdlp": {"art": "tyKBM7mp9a8-1", "emblem": (0.745, 0.455, 470), "grade": 0.60},
    # C56 (2026-12-17) — Fintertech XRP 담보 엔화 대출(일본): 금고 문·금화 아트(좌) + XRP 엠블럼(우)
    "xrp_ja_collateral": {"art": "ja-mm-3", "emblem": (0.760, 0.440, 460), "grade": 0.55},
}

# 기사 slug 별 구도 고정
SLUGS = {
    "shibarium-shib-io-shibariumscan-cloudflare-outage-chain-healthy":
        {"coin": "shib", "layout": "default_shib"},
    "shibarium-website-explorer-down-cloudflare-dev-says-chain-fine-ja":
        {"coin": "shib", "layout": "default_shib"},
    "shibarium-wangzhan-liulanqi-cloudflare-guzhang-lian-shang-zhengchang-zh-tw":
        {"coin": "shib", "layout": "default_shib"},
    "stellar-stablecoin-ky-luc-572-trieu-usd-usdc-pyusd":
        {"coin": "xlm", "layout": "default_xlm"},
    "stellar-stablecoin-record-572-million-usdc-pyusd-ja":
        {"coin": "xlm", "layout": "default_xlm"},
    "stellar-wendingbi-chuang-572-million-meiyuan-jilu-zh-tw":
        {"coin": "xlm", "layout": "default_xlm"},
    # C46 (2026-12-16) — Strategy STRC 과잉 발행 공식 인정: 기업 타워 아트 + BTC 엠블럼
    "strategy-thua-nhan-phat-hanh-qua-muc-strc-uu-dai-mua-bitcoin":
        {"coin": "btc", "layout": "default_btc"},
    "strategy-strc-overissue-admission-bitcoin-buying-ja":
        {"coin": "btc", "layout": "default_btc"},
    "strategy-chengren-strc-youxian-gu-guoliang-faxing-zh-tw":
        {"coin": "btc", "layout": "default_btc"},
    # C46 — BTC 손실 보유 60.7%·11년 최고 + 미국 11월 근원 PPI 충격: 자금 유출 아트 + BTC 엠블럼
    "bitcoin-lo-thuc-hien-607-nhat-11-nam-ppi-thang-11":
        {"coin": "btc", "layout": "btc_loss"},
    "bitcoin-loss-supply-607-11-year-high-ppi-ja":
        {"coin": "btc", "layout": "btc_loss"},
    "bitcoin-kuisun-chicang-607-11-nian-xingao-ppi-zh-tw":
        {"coin": "btc", "layout": "btc_loss"},
    # C48 (2026-12-16) — 15년 이상 휴면 BTC 30일 23,100 BTC 사상 최대 이동: 양자 회로 아트 + BTC 엠블럼
    "23100-bitcoin-ngu-15-nam-di-chuyen-ky-luc-30-ngay-galaxy":
        {"coin": "btc", "layout": "btc_dormant"},
    "23100-btc-15nen-kyuumin-30nichi-idou-galaxy-ja":
        {"coin": "btc", "layout": "btc_dormant"},
    "23100-btc-15nian-chenshui-30tian-yidong-galaxy-zh-tw":
        {"coin": "btc", "layout": "btc_dormant"},
    # C51 (2026-12-16) — Ripple CEO 상원 조사(백악관 연회장 기부 소명): 인장·문서 아트 + XRP 엠블럼
    "ceo-ripple-brad-garlinghouse-bi-thuong-vien-my-dieu-tra-khoan-5-trieu-usd":
        {"coin": "xrp", "layout": "xrp_senate"},
    "ripple-ceo-garlinghouse-us-jouiin-chousa-500man-dollar-kifu-ja":
        {"coin": "xrp", "layout": "xrp_senate"},
    "ripple-zhixingzhang-garlinghouse-mei-senyuan-diaocha-500wan-juanzhu-zh-tw":
        {"coin": "xrp", "layout": "xrp_senate"},
    # C53 (2026-12-16) — Franklin Templeton, XRPL·Stellar 지원 스테이블코인 준비금 MMF: 금고 아트 + XLM·XRP 두 엠블럼
    "franklin-templeton-lap-quy-du-tru-stablecoin-xrp-ledger-stellar":
        {"coin": "xlm", "layout": "xrp_xlm_ft_reserve"},
    "franklin-templeton-stablecoin-junbi-mmf-sec-todoke-xrp-ledger-stellar-ja":
        {"coin": "xlm", "layout": "xrp_xlm_ft_reserve"},
    "franklin-templeton-stablecoin-zhunbeijin-huobi-shichang-jijin-sec-xrp-ledger-stellar-zh-tw":
        {"coin": "xlm", "layout": "xrp_xlm_ft_reserve"},
    # C54 (2026-12-16) — Grayscale 양자 준비도 비교 차트: XRP 주력·BTC 보조 두 엠블럼
    "grayscale-bang-xep-hang-san-sang-luong-tu-xrp-ledger-2027-bitcoin-de-xuat":
        {"coin": "xrp", "layout": "xrp_btc_quantum"},
    "grayscale-ryoushi-taisaku-hikaku-chart-xrp-ledger-2027-bitcoin-teian-ja":
        {"coin": "xrp", "layout": "xrp_btc_quantum"},
    "grayscale-kangliangzi-zhunbeidu-tubiao-xrp-ledger-2027-bitcoin-tian-zh-tw":
        {"coin": "xrp", "layout": "xrp_btc_quantum"},
    # C55 (2026-12-16) — OpenAI Codex·칭화대 ECDLP 논문: AI 두뇌 아트 + BTC 엠블럼
    "codex-openai-tham-gia-viet-nghien-cuu-tien-bo-ly-thuyet-pha-mat-ma-duong-cong-elliptic-bitcoin":
        {"coin": "btc", "layout": "btc_ai_ecdlp"},
    "openai-codex-bunsho-sanka-bitcoin-daenkyokusen-angou-riron-shinten-256bit-ken-mada-genjitsuteki-de-nai-ja":
        {"coin": "btc", "layout": "btc_ai_ecdlp"},
    "codex-openai-canyu-zhuanxie-lunwen-bitcoin-tuoyuan-quxian-mima-lilun-tupo-256wei-jinyao-reng-buqieshiji-zh-tw":
        {"coin": "btc", "layout": "btc_ai_ecdlp"},
    # C56 (2026-12-17) — Fintertech XRP 담보 엔화 대출(일본): 금고 아트 + XRP 엠블럼
    "fintertech-nhan-xrp-lam-the-chap-vay-yen-nhat-toi-500-trieu-yen":
        {"coin": "xrp", "layout": "xrp_ja_collateral"},
    "fintertech-xrp-tanpo-en-shakkin-saikou-5oku-en-ja":
        {"coin": "xrp", "layout": "xrp_ja_collateral"},
    "fintertech-xrp-danbao-riyuan-daikuan-5yi-riyuan-zh-tw":
        {"coin": "xrp", "layout": "xrp_ja_collateral"},
}

COIN_WORDS = ["shib", "doge", "xlm", "stellar", "xrp", "ripple", "btc", "bitcoin", "eth", "bnb", "trx"]


def guess_coin(slug: str) -> str:
    s = slug.lower()
    for w in COIN_WORDS:
        if w in s:
            return {"stellar": "xlm", "ripple": "xrp", "bitcoin": "btc", "doge": "shib"}.get(w, w)
    return "btc"


# ── 배경 그레이딩 ─────────────────────────────────────────────────────────────
def grade_background(path: str, tint, strength: float) -> Image.Image:
    art = Image.open(path).convert("RGB").resize((W, H), Image.LANCZOS)
    # 번지게 해서 로고가 주인공이 되게 (에디토리얼 아웃포커스)
    art = art.filter(ImageFilter.GaussianBlur(2.2))
    a = np.asarray(art).astype(np.float32) / 255.0

    # 어둡게 (스튜디오 조명: 배경은 어둡고 피사체만 밝다)
    a *= 0.55
    # 브랜드 색 컬러 그레이드
    t = np.array(tint, dtype=np.float32) / 255.0
    lum = a.mean(axis=2, keepdims=True)
    a = a * (1 - strength * 0.45) + (lum * t * 1.35) * (strength * 0.55)

    # 왼쪽·아래를 더 어둡게: 카드에서 제목이 얹히는 쪽
    ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
    nx, ny = xs / W, ys / H
    left = np.clip(1.0 - nx * 0.75, 0.45, 1.0)[..., None]
    bottom = np.clip(1.0 - np.clip(ny - 0.45, 0, 1) * 0.85, 0.35, 1.0)[..., None]
    a *= left * bottom

    # 비네트
    cx, cy = 0.62, 0.45
    r = np.sqrt(((nx - cx) * 1.15) ** 2 + ((ny - cy) * 0.95) ** 2)
    vig = np.clip(1.25 - r ** 1.7 * 1.55, 0.25, 1.0)[..., None]
    a *= vig

    return Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))


def add_glow(base: Image.Image, center, radius: float, tint, strength: float) -> Image.Image:
    gl = Image.new("RGB", (W, H), (0, 0, 0))
    d = ImageDraw.Draw(gl)
    steps = 26
    for i in range(steps, 0, -1):
        f = i / steps
        rr = radius * f
        col = tuple(int(c * (1 - f) ** 1.8 * strength) for c in tint)
        d.ellipse([center[0] - rr, center[1] - rr * 0.96, center[0] + rr, center[1] + rr * 0.96], fill=col)
    gl = gl.filter(ImageFilter.GaussianBlur(60))
    return Image.fromarray(np.clip(np.asarray(base).astype(np.int16) + np.asarray(gl).astype(np.int16), 0, 255).astype(np.uint8))


# ── 로고 ─────────────────────────────────────────────────────────────────────
def load_logo(coin: str) -> Image.Image:
    path = os.path.join(LOGO_DIR, COINS[coin]["file"])
    if not os.path.exists(path):
        raise SystemExit(f"로고 파일이 없습니다: {path} (로고/svg 에 원본을 넣고 1200px 로 렌더하세요)")
    return Image.open(path).convert("RGBA")


def emblem_layer(logo: Image.Image, diameter: int) -> Image.Image:
    # 로고가 캔버스 끝에 닿으면(BTC 원 등) 림라이트·리사이즈에서 가장자리가 평평하게 잘려 보인다 → 투명 여백 3%를 두고 줄인다
    pad = max(8, int(logo.size[0] * 0.03))
    framed = Image.new("RGBA", (logo.size[0] + 2 * pad, logo.size[1] + 2 * pad), (0, 0, 0, 0))
    framed.paste(logo, (pad, pad))
    return framed.resize((diameter, diameter), Image.LANCZOS)


def place_emblem(base: Image.Image, coin: str, center, diameter: int) -> Image.Image:
    """베이스 위에 코인 엠블럼 하나(백라이트·접지 그림자·림라이트·본체)를 올린다."""
    tint = COINS[coin]["tint"]
    cx, cy = int(W * center[0]), int(H * center[1])

    # 브랜드 색 백라이트 (로고 뒤 스포트라이트)
    base = add_glow(base.convert("RGB"), (cx, cy), diameter * 1.35, tint, 0.55)
    # 바닥 반사광
    base = add_glow(base, (cx, int(cy + diameter * 0.72)), diameter * 0.95,
                    tuple(int(c * 0.75) for c in tint), 0.30)

    em = emblem_layer(load_logo(coin), diameter)
    box = (cx - diameter // 2, cy - diameter // 2)
    base_rgba = base.convert("RGBA")

    # 1) 접지 그림자 — 엠블럼 실루엣을 검게 굽고 크게 번지게 (스튜디오 바닥)
    sil = Image.new("RGBA", em.size, (0, 0, 0, 0))
    sil.putalpha(em.split()[3].point(lambda v: int(v * 0.55)))
    # 번짐이 캔버스 경계에서 잘리면 엠블럼 둘레에 사각 테두리가 남는다 → 여백을 두고 번지게 한다
    pad = int(diameter * 0.45)
    big = Image.new("RGBA", (em.size[0] + 2 * pad, em.size[1] + 2 * pad), (0, 0, 0, 0))
    big.paste(sil, (pad, pad))
    big = big.filter(ImageFilter.GaussianBlur(26))
    base_rgba.alpha_composite(big, (box[0] + 4 - pad, box[1] + 30 - pad))

    # 2) 림라이트 — 테두리 고리만, 좌상단에서 빛이 스치는 방향
    alpha = em.split()[3]
    wide = alpha.filter(ImageFilter.MaxFilter(7))
    inner = alpha.filter(ImageFilter.MinFilter(7))
    ring = np.clip(np.asarray(wide, dtype=np.int16) - np.asarray(inner, dtype=np.int16), 0, 255).astype(np.uint8)
    ring = np.asarray(Image.fromarray(ring).filter(ImageFilter.GaussianBlur(3)), dtype=np.float32)
    ys, xs = np.mgrid[0:em.size[1], 0:em.size[0]].astype(np.float32)
    dirn = np.clip(1.25 - (xs / em.size[0] * 0.55 + ys / em.size[1] * 1.05), 0, 1) ** 1.5
    rim = Image.new("RGBA", em.size, (255, 255, 255, 0))
    rim.putalpha(Image.fromarray(np.clip(ring * dirn * 1.1, 0, 255).astype(np.uint8)))
    base_rgba.alpha_composite(rim, box)

    # 3) 로고 본체 (벡터 렌더 원본 — 확대해도 선명)
    base_rgba.alpha_composite(em, box)
    return base_rgba


def compose(art: str, emblems, out_path: str, grade: float = 0.6, tint_coin: str = "btc") -> None:
    """emblems: [(coin, (중심x, 중심y), 지름), ...] — 여러 코인을 한 장에 얹을 수 있다. 빈 목록이면 아트만(서브 기사용)."""
    base = grade_background(os.path.join(ART_DIR, art + ".jpg"), COINS[emblems[0][0] if emblems else tint_coin]["tint"], grade)
    for coin, center, diameter in emblems:
        base = place_emblem(base, coin, center, diameter)

    out = base.convert("RGB")

    # 5) 필름 그레인 + 아주 얇은 상단 하이라이트
    arr = np.asarray(out).astype(np.float32)
    rng = np.random.default_rng(7)
    arr += rng.normal(0, 2.6, (H, W, 1))
    out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(out, "RGBA")
    d.line([(0, 1.5), (W, 1.5)], fill=(255, 255, 255, 14), width=3)

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    out.save(out_path, "JPEG", quality=88, optimize=True, progressive=True, subsampling=0)
    print(f"저장: {out_path}  ({os.path.getsize(out_path) // 1024}KB)")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--slug", required=True, help="기사 slug (public/thumbs/<slug>.jpg 로 저장)")
    ap.add_argument("--logo", help="코인 (shib, xlm, xrp, btc, eth, bnb, trx) — 비우면 slug 로 판별")
    ap.add_argument("--art", help="배경 아트 파일 이름 (아트/ 안, 확장자 없이)")
    ap.add_argument("--emblem", help="엠블럼 위치·크기  x,y,지름  (예: 0.745,0.455,470)")
    ap.add_argument("--out", help="출력 경로 (기본 public/thumbs/<slug>.jpg)")
    ap.add_argument("--no-emblem", action="store_true", help="로고 없이 아트만 (코인 없는 서브 기사). --logo 는 색감에만 쓰임")
    args = ap.parse_args()

    cfg = SLUGS.get(args.slug, {})
    coin = args.logo or cfg.get("coin") or guess_coin(args.slug)
    layout = LAYOUTS[cfg.get("layout", f"default_{coin}" if f"default_{coin}" in LAYOUTS else "default_btc")] \
        if (cfg.get("layout") or f"default_{coin}" in LAYOUTS) else {"art": "l8-1", "emblem": (0.745, 0.455, 470), "grade": 0.6}
    art = args.art or layout["art"]
    if layout.get("emblems") and not args.emblem:
        emblems = [(c, (e[0], e[1]), int(e[2])) for c, e in layout["emblems"]]
    else:
        emblem = tuple(float(v) for v in args.emblem.split(",")) if args.emblem else layout["emblem"]
        emblems = [(coin, (emblem[0], emblem[1]), int(emblem[2]))]
    out = args.out or os.path.join(THUMB_DIR, args.slug + ".jpg")

    if args.no_emblem:
        emblems = []
    compose(art, emblems, out, layout["grade"], coin)
    return 0


if __name__ == "__main__":
    raise SystemExit("중단된 도구입니다 (2026-12-18). 기사 이미지는 운영/포토데스크/cover.py 하나로만 만듭니다.")
    raise SystemExit(main())
