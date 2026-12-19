// 일부러 규칙을 어겨 보고 검문소가 실제로 막는지 확인한다.
import test from "node:test"; import assert from "node:assert";
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import { spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const GATE = path.join(path.dirname(fileURLToPath(import.meta.url)), "gate.mjs");
const jpg = (n, w = 1600, h = 900) => Buffer.from([0xff, 0xd8, 0xff, 0xc0, 0, 17, 8, h >> 8, h & 255, w >> 8, w & 255, 3, n, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0xff, 0xd9]);
function site() {
  const r = fs.mkdtempSync(path.join(os.tmpdir(), "gate-"));
  for (const d of ["lib", "public/thumbs", "운영/검문소/검수", "운영/포토데스크/아트"]) fs.mkdirSync(path.join(r, d), { recursive: true });
  const old = Array.from({ length: 165 }, (_, i) => `old-${i}`);
  const s = { r, arts: [{ slug: "new-a", locale: "vi", body: "본문" }], old };
  s.write = () => fs.writeFileSync(path.join(r, "lib/news.ts"), [...s.arts, ...old.map((slug) => ({ slug, locale: "vi", body: "x" }))].map((a) => `  {\n    "slug": "${a.slug}",\n    "locale": "${a.locale}",\n    "image": "/thumbs/${a.slug}.jpg",\n    "body": "${a.body}"\n  },`).join("\n"));
  s.base = (slugs = old, recentArt = ["art-old"]) => fs.writeFileSync(path.join(r, "운영/검문소/기준선.json"), JSON.stringify({ slugs, recentArt }));
  s.img = (slug, b) => fs.writeFileSync(path.join(r, `public/thumbs/${slug}.jpg`), b);
  s.rec = (slug, o = {}) => fs.writeFileSync(path.join(r, `운영/검문소/검수/${slug}.json`), JSON.stringify({ event: "e1", art: "art-a", maker: "포토데스크", ...o }));
  s.run = (...a) => spawnSync(process.execPath, [GATE, ...a], { env: { ...process.env, DOORI_GATE_ROOT: r }, encoding: "utf8" });
  s.ok = (slug = "new-a", image = "pass", reviewer = "샤샤") => s.run("review", slug, "--reviewer", reviewer, "--text", "pass", "--image", image, "--note", "카드 크기와 원본을 모두 열어 보고 원문과 대조했음");
  for (const a of ["art-a", "art-b", "art-old"]) fs.writeFileSync(path.join(r, `운영/포토데스크/아트/${a}.jpg`), "x");
  s.write(); s.base(); s.img("new-a", jpg(1)); s.rec("new-a");
  return s;
}
const blocked = (s, why) => { const x = s.run(); assert.equal(x.status, 1, x.stdout); assert.match(x.stderr, why); };
test("검수까지 끝나면 통과", () => { const s = site(); assert.equal(s.ok().status, 0); assert.equal(s.run().status, 0, s.run().stderr); });
test("검수 안 함 → 막힘", () => blocked(site(), /검수 안 됨/));
test("제작 기록 없음 → 막힘", () => { const s = site(); fs.rmSync(path.join(s.r, "운영/검문소/검수/new-a.json")); blocked(s, /검수 기록 없음/); });
test("이미지 없음 → 막힘", () => { const s = site(); fs.rmSync(path.join(s.r, "public/thumbs/new-a.jpg")); blocked(s, /이미지 파일 없음/); });
test("자기 검수 → 거절", () => assert.equal(site().ok("new-a", "pass", "포토데스크").status, 1));
test("이미지 불합격 → 막힘", () => { const s = site(); s.ok("new-a", "fail"); blocked(s, /이미지 검수 불합격/); });
test("검수 뒤 이미지 교체 → 막힘", () => { const s = site(); s.ok(); s.img("new-a", jpg(2)); blocked(s, /이미지가 바뀜/); });
test("검수 뒤 본문 수정 → 막힘", () => { const s = site(); s.ok(); s.arts[0].body = "바꿈"; s.write(); blocked(s, /본문이 바뀜/); });
test("위에 새 기사를 더해도 기존 검수는 유효", () => { const s = site(); s.ok(); s.arts.unshift({ slug: "new-b", locale: "vi", body: "둘" }); s.write(); s.img("new-b", jpg(3)); s.rec("new-b", { event: "e2", art: "art-b" }); s.ok("new-b"); assert.equal(s.run().status, 0, s.run().stderr); });
test("크기 틀림 → 막힘", () => { const s = site(); s.img("new-a", jpg(1, 1280, 720)); s.ok(); blocked(s, /1600x900/); });
test("옛 기사와 같은 그림 → 막힘", () => { const s = site(); s.img("old-3", jpg(1)); s.ok(); blocked(s, /같은 이미지: old-3/); });
test("최근 배경 재사용 → 막힘", () => { const s = site(); s.rec("new-a", { art: "art-old" }); s.ok(); blocked(s, /이미 쓴 배경/); });
test("같은 사건 다른 언어는 같은 그림 허용", () => { const s = site(); s.arts.unshift({ slug: "new-ja", locale: "ja", body: "일" }); s.write(); s.img("new-ja", jpg(1)); s.rec("new-ja"); s.ok(); s.ok("new-ja"); assert.equal(s.run().status, 0, s.run().stderr); });
test("기준선에 새 기사 끼워 넣기 → 막힘", () => { const s = site(); s.base([...s.old, "new-a"]); blocked(s, /기준선/); });
