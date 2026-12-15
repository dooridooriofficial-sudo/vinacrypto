"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CARD_H, CARD_W, cardFileName, drawRichListCard } from "@/lib/rich-list-card";
import {
  RICH_LIST,
  RICH_ORDER,
  RICH_UI,
  fmtInt,
  goldLine,
  isRichReady,
  type RichCoinKey,
} from "@/lib/rich-list";
import type { Locale } from "@/lib/regions";

// 2026-12-15 도리님 요청: 레퍼런스와 같은 인포그래픽을 브라우저에서 바로 PNG 로 저장.
// 화면에 보이는 캔버스가 곧 저장되는 이미지입니다(서버·외부 API 없이 동작).
export default function RichListCard({ locale }: { locale: Locale }) {
  const ui = RICH_UI[locale];
  const [key, setKey] = useState<RichCoinKey>("xrp");
  const [status, setStatus] = useState<"" | "working" | "saved" | "error">("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const coin = RICH_LIST[key];
  const ready = isRichReady(coin);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv || !ready) return;
    let alive = true;
    drawRichListCard(cv, coin, 2).catch(() => {
      if (alive) setStatus("error");
    });
    return () => {
      alive = false;
    };
  }, [coin, ready]);

  const toBlob = useCallback((): Promise<Blob | null> => {
    const cv = canvasRef.current;
    if (!cv) return Promise.resolve(null);
    return new Promise((resolve) => cv.toBlob((b) => resolve(b), "image/png"));
  }, []);

  const savePng = useCallback(async () => {
    setStatus("working");
    const blob = await toBlob();
    if (!blob) {
      setStatus("error");
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = cardFileName(coin);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    setStatus("saved");
  }, [coin, toBlob]);

  const shareX = useCallback(async () => {
    setStatus("working");
    const blob = await toBlob();
    const text = `${goldLine(coin)} — Where do you stand?`;
    const page = `${window.location.origin}/${locale}/rich-list/`;

    // 모바일: 이미지까지 한 번에 공유(navigator.share). 안 되면 PNG 저장 + X 작성 창.
    const file = blob ? new File([blob], cardFileName(coin), { type: "image/png" }) : null;
    const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
    if (file && nav.share && nav.canShare?.({ files: [file] })) {
      try {
        await nav.share({ files: [file], text, url: page });
        setStatus("saved");
        return;
      } catch {
        /* 취소·미지원이면 아래 경로로 */
      }
    }
    if (blob) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = cardFileName(coin);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setStatus("saved");
    }
    const intent = `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(page)}&via=DooriDoorix`;
    window.open(intent, "_blank", "noopener,noreferrer");
  }, [coin, locale, toBlob]);

  return (
    <div className="rl-wrap">
      <div className="rl-tabs" role="tablist" aria-label={ui.tabs}>
        {RICH_ORDER.map((k) => {
          const c = RICH_LIST[k];
          const on = k === key;
          return (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={on}
              className={on ? "rl-tab is-on" : "rl-tab"}
              onClick={() => {
                setKey(k);
                setStatus("");
              }}
            >
              {c.symbol}
              {isRichReady(c) ? null : <span className="rl-tab-dot" aria-hidden="true">•</span>}
            </button>
          );
        })}
      </div>

      {ready ? (
        <>
          <div className="rl-canvas-box">
            <canvas
              ref={canvasRef}
              width={CARD_W}
              height={CARD_H}
              role="img"
              aria-label={`${coin.symbol} rich list card — ${goldLine(coin)}`}
              className="rl-canvas"
            />
          </div>
          <div className="rl-actions">
            <button type="button" className="rl-btn rl-btn-main" onClick={savePng} disabled={status === "working"}>
              ⬇ {ui.download}
            </button>
            <button type="button" className="rl-btn rl-btn-x" onClick={shareX} disabled={status === "working"}>
              𝕏 {ui.share}
            </button>
            <span className="rl-status" role="status" aria-live="polite">
              {status === "working" ? ui.working : status === "saved" ? ui.savedNote : ""}
            </span>
          </div>
          <p className="rl-hint">{ui.shareHint}</p>
        </>
      ) : (
        <div className="rl-pending">
          <h2>{ui.pendingTitle}</h2>
          <p>{ui.pendingBody}</p>
        </div>
      )}

      {/* 화면 낭독기·검색엔진용: 캔버스 안 숫자를 글자로도 남깁니다. */}
      {ready ? (
        <p className="sr">
          {coin.symbol}: {fmtInt(coin.totalAccounts)} accounts. {goldLine(coin)}
        </p>
      ) : null}
    </div>
  );
}
