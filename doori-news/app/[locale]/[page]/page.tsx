import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, TEXT, isLocale } from "@/lib/regions";
import { CONTENT, INFO_PAGES, isInfoPage } from "@/lib/content";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";
import { pageSocial } from "@/lib/seo";

// 안내 페이지: /vi/about-us, /ja/contact-us, /zh-tw/disclaimer 등. 내용은 lib/content.ts 에 있습니다.

type Props = { params: Promise<{ locale: string; page: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => INFO_PAGES.map((page) => ({ locale, page })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, page } = await params;
  if (!isLocale(locale) || !isInfoPage(page)) return {};
  return {
    title: `${CONTENT[locale].pages[page].title} - ${SITE_NAME}`,
    alternates: {
      canonical: `/${locale}/${page}`,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [TEXT[l].htmlLang, `/${l}/${page}`])), "x-default": `/${DEFAULT_LOCALE}/${page}` },
    },
    ...pageSocial({
      title: `${CONTENT[locale].pages[page].title} - ${SITE_NAME}`,
      description: CONTENT[locale].pages[page].sections[0]?.p?.slice(0, 150) ?? CONTENT[locale].pages[page].title,
      url: `${SITE_URL}/${locale}/${page}`,
      locale,
    }),
  };
}

export default async function InfoPageView({ params }: Props) {
  const { locale, page } = await params;
  if (!isLocale(locale) || !isInfoPage(page)) notFound();
  const c = CONTENT[locale];
  const doc = c.pages[page];
  return (
    <main className="shell page">
      <div className="crumbs">
        <Link href={`/${locale}/news`}>{c.home}</Link> › <span>{doc.title}</span>
      </div>
      <h1>{doc.title}</h1>
      <div className="prose">
        {doc.sections.map((s, i) => {
          const [before, after] = s.p.split("{email}");
          return (
            <section key={i}>
              {s.h ? <h2>{s.h}</h2> : null}
              <p>
                {before}
                {after !== undefined ? <><strong className="email">{CONTACT_EMAIL}</strong>{after}</> : null}
              </p>
            </section>
          );
        })}
      </div>
    </main>
  );
}
