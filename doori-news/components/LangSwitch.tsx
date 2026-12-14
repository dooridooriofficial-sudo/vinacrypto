"use client";
import Link from "next/link";
import { LOCALES, TEXT } from "@/lib/regions";

// 상단 언어 전환 (VI · JA · ZH-TW).
// 누르면 1년짜리 쿠키(region)에 그 나라를 적어 두어, 다음에 "/" 로 들어와도 그 나라로 갑니다.
// 참고: 국기 이모지(🇻🇳 등)는 폰에서는 보이지만 데스크톱 크롬·리눅스에서는 글자 상자로 깨져 보여서
// 언어 코드만 씁니다. 국기 그림이 필요하면 public/flags/*.svg 를 넣고 아래 SPAN 을 <img> 로 바꾸면 됩니다.
const SHORT: Record<string, string> = { vi: "VI", ja: "JA", "zh-tw": "ZH-TW" };

export default function LangSwitch({ locale }: { locale?: string }) {
  const pick = (l: string) => {
    document.cookie = `region=${l}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  };
  return (
    <div className="langs" aria-label="Language">
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={`/${l}/`}
          hrefLang={TEXT[l].htmlLang}
          aria-current={l === locale ? "true" : undefined}
          onClick={() => pick(l)}
          title={TEXT[l].label}
        >
          {SHORT[l]}
        </Link>
      ))}
    </div>
  );
}
