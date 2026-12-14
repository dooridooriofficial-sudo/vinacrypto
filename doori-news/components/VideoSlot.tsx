import { FRONT } from "@/lib/front";
import { YOUTUBE_CHANNEL, YOUTUBE_CHANNEL_NAME } from "@/lib/site";
import type { Locale } from "@/lib/regions";

// 기사 하단 "도리아크 영상" 칸.
// videoId 가 있으면 유튜브 임베드(개인정보 모드), 없으면 채널로 가는 카드만 보여줍니다.
export default function VideoSlot({
  locale,
  videoId,
  title,
}: {
  locale: Locale;
  videoId?: string;
  title?: string;
}) {
  const f = FRONT[locale];
  const label = title ?? YOUTUBE_CHANNEL_NAME;
  return (
    <section className="video-card" aria-label={f.video}>
      {videoId ? (
        <div className="frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
            title={label}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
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
