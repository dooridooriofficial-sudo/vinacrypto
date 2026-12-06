import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale } from "@/lib/regions";
import { ARTICLES, DESKS, NEWS_TEXT, articlesFor, findArticle, formatDate } from "@/lib/news";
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
          <span>· {a.author ? DESKS[a.author].name : n.byline}</span>
        </div>
        {a.breaking ? <span className="breaking">{n.breaking}</span> : null}
        <h1>{a.title}</h1>
        {a.summary ? (
          <div className="summary-box">
            <div className="summary-title">{n.summary}</div>
            <ul>{a.summary.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </div>
        ) : (
          <p className="article-lead">{a.excerpt}</p>
        )}
        {a.image ? <img className="article-hero" src={a.image} alt="" /> : null}
        <AdSlot place="article-top" locale={locale} />
        <div className="prose">
          {a.body.map((s, i) => (
            <section key={i}>
              {i === 2 ? <AdSlot place="article-inline" locale={locale} /> : null}
              {s.h ? <h2>{s.h}</h2> : null}
              {s.p.map((p, j) => <p key={j} className={p.startsWith("•") ? "pt" : p.startsWith("→") ? "arrow" : undefined}>{p}</p>)}
            </section>
          ))}
          {/* 출처는 화면에 안 보임 (발행인 2026-12-06 "출처는 다 빼"). a.source 는 내부 기록으로만 남김 */}
          {a.tags?.length || a.coins?.length ? (
            <div className="article-tags">
              {a.tags?.map((t) => <span key={t} className="hashtag">#{t}</span>)}
              {a.coins?.map((c) => <span key={c} className="coin-chip">{c}</span>)}
            </div>
          ) : null}
          {a.author ? (
            <div className="desk-box">
              <strong>{DESKS[a.author].name}</strong>
              <p>{DESKS[a.author].intro}</p>
            </div>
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
