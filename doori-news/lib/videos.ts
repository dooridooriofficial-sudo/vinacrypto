// 유튜브 영상의 나라말 제목·썸네일.
//
// 배경(2026-12-14 도리님 지시): 사이트 우측·기사 안 유튜브 칸이 유튜브 기본 iframe 이라
// 한국어 썸네일과 한국어 제목이 그대로 보였습니다. 나라 페이지(vi·ja·zh-tw)에서는
// 그 나라 말 썸네일과 그 나라 말 제목이 먼저 보이고, 누르면 그 자리에서 재생되게 바꿉니다.
//
// 썸네일 파일: public/thumbs/zXGwUkCETTM-<vi|ja|zh-TW>.jpg (1280×720, 16:9)
//   원본 — vi: notes/다국어-자막/thumbs/v3/vi/zXGwUkCETTM.jpg (v3)
//          ja·zh-TW: work/thumbs4/out/final/zXGwUkCETTM-ja.jpg · -zh-TW.jpg
// 제목 원본 — notes/다국어-자막/zXGwUkCETTM.<언어>.desc.txt 첫 줄(유튜브에 실제 게시한 제목)
//   vi는 설명 첫 줄이 요약이라, 유튜브에 올린 제목(notes/다국어-자막/README.md 157줄)을 씁니다.
//
// 영상을 새로 붙일 때: 아래 VIDEOS 에 id 를 하나 더 넣고 썸네일만 public/thumbs/ 에 넣으면 됩니다.
// 목록에 없는 id 는 유튜브 기본 썸네일로 넘어갑니다(제목은 기사에 적힌 값).

import type { Locale } from "@/lib/regions";

export type VideoInfo = {
  title: string; // 그 나라 말 제목
  thumb: string; // public/ 기준 경로
  hl: string; // 유튜브 플레이어 언어 (vi · ja · zh-TW)
};

export const VIDEOS: Record<string, Record<Locale, VideoInfo>> = {
  zXGwUkCETTM: {
    vi: {
      title: "XRP lên hạng / Thành tài sản tài chính toàn cầu? / Nhật mở cho vay thế chấp XRP",
      thumb: "/thumbs/zXGwUkCETTM-vi.jpg",
      hl: "vi",
    },
    ja: {
      title: "XRP 身分上昇 / グローバル金融資産になる？ / 日本がXRP担保融資を解禁",
      thumb: "/thumbs/zXGwUkCETTM-ja.jpg",
      hl: "ja",
    },
    "zh-tw": {
      title: "XRP 地位升級／成為全球金融資產？／日本開放 XRP 擔保日圓貸款",
      thumb: "/thumbs/zXGwUkCETTM-zh-TW.jpg",
      hl: "zh-TW",
    },
  },
};

export function videoFor(id: string, locale: Locale): VideoInfo | null {
  return VIDEOS[id]?.[locale] ?? null;
}
