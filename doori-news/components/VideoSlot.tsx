"use client";

import { useState } from "react";
import { FRONT } from "@/lib/front";
import { YOUTUBE_CHANNEL, YOUTUBE_CHANNEL_NAME } from "@/lib/site";
import { videoFor } from "@/lib/videos";
import type { Locale } from "@/lib/regions";

// 기사 하단·첫 화면 우측 "도리아크 영상" 칸.
//
// 2026-12-14 도리님 지시: 유튜브 기본 iframe 이라 한국어 썸네일·한국어 제목이 그대로 보였습니다.
// → 지금은 그 나라 말 썸네일 + 그 나라 말 제목이 먼저 보이고, 누르면 그 자리에서 재생됩니다.
//   (제목·썸네일은 lib/videos.ts, 클릭 전에는 유튜브를 부르지 않아 첫 화면이 가볍습니다)
export default function VideoSlot({
  locale,
  videoId,
  title,
}: {
  locale: Locale;
  videoId?: string;
  title?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const f = FRONT[locale];
  const info = videoId ? videoFor(videoId, locale) : null;
  const label = info?.title ?? title ?? YOUTUBE_CHANNEL_NAME;
  // 나라말 썸네일이 없으면 유튜브 기본 썸네일로 넘어갑니다(제목은 기사에 적힌 값).
  const poster = info?.thumb ?? (videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : null);
  const src = videoId
    ? `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1&hl=${encodeURIComponent(info?.hl ?? "")}`
    : null;

  return (
    <section className="video-card" aria-label={f.video}>
      {videoId && src ? (
        <div className="frame">
          {playing ? (
            <iframe
              src={src}
              title={label}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button type="button" className="poster" onClick={() => setPlaying(true)} aria-label={label}>
              {poster ? <img src={poster} alt="" width={1280} height={720} loading="lazy" /> : null}
              <span className="play" aria-hidden="true" />
            </button>
          )}
        </div>
      ) : null}
      <div className="meta">
        <span className="eyebrow">{f.video}</span>
        <strong>{label}</strong>
        <a className="cta" href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">
          {f.videoCta} ↗
        </a>
      </div>
    </section>
  );
}
