/**
 * 사이버 법당 — 실시간 방.
 * 각 사람의 현재 모습(캐릭터, 위치, 방석)을 모아 모두에게 나눠준다.
 * 법당 방석은 한 사람만: 다른 사람이 앉아 있는 방석 번호(si)는 거절한다.
 */
export const meta = { game: "사이버 법당", minPlayers: 1, maxPlayers: 300 };

export function setup(players) {
  return { p: {} };
}

const LOCS = ["hall", "yard", "none"];
const num = (v, lo, hi) => (typeof v === "number" && Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : 0);
const str = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");

function clean(raw) {
  const loc = LOCS.includes(raw.loc) ? raw.loc : "none";
  const o = {
    char: str(raw.char, 12),
    nick: str(raw.nick, 14),
    loc,
    bow: num(raw.bow, 0, 1e15),
  };
  if (typeof raw.x === "number" && typeof raw.z === "number") {
    o.x = num(raw.x, -30, 30);
    o.z = num(raw.z, -30, 30);
    o.r = num(raw.r, -10, 10);
    o.seat = raw.seat ? 1 : 0;
    o.bench = raw.bench ? 1 : 0;
    o.si = o.seat && Number.isInteger(raw.si) && raw.si >= 0 && raw.si < 64 ? raw.si : -1;
  }
  return o;
}

export function validateAction(state, playerId, action) {
  const raw = action && action.p;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { ok: false, error: "bad presence" };
  const o = clean(raw);
  if (o.loc === "hall" && o.seat && o.si >= 0) {
    const mine = state.p[playerId];
    const already = mine && mine.loc === "hall" && mine.seat && mine.si === o.si;
    if (!already) {
      for (const id of Object.keys(state.p)) {
        if (id === playerId) continue;
        const q = state.p[id];
        if (q && q.loc === "hall" && q.seat && q.si === o.si) return { ok: false, error: "seat taken" };
      }
    }
  }
  return { ok: true };
}

export function applyAction(state, playerId, action) {
  return { ...state, p: { ...state.p, [playerId]: clean(action.p) } };
}

export function isGameOver(state) {
  return { over: false };
}

export function viewFor(state, playerId) {
  return { p: state.p };
}
