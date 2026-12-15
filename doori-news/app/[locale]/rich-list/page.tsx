import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LOCALES, TEXT, DEFAULT_LOCALE, isLocale } from "@/lib/regions";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { pageSocial } from "@/lib/seo";
import {
  RICH_BRAND,
  RICH_LIST,
  RICH_ORDER,
  RICH_UI,
  fmtInt,
  fmtPct,
  isRichReady,
} from "@/lib/rich-list";
import RichListCard from "@/components/RichListCard";
import CoinLogo from "@/components/CoinLogo";

// /{locale}/rich-list/ — DooriAnalyst Rich List (2026-12-15)
// 카드(캔버스)와 같은 숫자를 표로도 그대로 실어 검색·스크린리더·복사에 대응합니다.

type Props = { params: Promise<{ locale: string }> };

const TITLE = `Rich List — ${RICH_BRAND.analyst}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const ui = RICH_UI[locale];
  return {
    title: `${TITLE} · ${SITE_NAME}`,
    description: ui.lead,
    alternates: {
      canonical: `/${locale}/rich-list/`,
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [TEXT[l].htmlLang, `/${l}/rich-list/`])),
        "x-default": `/${DEFAULT_LOCALE}/rich-list/`,
      },
    },
    ...pageSocial({ title: `${TITLE} · ${SITE_NAME}`, description: ui.lead, url: `${SITE_URL}/${locale}/rich-list/`, locale }),
  };
}

export default async function RichListPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = RICH_UI[locale];
  const ready = RICH_ORDER.map((k) => RICH_LIST[k]).filter(isRichReady);

  return (
    <main className="shell page">
      <div className="crumbs">
        <Link href={`/${locale}/`}>{TEXT[locale].label}</Link> › <span>{RICH_BRAND.analyst}</span> ›{" "}
        <span>Rich List</span>
      </div>

      <p className="rl-eyebrow">{RICH_BRAND.analyst} · {RICH_BRAND.handle}</p>
      <h1>{ui.h1}</h1>
      <p className="lead">{ui.lead}</p>

      <RichListCard locale={locale} />

      {/* ── 데이터 표 ─────────────────────────────────────────────────────── */}
      <section className="rl-section">
        <h2>{ui.tableTitle}</h2>
        {ready.map((c) => (
          <div className="rl-table-block" key={c.key}>
            <h3>
              <CoinLogo coin={c.logo} size={26} className="rl-h3-logo" />
              {c.symbol} <span>{c.name}</span>
            </h3>
            <div className="rl-table-scroll">
              <table className="rl-table">
                <thead>
                  <tr>
                    <th scope="col">{ui.colPct}</th>
                    <th scope="col">{ui.colAcc}</th>
                    <th scope="col">{ui.colBal}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.rows.map((r) => (
                    <tr key={`${c.key}-${r.pct}`}>
                      <td>{fmtPct(r.pct)}</td>
                      <td>{fmtInt(r.accounts)}</td>
                      <td>
                        {r.label} {c.symbol}
                      </td>
                    </tr>
                  ))}
                  <tr className="is-gold">
                    <td>{fmtPct(c.gold.pct)}</td>
                    <td>{fmtInt(c.gold.accounts)}</td>
                    <td>
                      {c.gold.label} {c.symbol}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <dl className="rl-meta">
              <div>
                <dt>{ui.total}</dt>
                <dd>{fmtInt(c.totalAccounts)}</dd>
              </div>
              <div>
                <dt>{ui.updated}</dt>
                <dd>{c.asOf}</dd>
              </div>
              <div>
                <dt>{ui.source}</dt>
                <dd>{c.source}</dd>
              </div>
            </dl>
          </div>
        ))}
      </section>

      {/* ── 읽는 법 ───────────────────────────────────────────────────────── */}
      <section className="rl-section">
        <h2>{ui.methodTitle}</h2>
        <ul className="rl-method">
          {ui.method.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <p className="rl-note">{ui.note}</p>
      </section>
    </main>
  );
}
