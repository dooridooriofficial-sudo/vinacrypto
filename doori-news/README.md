# 도리 뉴스 (DooriNews)

베트남·일본·대만 독자를 위한 크립토 **뉴스 전용** 사이트입니다.

## 동작 방식

- 나라별 주소가 따로 있습니다: `/vi/news`, `/ja/news`, `/zh-tw/news`
- 첫 화면(`/`)에 들어오면 접속 국가(IP)에 따라 해당 나라 뉴스 페이지로 자동 이동합니다.
- 방문자가 직접 지역을 바꾸면 그 선택이 IP보다 우선하고 1년간 기억됩니다.
- 3개국 밖에서 접속하면 기본인 베트남어 페이지가 열립니다. (지역 선택 화면은 `/?choose`)
- 종류별 목록: `/vi/news?kind=news` (뉴스), `/vi/news?kind=guide` (가이드)
- 기사 한 편: `/vi/news/<slug>`
- 안내 페이지: `/vi/about-us`, `/vi/contact-us`, `/vi/disclaimer`

## 자주 고칠 파일

| 하고 싶은 일 | 파일 |
|---|---|
| 기사 추가 (맨 위에 하나 넣으면 목록·기사 페이지 자동 생성) | `lib/news.ts` |
| 뉴스 화면 문구 (나라별) | `lib/news.ts` 의 `NEWS_TEXT` |
| 나라 추가, 지역 전환 이름 | `lib/regions.ts` |
| 사이트 이름, 연락처 이메일 | `lib/site.ts` |
| 소개·문의·면책 페이지 내용, 꼬리말 문구 | `lib/content.ts` |
| 머리말·메뉴·꼬리말 구조 | `components/` |
| IP 이동 규칙 | `middleware.ts` |
| 색상·디자인 | `app/globals.css` |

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
