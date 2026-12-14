// 도리뉴스 — 접속 국가·언어로 "첫 화면(/)만" 자동 분기 (Cloudflare Pages Advanced mode / _worker.js)
//
// 이 파일은 `public/` 에 있어 `npm run build` 때 out/_worker.js 로 복사됩니다.
// Cloudflare Pages 는 out/ 안에 _worker.js 가 있으면 모든 요청을 이 워커로 먼저 보내고,
// 워커가 돌려주지 않은 요청은 아래 마지막 줄(env.ASSETS.fetch)이 정적 파일로 넘겨 줍니다.
//
// 왜 functions/index.js 와 같은 규칙이 두 곳에 있나:
//   대시보드 "Upload your static files"(드래그 앤 드롭) 배포는 functions/ 폴더를 컴파일하지 못하고
//   out/ 안의 _worker.js 만 받아 줍니다. 그래서 지금 라이브(doorinews-static)는 이 파일로 동작합니다.
//   → 규칙을 고칠 때는 `functions/index.js` 와 이 파일을 **함께** 고쳐 주세요.
//
// 분기 규칙 (2026-12-14 발행인 확정):
//   1) 접속 국가(request.cf.country): JP → /ja/ · TW·HK·MO → /zh-tw/ · VN → /vi/
//   2) 그 밖의 국가: Accept-Language (ja → /ja/, zh 계열 → /zh-tw/, vi → /vi/)
//   3) 둘 다 아니면 /vi/
//   `/?choose` 는 나라 고르는 화면을 그대로 보여 줍니다.

const DEFAULT_LOCALE = "vi";

const BY_COUNTRY = {
  JP: "ja",
  TW: "zh-tw",
  HK: "zh-tw",
  MO: "zh-tw",
  VN: "vi",
};

const BY_LANG = [
  [/^ja\b/i, "ja"],
  [/^zh-(tw|hant|hk|mo)\b/i, "zh-tw"],
  [/^zh\b/i, "zh-tw"],
  [/^vi\b/i, "vi"],
];

function pickLocale(request) {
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 첫 화면(/) 요청만 분기합니다. 나라 페이지·기사·sitemap 등은 그대로 정적 파일.
    if (url.pathname === "/" && !url.searchParams.has("choose")) {
      const locale = pickLocale(request);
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

    // 그 밖에는 전부 정적 자산으로 (없으면 404 는 Pages 가 처리)
    return env.ASSETS.fetch(request);
  },
};
