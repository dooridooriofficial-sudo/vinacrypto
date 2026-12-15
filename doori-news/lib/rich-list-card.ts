// ────────────────────────────────────────────────────────────────────────────
// DooriAnalyst Rich List — 캔버스 카드 렌더러 (2026-12-15)
//
// 레퍼런스(도리님이 보내준 XLM 카드)와 같은 구조를 1200×1080 캔버스에 그립니다.
// 이미지 파일을 서버에 두지 않고 브라우저에서 바로 그리므로 정적 배포에서도
// 100% 동작하고, 같은 그림이 화면 미리보기와 저장 PNG 에 그대로 쓰입니다.
//
//  · 상단 다크 네이비 헤더  : PERCENTAGE OF ACCOUNTS WITH BALANCE STARTING AT...
//  · 흰 서브헤더            : PERCENTAGE  #ACCOUNTS  BALANCE EQUALS (OR GREATER THAN)
//  · 3열 표                 : PERCENTAGE | # ACCOUNTS | [로고] BALANCE (SYMBOL)
//  · 표 중앙 워터마크        : @DooriDoorix (크롭 방지)
//  · 골드 줄 + 골드 캡션     : ONLY N WALLETS HOLD X SYMBOL OR MORE - TOP P%
//  · 하단 다크 네이비 푸터   : [로고] SYMBOL | UPDATED DEC 2026 | ~TOTAL ACCOUNTS | @DooriDoorix / DooriAnalyst
//  · 맨 아래 출처            : Source: DooriAnalyst · doorinews.com ...
// ────────────────────────────────────────────────────────────────────────────
import { coinLogoDataUri } from "@/components/CoinLogo";
import {
  RICH_BRAND,
  cardSourceLine,
  fmtInt,
  fmtPct,
  goldLine,
  type RichCoin,
} from "@/lib/rich-list";

export const CARD_W = 1200;
export const CARD_H = 1080;

const C = {
  navy: "#0a1c2e",
  navyDeep: "#081726",
  navyLine: "rgba(255,255,255,.14)",
  white: "#ffffff",
  ink: "#16202a",
  inkSoft: "#1d2a36",
  rowA: "#eef2f5",
  rowB: "#e2e8ed",
  grid: "#cbd4db",
  gold: "#c9a227",
  goldDeep: "#8a6a1a",
  goldBg: "#f7efd9",
  goldEdge: "#dcc88e",
  muted: "#9fb0c0",
  source: "#7f8d9b",
};

const F_HEAD = '"Roboto Condensed", "Open Sans", Arial, Helvetica, sans-serif';
const F_UI = '"Open Sans", Arial, Helvetica, sans-serif';

type Ctx = CanvasRenderingContext2D;

// 글자가 칸을 넘으면 크기를 줄여 한 줄에 맞춥니다(브랜드 문구가 잘리지 않도록).
function fit(ctx: Ctx, text: string, maxW: number, size: number, weight = 700, family = F_HEAD, spacing = 0) {
  let s = size;
  for (let i = 0; i < 40; i++) {
    ctx.font = `${weight} ${s}px ${family}`;
    (ctx as Ctx & { letterSpacing?: string }).letterSpacing = `${spacing}px`;
    const w = ctx.measureText(text).width - spacing; // 자간이 마지막 글자 뒤에도 붙는 것 보정
    if (w <= maxW) return s;
    s -= 1;
  }
  return s;
}

function text(
  ctx: Ctx,
  str: string,
  x: number,
  y: number,
  o: { size: number; weight?: number; family?: string; color: string; align?: CanvasTextAlign; spacing?: number },
) {
  ctx.font = `${o.weight ?? 700} ${o.size}px ${o.family ?? F_HEAD}`;
  (ctx as Ctx & { letterSpacing?: string }).letterSpacing = `${o.spacing ?? 0}px`;
  ctx.fillStyle = o.color;
  ctx.textAlign = o.align ?? "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(str, x, y);
}

function loadImage(uri: string): Promise<HTMLImageElement | null> {
  if (!uri) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = uri;
  });
}

const logoCache = new Map<string, Promise<HTMLImageElement | null>>();
function logo(coin: RichCoin) {
  const key = coin.logo;
  if (!logoCache.has(key)) logoCache.set(key, loadImage(coinLogoDataUri(coin.logo)));
  return logoCache.get(key)!;
}

// 폰트가 준비되기 전에 그리면 기본 산세리프로 찍혀 카드가 달라 보인다.
async function ensureFonts() {
  if (typeof document === "undefined" || !document.fonts) return;
  try {
    await Promise.all([
      document.fonts.load(`700 40px "Roboto Condensed"`),
      document.fonts.load(`400 20px "Open Sans"`),
      document.fonts.load(`600 20px "Open Sans"`),
    ]);
    await document.fonts.ready;
  } catch {
    /* 폰트 로드 실패는 무시하고 대체 폰트로 그립니다 */
  }
}

export async function drawRichListCard(canvas: HTMLCanvasElement, coin: RichCoin, scale = 2): Promise<void> {
  await ensureFonts();
  const [lg] = await Promise.all([logo(coin)]);

  canvas.width = CARD_W * scale;
  canvas.height = CARD_H * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, CARD_W, CARD_H);

  const M = 34;
  const left = M;
  const right = CARD_W - M;
  const w = right - left;

  // 배경
  ctx.fillStyle = C.navyDeep;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // ── 상단 헤더 ────────────────────────────────────────────────────────────
  const hTop = 26;
  const hH = 76;
  ctx.fillStyle = C.navy;
  ctx.fillRect(left, hTop, w, hH);
  const title = "PERCENTAGE OF ACCOUNTS WITH BALANCE STARTING AT...";
  {
    const s = fit(ctx, title, w - 44, 41, 700, F_HEAD, 0.5);
    text(ctx, title, left + w / 2, hTop + hH / 2 + s * 0.36, {
      size: s,
      color: C.white,
      align: "center",
      spacing: 0.5,
    });
  }

  // ── 흰 서브헤더 ──────────────────────────────────────────────────────────
  const sTop = hTop + hH;
  const sH = 46;
  ctx.fillStyle = C.white;
  ctx.fillRect(left, sTop, w, sH);
  {
    const sub = "PERCENTAGE      #ACCOUNTS      BALANCE EQUALS (OR GREATER THAN)";
    const s = fit(ctx, sub, w - 40, 24, 700, F_HEAD, 1);
    text(ctx, sub, left + w / 2, sTop + sH / 2 + s * 0.36, { size: s, color: C.navy, align: "center", spacing: 1 });
  }

  // ── 표 머리 (3열) ────────────────────────────────────────────────────────
  const cTop = sTop + sH;
  const cH = 56;
  const c1w = Math.round(w * 0.26);
  const c2w = Math.round(w * 0.3);
  const x1 = left + c1w;
  const x2 = left + c1w + c2w;

  ctx.fillStyle = C.navy;
  ctx.fillRect(left, cTop, w, cH);
  ctx.strokeStyle = C.navyLine;
  ctx.lineWidth = 1;
  [x1, x2].forEach((x) => {
    ctx.beginPath();
    ctx.moveTo(x, cTop);
    ctx.lineTo(x, cTop + cH);
    ctx.stroke();
  });
  text(ctx, "PERCENTAGE", left + c1w / 2, cTop + cH / 2 + 9, { size: 24, color: C.white, align: "center", spacing: 0.8 });
  text(ctx, "# ACCOUNTS", left + c1w + c2w / 2, cTop + cH / 2 + 9, {
    size: 24,
    color: C.white,
    align: "center",
    spacing: 0.8,
  });
  {
    const lx = x2 + 22;
    const ls = 30;
    if (lg) ctx.drawImage(lg, lx, cTop + cH / 2 - ls / 2, ls, ls);
    const tx = lg ? lx + ls + 12 : lx;
    text(ctx, `BALANCE (${coin.symbol})`, tx, cTop + cH / 2 + 9, { size: 24, color: C.white, spacing: 0.6 });
  }

  // ── 행 영역 ──────────────────────────────────────────────────────────────
  const rowsTop = cTop + cH;
  const goldRowH = 70;
  const capH = 48;
  const footH = 92;
  const srcH = 36;
  const gap = 6;
  const srcTop = CARD_H - srcH - 6;
  const footTop = srcTop - footH - 10;
  const capTop = footTop - capH - 8;
  const goldTop = capTop - gap - goldRowH;
  const rowsH = goldTop - rowsTop;

  const rows = coin.rows;
  const rowH = rowsH / rows.length;

  const drawRow = (
    i: number,
    bg: string,
    pctStr: string,
    accStr: string,
    balStr: string,
    color: string,
    y: number,
    h: number,
    bold = 700,
  ) => {
    ctx.fillStyle = bg;
    ctx.fillRect(left, y, w, h);
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, y + h);
    ctx.lineTo(right, y + h);
    ctx.stroke();
    [x1, x2].forEach((x) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + h);
      ctx.stroke();
    });

    const mid = y + h / 2;
    const big = Math.min(30, Math.max(20, h * 0.52));
    text(ctx, pctStr, left + c1w / 2, mid + big * 0.35, {
      size: Math.min(big + 1, 28),
      weight: bold,
      color,
      align: "center",
      spacing: 0.5,
    });
    text(ctx, accStr, left + c1w + c2w / 2, mid + big * 0.35, { size: big + 2, weight: bold, color, align: "center" });

    const ls = Math.min(32, big + 2);
    const balSize = fit(ctx, `${balStr} ${coin.symbol}`, w - c1w - c2w - 40 - ls - 12, big + 2, bold, F_HEAD, 0.3);
    ctx.font = `${bold} ${balSize}px ${F_HEAD}`;
    const balW = ctx.measureText(`${balStr} ${coin.symbol}`).width;
    const lx = x2 + 22;
    if (lg) ctx.drawImage(lg, lx, mid - ls / 2, ls, ls);
    text(ctx, `${balStr} ${coin.symbol}`, lx + ls + 12, mid + balSize * 0.35, { size: balSize, weight: bold, color, spacing: 0.3 });
    void balW;
  };

  rows.forEach((r, i) => {
    const y = rowsTop + i * rowH;
    drawRow(i, i % 2 === 0 ? C.rowA : C.rowB, fmtPct(r.pct), fmtInt(r.accounts), r.label, C.ink, y, rowH);
  });

  // 워터마크 (크롭 방지) — 행 위에 반투명으로 덮어 표 가운데를 크게 가로지릅니다.
  // 행 배경을 먼저 칠한 뒤에 그려야 지워지지 않습니다.
  {
    const wm = RICH_BRAND.handle;
    const ws = Math.min(150, rowsH * 0.42);
    ctx.globalAlpha = 0.9;
    text(ctx, wm, left + w / 2, rowsTop + rowsH / 2 + ws * 0.33, {
      size: ws,
      color: "rgba(88,104,120,.28)",
      align: "center",
      spacing: 1,
    });
    ctx.globalAlpha = 1;
  }

  // ── 골드 줄 ──────────────────────────────────────────────────────────────
  {
    const y = goldTop;
    ctx.fillStyle = C.goldBg;
    ctx.fillRect(left, y, w, goldRowH);
    ctx.strokeStyle = C.goldEdge;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(left + 0.75, y + 0.75, w - 1.5, goldRowH - 1.5);

    const mid = y + goldRowH / 2;
    text(ctx, fmtPct(coin.gold.pct), left + c1w / 2, mid + 11, { size: 30, color: C.goldDeep, align: "center", spacing: 0.5 });
    text(ctx, fmtInt(coin.gold.accounts), left + c1w + c2w / 2, mid + 11, {
      size: 32,
      color: C.goldDeep,
      align: "center",
    });
    const ls = 32;
    const bal = `${coin.gold.label} ${coin.symbol}`;
    const bs = fit(ctx, bal, w - c1w - c2w - 60 - ls, 32, 700, F_HEAD, 0.3);
    if (lg) ctx.drawImage(lg, x2 + 22, mid - ls / 2, ls, ls);
    text(ctx, bal, x2 + 22 + ls + 12, mid + bs * 0.35, { size: bs, color: C.goldDeep, spacing: 0.3 });
  }

  // ── 골드 캡션 띠 ─────────────────────────────────────────────────────────
  {
    ctx.fillStyle = C.goldBg;
    ctx.fillRect(left, capTop, w, capH);
    const line = goldLine(coin);
    const s = fit(ctx, line, w - 36, 20, 700, F_HEAD, 0.4);
    text(ctx, line, left + w / 2, capTop + capH / 2 + s * 0.36, { size: s, color: C.navy, align: "center", spacing: 0.4 });
  }

  // ── 푸터 ─────────────────────────────────────────────────────────────────
  {
    ctx.fillStyle = C.navy;
    ctx.fillRect(left, footTop, w, footH);
    const segs = [0.26, 0.57, 0.775, 1];
    const xs = segs.map((p) => left + Math.round(w * p));
    ctx.strokeStyle = C.navyLine;
    ctx.lineWidth = 1;
    xs.slice(0, -1).forEach((x) => {
      ctx.beginPath();
      ctx.moveTo(x, footTop + 16);
      ctx.lineTo(x, footTop + footH - 16);
      ctx.stroke();
    });

    // 1) 로고 + 심볼
    {
      const ls = 40;
      const lx = left + 24;
      const mid = footTop + footH / 2;
      if (lg) ctx.drawImage(lg, lx, mid - ls / 2, ls, ls);
      text(ctx, coin.symbol, lx + ls + 14, mid + 13, { size: 36, color: C.white, spacing: 0.5 });
    }
    // 2) UPDATED / DECEMBER 2026
    {
      const x = xs[0] + 26;
      const maxW = xs[1] - x - 16;
      text(ctx, "UPDATED", x, footTop + 32, { size: 14, weight: 600, family: F_UI, color: C.muted, spacing: 1.6 });
      const s = fit(ctx, RICH_BRAND.updated, maxW, 25, 700, F_HEAD, 0.6);
      text(ctx, RICH_BRAND.updated, x, footTop + 66, { size: s, color: "#e6c472", spacing: 0.6 });
    }
    // 3) 총 계정 수
    {
      const x = xs[1] + 24;
      const maxW = xs[2] - x - 14;
      const tot = `~${fmtInt(coin.totalAccounts)}`;
      const s = fit(ctx, tot, maxW, 24, 700, F_HEAD, 0.4);
      text(ctx, tot, x, footTop + 40, { size: s, color: C.white, spacing: 0.4 });
      const ls = fit(ctx, "ACCOUNTS ON NETWORK", maxW, 13.5, 600, F_UI, 1.0);
      text(ctx, "ACCOUNTS ON NETWORK", x, footTop + 64, { size: ls, weight: 600, family: F_UI, color: C.muted, spacing: 1.0 });
    }
    // 4) @DooriDoorix + DooriAnalyst / doorinews.com
    {
      const x = xs[2] + 24;
      const maxW = right - x - 16;
      const s = fit(ctx, RICH_BRAND.handle, maxW, 32, 700, F_HEAD, 0.3);
      text(ctx, RICH_BRAND.handle, x, footTop + 44, { size: s, color: "#e0b64a", spacing: 0.3 });
      const sub = `${RICH_BRAND.analyst} · ${RICH_BRAND.site}`;
      const ss = fit(ctx, sub, maxW, 14, 600, F_UI, 0.2);
      text(ctx, sub, x, footTop + 68, { size: ss, weight: 600, family: F_UI, color: "#aebbc8", spacing: 0.3 });
    }
  }

  // ── 맨 아래 출처 ─────────────────────────────────────────────────────────
  {
    const src = cardSourceLine();
    const s = fit(ctx, src, w, 16, 400, F_UI, 0.2);
    text(ctx, src, left, CARD_H - 20, { size: s, weight: 400, family: F_UI, color: C.source, spacing: 0.2 });
  }
}

// 저장 파일 이름: doorinews-rich-list-xlm-2026-12-15.png
export function cardFileName(coin: RichCoin): string {
  return `doorinews-rich-list-${coin.symbol.toLowerCase()}-${coin.asOf || "draft"}.png`;
}
