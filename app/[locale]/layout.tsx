import "../globals.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, TEXT, isLocale } from "@/lib/regions";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = TEXT[locale];
  return (
    <html lang={t.htmlLang}>
      <body>
        <header className="site-head">
          <div className="shell">
            <Link href={`/${locale}/offers`} className="brand">Offers<span>.</span></Link>
            <nav className="regions" aria-label="Region">
              {LOCALES.map((l) => (
                <Link key={l} href={`/${l}/offers`} className="region" aria-current={l === locale ? "true" : undefined}>
                  {TEXT[l].label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <div className="notice"><div className="shell">{t.notice}</div></div>
        {children}
        <footer className="foot"><div className="shell">{t.foot}</div></footer>
      </body>
    </html>
  );
}
