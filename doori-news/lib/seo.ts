import type { Metadata } from "next";
import { LOCALES, TEXT, type Locale } from "@/lib/regions";
import { SITE_LOGO, SITE_NAME, SITE_URL } from "@/lib/site";

// 검색·소셜 미리보기(OG / Twitter Card) 공통 값 (2026-12-14 도리님 지시).
// Zalo·Facebook·Telegram·X·구글 모두 og:image 절대 주소를 읽으므로, 이미지 주소는 항상 SITE_URL 을 붙여 만듭니다.
export const OG_LOCALE: Record<Locale, string> = {
  vi: "vi_VN",
  ja: "ja_JP",
  "zh-tw": "zh_TW",
};

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}${SITE_LOGO}`,
  width: 512,
  height: 512,
  alt: SITE_NAME,
};

// 같은 주소 구조를 쓰는 화면(첫 화면·목록·코인 섹션·안내)의 hreflang 묶음.
// 예: altLanguages("/news/") → /vi/news/ · /ja/news/ · /zh-tw/news/ + x-default(루트, 국가 자동 분기)
export function altLanguages(path = "/"): Record<string, string> {
  let p = path.trim();
  if (!p.startsWith("/")) p = `/${p}`;
  if (!p.endsWith("/")) p = `${p}/`;
  const out: Record<string, string> = {};
  for (const l of LOCALES) out[TEXT[l].htmlLang] = `${SITE_URL}/${l}${p === "/" ? "/" : p}`;
  out["x-default"] = `${SITE_URL}/`;
  return out;
}

// 기사 한 편의 소셜 카드. og:image 는 그 기사 썸네일(나라말 아트) 절대 주소를 씁니다.
export function articleSocial(a: {
  title: string;
  excerpt: string;
  date: string;
  locale: Locale;
  image?: string;
  url: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const image = a.image ? { url: `${SITE_URL}${a.image}`, width: 1280, height: 720, alt: a.title } : DEFAULT_OG_IMAGE;
  return {
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: OG_LOCALE[a.locale],
      title: a.title,
      description: a.excerpt,
      url: a.url,
      publishedTime: a.date,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: a.title,
      description: a.excerpt,
      images: [image.url],
    },
  };
}

// 기사가 아닌 화면(첫 화면·목록·코인 섹션·안내)의 소셜 카드. 홈/목록을 SNS에 올려도 카드가 뜨게.
export function pageSocial(a: {
  title: string;
  description: string;
  url: string;
  locale: Locale;
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[a.locale],
      title: a.title,
      description: a.description,
      url: a.url,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: a.title,
      description: a.description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
