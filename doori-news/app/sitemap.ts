import type { MetadataRoute } from "next";
import { ARTICLES, articlesFor } from "@/lib/news";
import { LOCALES } from "@/lib/regions";
import { INFO_PAGES } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

// sitemap.xml — 검색엔진이 읽는 전체 주소 목록 (2026-12-14 신설).
// 나라별 기사 목록 · 기사 1편씩 · 안내 페이지 3종을 모두 넣습니다.
// 새 기사를 lib/news.ts 에 추가하면 다음 빌드에서 이 목록도 자동으로 늘어납니다.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    const articles = articlesFor(locale);
    // 기사가 1편도 없는 나라는 목록만 올린다 (빈 "준비 중" 화면이지만 주소는 살아 있음)
    entries.push({
      url: `${SITE_URL}/${locale}/news`,
      lastModified: articles[0]?.date ? new Date(`${articles[0].date}T00:00:00+07:00`) : undefined,
      changeFrequency: "hourly",
      priority: articles.length > 0 ? 1 : 0.4,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}/news`])),
      },
    });

    for (const page of INFO_PAGES) {
      entries.push({
        url: `${SITE_URL}/${locale}/${page}`,
        changeFrequency: "monthly",
        priority: 0.3,
        alternates: {
          languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}/${page}`])),
        },
      });
    }
  }

  // 기사는 발행 시각(날짜) 기준. 목록 우선순위보다 낮게 두되, 검색 유입의 본체라 0.8.
  for (const a of ARTICLES) {
    entries.push({
      url: `${SITE_URL}/${a.locale}/news/${a.slug}`,
      lastModified: new Date(`${a.date}T00:00:00+07:00`),
      changeFrequency: "monthly",
      priority: a.kind === "guide" ? 0.6 : 0.8,
      images: a.image ? [`${SITE_URL}${a.image}`] : undefined,
    });
  }

  return entries;
}
