// 나라(지역) 설정. 새 나라를 추가하려면 여기에 항목을 하나 더 넣고 lib/offers.ts 에 그 나라 오퍼를 채우면 됩니다.

export type Locale = "vi" | "ja" | "zh-tw";
export type Category = "card" | "exchange" | "wallet" | "bonus";
export const CATEGORIES: Category[] = ["card", "exchange", "wallet", "bonus"];
export const LOCALES: Locale[] = ["vi", "ja", "zh-tw"];

// 세 나라 밖에서 접속했을 때 보여줄 기본 페이지
export const DEFAULT_LOCALE: Locale = "vi";

// 접속 국가 코드(IP 기준) → 보여줄 페이지
export const COUNTRY_TO_LOCALE: Record<string, Locale> = { VN: "vi", JP: "ja", TW: "zh-tw" };

type Text = {
  label: string; // 지역 전환 버튼에 보이는 이름
  htmlLang: string;
  title: string;
  sub: string;
  all: string;
  cats: Record<Category, string>;
  cta: string;
  ad: string; // 제휴 광고 표기
  cond: string;
  registered?: string; // 일본: 금융청 등록 업체 표시
  notice: string; // 이 페이지가 어느 나라 대상인지
  count: (n: number) => string;
  empty: string;
  foot: string;
};

export const TEXT: Record<Locale, Text> = {
  vi: {
    label: "Việt Nam",
    htmlLang: "vi",
    title: "Ưu đãi crypto tại Việt Nam",
    sub: "So sánh thẻ, sàn giao dịch và ví đang có ưu đãi cho người dùng tại Việt Nam.",
    all: "Tất cả",
    cats: { card: "Thẻ", exchange: "Sàn giao dịch", wallet: "Ví", bonus: "Thưởng" },
    cta: "Nhận ưu đãi",
    ad: "Liên kết tiếp thị",
    cond: "Điều kiện",
    notice: "Trang này dành cho người dùng tại Việt Nam.",
    count: (n) => `${n} ưu đãi`,
    empty: "Chưa có ưu đãi trong mục này.",
    foot: "Trang này nhận hoa hồng khi bạn đăng ký qua liên kết. Nội dung không phải là lời khuyên đầu tư.",
  },
  ja: {
    label: "日本",
    htmlLang: "ja",
    title: "日本で利用できる暗号資産オファー",
    sub: "金融庁に登録された事業者のキャンペーンのみを掲載しています。",
    all: "すべて",
    cats: { card: "カード", exchange: "取引所", wallet: "ウォレット", bonus: "ボーナス" },
    cta: "詳細を見る",
    ad: "PR",
    cond: "条件",
    registered: "登録業者",
    notice: "このページは日本在住の方向けです。",
    count: (n) => `${n}件のオファー`,
    empty: "このカテゴリのオファーは現在ありません。",
    foot: "本ページはアフィリエイト広告を含みます。掲載内容は投資助言ではありません。",
  },
  "zh-tw": {
    label: "台灣",
    htmlLang: "zh-Hant-TW",
    title: "台灣可用的加密貨幣優惠",
    sub: "比較目前開放台灣用戶申請的卡片、交易所與錢包優惠。",
    all: "全部",
    cats: { card: "卡片", exchange: "交易所", wallet: "錢包", bonus: "獎勵" },
    cta: "領取優惠",
    ad: "合作連結",
    cond: "條件",
    notice: "本頁面適用於台灣地區用戶。",
    count: (n) => `${n} 項優惠`,
    empty: "此分類目前沒有優惠。",
    foot: "本頁面透過合作連結獲得佣金。內容不構成投資建議。",
  },
};

export const isLocale = (v: string): v is Locale => (LOCALES as string[]).includes(v);
export const isCategory = (v: string): v is Category => (CATEGORIES as string[]).includes(v);
