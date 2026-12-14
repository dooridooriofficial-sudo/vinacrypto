import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, TEXT, isLocale } from "@/lib/regions";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ADSENSE_CLIENT } from "@/lib/ads";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// metadataBase 가 있어야 og:image·canonical 이 절대 주소로 나간다.
// (없으면 상대 경로 썸네일이 깨진 주소로 나가 SNS·텔레그램 미리보기가 비어 보임)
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
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&family=Roboto:wght@400;500;700&display=swap" />
        {ADSENSE_CLIENT ? <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} crossOrigin="anonymous" /> : null}
      </head>
      <body>
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
