import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, TEXT, isLocale } from "@/lib/regions";
import { KINDS, NEWS_TEXT, articlesFor, formatDate, isMain, type Kind } from "@/lib/news";
import { SITE_NAME } from "@/lib/site";
import NewsCard from "@/components/NewsCard";
import AdSlot from "@/components/AdSlot";

// 기사 목록: /vi/news, 종류별 /vi/news?kind=guide
type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ kind?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const n = NEWS_TEXT[locale];
  return {
    title: `${n.title} - ${SITE_NAME}`,
    description: n.sub,
    alternates: {
      canonical: `/${locale}/news`,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [TEXT[l].htmlLang, `/${l}/news`])), "x-default": `/${DEFAULT_LOCALE}/news` },
    },
  };
}

export default async function NewsPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const n = NEWS_TEXT[locale];
  const raw = (await searchParams).kind ?? "";
  const active = (KINDS as string[]).includes(raw) ? (raw as Kind) : "all";
  const all = articlesFor(locale);
  const shown = active === "all" ? all : all.filter((a) => a.kind === active);
  const count = (k: string) => (k === "all" ? all.length : all.filter((a) => a.kind === k).length);
  // 메인 = 다루는 코인 기사, 서브 = 일반 기사 (발행인 2026-12-06)
  const main = shown.filter(isMain);
  const sub = shown.filter((a) => !isMain(a));
  const [first, ...rest] = main.length ? main : sub;
  const subList = main.length ? sub : [];

  return (
    <main className="shell page">
      <h1>{n.title}</h1>
      <p className="lead">{n.sub}</p>

      <nav className="cats" aria-label={n.all}>
        {(["all", ...KINDS] as const).map((k) => {
          const body = (<>{k === "all" ? n.all : n.kinds[k]}<span className="n">{count(k)}</span></>);
          if (count(k) === 0) return <span key={k} className="cat off">{body}</span>;
          return (
            <Link key={k} href={k === "all" ? `/${locale}/news` : `/${locale}/news?kind=${k}`} className="cat" aria-current={k === active ? "true" : undefined}>
              {body}
            </Link>
          );
        })}
      </nav>

      {!first ? (
        <div className="empty">{n.empty}</div>
      ) : (
        <>
          <NewsCard a={first} big />
          <AdSlot place="list-inline" locale={locale} />
          {rest.length > 0 && (
            <>
              <div className="section-title"><span>{main.length ? n.mainNews : n.latest}</span></div>
              <div className="stories">{rest.map((a) => <NewsCard key={a.slug} a={a} />)}</div>
            </>
          )}
          {subList.length > 0 && (
            <>
              <div className="section-title sub"><span>{n.subNews}</span></div>
              <ul className="sub-list">
                {subList.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/${locale}/news/${a.slug}`}>
                      <span className={`kind ${a.kind}`}>{n.kinds[a.kind]}</span>
                      <span className="sub-title">{a.title}</span>
                      <time dateTime={a.date}>{formatDate(locale, a.date)}</time>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </main>
  );
}
