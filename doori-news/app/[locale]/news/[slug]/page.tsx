import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale } from "@/lib/regions";
import { ARTICLES, NEWS_TEXT, articlesFor, findArticle, formatDate } from "@/lib/news";
import { CONTENT } from "@/lib/content";
import { SITE_NAME } from "@/lib/site";
import NewsCard from "@/components/NewsCard";
import AdSlot from "@/components/AdSlot";

// 기사 한 편: /vi/news/<slug>. 내용은 lib/news.ts 에 있습니다.
type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return ARTICLES.map((a) => ({ locale: a.locale, slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = isLocale(locale) ? findArticle(locale, slug) : undefined;
  if (!a) return {};
  return {
    title: `${a.title} - ${SITE_NAME}`,
    description: a.excerpt,
    alternates: { canonical: `/${locale}/news/${slug}` },
    openGraph: { type: "article", title: a.title, description: a.excerpt, publishedTime: a.date, images: a.image ? [a.image] : undefined },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const a = findArticle(locale, slug);
  if (!a) notFound();
  const n = NEWS_TEXT[locale];
  const others = articlesFor(locale).filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <main className="shell page">
      <div className="crumbs">
        <Link href={`/${locale}/news`}>{CONTENT[locale].home}</Link> › <Link href={`/${locale}/news?kind=${a.kind}`}>{n.kinds[a.kind]}</Link>
      </div>
      <article className="article">
        <div className="story-meta">
          <span className={`kind ${a.kind}`}>{n.kinds[a.kind]}</span>
          <time dateTime={a.date}>{formatDate(locale, a.date)}</time>
          <span>· {n.byline}</span>
        </div>
        <h1>{a.title}</h1>
        <p className="article-lead">{a.excerpt}</p>
        {a.image ? <img className="article-hero" src={a.image} alt="" /> : null}
        <AdSlot place="article-top" locale={locale} />
        <div className="prose">
          {a.body.map((s, i) => (
            <section key={i}>
              {i === 2 ? <AdSlot place="article-inline" locale={locale} /> : null}
              {s.h ? <h2>{s.h}</h2> : null}
              {s.p.map((p, j) => <p key={j}>{p}</p>)}
            </section>
          ))}
          {a.source ? (
            <p className="source">{n.source}: <a href={a.source.url} target="_blank" rel="noopener">{a.source.name}</a></p>
          ) : null}
          <p className="article-note">{n.note}</p>
        </div>
      </article>

      {others.length > 0 && (
        <>
          <div className="section-title"><span>{n.latest}</span></div>
          <div className="stories">{others.map((x) => <NewsCard key={x.slug} a={x} />)}</div>
        </>
      )}
    </main>
  );
}
