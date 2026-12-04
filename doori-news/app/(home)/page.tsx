import Link from "next/link";
import { LOCALES, TEXT } from "@/lib/regions";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

// 지역 선택 화면. 서비스 대상 3개국 밖에서 접속했거나 /?choose 로 직접 연 경우에 보입니다.
export default function ChooseRegion() {
  return (
    <>
      <SiteHeader />
      <main className="shell page">
        <h1>Choose your region</h1>
        <p className="lead">Offers differ by country. Pick the page for where you live.</p>
        <div className="choices">
          {LOCALES.map((l) => (
            <Link key={l} href={`/${l}/offers`} className="choice">
              <strong>{TEXT[l].label}</strong>
              <small>/{l}/</small>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
