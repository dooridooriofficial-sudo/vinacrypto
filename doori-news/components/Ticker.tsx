import Link from "next/link";
import { articlesFor } from "@/lib/news";
import { FRONT } from "@/lib/front";
import type { Locale } from "@/lib/regions";

// 빨간 속보 띠. 최신 기사 제목이 왼쪽으로 계속 흐릅니다.
//  · 같은 목록을 두 묶음(.ticker-seq)으로 이어 붙여 -50% 까지 이동 → 끊김 없이 무한 반복
//  · 마우스를 올리거나(hover) 손가락으로 누르고 있으면(active) 멈춤 → 읽거나 누를 수 있게
//  · 제목은 그 기사로 가는 링크 (두 번째 묶음은 화면 낭독기·키보드에서 건너뜀)
export default function Ticker({ locale }: { locale: Locale }) {
  const f = FRONT[locale];
  const items = articlesFor(locale).slice(0, 6);
  if (!items.length) return null;
  return (
    <div className="ticker">
      <span className="ticker-label">● {f.breaking}</span>
      <div className="ticker-track">
        <div className="ticker-move">
          {[0, 1].map((copy) => (
            <div className="ticker-seq" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {items.map((a) => (
                <span key={`${copy}-${a.slug}`}>
                  <Link href={`/${a.locale}/news/${a.slug}/`} tabIndex={copy === 1 ? -1 : undefined}>
                    {a.title}
                  </Link>
                  <span className="sep"> ///</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
