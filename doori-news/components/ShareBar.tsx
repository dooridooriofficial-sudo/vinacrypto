"use client";

import { useState } from "react";
import { SHARE } from "@/lib/share";
import type { Locale } from "@/lib/regions";

// 기사 퍼가기 바 (2026-12-14 도리님 지시).
// 폰에서 엄지로 누르기 쉽게 40~44px 높이 버튼을 쓰고, 상단(제목 아래)과 하단(본문 끝) 두 곳에 둡니다.
//  · 링크 복사 — 클립보드 (막히면 예전 방식으로 한 번 더)
//  · Telegram · Facebook · X — 각 서비스 공유 주소
//  · Zalo — 공식 공유 주소에 OA(공식 계정) ID가 필요해서, 폰 기본 공유 시트를 열고(없으면 링크 복사 + 안내)
//  · 공유 — navigator.share (아이폰·안드로이드 기본 공유 시트)
export default function ShareBar({
  locale,
  url,
  title,
  place = "top",
}: {
  locale: Locale;
  url: string;
  title: string;
  place?: "top" | "bottom";
}) {
  const t = SHARE[locale];
  const [done, setDone] = useState(false);
  const [hint, setHint] = useState("");

  const enc = encodeURIComponent(url);
  const encTitle = encodeURIComponent(title);
  const links = {
    telegram: `https://t.me/share/url?url=${enc}&text=${encTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${enc}`,
    x: `https://twitter.com/intent/tweet?url=${enc}&text=${encTitle}`,
  };

  async function copyLink(): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch {
        return false;
      }
    }
  }

  function flash(msg = "") {
    setDone(true);
    setHint(msg);
    window.setTimeout(() => {
      setDone(false);
      setHint("");
    }, 2800);
  }

  async function onCopy() {
    if (await copyLink()) flash();
  }

  async function onZalo() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* 사용자가 취소했으면 아무것도 하지 않습니다 */
        return;
      }
    }
    if (await copyLink()) flash(t.zaloHint);
  }

  async function onNative() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        return;
      }
    }
    if (await copyLink()) flash();
  }

  return (
    <div className={`share-bar ${place === "bottom" ? "bottom" : "top"}`}>
      <span className="share-title">{t.title}</span>
      <button type="button" className={`share-btn copy${done ? " done" : ""}`} onClick={onCopy} aria-live="polite">
        {done ? `✓ ${t.copied}` : t.copy}
      </button>
      <a className="share-btn tg" href={links.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
      <a className="share-btn fb" href={links.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
      <a className="share-btn xa" href={links.x} target="_blank" rel="noopener noreferrer">X</a>
      <button type="button" className="share-btn zalo" onClick={onZalo}>Zalo</button>
      <button type="button" className="share-btn native" onClick={onNative}>{t.native}</button>
      {hint ? <span className="share-hint" role="status">{hint}</span> : null}
    </div>
  );
}
