// 사이트 공통 정보. 이름과 연락처 이메일은 여기 한 곳만 고치면 전체에 반영됩니다.
export const SITE_NAME = "DooriNews";
// 로고에서 앞부분 색을 다르게 칠할 글자 수입니다. "Doori" + "News"
export const LOGO_SPLIT = 5;
export const CONTACT_EMAIL = "contact@doorinews.com"; // 발행인 도메인 (2026-12-04). 받으려면 이메일 전달 설정 필요
// 아래는 비어 있으면 화면에 안 보이고, 주소를 넣으면 꼬리말에 자동으로 나타납니다.
export const TELEGRAM_URL = ""; // 공개 텔레그램 채널, 예: "https://t.me/doorinews_vn"
export const X_URL = ""; // X 계정, 예: "https://x.com/doorinews"
export const AD_EMAIL = "ads@doorinews.com"; // 광고·제휴 전용

// 사이트의 정식 주소 (https, 끝 슬래시 없음).
// sitemap.xml·robots.txt·JSON-LD·og:image 는 절대 주소가 필요해서 여기 한 곳을 쓴다.
// Cloudflare Pages 환경변수 NEXT_PUBLIC_SITE_URL 이 있으면 그 값을 먼저 쓰므로,
// doorinews.com DNS 가 살아나면 코드를 고치지 않고 환경변수만 바꾸면 된다.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://vinacrypto.vercel.app").replace(/\/+$/, "");

// 기사 구조화 데이터(JSON-LD)의 publisher.logo. Google 은 112×112 이상 정사각형을 권장한다.
export const SITE_LOGO = "/logo.png";

// ── 도리아크 유튜브 (기사 하단 "영상" 칸) ─────────────────────────────────────
// 채널 주소는 고정, 영상은 기사마다 lib/news.ts 의 video 값으로 지정한다.
export const YOUTUBE_CHANNEL = "https://www.youtube.com/@DooriArk";
export const YOUTUBE_CHANNEL_NAME = "DooriArk";

// 첫 화면·기사에 붙는 대표 영상 (도리님 @DooriArk 공개 영상). 바꿀 때는 video id 만 고치면 됩니다.
export const FEATURED_VIDEO = {
  id: "zXGwUkCETTM",
  title: "XRP의 신분 상승 / 글로벌 금융자산이 된다?",
  date: "2026-12-12",
};

// ── 제휴(레퍼럴) 배너 ────────────────────────────────────────────────────────
// 규칙: **워크스페이스에서 실제 코드가 확인된 곳만** 넣는다 (notes/보유-크립토-레퍼럴-정리-2026-12-13.md).
//  - Binance XRP333  : bit.ly/49jcg7l → accounts.binance.com/en/register?ref=XRP333  [확인]
//  - Ledger r=74f87b18f8ea : shop.ledger.com/r/dooridoori                            [확인]
//  - Bitget·KuCoin·BingX·HTX 등은 대시보드에서 초대 링크를 받아야 해서 아직 비어 있음.
//    (도리님이 링크를 주면 아래 목록에 한 줄 추가하면 그 나라 배너가 자동으로 바뀝니다)
export type Partner = {
  id: string;
  name: string;
  note: Record<string, string>; // locale → 한 줄 설명
  url: string;
  cta: Record<string, string>;
};

export const PARTNERS: Record<string, Partner[]> = {
  vi: [
    {
      id: "binance",
      name: "Binance",
      note: { vi: "Mã giới thiệu XRP333 — phí giao dịch spot thấp hơn cho người đăng ký mới." },
      url: "https://accounts.binance.com/en/register?ref=XRP333",
      cta: { vi: "Đăng ký với XRP333" },
    },
    {
      id: "ledger",
      name: "Ledger",
      note: { vi: "Ví lạnh cho người giữ coin dài hạn. Liên kết giới thiệu của DooriArk." },
      url: "https://shop.ledger.com/r/dooridoori?r=74f87b18f8ea",
      cta: { vi: "Xem ví Ledger" },
    },
  ],
  ja: [
    {
      id: "binance",
      name: "Binance",
      note: { ja: "紹介コード XRP333 — 新規登録で現物手数料が優遇されます。" },
      url: "https://accounts.binance.com/en/register?ref=XRP333",
      cta: { ja: "XRP333 で登録" },
    },
    {
      id: "ledger",
      name: "Ledger",
      note: { ja: "長期保有向けのハードウェアウォレット。DooriArk の紹介リンクです。" },
      url: "https://shop.ledger.com/r/dooridoori?r=74f87b18f8ea",
      cta: { ja: "Ledger を見る" },
    },
  ],
  "zh-tw": [
    {
      id: "binance",
      name: "Binance",
      note: { "zh-tw": "推薦碼 XRP333 — 新註冊用戶享現貨手續費優惠。" },
      url: "https://accounts.binance.com/en/register?ref=XRP333",
      cta: { "zh-tw": "使用 XRP333 註冊" },
    },
    {
      id: "ledger",
      name: "Ledger",
      note: { "zh-tw": "適合長期持有的冷錢包，DooriArk 推薦連結。" },
      url: "https://shop.ledger.com/r/dooridoori?r=74f87b18f8ea",
      cta: { "zh-tw": "查看 Ledger" },
    },
  ],
};

export function partnerFor(locale: string, id: string): Partner | undefined {
  return (PARTNERS[locale] ?? PARTNERS.vi).find((p) => p.id === id);
}
