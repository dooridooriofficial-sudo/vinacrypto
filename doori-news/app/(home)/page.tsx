"use client";
import { useEffect } from "react";
import { LOCALES, TEXT } from "@/lib/regions";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

// 첫 화면("/"). 정적 배포라 서버가 국가를 알 수 없으므로 브라우저에서 고릅니다.
//   ① 방문자가 전에 고른 나라(쿠키 region) → ② 브라우저 언어 → ③ 베트남어(기본)
// ?choose 를 붙여 들어오면 자동 이동을 하지 않고 이 선택 화면을 그대로 보여 줍니다.
const COOKIE = "region";

function pickRegion(): string {
  const saved = document.cookie.match(/(?:^|;\s*)region=([^;]+)/)?.[1];
  if (saved && (LOCALES as string[]).includes(saved)) return saved;
  const langs = [navigator.language, ...(navigator.languages ?? [])].map((l) => l.toLowerCase());
  for (const l of langs) {
    if (l.startsWith("vi")) return "vi";
    if (l.startsWith("ja")) return "ja";
    if (l.startsWith("zh")) return "zh-tw";
    if (l.startsWith("ko")) return "vi";
  }
  return "vi";
}

export default function RootPage() {
  useEffect(() => {
    if (window.location.search.includes("choose")) return;
    window.location.replace(`/${pickRegion()}/`);
  }, []);

  return (
    <>
      <SiteHeader />
      <main className="shell page">
        <h1>Choose your region</h1>
        <p className="lead">DooriNews covers XRP, SHIB, XLM and the 10-coin Doori portfolio in three languages.</p>
        <div className="cards">
          {LOCALES.map((l) => (
            <a
              key={l}
              className="card"
              href={`/${l}/`}
              onClick={() => {
                document.cookie = `${COOKIE}=${l}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
              }}
            >
              <span className="kicker">{TEXT[l].htmlLang}</span>
              <h3>{TEXT[l].label}</h3>
              <p>/{l}/</p>
            </a>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
