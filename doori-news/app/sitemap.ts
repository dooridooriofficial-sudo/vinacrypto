import type { MetadataRoute } from "next";
import { ARTICLES, articlesFor } from "@/lib/news";
import { LOCALES } from "@/lib/regions";
import { INFO_PAGES } from "@/lib/content";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://vinacrypto.vercel.app").replace(/\/+$/, "");

// sitemap.xml — 검색엔진이 읽는 전체 주소 목록.
// v2(2026-12-14): 정적 배포(trailingSlash)에 맞춰 모든 주소 끝에 "/" 를 붙이고,
// 첫 화면과 코인 섹션(XRP·SHIB·XLM·포트폴리오10)을 추가했습니다.
export const dynamic = "force-static";

const SECTIONS = ["xrp", "shib", "xlm", "portfolio", "rich-list"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    const articles = articlesFor(locale);
    entries.push({
      url: `${SITE_URL}/${locale}/`,
      lastModified: articles[0]?.date ? new Date(`${articles[0].date}T00:00:00+07:00`) : undefined,
      changeFrequency: "hourly",
      priority: 1,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}/`])) },
    });
    entries.push({
      url: `${SITE_URL}/${locale}/news/`,
      lastModified: articles[0]?.date ? new Date(`${articles[0].date}T00:00:00+07:00`) : undefined,
      changeFrequency: "hourly",
      priority: 0.9,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}/news/`])) },
    });

    for (const s of SECTIONS) {
      entries.push({
        url: `${SITE_URL}/${locale}/${s}/`,
        changeFrequency: "hourly",
        priority: 0.9,
        alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}/${s}/`])) },
      });
    }

    for (const page of INFO_PAGES) {
      entries.push({
        url: `${SITE_URL}/${locale}/${page}/`,
        changeFrequency: "monthly",
        priority: 0.3,
        alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}/${page}/`])) },
      });
    }
  }

  for (const a of ARTICLES) {
    entries.push({
      url: `${SITE_URL}/${a.locale}/news/${a.slug}/`,
      lastModified: new Date(`${a.date}T00:00:00+07:00`),
      changeFrequency: "monthly",
      priority: a.kind === "guide" ? 0.6 : 0.8,
      images: a.image ? [`${SITE_URL}${a.image}`] : undefined,
    });
  }

  return entries;
}
