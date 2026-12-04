# 도리 뉴스 (DooriNews)

베트남·일본·대만 방문자에게 나라별 크립토 오퍼(카드, 거래소, 지갑, 보너스)를 보여주는 사이트입니다.

## 동작 방식

- 나라별 주소가 따로 있습니다: `/vi/offers`, `/ja/offers`, `/zh-tw/offers`
- 첫 화면(`/`)에 들어오면 접속 국가(IP)에 따라 해당 나라 페이지로 자동 이동합니다.
- 방문자가 직접 지역을 바꾸면 그 선택이 IP보다 우선하고 1년간 기억됩니다.
- 3개국 밖에서 접속하면 기본인 베트남어 페이지가 열립니다. (지역 선택 화면은 `/?choose`)
- 카테고리 필터: `/vi/offers?category=card`
- 뉴스·가이드: `/vi/news`, 기사 한 편은 `/vi/news/<slug>`, 종류별 `/vi/news?kind=guide`
- 안내 페이지: `/vi/about-us`, `/vi/contact-us`, `/vi/disclaimer` (나라마다 동일하게 있음)

접속 국가는 호스팅(Vercel 또는 Cloudflare)이 자동으로 알려 주는 값을 씁니다. 내 컴퓨터에서 실행하면 이 값이 없으므로 항상 베트남어 페이지가 열립니다.

## 자주 고칠 파일

| 하고 싶은 일 | 파일 |
|---|---|
| 뉴스·가이드 기사 추가 (맨 위에 하나 넣으면 목록·기사 페이지 자동 생성) | `lib/news.ts` |
| 오퍼 추가·수정·삭제, 제휴 링크 교체 | `lib/offers.ts` |
| 화면 문구 번역, 나라 추가 | `lib/regions.ts` |
| 사이트 이름, 연락처 이메일 | `lib/site.ts` |
| 소개·문의·면책 페이지 내용, 꼬리말 문구 | `lib/content.ts` |
| 머리말·메뉴·꼬리말 구조 | `components/` |
| IP 이동 규칙 | `middleware.ts` |
| 색상·디자인 | `app/globals.css` |

**현재 `lib/offers.ts` 의 오퍼는 전부 가상 샘플입니다.** 실제 제휴사 정보로 바꾼 뒤 공개하세요.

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
