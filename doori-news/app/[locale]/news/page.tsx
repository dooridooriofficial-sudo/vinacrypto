import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, TEXT, isLocale } from "@/lib/regions";
import { NEWS_TEXT, articlesFor, formatDate } from "@/lib/news";
import { FRONT } from "@/lib/front";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { pageSocial } from "@/lib/seo";
import { Hero, Card, Band } from "@/components/Story";
import ReferralBanner from "@/components/ReferralBanner";

// 기사 전체 목록: /vi/news/
// 정적 배포라 주소에 붙는 ?kind= 필터를 쓸 수 없어, 한 화면에 "뉴스"와 "가이드"를 나눠 놓았습니다.
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const n = NEWS_TEXT[locale];
  return {
    title: `${n.title} - ${SITE_NAME}`,
    description: n.sub,
    alternates: {
      canonical: `/${locale}/news/`,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [TEXT[l].htmlLang, `/${l}/news/`])), "x-default": `/${DEFAULT_LOCALE}/news/` },
    },
    ...pageSocial({ title: `${n.title} - ${SITE_NAME}`, description: n.sub, url: `${SITE_URL}/${locale}/news/`, locale }),
  };
}

export default async function NewsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const n = NEWS_TEXT[locale];
  const f = FRONT[locale];
  const all = articlesFor(locale);
  const news = all.filter((a) => a.kind === "news");
  const guides = all.filter((a) => a.kind === "guide");
  const [first, ...rest] = news;

  return (
    <main className="shell page">
      <div className="crumbs">
        <Link href={`/${locale}/`}>{f.nav.home}</Link> › <span>{n.nav}</span>
      </div>
      <h1>{n.title}</h1>
      <p className="lead">{n.sub}</p>

      <nav className="cats" aria-label={n.all}>
        <span className="cat" aria-current="true">{n.all}<span className="n">{all.length}</span></span>
        <span className="cat">{n.kinds.news}<span className="n">{news.length}</span></span>
        <span className="cat">{n.kinds.guide}<span className="n">{guides.length}</span></span>
      </nav>

      {!first ? (
        <div className="empty">{n.empty}</div>
      ) : (
        <>
          <Hero a={first} />
          <Band chip="NEWS" name={n.kinds.news} />
          <div className="cards">
            {rest.map((a) => <Card key={a.slug} a={a} />)}
          </div>
        </>
      )}

      <ReferralBanner locale={locale} id="binance" />

      {guides.length > 0 && (
        <>
          <Band chip="GUIDE" name={n.kinds.guide} />
          <ul className="sub-list">
            {guides.map((a) => (
              <li key={a.slug}>
                <Link href={`/${a.locale}/news/${a.slug}/`}>
                  <span className={`kind ${a.kind}`}>{n.kinds[a.kind]}</span>
                  <span className="sub-title">{a.title}</span>
                  <time dateTime={a.date}>{formatDate(a.locale, a.date)}</time>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
