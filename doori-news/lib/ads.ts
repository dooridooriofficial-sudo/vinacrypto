// 광고 칸 설정. 지금은 모두 꺼져 있어 화면에 아무것도 안 보입니다.
// 구글 애드센스 승인이 나면: ADSENSE_CLIENT 에 "ca-pub-..." 을 넣고, 칸마다 slot 번호를 넣으면 켜집니다.
// 광고를 붙이는 순서 (발행인과 정한 것, 2026-12-04): 1 애드센스 → 2 크립토 광고 네트워크 → 3 직접 배너·레퍼럴(변호사 확인 뒤) → 4 선물(맨 마지막)

export const ADSENSE_CLIENT = ""; // 예: "ca-pub-1234567890123456"

export type AdPlace = "article-top" | "article-inline" | "list-inline";

export const AD_SLOTS: Record<AdPlace, string> = {
  "article-top": "", // 기사 요약 아래, 본문 시작 전
  "article-inline": "", // 기사 본문 두 번째 단락 뒤
  "list-inline": "", // 뉴스 목록 중간
};

// 광고 칸 위에 붙는 표시
export const AD_LABEL: Record<string, string> = { vi: "Quảng cáo", ja: "広告", "zh-tw": "廣告" };

export function adOn(place: AdPlace): boolean {
  return Boolean(ADSENSE_CLIENT && AD_SLOTS[place]);
}
