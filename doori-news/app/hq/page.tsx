import Link from "next/link";
import { type Locale } from "@/lib/regions";
import { articlesFor, formatDate } from "@/lib/news";

// 도리뉴스 통합 관리 허브 (2026-12-14 도리님 지시).
//  · 독자 화면의 언어 버튼을 없앤 대신, 여기서 베트남·일본·대만을 한 번에 넘겨 봅니다.
//  · 독자 메뉴에는 링크하지 않고, 레이아웃에서 noindex·nofollow 를 겁니다.
//  · 모든 링크는 새 탭으로 열려서, 세 나라를 나란히 띄워 놓고 비교할 수 있습니다.

const COUNTRIES: { locale: Locale; flag: string; name: string; note: string }[] = [
  { locale: "vi", flag: "🇻🇳", name: "베트남", note: "기본 언어 · 독자 1순위" },
  { locale: "ja", flag: "🇯🇵", name: "일본", note: "JP 접속 자동 분기" },
  { locale: "zh-tw", flag: "🇹🇼", name: "대만", note: "TW·HK·MO 자동 분기" },
];

const SECTIONS: { path: string; label: string }[] = [
  { path: "", label: "메인" },
  { path: "xrp/", label: "XRP" },
  { path: "shib/", label: "SHIB" },
  { path: "xlm/", label: "XLM" },
  { path: "portfolio/", label: "포트폴리오 10" },
];

// 같은 사건을 세 나라 말로 비교하는 대표 기사(2026-12-14 G20 리플 특보)
const STORY: { locale: Locale; flag: string; slug: string; title: string }[] = [
  { locale: "vi", flag: "🇻🇳", slug: "xrp-ngoi-cung-jpmorgan-visa-imf-ban-soan-luat-g20", title: "베트남어" },
  { locale: "ja", flag: "🇯🇵", slug: "xrp-jpmorgan-visa-imf-to-g20-rule-table", title: "일본어" },
  { locale: "zh-tw", flag: "🇹🇼", slug: "xrp-yu-mogen-dachang-visa-imf-tong-zhuo-g20-guize", title: "대만 번체" },
];

const card: React.CSSProperties = { background: "#141414", border: "1px solid #2a2a2a", padding: 18 };
const linkBtn: React.CSSProperties = {
  display: "inline-block",
  padding: "9px 14px",
  border: "1px solid #3a3a3a",
  color: "#fff",
  textDecoration: "none",
  fontSize: 15,
  fontWeight: 700,
};

export default function HqPage() {
  const news = COUNTRIES.map((c) => ({ ...c, items: articlesFor(c.locale).slice(0, 5), total: articlesFor(c.locale).length }));

  return (
    <main style={{ background: "#0b0b0b", color: "#fff", minHeight: "100vh", padding: "26px 20px 60px", fontFamily: "system-ui, -apple-system, 'Malgun Gothic', sans-serif" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <p style={{ color: "#ff5a5f", fontWeight: 800, letterSpacing: ".12em", fontSize: 13, margin: "0 0 6px" }}>DOORINEWS · ADMIN</p>
        <h1 style={{ fontSize: 30, margin: "0 0 8px", lineHeight: 1.2, color: "#fff" }}>통합 관리 허브</h1>
        <p style={{ color: "#9a9a9a", margin: "0 0 26px", fontSize: 15 }}>
          독자 메뉴에는 없는 페이지입니다. 검색 노출은 <b>noindex·nofollow</b> 로 막아 두었습니다. 링크는 모두 새 탭에서 열립니다.
        </p>

        {/* 나라별 바로가기 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 14, marginBottom: 30 }}>
          {news.map((c) => (
            <section key={c.locale} style={card}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 4 }}>
                <span style={{ fontSize: 26, lineHeight: 1 }}>{c.flag}</span>
                <h2 style={{ fontSize: 22, margin: 0, color: "#fff" }}>{c.name}</h2>
                <span style={{ color: "#7d7d7d", fontSize: 13 }}>/{c.locale}/ · 기사 {c.total}편</span>
              </div>
              <p style={{ color: "#8a8a8a", fontSize: 13, margin: "0 0 14px" }}>{c.note}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {SECTIONS.map((s) => (
                  <a key={s.path} href={`/${c.locale}/${s.path}`} target="_blank" rel="noreferrer" style={linkBtn}>
                    {s.label}
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* 같은 사건 3개국어 비교 */}
        <h2 style={{ fontSize: 20, margin: "0 0 10px", borderTop: "1px solid #2a2a2a", paddingTop: 20, color: "#fff" }}>같은 사건 · 3개국어 비교</h2>
        <p style={{ color: "#8a8a8a", fontSize: 14, margin: "0 0 12px" }}>G20 리플 특보 — 나라 말 제목·썸네일·본문이 한 번에 열립니다.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 10, marginBottom: 32 }}>
          {STORY.map((s) => (
            <a
              key={s.locale}
              href={`/${s.locale}/news/${s.slug}/`}
              target="_blank"
              rel="noreferrer"
              style={{ ...card, display: "block", color: "#fff", textDecoration: "none" }}
            >
              <div style={{ fontSize: 20, marginBottom: 6 }}>{s.flag} <span style={{ fontSize: 14, color: "#9a9a9a" }}>{s.title}</span></div>
              <div style={{ fontSize: 15, lineHeight: 1.45 }}>/{s.locale}/news/{s.slug}/</div>
            </a>
          ))}
        </div>

        {/* 나라별 최근 발행 기사 */}
        <h2 style={{ fontSize: 20, margin: "0 0 10px", borderTop: "1px solid #2a2a2a", paddingTop: 20, color: "#fff" }}>최근 발행 기사</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 14 }}>
          {news.map((c) => (
            <section key={c.locale} style={card}>
              <h3 style={{ fontSize: 17, margin: "0 0 12px", color: "#fff" }}>{c.flag} {c.name}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10 }}>
                {c.items.map((a) => (
                  <li key={a.slug} style={{ borderTop: "1px solid #232323", paddingTop: 9 }}>
                    <a
                      href={`/${a.locale}/news/${a.slug}/`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "#fff", textDecoration: "none", fontSize: 14.5, lineHeight: 1.45, display: "block" }}
                    >
                      {a.title}
                    </a>
                    <span style={{ color: "#777", fontSize: 12.5 }}>
                      {formatDate(a.locale, a.date)} · {a.kind === "news" ? "뉴스" : "가이드"}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p style={{ color: "#6f6f6f", fontSize: 13, marginTop: 30 }}>
          정식 주소는 <b>doorinews.com</b> 입니다(네임서버 연결 후). 미리보기는 <b>doorinews-static.pages.dev</b>.{" "}
          <Link href="/" style={{ color: "#ff8d90" }}>루트(/)</Link> 는 접속 국가로 자동 분기합니다.
        </p>
      </div>
    </main>
  );
}
