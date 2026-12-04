import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES, DEFAULT_LOCALE, LOCALES, TEXT, isCategory, isLocale } from "@/lib/regions";
import { offersFor } from "@/lib/offers";
import { CONTENT } from "@/lib/content";
import { SITE_NAME } from "@/lib/site";
import { NEWS_TEXT, articlesFor } from "@/lib/news";
import NewsCard from "@/components/NewsCard";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = TEXT[locale];
  return {
    title: `${t.title} - ${SITE_NAME}`,
    description: t.sub,
    // 검색엔진에 "같은 페이지의 나라별 버전"임을 알려 줍니다.
    alternates: {
      canonical: `/${locale}/offers`,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [TEXT[l].htmlLang, `/${l}/offers`])), "x-default": `/${DEFAULT_LOCALE}/offers` },
    },
  };
}

export default async function OffersPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = TEXT[locale];

  const raw = ((await searchParams).category ?? "").toLowerCase(); // ?category=Card 도 허용
  const active = isCategory(raw) ? raw : "all";

  const all = offersFor(locale);
  const shown = active === "all" ? all : all.filter((o) => o.category === active);
  const n = (c: string) => (c === "all" ? all.length : all.filter((o) => o.category === c).length);

  return (
    <main className="shell page">
      <h1>{t.title}</h1>
      <p className="lead">{t.sub}</p>

      <div className="section-title"><span>{active === "all" ? CONTENT[locale].latest : t.cats[active]}</span></div>

      <nav className="cats" aria-label={t.all}>
        {(["all", ...CATEGORIES] as const).map((c) => {
          const label = c === "all" ? t.all : t.cats[c];
          const body = (<>{label}<span className="n">{n(c)}</span></>);
          if (n(c) === 0) return <span key={c} className="cat off">{body}</span>;
          return (
            <Link
              key={c}
              href={c === "all" ? `/${locale}/offers` : `/${locale}/offers?category=${c}`}
              className="cat"
              aria-current={c === active ? "true" : undefined}
            >
              {body}
            </Link>
          );
        })}
      </nav>

      <div className="count">{t.count(shown.length)}</div>

      {shown.length === 0 ? (
        <div className="empty">{t.empty}</div>
      ) : (
        <div className="grid">
          {shown.map((o) => (
            <article key={o.id} className="offer">
              <div className="offer-top">
                <div className="logo" aria-hidden="true">{o.name.slice(-1)}</div>
                <div>
                  <div className="name">{o.name}</div>
                  <div className="tags">
                    <span className="tag">{t.cats[o.category]}</span>
                    <span className="tag ad">{t.ad}</span>
                    {o.registered && t.registered ? <span className="tag ok">{t.registered}</span> : null}
                  </div>
                </div>
              </div>
              <div className="perk">{o.perk}</div>
              <div className="cond"><b>{t.cond}</b> {o.cond}</div>
              {/* sponsored: 제휴 링크임을 검색엔진에 알림 */}
              <a className="cta" href={o.url} target="_blank" rel="sponsored nofollow noopener">{t.cta}</a>
            </article>
          ))}
        </div>
      )}

      <p className="notice">{t.notice}</p>

      {articlesFor(locale).length > 0 && (
        <section className="home-news">
          <div className="section-title"><span>{NEWS_TEXT[locale].latest}</span></div>
          <div className="stories">{articlesFor(locale).slice(0, 3).map((a) => <NewsCard key={a.slug} a={a} />)}</div>
          <p className="notice"><Link href={`/${locale}/news`}>{NEWS_TEXT[locale].more} ›</Link></p>
        </section>
      )}
    </main>
  );
}
