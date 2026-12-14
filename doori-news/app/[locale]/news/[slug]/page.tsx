import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { TEXT, isLocale } from "@/lib/regions";
import { ARTICLES, DESKS, NEWS_TEXT, articlesFor, findArticle, formatDate } from "@/lib/news";
import { CONTENT } from "@/lib/content";
import { FRONT } from "@/lib/front";
import { SITE_LOGO, SITE_NAME, SITE_URL } from "@/lib/site";
import { Card, Band, Ranked } from "@/components/Story";
import AdSlot from "@/components/AdSlot";
import ReferralBanner from "@/components/ReferralBanner";
import VideoSlot from "@/components/VideoSlot";
import ShareBar from "@/components/ShareBar";
import { articleSocial } from "@/lib/seo";

// 기사 한 편: /vi/news/<slug>/ . 내용은 lib/news.ts 에 있습니다.
type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return ARTICLES.map((a) => ({ locale: a.locale, slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = isLocale(locale) ? findArticle(locale, slug) : undefined;
  if (!a) return {};
  // 2026-12-14: og:image 절대 주소 + twitter:card + hreflang. 소셜(Zalo·Facebook·Telegram·X)에
  // 링크를 올렸을 때 그 나라 말 아트가 큰 카드로 뜨게 하는 값입니다.
  const url = `${SITE_URL}/${locale}/news/${slug}/`;
  return {
    title: `${a.title} - ${SITE_NAME}`,
    description: a.excerpt,
    alternates: { canonical: url, languages: { [TEXT[a.locale].htmlLang]: url } },
    ...articleSocial({ title: a.title, excerpt: a.excerpt, date: a.date, locale: a.locale, image: a.image, url }),
  };
}

// 기사 구조화 데이터 (schema.org NewsArticle + BreadcrumbList).
// 검색엔진·AI 검색이 제목·발행일·발행사·썸네일을 읽는 곳이라, 본문과 같은 값만 넣는다(없는 값은 만들지 않는다).
type Ld = Record<string, unknown>;

function articleJsonLd(
  locale: string,
  a: ReturnType<typeof findArticle>,
  deskName: string,
  section: string,
  homeName: string,
): Ld[] {
  if (!a) return [];
  const url = `${SITE_URL}/${locale}/news/${a.slug}/`;
  const listUrl = `${SITE_URL}/${locale}/news/`;
  const published = `${a.date}T00:00:00+07:00`;
  const publisher = {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}${SITE_LOGO}`, width: 512, height: 512 },
  };
  const news: Ld = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: a.title,
    description: a.excerpt,
    ...(a.image ? { image: [`${SITE_URL}${a.image}`] } : {}),
    datePublished: published,
    dateModified: published,
    inLanguage: TEXT[a.locale].htmlLang,
    articleSection: section,
    author: { "@type": "Organization", name: deskName },
    publisher,
    isAccessibleForFree: true,
    ...(a.tags?.length || a.coins?.length
      ? { keywords: [...(a.tags ?? []), ...(a.coins ?? [])].join(", ") }
      : {}),
  };
  const crumbs: Ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: homeName, item: listUrl },
      { "@type": "ListItem", position: 2, name: section, item: listUrl },
      { "@type": "ListItem", position: 3, name: a.title, item: url },
    ],
  };
  return [news, crumbs];
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const a = findArticle(locale, slug);
  if (!a) notFound();
  const n = NEWS_TEXT[locale];
  const f = FRONT[locale];
  const others = articlesFor(locale).filter((x) => x.slug !== slug).slice(0, 3);
  const ld = articleJsonLd(locale, a, a.author ? DESKS[a.author].name : n.byline, n.kinds[a.kind], CONTENT[locale].home);

  return (
    <main className="shell page">
      {ld.map((obj, i) => (
        <script
          key={i}
          type="application/ld+json"
          // 값은 전부 lib/news.ts 에서 오며, "<" 만 막아 두면 스크립트가 끊기지 않는다.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(obj).replace(/</g, "\\u003c") }}
        />
      ))}
      <div className="crumbs">
        <Link href={`/${locale}/`}>{CONTENT[locale].home}</Link> › <Link href={`/${locale}/news/`}>{n.nav}</Link>
      </div>
      <div className="article-layout">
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
        <ShareBar locale={a.locale} url={`${SITE_URL}/${a.locale}/news/${a.slug}/`} title={a.title} place="top" />
        <AdSlot place="article-top" locale={locale} />
        {a.figure ? (
          <figure className="figure">
            <img src={a.figure.src} alt="" loading="lazy" />
            <figcaption>{a.figure.caption}</figcaption>
          </figure>
        ) : null}
        <div className="prose">
          {a.body.map((s, i) => (
            <section key={i}>
              {i === 2 ? <AdSlot place="article-inline" locale={locale} /> : null}
              {s.h ? <h2>{s.h}</h2> : null}
              {s.p.map((p, j) => <p key={j} className={p.startsWith("•") ? "pt" : p.startsWith("→") ? "arrow" : undefined}>{p}</p>)}
            </section>
          ))}

          {/* 편집 의견은 사실 보도와 분리해 검은 상자에 담는다 */}
          {a.opinion?.length ? (
            <div className="opinion">
              <h2>{f.opinion}</h2>
              {a.opinion.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          ) : null}

          {/* 출처는 화면에 안 보이게 두던 규칙(2026-12-06)을 v2에서 바꿨습니다:
              원문을 인용·재구성한 기사는 아래에 작게 참고 출처를 남깁니다(복붙 방지·투명성). */}
          {a.sourceCredit ? (
            <p className="credit">
              {f.reference}: <a href={a.sourceCredit.url} target="_blank" rel="noopener noreferrer nofollow">{a.sourceCredit.name}</a>
            </p>
          ) : null}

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
          <ShareBar locale={a.locale} url={`${SITE_URL}/${a.locale}/news/${a.slug}/`} title={a.title} place="bottom" />
          <p className="article-note">{n.note}</p>
        </div>

      </article>

        <aside className="article-side">
          <div className="side-box">
            <h2>{f.trending}</h2>
            <ol className="ranked">{others.map((x) => <Ranked key={x.slug} a={x} />)}</ol>
          </div>
          <VideoSlot locale={locale} videoId={a.video?.id} title={a.video?.title} />
          <ReferralBanner locale={locale} id="binance" />
        </aside>
      </div>

      {others.length > 0 && (
        <>
          <Band chip="NEXT" name={n.latest} moreHref={`/${locale}/news/`} moreLabel={f.readAll} />
          <div className="cards">{others.map((x) => <Card key={x.slug} a={x} />)}</div>
        </>
      )}
    </main>
  );
}
