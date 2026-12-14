import Link from "next/link";
import { articlesFor } from "@/lib/news";
import { FRONT } from "@/lib/front";
import type { Locale } from "@/lib/regions";

// 빨간 속보 띠. 최신 기사 제목이 왼쪽으로 계속 흐릅니다(마우스를 올리면 멈춤).
// 같은 목록을 두 번 이어 붙여 끊김 없이 돌게 합니다 — CSS 애니메이션이 -50% 까지 이동.
export default function Ticker({ locale }: { locale: Locale }) {
  const f = FRONT[locale];
  const items = articlesFor(locale).slice(0, 6);
  if (!items.length) return null;
  const seq = [...items, ...items];
  return (
    <div className="ticker">
      <span className="ticker-label">● {f.breaking}</span>
      <div className="ticker-track">
        <div className="ticker-move">
          {seq.map((a, i) => (
            <span key={`${a.slug}-${i}`}>
              <Link href={`/${a.locale}/news/${a.slug}/`}>{a.title}</Link>
              <span className="sep"> ///</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
