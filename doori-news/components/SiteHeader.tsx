import Link from "next/link";
import { TEXT, type Locale } from "@/lib/regions";
import { FRONT } from "@/lib/front";
import { CONTENT } from "@/lib/content";
import { LOGO_SPLIT, SITE_NAME } from "@/lib/site";
import { articlesFor, formatDate } from "@/lib/news";
import { RICH_UI } from "@/lib/rich-list";
import Nav, { type NavItem } from "./Nav";
import Today from "./Today";

export function Logo({ href, tagline }: { href: string; tagline: string }) {
  const cut = Math.min(LOGO_SPLIT, SITE_NAME.length);
  return (
    <Link href={href} className="logo-mark">
      <span className="logo-word">{SITE_NAME.slice(0, cut)}<em>{SITE_NAME.slice(cut)}</em></span>
      <span className="logo-tag">{tagline}</span>
    </Link>
  );
}

// 6시간 순환 발행 기사를 읽는 사이트라 "지금" 이 세는 시각은 발행분의 최신 날짜로 보여줍니다.
function latestDate(locale: Locale): string {
  const first = articlesFor(locale)[0];
  return first ? formatDate(locale, first.date) : "";
}

// locale 이 없으면 지역 선택 화면용 머리말(메뉴 없음)입니다.
export default function SiteHeader({ locale }: { locale?: Locale }) {
  const c = locale ? CONTENT[locale] : null;
  const t = locale ? TEXT[locale] : null;
  const f = locale ? FRONT[locale] : null;
  const items: NavItem[] = locale && f
    ? [
        { href: `/${locale}/`, label: f.nav.home },
        { href: `/${locale}/xrp/`, label: f.nav.xrp },
        { href: `/${locale}/shib/`, label: f.nav.shib },
        { href: `/${locale}/xlm/`, label: f.nav.xlm },
        // 2026-12-15 새 메뉴: DooriAnalyst Rich List (퍼센타일 카드 페이지)
        { href: `/${locale}/rich-list/`, label: RICH_UI[locale].nav },
        { href: `/${locale}/portfolio/`, label: f.nav.portfolio },
        { href: `/${locale}/news/`, label: f.nav.news },
        { href: `/${locale}/about-us/`, label: c ? c.pages["about-us"].title : "About" },
      ]
    : [];
  return (
    <header className="header">
      <div className="topbar">
        <div className="shell">
          <span className="today"><Today lang={t?.htmlLang ?? "en"} /></span>
          {/* 2026-12-14 도리님 지시: 나라 고르는 버튼(VI · JA · ZH-TW)은 화면에서 뺍니다.
              나라별 주소(/vi/ · /ja/ · /zh-tw/)와 Cloudflare 국가 분기는 그대로라,
              방문자에게는 그 나라 전용 매체처럼 보이고 주소를 직접 치면 언제든 다른 나라로 갈 수 있습니다. */}
        </div>
      </div>
      <div className="masthead">
        <div className="shell">
          <Logo href={locale ? `/${locale}/` : "/?choose"} tagline={f?.brandTag ?? "XRP · SHIB · XLM"} />
          {locale && f ? (
            <div className="masthead-side">
              <strong>XRP · SHIB · XLM · PORTFOLIO 10</strong>
              <span>{latestDate(locale)}</span>
            </div>
          ) : null}
        </div>
      </div>
      {items.length > 0 && (
        <div className="navbar">
          <div className="shell">
            <Nav items={items} />
          </div>
        </div>
      )}
    </header>
  );
}
