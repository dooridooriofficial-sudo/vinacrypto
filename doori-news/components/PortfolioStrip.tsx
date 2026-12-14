import Link from "next/link";
import { PORTFOLIO, FRONT } from "@/lib/front";
import type { Locale } from "@/lib/regions";
import CoinLogo from "@/components/CoinLogo";

// 첫 화면의 "포트폴리오 10" 띠. 코인을 누르면 그 코인 섹션으로 갑니다.
export default function PortfolioStrip({ locale }: { locale: Locale }) {
  const f = FRONT[locale];
  return (
    <section className="pf">
      <h2>
        {f.portfolioTitle.split("10")[0]}
        <em>10</em>
        {f.portfolioTitle.split("10")[1] ?? ""}
      </h2>
      <div className="pf-head">
        <p>{f.portfolioLead}</p>
        <Link href={`/${locale}/portfolio/`} className="pf-more">{f.readAll} ›</Link>
      </div>
      <div className="pf-grid">
        {PORTFOLIO.map((c) => (
          <Link key={c.key} href={`/${locale}/${c.section ?? "portfolio"}/`} className="pf-card">
            <span className="pf-top">
              <CoinLogo coin={c.key} size={26} />
              <span className="tick" style={{ color: c.accent }}>{c.ticker}</span>
            </span>
            <span className="role">{c.role[locale]}</span>
            <span className="bar" style={{ background: c.accent }} />
          </Link>
        ))}
      </div>
    </section>
  );
}
