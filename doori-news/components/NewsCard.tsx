import Link from "next/link";
import { NEWS_TEXT, formatDate, type Article } from "@/lib/news";

// 기사 목록 한 칸. big 이면 첫 기사처럼 크게 보입니다.
export default function NewsCard({ a, big = false }: { a: Article; big?: boolean }) {
  const n = NEWS_TEXT[a.locale];
  return (
    <article className={big ? "story big" : "story"}>
      <Link href={`/${a.locale}/news/${a.slug}`} className="story-link">
        {a.image ? <img className="story-thumb" src={a.image} alt="" loading={big ? "eager" : "lazy"} /> : null}
        <div className="story-meta">
          <span className={`kind ${a.kind}`}>{n.kinds[a.kind]}</span>
          <time dateTime={a.date}>{formatDate(a.locale, a.date)}</time>
        </div>
        <h2 className="story-title">{a.title}</h2>
        <p className="story-excerpt">{a.excerpt}</p>
        <span className="story-more">{n.readMore} ›</span>
      </Link>
    </article>
  );
}
