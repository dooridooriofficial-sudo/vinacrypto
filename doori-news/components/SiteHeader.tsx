import Link from "next/link";
import { Suspense } from "react";
import { CATEGORIES, LOCALES, TEXT, type Locale } from "@/lib/regions";
import { CONTENT } from "@/lib/content";
import { LOGO_SPLIT, SITE_NAME } from "@/lib/site";
import { NEWS_TEXT } from "@/lib/news";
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

// locale 이 없으면 지역 선택 화면용 머리말(메뉴 없음)입니다.
export default function SiteHeader({ locale }: { locale?: Locale }) {
  const c = locale ? CONTENT[locale] : null;
  const t = locale ? TEXT[locale] : null;
  const items: NavItem[] = locale && c && t
    ? [
        { href: `/${locale}/news`, label: NEWS_TEXT[locale].nav },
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
            <Suspense fallback={<nav className="nav" aria-label="Main">{items.map((it) => <Link key={it.href} href={it.href}>{it.label}</Link>)}</nav>}>
              <Nav items={items} />
            </Suspense>
          </div>
        </div>
      )}
    </header>
  );
}
