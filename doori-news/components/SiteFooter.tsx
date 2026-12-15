import Link from "next/link";
import { TEXT, type Locale } from "@/lib/regions";
import { FRONT } from "@/lib/front";
import { CONTENT, INFO_PAGES } from "@/lib/content";
import { AD_EMAIL, CONTACT_EMAIL, SITE_NAME, TELEGRAM_URL, X_URL, YOUTUBE_CHANNEL } from "@/lib/site";
import { Logo } from "./SiteHeader";
import { RICH_UI } from "@/lib/rich-list";

export default function SiteFooter({ locale }: { locale?: Locale }) {
  const year = new Date().getFullYear();
  if (!locale) {
    return (
      <footer className="footer">
        <div className="subfooter"><div className="shell">© {year} {SITE_NAME}. All Rights Reserved.</div></div>
      </footer>
    );
  }
  const c = CONTENT[locale];
  const t = TEXT[locale];
  const f = FRONT[locale];
  const sections = [
    { href: `/${locale}/xrp/`, label: f.nav.xrp },
    { href: `/${locale}/shib/`, label: f.nav.shib },
    { href: `/${locale}/xlm/`, label: f.nav.xlm },
    { href: `/${locale}/rich-list/`, label: RICH_UI[locale].nav },
    { href: `/${locale}/portfolio/`, label: f.nav.portfolio },
    { href: `/${locale}/news/`, label: f.nav.news },
  ];
  return (
    <footer className="footer">
      <div className="shell footer-cols">
        <div className="footer-about">
          <Logo href={`/${locale}/`} tagline={c.tagline} />
          <h2>{c.footer.aboutH}</h2>
          <p>{c.footer.about}</p>
          <p>{c.footer.contact} <span className="email">{CONTACT_EMAIL}</span></p>
          {AD_EMAIL ? <p>Ads: <span className="email">{AD_EMAIL}</span></p> : null}
          <p className="social">
            {YOUTUBE_CHANNEL ? <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">YouTube</a> : null}
            {YOUTUBE_CHANNEL && (TELEGRAM_URL || X_URL) ? " · " : null}
            {TELEGRAM_URL ? <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">Telegram</a> : null}
            {TELEGRAM_URL && X_URL ? " · " : null}
            {X_URL ? <a href={X_URL} target="_blank" rel="noopener noreferrer">X</a> : null}
          </p>
          <p className="legal">{t.foot}</p>
        </div>
        <div>
          <h2>{c.footer.catsH}</h2>
          <ul>
            {sections.map((s) => <li key={s.href}><Link href={s.href}>{s.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2>{f.portfolioTitle}</h2>
          <ul>
            <li><Link href={`/${locale}/portfolio/`}>{f.readAll}</Link></li>
            <li><Link href={`/${locale}/xrp/`}>XRP</Link></li>
            <li><Link href={`/${locale}/shib/`}>SHIB</Link></li>
            <li><Link href={`/${locale}/xlm/`}>XLM</Link></li>
          </ul>
        </div>
        <div>
          <h2>{c.footer.companyH}</h2>
          <ul>
            {INFO_PAGES.map((p) => (
              <li key={p}><Link href={`/${locale}/${p}/`}>{c.pages[p].title}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="subfooter">
        <div className="shell">
          <span>© {year} {SITE_NAME}. {c.footer.rights}</span>
          <span className="sublinks">
            {INFO_PAGES.map((p) => (
              <Link key={p} href={`/${locale}/${p}/`}>{c.pages[p].title}</Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
