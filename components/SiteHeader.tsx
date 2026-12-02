import Link from "next/link";
import { Suspense } from "react";
import { CATEGORIES, LOCALES, TEXT, type Locale } from "@/lib/regions";
import { CONTENT } from "@/lib/content";
import { SITE_NAME } from "@/lib/site";
import Nav, { type NavItem } from "./Nav";
import Today from "./Today";

export function Logo({ href, tagline }: { href: string; tagline: string }) {
  const cut = SITE_NAME.length > 4 ? 4 : SITE_NAME.length; // "Coin" + "Chingu"
  return (
    <Link href={href} className="logo-mark">
      <span className="logo-word">{SITE_NAME.slice(0, cut)}<em>{SITE_NAME.slice(cut)}</em></span>
      <span className="logo-tag">{tagline}</span>
    </Link>
  );
}

// locale 이 없으면 지역 선택 화면용 머리말(메뉴 없음)입니다.
export default function SiteHeader({ locale }: { locale?: Locale }) {
  const c = locale ? CONTENT[locale] : null;
  const t = locale ? TEXT[locale] : null;
  const items: NavItem[] = locale && c && t
    ? [
        { href: `/${locale}/offers`, label: c.navOffers },
        ...CATEGORIES.map((cat) => ({ href: `/${locale}/offers?category=${cat}`, label: t.cats[cat] })),
        { href: `/${locale}/about-us`, label: c.pages["about-us"].title },
        { href: `/${locale}/contact-us`, label: c.pages["contact-us"].title },
      ]
    : [];
  return (
    <header className="header">
      <div className="topbar">
        <div className="shell">
          <Today lang={t?.htmlLang ?? "en"} />
          <div className="regions">
            {LOCALES.map((l) => (
              <Link key={l} href={`/${l}/offers`} aria-current={l === locale ? "true" : undefined}>
                {TEXT[l].label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="shell masthead">
        <Logo href={locale ? `/${locale}/offers` : "/?choose"} tagline={c?.tagline ?? "Crypto offers for Asia"} />
      </div>
      {items.length > 0 && (
        <div className="navbar">
          <div className="shell">
            <Suspense fallback={<nav className="nav" />}>
              <Nav items={items} />
            </Suspense>
          </div>
        </div>
      )}
    </header>
  );
}
