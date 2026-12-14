# Cloudflare Pages 배포 체크리스트 (도리뉴스 v2 · 2026-12-14)

> **이 문서는 "도리님이 확인한 뒤" 진행하는 순서입니다.** 제작 단계에서 Cloudflare 계정·DNS는 건드리지 않았습니다.
> 지금 상태: 코드·빌드·화면 검증 완료, 브랜치 `feat/v2-timestabloid-cloudflare` 에 커밋. 배포만 남음.

---

## 0. 한눈에

| 항목 | 값 |
|---|---|
| 저장소 | `dooridooriofficial-sudo/vinacrypto` |
| 사이트 폴더 | `doori-news/` (저장소 루트에 다른 앱들도 있으니 **Root directory 를 반드시 `doori-news` 로**) |
| 빌드 명령 | `npm ci && npm run build` (Pages 설정에는 `npm run build` 만, 의존성은 자동) |
| 출력 폴더 | `out` |
| Node | 20 이상 (환경변수 `NODE_VERSION=20`) |
| 정식 주소 | `doorinews.com` (환경변수 `NEXT_PUBLIC_SITE_URL=https://doorinews.com`) |
| 현재 임시 주소 | `https://vinacrypto.vercel.app` (Vercel 배포는 그대로 두면 롤백용으로 살아 있음) |

빌드가 만드는 것: 정적 HTML 104장 = 첫 화면·뉴스 목록·코인 섹션 4종 × 3개 언어 + 기사 71편 + 안내 3종 × 3개 언어 + `sitemap.xml`·`robots.txt`. 서버 런타임 없음.

---

## 1. 도리님이 하실 일 (5분)

1. `https://dash.cloudflare.com` 로그인 (계정: `dooridooriofficial@gmail.com` 으로 보임)
2. **Workers & Pages → Create → Pages → Connect to Git** → `vinacrypto` 저장소 선택
3. 설정
   - Project name: `doorinews`
   - Production branch: `main`
   - **Root directory: `doori-news`**
   - Framework preset: `Next.js (Static HTML Export)` (없으면 `None` 으로 두고 아래 값 직접 입력)
   - Build command: `npm run build`
   - Build output directory: `out`
4. **Environment variables**
   - `NODE_VERSION` = `20`
   - `NEXT_PUBLIC_SITE_URL` = `https://doorinews.com`  ← 도메인이 아직 안 살아도 미리 넣어 두면, DNS가 붙는 순간부터 모든 링크·og:image·sitemap 이 정식 주소로 나갑니다.
     (당장 `*.pages.dev` 로만 확인하고 싶으면 이 값을 비우면 됩니다. 나중에 한 번만 바꾸면 전체 반영)
5. Save and Deploy → 첫 빌드 로그에서 `✓ Generating static pages (104/104)` 확인

## 2. 도메인 연결 (지금 `doorinews.com` 이 죽어 있는 원인)

2026-12-14 확인: 가비아에 등록은 살아 있고(만료 2027-12-30), 네임서버는 Cloudflare(`jeremy.ns.cloudflare.com`·`mimi.ns.cloudflare.com`)로 잡혀 있는데 **Cloudflare 쪽에 그 도메인의 존(zone)이 없어서** DNS가 SERVFAIL 입니다. 즉 "네임서버는 Cloudflare를 보는데 Cloudflare가 이 도메인을 모르는" 상태입니다.

1. Cloudflare 대시보드 → **Add a site** → `doorinews.com` 입력 → Free 플랜 선택
2. Cloudflare가 준 네임서버 2개를 확인 (지금 가비아에 적힌 것과 같으면 그대로 두면 됩니다)
3. Pages 프로젝트 → **Custom domains → Set up a custom domain** → `doorinews.com` 추가 (그다음 `www.doorinews.com` 도 추가)
4. Cloudflare가 자동으로 만들겠다고 하는 DNS 레코드(CNAME → `doorinews.pages.dev`)를 승인
5. 5~30분 뒤 확인

```bash
dig +short NS doorinews.com          # jeremy/mimi 가 나와야 함
dig +short doorinews.com             # CNAME 또는 A 레ecord
curl -I https://doorinews.com/vi/     # 200
```

> 존을 새로 만들면 기존에 남아 있던 A·CNAME 기록은 사라집니다. 메일을 이 도메인으로 받고 있었다면(현재 확인된 바로는 없음) MX 기록을 먼저 옮겨야 하니, 그 경우 알려 주세요.

## 3. 배포 뒤 확인 (제가 하거나, 도리님이 화면으로)

| 확인 | 기대값 |
|---|---|
| `https://doorinews.com/` | 기기 언어에 맞는 나라 페이지로 이동 (JS 이동, 실패해도 선택 화면이 보임) |
| `/vi/`, `/ja/`, `/zh-tw/` | 200 · 상단 언어 전환에 현재 언어 빨간 표시 |
| `/vi/xrp/` `/vi/shib/` `/vi/xlm/` `/vi/portfolio/` | 200 · 코인 프로필 카드 + 기사 |
| `/vi/news/xrp-ngoi-cung-jpmorgan-visa-imf-ban-soan-luat-g20/` | 시범 기사 (VI), 하단에 도리아크 영상·제휴 배너 |
| `/ja/news/xrp-jpmorgan-visa-imf-to-g20-rule-table/` | 같은 기사 일본어 |
| `/zh-tw/news/xrp-yu-mogen-dachang-visa-imf-tong-zhuo-g20-guize/` | 같은 기사 대만 번체 |
| `/sitemap.xml` | `<url>` 약 100개, 주소가 전부 `https://doorinews.com/...` |
| `/robots.txt` | `Sitemap: https://doorinews.com/sitemap.xml` |
| SNS 미리보기 | og:image 가 `https://doorinews.com/thumbs/...` 절대 주소 |

## 4. 배포 후에야 할 일

1. **구글 서치콘솔·네이버 서치어드바이저에 `doorinews.com` 등록** → sitemap 제출 (지금은 도메인이 죽어 있어 등록해도 수집이 안 됩니다)
2. 기존 `vinacrypto.vercel.app` 주소로 들어오는 링크가 있으면 301 로 넘기기:
   Pages → Rules → Redirects 에서 `https://vinacrypto.vercel.app/*` → `https://doorinews.com/:splat`
3. `main` 에 머지한 뒤 자동 배포가 도는지 확인 (GitHub 연동 시 push 마다 빌드)
4. 발행 파이프라인(브로니)이 `npm run build` 를 그대로 쓰므로 **정적 빌드로 바뀐 점만 인지**하면 됩니다. `out/` 은 `.gitignore` 에 넣어 두었습니다.

## 5. 롤백

- 문제가 생기면 Pages 프로젝트의 **Deployments → 이전 배포 → Rollback** (1분)
- 또는 `doorinews.com` 커스텀 도메인만 잠시 빼고 Vercel 주소를 안내 (Vercel 프로젝트는 건드리지 않았습니다)

## 5-1. 2026-12-14 실제 배포 기록 (지금 상태)

| 항목 | 값 |
|---|---|
| Cloudflare 계정 | `dooridooriofficial@gmail.com` · Account ID `beedc40204ebf5345315181990d402f2` |
| Pages 프로젝트 | **`doorinews-static`** (Direct Upload, Production) → https://doorinews-static.pages.dev |
| 존(zone) | `doorinews.com` (Free) 생성됨. **배정 네임서버: `ara.ns.cloudflare.com` · `kareem.ns.cloudflare.com`** |
| 가비아에 남아 있는 옛 네임서버 | `jeremy.ns.cloudflare.com` · `mimi.ns.cloudflare.com` → **가비아에서 위 2개로 교체해야 존이 Active** |
| 커스텀 도메인 | 존이 Active 되면 `doorinews.com` · `www.doorinews.com` 추가 (그 전에는 Cloudflare가 막음) |

**중요 — functions/ vs _worker.js**
대시보드 드래그앤드롭 업로드는 `functions/` 폴더를 컴파일하지 못합니다(Cloudflare 공식 문서). 그래서 같은 분기 규칙을
`functions/index.js`(Git 연동·wrangler 배포용)와 `public/_worker.js`(빌드하면 `out/_worker.js` 로 복사되어 드래그앤드롭 배포에 적용) 두 곳에 두었습니다. **한쪽만 고치면 라이브와 코드가 어긋납니다.**

**배포 절차(드래그앤드롭)**
```bash
cd doori-news
NEXT_PUBLIC_SITE_URL=https://doorinews.com npm run build      # out/ 에 HTML 108장 + _worker.js
python3 - <<'EOF'                                            # out/ → zip (zip 명령이 없어 파이썬 사용)
import os, zipfile
src="out"; dst="../downloads/doorinews-deploy.zip"
with zipfile.ZipFile(dst,"w",zipfile.ZIP_DEFLATED,compresslevel=6) as z:
    for r,d,f in os.walk(src):
        for x in f: z.write(os.path.join(r,x), os.path.relpath(os.path.join(r,x), src))
EOF
# dash.cloudflare.com → Workers & Pages → doorinews-static → Create deployment → zip 업로드 → Save and deploy
```

**확인(배포 후)**
```bash
curl -sI https://doorinews-static.pages.dev/ | grep -i location          # /vi/ (국가·언어에 따라 다름)
curl -sI -H 'Accept-Language: ja' https://doorinews-static.pages.dev/ | grep -i location   # /ja/
```

## 6. 이번에 바뀐 구조 (배포자가 알아야 할 것)

| 이전 | v2 | 이유 |
|---|---|---|
| Vercel + 서버 렌더 + `middleware.ts` (IP로 국가 이동) | 정적 export + 브라우저 언어로 이동 (`app/(home)/page.tsx`) | Cloudflare Pages 무료 티어는 정적 사이트가 가장 빠르고, 미들웨어는 정적 배포에서 못 씀. 기존 미들웨어는 `운영/보관/middleware.ts.txt` 에 남겨 둠 |
| `/vi/news?kind=guide` | `/vi/news/` 한 화면에서 뉴스·가이드 구분 표시 | 정적 배포에서는 서버가 쿼리를 못 읽음(클라이언트 필터로 대체 가능하지만 목록이 짧아 한 화면이 더 낫다고 판단) |
| 기사 주소 `/vi/news/슬러그` | `/vi/news/슬러그/` (끝 슬래시) | 정적 호스팅이 폴더의 index.html 을 찾는 표준 방식. Cloudflare가 끝 슬래시 없는 주소를 자동으로 넘겨 줌 |
| 없음 | `/vi/xrp/` `/vi/shib/` `/vi/xlm/` `/vi/portfolio/` | v2 정체성(3대 코인 + 포트폴리오 10) |
