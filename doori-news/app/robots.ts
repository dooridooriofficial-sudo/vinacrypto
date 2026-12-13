import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// robots.txt (2026-12-14 신설). 검색엔진 전체 허용 + sitemap.xml 위치 안내.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // 지역 선택 화면은 검색에 나올 필요가 없음
        disallow: ["/?choose"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
