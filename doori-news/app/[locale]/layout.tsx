import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, TEXT, isLocale } from "@/lib/regions";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Ticker from "@/components/Ticker";
import { ADSENSE_CLIENT } from "@/lib/ads";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// metadataBase 가 있어야 og:image·canonical 이 절대 주소로 나간다.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
};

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
  return (
    <html lang={TEXT[locale].htmlLang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;700&family=Open+Sans:wght@400;600;700&display=swap"
        />
        {ADSENSE_CLIENT ? <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} crossOrigin="anonymous" /> : null}
      </head>
      <body>
        <SiteHeader locale={locale} />
        <Ticker locale={locale} />
        {children}
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
