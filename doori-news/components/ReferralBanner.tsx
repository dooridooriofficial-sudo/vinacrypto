import { FRONT } from "@/lib/front";
import { partnerFor } from "@/lib/site";
import type { Locale } from "@/lib/regions";

// 기사·목록 아래 제휴 배너. 링크는 lib/site.ts 의 확인된 제휴만 씁니다.
// 표시 규칙: 광고 표시 + 제휴 고지 + rel="sponsored noopener".
const DISCLOSE: Record<string, string> = {
  vi: "Liên kết giới thiệu: DooriNews có thể nhận hoa hồng, giá bạn trả không đổi.",
  ja: "紹介リンクです。DooriNews が報酬を受け取る場合があります（利用者の負担は変わりません）。",
  "zh-tw": "此為推薦連結，DooriNews 可能獲得回饋，不影響您的費用。",
};

export default function ReferralBanner({ locale, id = "binance" }: { locale: string; id?: string }) {
  const p = partnerFor(locale, id);
  if (!p) return null;
  const f = FRONT[(locale as Locale) in FRONT ? (locale as Locale) : "vi"];
  return (
    <aside className="referral" aria-label={f.partner}>
      <div>
        <span className="eyebrow">{f.partner}</span>
        <strong>{p.name}</strong>
        <p>{p.note[locale] ?? p.note.vi}</p>
        <p style={{ marginTop: 6, fontSize: 11.5 }}>{DISCLOSE[locale] ?? DISCLOSE.vi}</p>
      </div>
      <a className="go" href={p.url} target="_blank" rel="sponsored noopener noreferrer">
        {p.cta[locale] ?? p.cta.vi}
      </a>
    </aside>
  );
}
