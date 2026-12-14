import "../globals.css";
import type { Metadata } from "next";

// /hq/ — 도리님 전용 통합 관리 허브.
// 독자 메뉴에는 링크하지 않고, 검색에도 잡히지 않게 noindex·nofollow 를 겁니다.
export const metadata: Metadata = {
  title: "도리뉴스 통합 관리 허브",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function HqLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
