import { NextResponse, type NextRequest } from "next/server";
import { COUNTRY_TO_LOCALE, isLocale } from "./lib/regions";

// 첫 화면("/")에 들어온 방문자를 나라별 페이지로 보냅니다.
// 순서: ① 방문자가 전에 직접 고른 지역(쿠키) → ② 접속 국가(IP) → ③ 둘 다 없으면 지역 선택 화면.
// 나라별 주소(/vi/, /ja/, /zh-tw/)로 직접 들어온 경우에는 절대 다른 나라로 돌려보내지 않습니다.
// (검색 로봇은 주로 미국 IP로 들어오므로, 강제로 돌리면 나라별 페이지가 검색에 잡히지 않습니다.)

const COOKIE = "region";

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  if (pathname === "/") {
    if (searchParams.has("choose")) return NextResponse.next(); // 지역 선택 화면을 일부러 연 경우
    const saved = req.cookies.get(COOKIE)?.value ?? "";
    // 호스팅이 붙여 주는 접속 국가 코드 (Vercel / Cloudflare)
    const country = req.headers.get("x-vercel-ip-country") ?? req.headers.get("cf-ipcountry") ?? "";
    const locale = isLocale(saved) ? saved : COUNTRY_TO_LOCALE[country.toUpperCase()];
    if (!locale) return NextResponse.next();
    return NextResponse.redirect(new URL(`/${locale}/offers`, req.url));
  }

  // 나라별 페이지를 열면 그 지역을 기억해 둡니다.
  const first = pathname.split("/")[1] ?? "";
  if (isLocale(first)) {
    const res = NextResponse.next();
    res.cookies.set(COOKIE, first, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return res;
  }
  return NextResponse.next();
}

export const config = { matcher: ["/", "/(vi|ja|zh-tw)/:path*"] };
