import Link from "next/link";
import { LOCALES, TEXT } from "@/lib/regions";

// 지역 선택 화면. 서비스 대상 3개국 밖에서 접속했거나 /?choose 로 직접 연 경우에 보입니다.
export default function ChooseRegion() {
  return (
    <>
      <header className="site-head">
        <div className="shell">
          <div className="brand">Offers<span>.</span></div>
        </div>
      </header>
      <main className="shell">
        <div>
          <h1>Choose your region</h1>
          <p className="sub">Offers differ by country. Pick the page for where you live.</p>
        </div>
        <div className="choices">
          {LOCALES.map((l) => (
            <Link key={l} href={`/${l}/offers`} className="choice">
              <strong>{TEXT[l].label}</strong>
              <small>/{l}/</small>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
