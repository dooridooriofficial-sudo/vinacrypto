import Link from "next/link";
import { TEXT, type Locale } from "@/lib/regions";
import { KINDS, NEWS_TEXT } from "@/lib/news";
import { CONTENT, INFO_PAGES } from "@/lib/content";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";
import { Logo } from "./SiteHeader";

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
  return (
    <footer className="footer">
      <div className="shell footer-cols">
        <div className="footer-about">
          <Logo href={`/${locale}/news`} tagline={c.tagline} />
          <h2>{c.footer.aboutH}</h2>
          <p>{c.footer.about}</p>
          <p>{c.footer.contact} <span className="email">{CONTACT_EMAIL}</span></p>
          <p className="legal">{t.foot}</p>
        </div>
        <div>
          <h2>{c.footer.catsH}</h2>
          <ul>
            {KINDS.map((k) => (
              <li key={k}><Link href={`/${locale}/news?kind=${k}`}>{NEWS_TEXT[locale].kinds[k]}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{c.footer.companyH}</h2>
          <ul>
            {INFO_PAGES.map((p) => (
              <li key={p}><Link href={`/${locale}/${p}`}>{c.pages[p].title}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="subfooter">
        <div className="shell">
          <span>© {year} {SITE_NAME}. {c.footer.rights}</span>
          <span className="sublinks">
            {INFO_PAGES.map((p) => (
              <Link key={p} href={`/${locale}/${p}`}>{c.pages[p].title}</Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
