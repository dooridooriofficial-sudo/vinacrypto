import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, TEXT, isLocale } from "@/lib/regions";
import { articlesFor, articlesWithCoins, NEWS_TEXT } from "@/lib/news";
import { FRONT } from "@/lib/front";
import { SITE_NAME, SITE_URL, FEATURED_VIDEO } from "@/lib/site";
import { pageSocial } from "@/lib/seo";
import { Hero, Mini, Card, HeadList, Band, Ranked, SectionBlock } from "@/components/Story";
import PortfolioStrip from "@/components/PortfolioStrip";
import ReferralBanner from "@/components/ReferralBanner";
import VideoSlot from "@/components/VideoSlot";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const f = FRONT[locale];
  return {
    title: `${SITE_NAME} — ${f.brandTag}`,
    description: f.portfolioLead,
    alternates: {
      canonical: `/${locale}/`,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [TEXT[l].htmlLang, `/${l}/`])), "x-default": `/${DEFAULT_LOCALE}/` },
    },
    ...pageSocial({
      title: `${SITE_NAME} — ${f.brandTag}`,
      description: f.portfolioLead,
      url: `${SITE_URL}/${locale}/`,
      locale,
    }),
  };
}

// 첫 화면 (v2). Times Tabloid처럼: 대표 기사 그리드 → 포트폴리오 10 → 코인 섹션 → 최신 목록, 오른쪽에 순위 기둥.
export default async function FrontPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const f = FRONT[locale];
  const all = articlesFor(locale);
  const news = all.filter((a) => a.kind === "news");
  const pool = news.length ? news : all;
  const lead = pool[0];
  const nextTwo = pool.slice(1, 3);
  const heads = pool.slice(3, 9);
  const latest = all.slice(0, 6);

  return (
    <main className="shell page">
      <div className="front">
        <div className="front-main">
          {lead ? (
            <>
              <Band chip="TOP" name={f.lead} moreHref={`/${locale}/news/`} moreLabel={f.readAll} />
              <div className="hero-grid">
                <Hero a={lead} />
                <div className="hero-side">
                  {nextTwo.map((a) => <Mini key={a.slug} a={a} />)}
                </div>
              </div>
              <HeadList items={heads} />
            </>
          ) : (
            <div className="empty">{f.empty}</div>
          )}

          <PortfolioStrip locale={locale} />

          <SectionBlock
            locale={locale}
            ticker="XRP"
            coin="xrp"
            title="Ripple · XRP Ledger"
            href={`/${locale}/xrp/`}
            items={articlesWithCoins(locale, ["XRP"]).slice(0, 6)}
            lead={f.sectionLead.xrp}
          />
          <SectionBlock
            locale={locale}
            ticker="SHIB"
            coin="shib"
            title="Shiba Inu · Shibarium"
            href={`/${locale}/shib/`}
            items={articlesWithCoins(locale, ["SHIB", "SHIBARIUM"]).slice(0, 6)}
            lead={f.sectionLead.shib}
          />
          <SectionBlock
            locale={locale}
            ticker="XLM"
            coin="xlm"
            title="Stellar · XLM"
            href={`/${locale}/xlm/`}
            items={articlesWithCoins(locale, ["XLM", "STELLAR"]).slice(0, 6)}
            lead={f.sectionLead.xlm}
          />

          <Band chip="NEWS" name={f.latest} moreHref={`/${locale}/news/`} moreLabel={f.readAll} />
          <div className="cards">
            {latest.map((a) => <Card key={a.slug} a={a} />)}
          </div>
        </div>

        <aside className="front-side">
          <div className="side-box">
            <h2>{f.trending}</h2>
            <ol className="ranked">
              {all.slice(0, 5).map((a) => <Ranked key={a.slug} a={a} />)}
            </ol>
          </div>

          <div className="side-box">
            <h2>{f.video}</h2>
            <VideoSlot locale={locale} videoId={FEATURED_VIDEO.id} title={FEATURED_VIDEO.title} />
          </div>

          <ReferralBanner locale={locale} id="binance" />

          <div className="side-box">
            <h2>{NEWS_TEXT[locale].kinds.guide}</h2>
            <ul className="heads">
              {all.filter((a) => a.kind === "guide").slice(0, 4).map((a) => (
                <li key={a.slug}>
                  <a href={`/${locale}/news/${a.slug}/`}>
                    <span className="dot" aria-hidden="true" />
                    <span className="t">{a.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
