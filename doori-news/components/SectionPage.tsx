import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LOCALES, TEXT, DEFAULT_LOCALE, type Locale } from "@/lib/regions";
import { articlesWithCoins, formatDate } from "@/lib/news";
import { FRONT, PORTFOLIO, customSectionTickers } from "@/lib/front";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { pageSocial } from "@/lib/seo";
import { Hero, Card, Band } from "@/components/Story";
import ReferralBanner from "@/components/ReferralBanner";
import CoinLogo from "@/components/CoinLogo";

export type SectionKey = "xrp" | "shib" | "xlm" | "portfolio";

const TITLES: Record<SectionKey, string> = {
  xrp: "Ripple · XRP Ledger",
  shib: "Shiba Inu · Shibarium",
  xlm: "Stellar · XLM",
  portfolio: "PORTFOLIO 10",
};

export function sectionMeta(locale: Locale, section: SectionKey): Metadata {
  const f = FRONT[locale];
  return {
    title: `${TITLES[section]} — ${SITE_NAME}`,
    description: f.sectionLead[section],
    alternates: {
      canonical: `/${locale}/${section}/`,
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [TEXT[l].htmlLang, `/${l}/${section}/`])),
        "x-default": `/${DEFAULT_LOCALE}/${section}/`,
      },
    },
    ...pageSocial({
      title: `${TITLES[section]} — ${SITE_NAME}`,
      description: f.sectionLead[section],
      url: `${SITE_URL}/${locale}/${section}/`,
      locale,
    }),
  };
}

// 코인 섹션 페이지 (XRP · SHIB · XLM · 포트폴리오10).
// 기사가 아직 없어도 "준비 중" 대신 코인 프로필 카드를 먼저 보여 줍니다.
export default function SectionPage({ locale, section }: { locale: string; section: SectionKey }) {
  if (!(locale in FRONT)) notFound();
  const l = locale as Locale;
  const f = FRONT[l];
  const tickers = customSectionTickers(section) ?? [];
  const items = articlesWithCoins(l, tickers);
  const [first, ...rest] = items;
  const coin = PORTFOLIO.find((c) => c.section === section);
  const others = PORTFOLIO.filter((c) => c.section && c.section !== section).slice(0, 3);

  return (
    <main className="shell page">
      <div className="crumbs">
        <Link href={`/${l}/`}>{f.nav.home}</Link> › <span>{TITLES[section]}</span>
      </div>
      <h1>
        {coin ? <CoinLogo coin={coin.key} size={40} className="h1-logo" /> : null}
        {section === "portfolio" ? f.portfolioTitle : `${coin ? coin.ticker + " · " : ""}${TITLES[section]}`}
      </h1>
      <p className="lead">{f.sectionLead[section]}</p>

      {section === "portfolio" ? (
        <div className="pf" style={{ marginBottom: 30 }}>
          <h2>{f.portfolioTitle}</h2>
          <p>{f.portfolioLead}</p>
          <div className="pf-grid">
            {PORTFOLIO.map((c) => (
              <Link key={c.key} href={`/${l}/${c.section ?? "portfolio"}/`} className="pf-card">
                <span className="pf-top">
                  <CoinLogo coin={c.key} size={26} />
                  <span className="tick" style={{ color: c.accent }}>{c.ticker}</span>
                </span>
                <span className="role">{c.role[l]}</span>
                <span className="bar" style={{ background: c.accent }} />
              </Link>
            ))}
          </div>
        </div>
      ) : coin ? (
        <div className="profile">
          <span className="eyebrow">{f.coinProfile}</span>
          <h2>{coin.ticker} — {coin.role[l]}</h2>
          <p>{coin.profile[l]}</p>
        </div>
      ) : null}

      {section === "portfolio" ? (
        <div className="cards" style={{ marginBottom: 34 }}>
          {PORTFOLIO.map((c) => (
            <article key={c.key} className="card">
              <CoinLogo coin={c.key} size={34} className="card-logo" />
              <span className="kicker" style={{ color: c.accent }}>{c.ticker}</span>
              <h3>{c.role[l]}</h3>
              <p>{c.profile[l]}</p>
            </article>
          ))}
        </div>
      ) : null}

      <Band chip={section === "portfolio" ? "10" : TITLES[section].split(" · ")[0]} name={f.nav.news} />
      {!first ? (
        <div className="empty">{f.empty}</div>
      ) : (
        <>
          <div className="hero-grid" style={{ marginBottom: 26 }}>
            <Hero a={first} />
            <div className="hero-side">
              {rest.slice(0, 2).map((a) => (
                <article key={a.slug} className="mini">
                  <Link href={`/${a.locale}/news/${a.slug}/`}>
                    <span className="kicker">{formatDate(a.locale, a.date)}</span>
                    <h3>{a.title}</h3>
                  </Link>
                </article>
              ))}
            </div>
          </div>
          <div className="cards">
            {rest.slice(2).map((a) => <Card key={a.slug} a={a} />)}
          </div>
        </>
      )}

      <ReferralBanner locale={l} id="binance" />

      <Band chip="MORE" name={f.portfolioTitle} moreHref={`/${l}/portfolio/`} moreLabel={f.readAll} />
      <div className="cards">
        {others.map((c) => (
          <Link key={c.key} href={`/${l}/${c.section}/`} className="card">
            <span className="kicker" style={{ color: c.accent }}>{c.ticker}</span>
            <h3>{c.role[l]}</h3>
            <p>{c.profile[l]}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
