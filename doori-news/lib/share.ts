import type { Locale } from "@/lib/regions";

// 퍼가기(공유) 버튼 글자. 나라말 그대로 씁니다 — 독자가 자기 언어로 읽어야 누릅니다.
export type ShareText = {
  title: string; // 작은 제목: "이 기사 퍼가기"
  copy: string; // 링크 복사
  copied: string; // 복사됨
  native: string; // 폰 기본 공유 시트
  zaloHint: string; // Zalo 는 공식 공유 주소가 없어 복사 후 안내
};

export const SHARE: Record<Locale, ShareText> = {
  vi: {
    title: "Chia sẻ bài này",
    copy: "Sao chép liên kết",
    copied: "Đã sao chép",
    native: "Chia sẻ",
    zaloHint: "Đã sao chép liên kết — dán vào Zalo để gửi",
  },
  ja: {
    title: "この記事をシェア",
    copy: "リンクをコピー",
    copied: "コピーしました",
    native: "共有",
    zaloHint: "リンクをコピーしました — Zalo に貼り付けて送れます",
  },
  "zh-tw": {
    title: "分享這篇報導",
    copy: "複製連結",
    copied: "已複製",
    native: "分享",
    zaloHint: "已複製連結 — 貼到 Zalo 就能傳送",
  },
};
