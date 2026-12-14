# 도리 뉴스 (DooriNews)

베트남·일본·대만 독자를 위한 크립토 **뉴스 전용** 사이트입니다.
**2026-12-14 v2**: Times Tabloid 벤치마킹 — **XRP · SHIB · XLM 3대 코인 + 도리님 포트폴리오 10종** 전용 미디어로 개편하고, Cloudflare Pages 정적 배포로 옮길 수 있게 바꿨습니다.

## 동작 방식

- 나라별 주소가 따로 있습니다: `/vi/`, `/ja/`, `/zh-tw/` (첫 화면 + 코인 섹션 + 기사 목록)
- 첫 화면(`/`)에 들어오면 **Cloudflare Edge 가 접속 국가로 바로 이동**시킵니다(302): JP→`/ja/`, TW·HK·MO→`/zh-tw/`, VN→`/vi/`. 국가를 모르면 `Accept-Language`(ja/zh/vi)로, 그것도 없으면 베트남어. 규칙은 `functions/index.js`(= Git/wrangler 배포용)와 `public/_worker.js`(= 대시보드 드래그앤드롭 배포용, 같은 규칙) 두 곳에 있고 **함께 고쳐야** 합니다. `/?choose` 는 나라 고르는 화면.
- **코인 섹션**: `/vi/xrp/`, `/vi/shib/`, `/vi/xlm/`, `/vi/portfolio/` (기사 `coins` 배열이 자동으로 이 섹션을 결정)
- 기사 목록: `/vi/news/` (뉴스·가이드 한 화면, 종류 배지로 구분)
- 기사 한 편: `/vi/news/<slug>/`
- 안내 페이지: `/vi/about-us/`, `/vi/contact-us/`, `/vi/disclaimer/`
- 검색엔진용: `/sitemap.xml` (전체 주소 + 썸네일), `/robots.txt`
- 기사 상세에는 **JSON-LD `NewsArticle` + `BreadcrumbList`** 구조화 데이터가 들어갑니다(제목·발행일·발행사·썸네일·언어).

## v2 구조 (2026-12-14)

| 화면 | 파일 | 설명 |
|---|---|---|
| 첫 화면(타블로이드) | `app/[locale]/page.tsx` | TOP 대표기사 그리드 → 포트폴리오 10 띠 → XRP·SHIB·XLM 섹션 → 최신 목록, 오른쪽에 순위·영상·제휴 |
| 속보 띠 | `components/Ticker.tsx` | 빨간 띠에 최신 6건이 흐릅니다(모든 나라 페이지 공통) |
| 언어 전환 | `components/LangSwitch.tsx` | 상단 `VI · JA · ZH-TW` (국기 이모지는 데스크톱에서 깨져 보여 글자만 씁니다) |
| 코인 섹션 | `components/SectionPage.tsx` | 기사가 없어도 코인 프로필 카드가 먼저 보입니다("준비 중" 빈 화면 방지) |
| 포트폴리오 10 | `lib/front.ts` 의 `PORTFOLIO` | 10종 목록과 근거는 이 파일 맨 위 주석 참고 |
| 제휴 배너 | `components/ReferralBanner.tsx` · `lib/site.ts` 의 `PARTNERS` | **실제 코드가 확인된 곳만** 넣습니다(Binance `XRP333`, Ledger). 광고 표시·제휴 고지 포함 |
| 영상 칸 | `components/VideoSlot.tsx` | 기사 `video` 값이 있으면 유튜브 임베드(개인정보 모드), 없으면 채널 카드 |
| 원문 100% 복붙 금지 | `lib/news.ts` 의 `opinion`·`sourceCredit` | 사실과 도리님 시각을 분리해 "도리아크 시각" 상자에 넣고, 참고 출처를 작게 남깁니다 |
| 기사 썸네일(글자 없는 아트) | `운영/포토데스크/editorial-thumbs.py` · `운영/포토데스크/아트/` | slug 주제별로 아트 21종을 돌려 배정해 `public/thumbs/<slug>.jpg` 를 다시 씀 |
| 퍼가기 바 | `components/ShareBar.tsx` · `lib/share.ts` | 링크 복사·Telegram·Facebook·X·Zalo·기본 공유(현지어 라벨) |
| 유튜브 카드(나라말) | `lib/videos.ts` · `components/VideoSlot.tsx` | 나라말 썸네일+제목, 클릭 재생(`hl=vi/ja/zh-TW`) |
| 정적 빌드 | `next.config.ts` | `output: "export"` · `trailingSlash` · 이미지 최적화 끔. 미들웨어는 `운영/보관/middleware.ts.txt` 로 이동 |

**포트폴리오 10종**: BTC · ETH · XRP · XLM · ADA · BCH · SHIB · BNB · TRX · ETC.
근거는 도리님 영상 두 편입니다(추측 아님): `notes/도리도리-학습/a3fAOg3W0JU-월-1천만-수익.md` 4:35~5:30(보유 내역 10종), `notes/다국어-자막/parts/tyKBM7mp9a8.all.txt` 35:42(10종 중 8종이 Coinbase 50 EU 지수, 제외는 BNB·TRON).

**배포**: `운영/Cloudflare-Pages-배포-체크리스트.md` (빌드·출력 폴더·환경변수·도메인·검증·롤백).

## 주소(도메인)

- 정식 주소는 `lib/site.ts` 의 `SITE_URL` 하나로 정해집니다. sitemap·robots·canonical·og:image·JSON-LD 가 전부 이 값을 씁니다.
- **환경변수 `NEXT_PUBLIC_SITE_URL` 이 있으면 그 값이 우선**입니다. 지금 기본값은 실제로 열리는 `https://vinacrypto.vercel.app` 이며, `doorinews.com` DNS(SERVFAIL)를 복구한 뒤에는 **코드 수정 없이 이 환경변수만 `https://doorinews.com` 으로 바꾸면** 됩니다.


## 자주 고칠 파일

| 하고 싶은 일 | 파일 |
|---|---|
| 기사 추가 (맨 위에 하나 넣으면 목록·기사 페이지 자동 생성) | `lib/news.ts` |
| 뉴스 화면 문구 (나라별) | `lib/news.ts` 의 `NEWS_TEXT` |
| 나라 추가, 지역 전환 이름 | `lib/regions.ts` |
| 사이트 이름, 연락처 이메일 | `lib/site.ts` |
| 소개·문의·면책 페이지 내용, 꼬리말 문구 | `lib/content.ts` |
| 머리말·메뉴·꼬리말 구조 | `components/` |
| IP 이동 규칙 | `운영/보관/middleware.ts.txt` (v2에서 브라우저 언어 판별로 대체) |
| 정식 주소(도메인) | `lib/site.ts` 의 `SITE_URL` (또는 Vercel 환경변수 `NEXT_PUBLIC_SITE_URL`) |
| sitemap·robots | `app/sitemap.ts` · `app/robots.ts` |
| 기사 구조화 데이터 | `app/[locale]/news/[slug]/page.tsx` 의 `articleJsonLd` |
| 색상·디자인 | `app/globals.css` |

## 수집 스크립트 (편집국 이슈 헌터용)

| 스크립트 | 읽는 곳 | 쓰는 법 |
|---|---|---|
| `운영/v2_watch.py` | **v2 통합 감시** — Times Tabloid·CoinDesk·Cointelegraph·Decrypt·The Block → XRP/SHIB/XLM/포트폴리오10 태깅 → JSON + Markdown 브리핑 | `python3 운영/v2_watch.py --hours 12` · `--section shib` · `--dry-run` |
| `운영/tt_feed.py` | Times Tabloid RSS | `python3 운영/tt_feed.py 24` |
| `운영/kr_feed.py` | 블록미디어 RSS · **블루밍비트 RSS** | `python3 운영/kr_feed.py 6` · 매체 하나만: `--source=블루밍비트` |
| `운영/intl_feed.py` | **CoinDesk · Cointelegraph · Decrypt · The Block RSS** (2026-12-14 신설) | `python3 운영/intl_feed.py 12` · 전부 보기: `--all` |

- 두 스크립트 모두 기본은 **다루는 코인(XRP·XLM·HBAR·SHIB·BTC / BCH·TRX·BNB·ETC)이 들어간 기사만** 보여 줍니다. `--all` 이면 전부.
- 맨 아래 **`수집 상태`** 줄에 매체별 성공/실패·건수가 찍힙니다. **0건이 "새 이슈 없음"인지 "피드 장애"인지 여기서 구분**합니다. 실패하면 경고문이 함께 나옵니다.
- CoinDesk 공식 RSS(`www.coindesk.com/arc/outboundfeeds/rss/`)는 봇 차단(HTTP 429)이라 **FeedBurner 미러**(`feeds.feedburner.com/CoinDesk`)를 읽습니다. 미러도 막히면 스크립트가 실패를 표시합니다.
- 블루밍비트 RSS 는 제목·주소·시각만 주므로, 최근 기사 15건까지 기사 화면의 `og:description` 을 읽어 요약을 채웁니다.

## 기사 원칙

- 뉴스(`kind: "news"`)는 반드시 `source`(출처)를 단다.
- "Góc nhìn DooriNews"(도리 시각) 단락은 의견이므로 사실 단락과 분리한다.
- 확인 안 된 숫자는 "약", "근처"로 쓰고, 지어내지 않는다.

## 실행

명령은 모두 `doori-news` 폴더 안에서 실행합니다.

```bash
npm install
```

```bash
npm run dev
```

## 배포

v2는 **정적 사이트**입니다. `npm run build` 를 돌리면 `out/` 폴더에 HTML 104장이 생기고, 그 폴더를 그대로 올리면 됩니다.

- **Cloudflare Pages (v2 기준)**: Root Directory `doori-news` · Build `npm run build` · Output `out` · 환경변수 `NODE_VERSION=20`, `NEXT_PUBLIC_SITE_URL`. 자세한 순서·도메인·검증·롤백은 `운영/Cloudflare-Pages-배포-체크리스트.md`.
- **Vercel**: 이 저장소를 연결하고 Root Directory 를 `doori-news` 로 지정하면 됩니다(`out/` 자동 인식).
- 환경변수: `NEXT_PUBLIC_SITE_URL`(선택, 정식 도메인), `NEXT_PUBLIC_ADSENSE_CLIENT`(광고), AdSense 는 `lib/ads.ts` 참고.
- 빌드 확인: `npm run build` → `✓ Generating static pages (104/104)`, `out/index.html`·`out/vi/xrp/index.html`·`out/sitemap.xml`·`out/robots.txt` 생성.
- 로컬 미리보기: `python3 -m http.server 8099 --directory out` → `http://127.0.0.1:8099/vi/`.
