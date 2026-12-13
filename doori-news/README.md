# 도리 뉴스 (DooriNews)

베트남·일본·대만 독자를 위한 크립토 **뉴스 전용** 사이트입니다.

## 동작 방식

- 나라별 주소가 따로 있습니다: `/vi/news`, `/ja/news`, `/zh-tw/news`
- 첫 화면(`/`)에 들어오면 접속 국가(IP)에 따라 해당 나라 뉴스 페이지로 자동 이동합니다.
- 방문자가 직접 지역을 바꾸면 그 선택이 IP보다 우선하고 1년간 기억됩니다.
- 3개국 밖에서 접속하면 기본인 베트남어 페이지가 열립니다. (지역 선택 화면은 `/?choose`)
- **국가 자동 이동은 그 나라 기사가 1편 이상일 때만 켜집니다** (2026-12-14). 지금은 일본어·대만어 기사가 0편이라 JP·TW 방문자는 빈 "준비 중" 화면 대신 베트남어로 갑니다. `lib/news.ts` 에 `locale: "ja"`(또는 `"zh-tw"`) 기사를 1편이라도 넣으면 그 나라로 자동 이동합니다. 판단은 `lib/available.ts` 가 기사 목록에서 계산합니다(손으로 켜고 끄지 않음).
- 종류별 목록: `/vi/news?kind=news` (뉴스), `/vi/news?kind=guide` (가이드)
- 기사 한 편: `/vi/news/<slug>`
- 안내 페이지: `/vi/about-us`, `/vi/contact-us`, `/vi/disclaimer`
- 검색엔진용: `/sitemap.xml` (전체 주소 + 썸네일), `/robots.txt` (2026-12-14 신설)
- 기사 상세에는 **JSON-LD `NewsArticle` + `BreadcrumbList`** 구조화 데이터가 들어갑니다(제목·발행일·발행사·썸네일·언어).

## 주소(도메인)

- 정식 주소는 `lib/site.ts` 의 `SITE_URL` 하나로 정해집니다. sitemap·robots·canonical·og:image·JSON-LD 가 전부 이 값을 씁니다.
- **Vercel 환경변수 `NEXT_PUBLIC_SITE_URL` 이 있으면 그 값이 우선**입니다. 지금 기본값은 실제로 열리는 `https://vinacrypto.vercel.app` 이며, `doorinews.com` DNS(SERVFAIL)를 복구한 뒤에는 **코드 수정 없이 이 환경변수만 `https://doorinews.com` 으로 바꾸면** 됩니다.

## 자주 고칠 파일

| 하고 싶은 일 | 파일 |
|---|---|
| 기사 추가 (맨 위에 하나 넣으면 목록·기사 페이지 자동 생성) | `lib/news.ts` |
| 뉴스 화면 문구 (나라별) | `lib/news.ts` 의 `NEWS_TEXT` |
| 나라 추가, 지역 전환 이름 | `lib/regions.ts` |
| 사이트 이름, 연락처 이메일 | `lib/site.ts` |
| 소개·문의·면책 페이지 내용, 꼬리말 문구 | `lib/content.ts` |
| 머리말·메뉴·꼬리말 구조 | `components/` |
| IP 이동 규칙 | `middleware.ts` · `lib/available.ts` |
| 정식 주소(도메인) | `lib/site.ts` 의 `SITE_URL` (또는 Vercel 환경변수 `NEXT_PUBLIC_SITE_URL`) |
| sitemap·robots | `app/sitemap.ts` · `app/robots.ts` |
| 기사 구조화 데이터 | `app/[locale]/news/[slug]/page.tsx` 의 `articleJsonLd` |
| 색상·디자인 | `app/globals.css` |

## 수집 스크립트 (편집국 이슈 헌터용)

| 스크립트 | 읽는 곳 | 쓰는 법 |
|---|---|---|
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

Vercel에 이 저장소를 연결하고, 설정의 Root Directory를 `doori-news`로 지정하면 됩니다.

- 환경변수: `NEXT_PUBLIC_SITE_URL`(선택, 정식 도메인), `NEXT_PUBLIC_ADSENSE_CLIENT`(광고), AdSense 는 `lib/ads.ts` 참고.
- 빌드 확인: `npm run build`. `/sitemap.xml`·`/robots.txt` 가 목록에 나오고, `.next/server/app/` 에 `sitemap.xml.body`·`robots.txt.body` 가 생기면 정상입니다.
