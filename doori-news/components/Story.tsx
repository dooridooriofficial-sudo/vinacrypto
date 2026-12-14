import Link from "next/link";
import { NEWS_TEXT, formatDate, type Article } from "@/lib/news";
import { FRONT } from "@/lib/front";

// 기사 한 칸의 네 가지 모양: hero(대표) · mini(옆 기사) · card(그리드) · row(제목 목록)
export function kickerOf(a: Article): string {
  return a.coins?.length ? a.coins.slice(0, 2).join(" · ") : NEWS_TEXT[a.locale].kinds[a.kind];
}
const href = (a: Article) => `/${a.locale}/news/${a.slug}/`;

export function Hero({ a }: { a: Article }) {
  return (
    <Link href={href(a)} className="hero">
      {a.image ? <img src={a.image} alt="" loading="eager" /> : null}
      <div className="hero-body">
        <span className="kicker">{a.breaking ? NEWS_TEXT[a.locale].breaking : kickerOf(a)}</span>
        <h2>{a.title}</h2>
        <p>{a.excerpt}</p>
        <time dateTime={a.date}>{formatDate(a.locale, a.date)}</time>
      </div>
    </Link>
  );
}

export function Mini({ a }: { a: Article }) {
  return (
    <Link href={href(a)} className="mini">
      {a.image ? <img src={a.image} alt="" loading="lazy" /> : null}
      <span className="kicker">{kickerOf(a)}</span>
      <h3>{a.title}</h3>
    </Link>
  );
}

export function Card({ a }: { a: Article }) {
  return (
    <Link href={href(a)} className="card">
      <span className="kicker">{kickerOf(a)}</span>
      {a.image ? <img src={a.image} alt="" loading="lazy" /> : null}
      <h3>{a.title}</h3>
      <p>{a.excerpt}</p>
      <time dateTime={a.date}>{formatDate(a.locale, a.date)}</time>
    </Link>
  );
}

export function Row({ a }: { a: Article }) {
  return (
    <li>
      <Link href={href(a)}>
        <span className="dot" aria-hidden="true" />
        <span className="t">{a.title}</span>
        <time dateTime={a.date}>{formatDate(a.locale, a.date)}</time>
      </Link>
    </li>
  );
}

// 오른쪽 "지금 많이 읽는" 순위
export function Ranked({ a }: { a: Article }) {
  return (
    <li>
      <Link href={href(a)}>
        <span className="t">
          {a.title}
          <time dateTime={a.date}>{formatDate(a.locale, a.date)}</time>
        </span>
      </Link>
    </li>
  );
}

// 섹션 띠: 검은 제목 + 빨간 칩 + 오른쪽 "모두 보기"
export function Band({ chip, name, moreHref, moreLabel }: { chip: string; name: string; moreHref?: string; moreLabel?: string }) {
  return (
    <div className="band">
      <span className="chip">{chip}</span>
      <span className="name">{name}</span>
      {moreHref && moreLabel ? <Link className="more" href={moreHref}>{moreLabel} ›</Link> : null}
    </div>
  );
}

export function HeadList({ items }: { items: Article[] }) {
  if (!items.length) return null;
  return (
    <ul className="heads">
      {items.map((a) => <Row key={a.slug} a={a} />)}
    </ul>
  );
}

export function SectionBlock({
  locale,
  ticker,
  title,
  href: more,
  items,
  lead,
}: {
  locale: Article["locale"];
  ticker: string;
  title: string;
  href: string;
  items: Article[];
  lead?: string;
}) {
  const f = FRONT[locale];
  const [first, ...rest] = items;
  return (
    <section>
      <Band chip={ticker} name={title} moreHref={more} moreLabel={f.readAll} />
      {lead ? <p className="lead" style={{ marginTop: -8 }}>{lead}</p> : null}
      {!first ? (
        <div className="empty">{f.empty}</div>
      ) : (
        <>
          <div className="hero-grid">
            <Hero a={first} />
            <div className="hero-side">
              {rest.slice(0, 2).map((a) => <Mini key={a.slug} a={a} />)}
            </div>
          </div>
          <HeadList items={rest.slice(2, 6)} />
        </>
      )}
    </section>
  );
}
