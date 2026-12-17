#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""도리뉴스 기사 썸네일을 '글자 없는 에디토리얼 아트'로 맞춘다 (2026-12-14 도리님 지시).

배경
  기존 썸네일은 글자 박스를 얹은 카드형이라, 제목이 이미 크게 나오는 뉴스 카드에서
  같은 글자가 두 번 보이고 조잡해 보였습니다. Times Tabloid·CoinDesk 처럼
  기사 카드에는 **글자 없는 사진·3D 아트**만 두고, 제목은 카드가 직접 보여 줍니다.

하는 일
  1. lib/news.ts 의 기사마다 slug 로 주제를 고르고
  2. 운영/포토데스크/아트/ 의 아트(1600×900, 글자 없음) 중 그 주제 풀에서 하나를 골라
  3. public/thumbs/<기존 파일명>.jpg 를 1280×720 으로 새로 씁니다. (파일 이름은 그대로라 코드 수정 없음)

  같은 주제 기사가 이웃 카드에 몰려도 같은 그림이 반복되지 않도록, 주제별로 아트를 돌아가며 씁니다.

쓰는 법
  cd doori-news && python3 운영/포토데스크/editorial-thumbs.py
  (미리 보기만: --dry-run)
  새 기사도 이 스크립트를 다시 돌리면 같은 규칙으로 썸네일이 붙습니다.
  아트를 더 넣으려면 운영/포토데스크/아트/ 에 16:9 jpg 를 넣고 아래 POOLS 에 파일명을 추가하세요.

원본
  아트 원본은 notes/다국어-자막/thumbs/bg-*.png (유튜브 썸네일 배경, 글자 없음)이며
  여기 아트/ 폴더로 1600×900 jpg 로 복사해 두었습니다(2MB png → 200~300KB).
  이전 글자 썸네일은 git 기록에 남아 있습니다(되돌리려면 git checkout -- public/thumbs).
"""

import argparse
import os
import re
import sys

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))          # doori-news/
ART_DIR = os.path.join(HERE, "아트")
NEWS_TS = os.path.join(ROOT, "lib", "news.ts")
THUMB_DIR = os.path.join(ROOT, "public", "thumbs")
SIZE = (1280, 720)

# ── 주제별 아트 풀 ───────────────────────────────────────────────────────────
POOLS = {
    # 양자컴퓨터·보안 위협
    "quantum": ["1-quantum", "tyKBM7mp9a8-1"],
    # 해킹·지갑 탈취·자금 세탁
    "security": ["ja-tax-2", "ja-mm-3"],
    # 규제·법·정부·의회
    "policy": ["3-gov-stake", "ja-mm-2", "OsLDe3Y4B_Q-2"],
    # 기관·은행·ETF·운용사·거래소
    "institution": ["ja-mm-1", "l8-1", "ja-tax-3", "ja-zX-3"],
    # 일본 정책·기업 (일본 국기·일본 거리 그림)
    "japan": ["ja-zX-1", "ja-th-1"],
    # 커스터디·보관·지갑
    "custody": ["ja-mm-3", "ja-tax-3"],
    # 결제·송금·토큰화·스테이블코인
    "payments": ["ja-zX-3", "l8-1"],
    # 시바이누
    "shib": ["ja-ty-1", "tyKBM7mp9a8-2"],
    # 상승·회복
    "rally": ["F9puTyc-zng", "tyKBM7mp9a8-3"],
    # 하락·조정·바닥
    "selloff": ["vi-sNZgkC8QBGI", "2-korea-drain"],
    # 아시아·동남아·한국·일본·중국
    "asia": ["ja-th-1", "ja-os-3"],
    # 시장 일반(기본값)
    "market": ["tyKBM7mp9a8-3", "l8-1", "ywba8G4gHZE", "F9puTyc-zng"],
}

# 특정 기사는 주제와 상관없이 이 아트로 고정 (같은 사건을 다룬 3개 언어 기사가 같은 그림을 쓰도록).
# slug 전체가 정확히 같을 때만 적용합니다 — 비슷한 slug 가 엉뚱한 그림을 받지 않게.
OVERRIDES = {
    # C44 (2026-12-16 01:10 KST): Ledger 공식 기술 포스트모템 3개 언어 = 사이버 위협 아트 한 장
    "bao-cao-ky-thuat-ledger-ham-so-ngau-nhien-lech-6-bit-cuoi-taproot": "ja-tax-2",
    "ledger-taproot-8-app-random-nonce-bias-ja": "ja-tax-2",
    "ledger-taproot-luanyuan-hanshu-pianyi-8-ge-yingyong-zh-tw": "ja-tax-2",
    # C41 (2026-12-15 17:52 KST): BTC 44,044 USD·ETF 3일 순유출 3개 언어 = 하락 아트 한 장
    "bitcoin-lui-ve-44044-usd-thap-nhat-9-ngay-etf-rut-rong-3-phien": "vi-sNZgkC8QBGI",
    "bitcoin-44044-dollar-9-day-low-etf-outflows-three-days-ja": "vi-sNZgkC8QBGI",
    "bitcoin-44044-usd-9-day-low-etf-outflows-zh-tw": "vi-sNZgkC8QBGI",
    # C41: XRPL rippled → xrpld 개명 3개 언어 = 블록체인 네트워크 아트 한 장
    "xrp-ledger-xoa-ten-ripple-phan-mem-loi-rippled-doi-thanh-xrpld": "ja-zX-3",
    "xrpl-rippled-kara-xrpld-namae-henkou-ja": "ja-zX-3",
    "xrpl-hexin-ruanjian-zhengshi-gaiming-xrpld-zh-tw": "ja-zX-3",
    # C39 (2026-12-15 14:55 KST)
    "bitcoin-thung-45000-usd-chi-so-dxy-ap-sat-106-du-lieu-trung-quoc-yeu": "vi-sNZgkC8QBGI",
    "bitcoin-slips-below-45000-dollar-index-106-china-data-ja": "vi-sNZgkC8QBGI",
    "bitcoin-slips-below-45000-dollar-index-106-china-data-zh-tw": "vi-sNZgkC8QBGI",
    "vitalik-buterin-de-xuat-nang-chuan-bao-mat-ethereum-len-160-bit": "1-quantum",
    "vitalik-buterin-pitches-160-bit-ethereum-security-ja": "1-quantum",
    "vitalik-buterin-pitches-160-bit-ethereum-security-zh-tw": "1-quantum",
    "xrp-ngoi-cung-jpmorgan-visa-imf-ban-soan-luat-g20": "OsLDe3Y4B_Q-2",     # G20 리플 특보(vi)
    "xrp-jpmorgan-visa-imf-to-g20-rule-table": "OsLDe3Y4B_Q-2",               # (ja)
    "xrp-yu-mogen-dachang-visa-imf-tong-zhuo-g20-guize": "OsLDe3Y4B_Q-2",     # (zh-tw)
    # C35 (2026-12-15 06:55 KST): Etherscan MS IIS 서버 침해 3개 언어 = 보안 위협 아트 한 장
    "etherscan-xac-nhan-xam-nhap-may-chu-lo-hong-microsoft": "ja-tax-2",
    "etherscan-server-breach-microsoft-vulnerabilities-ja": "ja-tax-2",
    "etherscan-server-breach-microsoft-vulnerabilities-zh-tw": "ja-tax-2",
    # C34 (2026-12-15): Trezor 고객정보 유출 3개 언어 = 사이버 위협 아트 한 장
    "trezor-lo-them-du-lieu-114133-khach-hang-don-tu-2021": "tyKBM7mp9a8-1",
    "trezor-customer-data-leak-114133-ja": "tyKBM7mp9a8-1",
    "trezor-customer-data-leak-114133-zh-tw": "tyKBM7mp9a8-1",
    # C34: BTC 되밀림·미중 회담 3개 언어 = 하락 아트 한 장
    "bitcoin-duoi-47-000-usd-truoc-dam-phan-trump-xi-177-trieu-usd-bi-thanh-ly": "vi-sNZgkC8QBGI",
    "bitcoin-46824-usd-trump-xi-talks-177m-liquidation-ja": "vi-sNZgkC8QBGI",
    "bitcoin-46824-usd-trump-xi-talks-177m-liquidation-zh-tw": "vi-sNZgkC8QBGI",
    "blackrock-dua-xrpl-vao-sach-trang-blockchain-hop-dong-thong-minh": "ja-mm-1",
    "chi-so-lai-lo-bitcoin-sat-day-2022-lo-thuc-hien-ky-luc": "vi-sNZgkC8QBGI",
    "chi-so-so-hai-tham-lam-crypto-xuong-8-thap-hon-thoi-ftx": "2-korea-drain",
}

# 고급 사양(코인 로고 엠블럼) 썸네일 — premium-thumbs.py 가 만든 기사.
# 이 스크립트를 다시 돌려도 이 기사들의 썸네일은 건드리지 않는다(덮어쓰면 로고가 사라진다).
PREMIUM = {
    "shibarium-shib-io-shibariumscan-cloudflare-outage-chain-healthy",
    "shibarium-website-explorer-down-cloudflare-dev-says-chain-fine-ja",
    "shibarium-wangzhan-liulanqi-cloudflare-guzhang-lian-shang-zhengchang-zh-tw",
    "stellar-stablecoin-ky-luc-572-trieu-usd-usdc-pyusd",
    "stellar-stablecoin-record-572-million-usdc-pyusd-ja",
    "stellar-wendingbi-chuang-572-million-meiyuan-jilu-zh-tw",
    # C46 (2026-12-16): Strategy STRC 과잉 발행 인정 · BTC 손실 물량 60.7% 11년 최고 + 미국 11월 근원 PPI
    "strategy-thua-nhan-phat-hanh-qua-muc-strc-uu-dai-mua-bitcoin",
    "strategy-strc-overissue-admission-bitcoin-buying-ja",
    "strategy-chengren-strc-youxian-gu-guoliang-faxing-zh-tw",
    "bitcoin-lo-thuc-hien-607-nhat-11-nam-ppi-thang-11",
    "bitcoin-loss-supply-607-11-year-high-ppi-ja",
    "bitcoin-kuisun-chicang-607-11-nian-xingao-ppi-zh-tw",
    # C48 (2026-12-16): 15년 이상 휴면 BTC 30일 23,100 BTC 사상 최대 이동(Galaxy) — 양자 보안 이전 아트 + BTC 엠블럼
    "23100-bitcoin-ngu-15-nam-di-chuyen-ky-luc-30-ngay-galaxy",
    "23100-btc-15nen-kyuumin-30nichi-idou-galaxy-ja",
    "23100-btc-15nian-chenshui-30tian-yidong-galaxy-zh-tw",
    # C51 (2026-12-16): 리플 CEO 미 상원 조사(백악관 연회장 기부 소명) — 고급 XRP 엠블럼 썸네일
    "ceo-ripple-brad-garlinghouse-bi-thuong-vien-my-dieu-tra-khoan-5-trieu-usd",
    "ripple-ceo-garlinghouse-us-jouiin-chousa-500man-dollar-kifu-ja",
    "ripple-zhixingzhang-garlinghouse-mei-senyuan-diaocha-500wan-juanzhu-zh-tw",
    # C53 (2026-12-16): Franklin Templeton, XRPL·Stellar 지원 스테이블코인 준비금 MMF — 금고 아트 + XLM·XRP 두 엠블럼
    "franklin-templeton-lap-quy-du-tru-stablecoin-xrp-ledger-stellar",
    "franklin-templeton-stablecoin-junbi-mmf-sec-todoke-xrp-ledger-stellar-ja",
    "franklin-templeton-stablecoin-zhunbeijin-huobi-shichang-jijin-sec-xrp-ledger-stellar-zh-tw",
    # C54 (2026-12-16): Grayscale 양자 준비도 비교 차트 — 양자 회로 아트 + XRP(주력)·BTC(보조) 두 엠블럼
    "grayscale-bang-xep-hang-san-sang-luong-tu-xrp-ledger-2027-bitcoin-de-xuat",
    "grayscale-ryoushi-taisaku-hikaku-chart-xrp-ledger-2027-bitcoin-teian-ja",
    "grayscale-kangliangzi-zhunbeidu-tubiao-xrp-ledger-2027-bitcoin-tian-zh-tw",
    # C55 (2026-12-16): OpenAI Codex·칭화대 ECDLP 논문 — AI 두뇌 아트 + BTC 엠블럼
    "codex-openai-tham-gia-viet-nghien-cuu-tien-bo-ly-thuyet-pha-mat-ma-duong-cong-elliptic-bitcoin",
    "openai-codex-bunsho-sanka-bitcoin-daenkyokusen-angou-riron-shinten-256bit-ken-mada-genjitsuteki-de-nai-ja",
    "codex-openai-canyu-zhuanxie-lunwen-bitcoin-tuoyuan-quxian-mima-lilun-tupo-256wei-jinyao-reng-buqieshiji-zh-tw",
    # C56 (2026-12-17): Fintertech XRP 담보 엔화 대출(일본) — 금고 아트 + XRP 엠블럼
    "fintertech-nhan-xrp-lam-the-chap-vay-yen-nhat-toi-500-trieu-yen",
    "fintertech-xrp-tanpo-en-shakkin-saikou-5oku-en-ja",
    "fintertech-xrp-danbao-riyuan-daikuan-5yi-riyuan-zh-tw",
}

# 순서가 중요합니다: 위에서부터 먼저 맞는 주제를 씁니다.
RULES = [
    ("quantum", ["luong-tu", "quantum", "hau-luong-tu", "thuat-toan-luong-tu"]),
    ("shib", ["shib", "doge"]),
    ("security", ["hack", "noi-tinh", "lo-khoa", "rui-ro", "tan-cong", "bao-mat", "bip-", "trom"]),
    ("custody", ["luu-ky", "vi-lon", "bitgo", "khoa-taproot", "ky-quy"]),
    ("policy", ["luat", "thong-tu", "hold-act", "lummis", "fca", "mica", "chinh-phu", "cam-ket",
                "dich-vu-tai-san", "quy-dinh", "ghi-nhan", "giam-sat", "toa-an"]),
    ("payments", ["swift", "stablecoin", "usdt", "token-hoa", "chuyen-nhuong", "eur-cv", "thanh-toan"]),
    ("japan", ["sbi-lo", "sbi-", "remixpoint", "nhat-ban"]),
    ("institution", ["etf", "blackrock", "rothschild", "galaxy", "bny", "dtcc", "sbi", "ngan-hang",
                     "credit-union", "bank-", "binance", "coinbase", "uphold", "gotyme",
                     "mastercard", "visa", "quy-", "saylor", "remixpoint", "gamestop", "cfo-"]),
    ("asia", ["han-quoc", "viet-nam", "nhat-ban", "trung-quoc", "thai-lan"]),
    ("selloff", ["giam", "rot-ve", "mat-moc", "sap-", "thua-lo", "rut-rong", "canh-bao", "dao-han"]),
    ("rally", ["tang", "vuot", "lay-lai", "hoi-", "ky-luc", "dinh-cao"]),
]


def classify(slug: str) -> str:
    if slug in OVERRIDES:
        return "override"
    for theme, keys in RULES:
        for k in keys:
            if k in slug:
                return theme
    return "market"


def art_for(slug: str, theme: str, last_used: dict) -> str:
    """그 주제 풀에서 '가장 오래 안 쓴' 아트를 고른다 → 이웃 카드에 같은 그림이 반복되지 않는다."""
    if theme == "override":
        return OVERRIDES[slug]
    pool = POOLS[theme]
    best = min(pool, key=lambda a: last_used.get(a, -1))
    last_used[best] = max(last_used.values(), default=0) + 1
    return best


def articles() -> list[tuple[str, str]]:
    """lib/news.ts 에서 (slug, image) 를 순서대로 뽑는다."""
    rows, slug = [], None
    with open(NEWS_TS, encoding="utf-8") as fh:
        for line in fh:
            m = re.match(r'\s*"?slug"?\s*:\s*"([^"]+)"', line)
            if m:
                slug = m.group(1)
                continue
            m = re.match(r'\s*"?image"?\s*:\s*"([^"]+)"', line)
            if m and slug:
                rows.append((slug, m.group(1)))
                slug = None
    return rows


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true", help="파일을 쓰지 않고 배정만 보여 줍니다")
    args = ap.parse_args()

    rows = articles()
    if not rows:
        print("lib/news.ts 에서 기사를 찾지 못했습니다", file=sys.stderr)
        return 1

    last_used: dict[str, int] = {}
    made = 0
    for slug, image in rows:
        name = os.path.basename(image)
        if slug in PREMIUM:
            print(f"{slug[:52]:<52} {'고급(premium)':<22} {'건너뜀':<16} -> {name}")
            continue
        theme = classify(slug)
        art = art_for(slug, theme, last_used)
        src = os.path.join(ART_DIR, art + ".jpg")
        if not os.path.exists(src):
            print(f"! 아트 없음: {art} ({slug})", file=sys.stderr)
            continue
        dst = os.path.join(THUMB_DIR, name)
        print(f"{slug[:52]:<52} {theme:<22} {art:<16} -> {name}")
        if args.dry_run:
            continue
        im = Image.open(src).convert("RGB").resize(SIZE, Image.LANCZOS)
        im.save(dst, "JPEG", quality=85, optimize=True, progressive=True)
        made += 1

    print(f"\n{len(rows)}기사 · {made}장 새로 씀" + (" (dry-run)" if args.dry_run else ""))
    return 0


if __name__ == "__main__":
    raise SystemExit("중단된 도구입니다 (2026-12-18). 기사 이미지는 운영/포토데스크/cover.py 하나로만 만듭니다.")
    raise SystemExit(main())
