import type { Category, Locale } from "./regions";

// 오퍼 목록. 오퍼 하나가 한 덩어리이고, `by` 안에 적힌 나라에서만 보입니다.
// 나라를 빼면 그 나라 페이지에서 사라집니다. 혜택 문구와 제휴 링크는 나라마다 따로 적습니다.
//
// ⚠ 아래는 전부 화면 확인용 가상 샘플입니다. 실제 제휴사 정보로 바꾼 뒤에 공개하세요.

export type LocalOffer = {
  perk: string; // 핵심 혜택 한 줄
  cond: string; // 조건
  url: string; // 그 나라용 제휴 링크
  registered?: boolean; // 일본: 금융청 등록 업체면 true
  expires?: string; // "2027-03-31" 형식. 지나면 자동으로 숨겨집니다.
};

export type Offer = {
  id: string;
  name: string;
  category: Category;
  by: Partial<Record<Locale, LocalOffer>>;
};

export const OFFERS: Offer[] = [
  {
    id: "sample-card-a", name: "Sample Card A", category: "card",
    by: {
      vi: { perk: "Hoàn tiền 2% bằng USDT", cond: "Miễn phí phát hành thẻ ảo · Chi tiêu tối thiểu 100 USD/tháng", url: "https://example.com/" },
      "zh-tw": { perk: "消費享 2% USDT 回饋", cond: "虛擬卡免發卡費 · 每月最低消費 100 美元", url: "https://example.com/" },
    },
  },
  {
    id: "sample-card-b", name: "Sample Card B", category: "card",
    by: { vi: { perk: "Miễn phí thường niên năm đầu", cond: "Nạp tối thiểu 50 USDT khi kích hoạt", url: "https://example.com/" } },
  },
  {
    id: "sample-card-c", name: "Sample Card C", category: "card",
    by: { "zh-tw": { perk: "首刷禮 300 元等值回饋", cond: "核卡後 30 天內完成首筆消費", url: "https://example.com/" } },
  },
  {
    id: "sample-card-d", name: "Sample Card D", category: "card",
    by: { ja: { perk: "利用額の0.5%をビットコインで還元", cond: "提携クレジットカード · 年会費初年度無料", url: "https://example.com/", registered: true } },
  },
  {
    id: "sample-exchange-e", name: "Sample Exchange E", category: "exchange",
    by: { ja: { perk: "口座開設で1,500円相当のBTC", cond: "本人確認の完了が条件 · 期間限定", url: "https://example.com/", registered: true } },
  },
  {
    id: "sample-exchange-f", name: "Sample Exchange F", category: "exchange",
    by: {
      vi: { perk: "Giảm 20% phí giao dịch", cond: "Áp dụng 30 ngày đầu sau khi đăng ký", url: "https://example.com/" },
      "zh-tw": { perk: "交易手續費 8 折", cond: "註冊後前 30 天適用", url: "https://example.com/" },
    },
  },
  {
    id: "sample-exchange-g", name: "Sample Exchange G", category: "exchange",
    by: { "zh-tw": { perk: "完成實名認證送 100 元等值 USDT", cond: "限新用戶 · 需完成首筆入金", url: "https://example.com/" } },
  },
  {
    id: "sample-exchange-j", name: "Sample Exchange J", category: "exchange",
    by: { ja: { perk: "取引手数料が30日間無料", cond: "新規口座開設者のみ", url: "https://example.com/", registered: true } },
  },
  {
    id: "sample-wallet-h", name: "Sample Wallet H", category: "wallet",
    by: {
      vi: { perk: "Giảm 10% khi mua ví cứng", cond: "Áp dụng cho đơn hàng đầu tiên", url: "https://example.com/" },
      ja: { perk: "ハードウェアウォレット10%オフ", cond: "初回購入のみ", url: "https://example.com/" },
      "zh-tw": { perk: "硬體錢包 9 折", cond: "限首次購買", url: "https://example.com/" },
    },
  },
  {
    id: "sample-bonus-i", name: "Sample Bonus I", category: "bonus",
    by: { vi: { perk: "Thưởng 10 USDT cho lần nạp đầu tiên", cond: "Nạp tối thiểu 100 USDT", url: "https://example.com/" } },
  },
];

/** 그 나라에서 지금 보여줄 오퍼만 골라냅니다 (만료된 것은 제외). */
export function offersFor(locale: Locale, today = new Date().toISOString().slice(0, 10)) {
  return OFFERS.flatMap((o) => {
    const local = o.by[locale];
    if (!local || (local.expires && local.expires < today)) return [];
    return [{ id: o.id, name: o.name, category: o.category, ...local }];
  });
}
