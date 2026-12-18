#!/usr/bin/env node
// 도리 뉴스 검문소 (발행인 2026-12-18: "반드시 그 일을 할 수밖에 없는 구조로")
// next.config.ts 가 빌드 때마다 실행한다. 하나라도 어기면 빌드 실패 → 새 기사가 사이트에 못 나간다.
//   node 운영/검문소/gate.mjs                    검사
//   node 운영/검문소/gate.mjs review <slug> --reviewer 이름 --text pass|fail --image pass|fail --note "본 내용"
// 기존 기사(기준선.json)는 검사하지 않는다. 기준선에 새 기사를 넣어 피해 가지 말 것: 개수가 고정돼 있어 늘리면 실패한다.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(process.env.DOORI_GATE_ROOT || path.join(HERE, "..", ".."));
const DIR = path.join(ROOT, "운영", "검문소");
const BASELINE_COUNT = 165; // 2026-12-18 도입 때 기존 기사 수 (C64까지)
const ART_WINDOW = 12; // 최근 이만큼의 사건에서 쓴 배경은 다시 못 쓴다
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const readJson = (p) => JSON.parse(fs.readFileSync(p, "utf8"));

export function articles(src) {
  const at = [...src.matchAll(/(?:^|[\s{,])["']?slug["']?:\s*["']([^"']+)["']/gm)];
  return at.map((m, i) => {
    const b = src.slice(m.index, at[i + 1]?.index ?? src.length);
    const f = (k) => b.match(new RegExp(`(?:^|[\\s{,])["']?${k}["']?:\\s*["']([^"']+)["']`))?.[1];
    return { slug: m[1], image: f("image"), locale: f("locale"), textSha: sha(b.replace(/\s+/g, " ").replace(/[ {},[\]]+$/, "")) };
  });
}

function jpegSize(b) {
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  for (let i = 2; i + 9 < b.length; ) {
    if (b[i] !== 0xff) return null;
    const t = b[i + 1];
    if (t >= 0xc0 && t <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(t)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

const imgPath = (slug) => path.join(ROOT, "public", "thumbs", `${slug}.jpg`);
const recPath = (slug) => path.join(DIR, "검수", `${slug}.json`);
const load = () => articles(fs.readFileSync(path.join(ROOT, "lib", "news.ts"), "utf8"));

export function check() {
  const errors = [];
  const base = readJson(path.join(DIR, "기준선.json"));
  const old = new Set(base.slugs);
  if (old.size !== BASELINE_COUNT) errors.push(`기준선.json 개수가 ${BASELINE_COUNT}이 아님(${old.size}) — 새 기사를 기준선에 넣어 검사를 피할 수 없다`);
  const all = load();
  const seen = new Set();
  for (const a of all) { if (seen.has(a.slug)) errors.push(`${a.slug}: 주소가 겹침`); seen.add(a.slug); }
  const hashes = new Map();
  for (const a of all) {
    if (!fs.existsSync(imgPath(a.slug))) continue;
    const h = sha(fs.readFileSync(imgPath(a.slug)));
    hashes.set(h, [...(hashes.get(h) ?? []), a.slug]);
  }
  const fresh = all.filter((a) => !old.has(a.slug));
  const recs = new Map();
  for (const a of fresh) if (fs.existsSync(recPath(a.slug))) {
    try { recs.set(a.slug, readJson(recPath(a.slug))); } catch { errors.push(`${a.slug}: 검수 기록을 읽을 수 없음`); }
  }
  // news.ts 는 새 기사가 위. 사건 단위로 배경 사용 순서를 만든다.
  const events = [];
  for (const a of fresh) {
    const r = recs.get(a.slug);
    if (r?.event && !events.some((e) => e.event === r.event)) events.push({ event: r.event, art: r.art });
  }
  for (const art of base.recentArt) events.push({ event: null, art });

  for (const a of fresh) {
    const bad = (m) => errors.push(`${a.slug}: ${m}`);
    if (a.image !== `/thumbs/${a.slug}.jpg`) bad("image 칸이 /thumbs/<slug>.jpg 가 아님");
    if (!fs.existsSync(imgPath(a.slug))) { bad("이미지 파일 없음"); continue; }
    const buf = fs.readFileSync(imgPath(a.slug));
    const size = jpegSize(buf);
    if (!size || size[0] !== 1600 || size[1] !== 900) bad(`이미지가 1600x900 JPEG 가 아님 (${size ?? "JPEG 아님"})`);
    const r = recs.get(a.slug);
    if (!r) { bad("검수 기록 없음 — cover.py 로 만들고 다른 실행이 검수해야 함"); continue; }
    if (!r.event || !r.art || !r.maker) bad("검수 기록에 event·art·maker 가 빠짐");
    if (!fs.existsSync(path.join(ROOT, "운영", "포토데스크", "아트", `${r.art}.jpg`))) bad(`없는 배경: ${r.art}`);
    for (const other of hashes.get(sha(buf)) ?? []) {
      if (other === a.slug) continue;
      const o = recs.get(other);
      const sibling = o && o.event === r.event && all.find((x) => x.slug === other)?.locale !== a.locale;
      if (!sibling) bad(`다른 기사와 같은 이미지: ${other}`);
    }
    const i = events.findIndex((e) => e.event === r.event);
    if (i >= 0 && events.slice(i + 1, i + 1 + ART_WINDOW).some((e) => e.art === r.art)) bad(`최근 ${ART_WINDOW}개 사건에서 이미 쓴 배경: ${r.art}`);
    const v = r.review;
    if (!v) { bad("검수 안 됨"); continue; }
    if (!v.reviewer || v.reviewer === r.maker) bad("만든 사람과 검수한 사람이 같음");
    if (v.text !== "pass") bad("본문 검수 불합격");
    if (v.image !== "pass") bad("이미지 검수 불합격");
    if ((v.note ?? "").trim().length < 20) bad("검수 메모가 20자보다 짧음");
    if (v.imageSha !== sha(buf)) bad("검수 뒤에 이미지가 바뀜 — 다시 검수");
    if (v.textSha !== a.textSha) bad("검수 뒤에 본문이 바뀜 — 다시 검수");
  }
  return { errors, fresh: fresh.length };
}

function review(args) {
  const slug = args[0];
  const o = {};
  for (let i = 1; i < args.length; i += 2) o[args[i].replace(/^--/, "")] = args[i + 1];
  const a = load().find((x) => x.slug === slug);
  if (!a) throw new Error("news.ts 에 없는 기사 (본문을 넣은 뒤 검수)");
  if (!fs.existsSync(recPath(slug))) throw new Error("제작 기록 없음 — cover.py 로 먼저 이미지를 만든다");
  const r = readJson(recPath(slug));
  if (!o.reviewer || o.reviewer === r.maker) throw new Error("만든 사람은 검수할 수 없음");
  for (const k of ["text", "image"]) if (!["pass", "fail"].includes(o[k])) throw new Error(`--${k} pass|fail 필요`);
  if ((o.note ?? "").trim().length < 20) throw new Error("--note 에 실제로 본 내용을 20자 이상");
  r.review = { reviewer: o.reviewer, text: o.text, image: o.image, note: o.note, textSha: a.textSha, imageSha: sha(fs.readFileSync(imgPath(slug))), at: new Date().toISOString() };
  fs.writeFileSync(recPath(slug), JSON.stringify(r, null, 2) + "\n");
  console.log(`검수 기록: ${slug} 본문 ${o.text} / 이미지 ${o.image}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  try {
    if (process.argv[2] === "review") review(process.argv.slice(3));
    else {
      const { errors, fresh } = check();
      if (errors.length) { console.error(`검문소 불합격 ${errors.length}건 — 발행 중단\n` + errors.map((e) => ` - ${e}`).join("\n")); process.exit(1); }
      console.log(`검문소 통과 (새 기사 ${fresh}편 검사)`);
    }
  } catch (e) { console.error(`검문소 오류 — 발행 중단: ${e.message}`); process.exit(1); }
}
