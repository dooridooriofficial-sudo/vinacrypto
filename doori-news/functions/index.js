// 도리뉴스 — 접속 국가·언어로 "첫 화면(/)만" 자동 분기하는 Cloudflare Pages Functions 파일.
//
// 붙는 위치: 이 파일은 주소 `/` 요청에만 붙습니다 (functions/index.js → 라우트 `/`).
//   /vi/ · /ja/ · /zh-tw/ · /vi/news/ · /sitemap.xml 같은 나머지 주소는 손대지 않고 정적 파일을 그대로 내보냅니다.
//   그래서 방문자가 상단 언어 버튼으로 /vi/ · /ja/ · /zh-tw/ 를 직접 눌러 들어오면 그 나라 페이지가 그대로 유지됩니다.
//
// 분기 규칙 (2026-12-14 발행인 확정):
//   1) 접속 국가(request.cf.country) 를 먼저 봅니다.
//        JP → /ja/   ·   TW·HK·MO → /zh-tw/   ·   VN → /vi/
//   2) 국가가 위에 없으면 Accept-Language 헤더를 봅니다.
//        ja → /ja/   ·   zh-tw·zh-hant(그 밖의 zh 포함) → /zh-tw/   ·   vi → /vi/
//   3) 둘 다 아니면 베트남어(/vi/) — 사이트 기본값.
//   `/?choose` 로 들어오면 자동 이동을 하지 않고 세 나라를 고르는 화면을 그대로 보여 줍니다.
//
// ⚠️ 대시보드 "Upload your static files"(드래그 앤 드롭) 배포는 functions/ 폴더를 컴파일하지 못합니다.
//    지금 라이브(doorinews-static)는 같은 규칙을 담은 `public/_worker.js` 가 out/ 으로 복사되어 동작합니다.
//    → 규칙을 고칠 때는 이 파일과 `public/_worker.js` 를 **함께** 고쳐 주세요.
//    (Git 연동·wrangler 로 배포하면 _worker.js 가 있으므로 이 파일 대신 _worker.js 가 쓰입니다.)

export const DEFAULT_LOCALE = "vi";

export const BY_COUNTRY = {
  JP: "ja",
  TW: "zh-tw",
  HK: "zh-tw",
  MO: "zh-tw",
  VN: "vi",
};

// Accept-Language 태그(앞에서부터 우선순위대로) → 나라 페이지
const BY_LANG = [
  [/^ja\b/i, "ja"],
  [/^zh-(tw|hant|hk|mo)\b/i, "zh-tw"],
  [/^zh\b/i, "zh-tw"],
  [/^vi\b/i, "vi"],
];

export function pickLocale(request) {
  const country = (request.cf && request.cf.country) || "";
  if (BY_COUNTRY[country]) return BY_COUNTRY[country];

  const header = request.headers.get("accept-language") || "";
  for (const part of header.split(",")) {
    const tag = part.trim().split(";")[0].trim();
    if (!tag) continue;
    for (const [re, locale] of BY_LANG) {
      if (re.test(tag)) return locale;
    }
  }
  return DEFAULT_LOCALE;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);

  // ?choose 는 "나라 고르는 화면을 보여 달라"는 뜻이므로 그대로 통과시킵니다.
  if (url.searchParams.has("choose")) return context.next();

  const locale = pickLocale(context.request);
  const target = new URL(`/${locale}/`, url.origin);
  return new Response(null, {
    status: 302,
    headers: {
      location: target.toString(),
      "cache-control": "no-store",
      vary: "accept-language",
    },
  });
}
