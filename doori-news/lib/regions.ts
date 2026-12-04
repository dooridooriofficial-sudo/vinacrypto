// 나라(지역) 설정. 새 나라를 추가하려면 여기에 항목을 하나 더 넣고 lib/news.ts 에 그 나라 문구와 기사를 채우면 됩니다.

export type Locale = "vi" | "ja" | "zh-tw";
export const LOCALES: Locale[] = ["vi", "ja", "zh-tw"];

// 세 나라 밖에서 접속했을 때 보여줄 기본 페이지
export const DEFAULT_LOCALE: Locale = "vi";

// 접속 국가 코드(IP 기준) → 보여줄 페이지
export const COUNTRY_TO_LOCALE: Record<string, Locale> = { VN: "vi", JP: "ja", TW: "zh-tw" };

type Text = {
  label: string; // 지역 전환 버튼에 보이는 이름
  htmlLang: string;
  foot: string; // 꼬리말 안내
};

export const TEXT: Record<Locale, Text> = {
  vi: { label: "Việt Nam", htmlLang: "vi", foot: "Nội dung chỉ nhằm cung cấp thông tin, không phải lời khuyên đầu tư." },
  ja: { label: "日本", htmlLang: "ja", foot: "掲載内容は情報提供を目的としており、投資助言ではありません。" },
  "zh-tw": { label: "台灣", htmlLang: "zh-Hant-TW", foot: "本站內容僅供參考，不構成投資建議。" },
};

export const isLocale = (v: string): v is Locale => (LOCALES as string[]).includes(v);
