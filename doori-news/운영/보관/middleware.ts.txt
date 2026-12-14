import { NextResponse, type NextRequest } from "next/server";
import { COUNTRY_TO_LOCALE, DEFAULT_LOCALE, isLocale } from "./lib/regions";
import { hasArticles } from "./lib/available";

// 첫 화면("/")에 들어온 방문자를 나라별 페이지로 보냅니다.
// 순서: ① 방문자가 전에 직접 고른 지역(쿠키) → ② 접속 국가(IP) → ③ 둘 다 없으면 기본인 베트남어 페이지.
// 나라별 주소(/vi/, /ja/, /zh-tw/)로 직접 들어온 경우에는 절대 다른 나라로 돌려보내지 않습니다.
// (검색 로봇은 주로 미국 IP로 들어오므로, 강제로 돌리면 나라별 페이지가 검색에 잡히지 않습니다.)
//
// ②의 국가 자동 이동은 그 나라 기사가 1편 이상일 때만 켭니다 (lib/available.ts).
// 2026-12-14 기준 일본어·대만어 기사가 0편이라, JP·TW 방문자는 빈 "준비 중" 화면 대신 기본(베트남어)으로 갑니다.
// 기사를 1편이라도 올리면 자동으로 그 나라로 이동합니다.
//
// 쿠키 두 가지 (2026-12-14):
// - `region`      = 방문자가 직접 고른 지역. 1년 보관. IP보다 우선.
// - `region_auto` = IP 때문에 자동으로 보낸 지역. 10분짜리 임시 표시로, 다음 요청에서 바로 지웁니다.
//   이게 없으면 자동 이동으로 열린 /vi/... 가 "직접 고른 지역"으로 1년간 저장돼,
//   나중에 일본어 기사가 생겨도 그 방문자는 영원히 베트남어로만 갑니다.

const COOKIE = "region";
const AUTO_COOKIE = "region_auto";

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  if (pathname === "/") {
    if (searchParams.has("choose")) return NextResponse.next(); // 지역 선택 화면을 일부러 연 경우
    const saved = req.cookies.get(COOKIE)?.value ?? "";
    // 호스팅이 붙여 주는 접속 국가 코드 (Vercel / Cloudflare)
    const country = (req.headers.get("x-vercel-ip-country") ?? req.headers.get("cf-ipcountry") ?? "").toUpperCase();
    // 방문자가 직접 고른 지역은 그대로 존중하고, IP로 정한 지역만 "기사가 있는 나라"인지 확인합니다.
    const byCountry = COUNTRY_TO_LOCALE[country];
    const locale = isLocale(saved)
      ? saved
      : byCountry && hasArticles(byCountry)
        ? byCountry
        : DEFAULT_LOCALE;
    const res = NextResponse.redirect(new URL(`/${locale}/news`, req.url));
    if (!isLocale(saved)) {
      // IP로 정한 경우에만 임시 표시를 남긴다 (방문자가 고른 경우는 아래에서 region 쿠키로 남는다)
      res.cookies.set(AUTO_COOKIE, locale, { path: "/", maxAge: 600, sameSite: "lax" });
    }
    return res;
  }

  const first = pathname.split("/")[1] ?? "";
  if (isLocale(first)) {
    const res = NextResponse.next();
    const auto = req.cookies.get(AUTO_COOKIE)?.value ?? "";
    if (auto) {
      // 자동 이동으로 들어온 요청 → "직접 고른 지역"으로 저장하지 않고 표시만 지운다
      res.cookies.delete(AUTO_COOKIE);
      if (isLocale(auto) && auto !== first) {
        // 자동 이동 뒤에 방문자가 다른 나라로 옮겨 간 경우에는 그 선택을 존중한다
        res.cookies.set(COOKIE, first, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
      }
    } else {
      // 주소를 직접 열거나 메뉴로 들어온 경우 = 방문자의 선택
      res.cookies.set(COOKIE, first, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    }
    return res;
  }
  return NextResponse.next();
}

export const config = { matcher: ["/", "/(vi|ja|zh-tw)/:path*"] };
