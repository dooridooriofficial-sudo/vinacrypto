#!/usr/bin/env node
/* 코인 로고 SVG → 1200px PNG 렌더 (선명한 고화질 로고 자산)
 * 쓰는 법: node 로고/렌더.js        (로고/svg/*.svg → 로고/<이름>-1200.png)
 * 단색(검정) SVG 는 흰색판도 함께 만든다 — 어두운 에디토리얼 아트 위에서 쓸 때.
 * 새 코인: 로고/svg 에 원본 SVG 를 넣고 이 스크립트만 다시 돌린다.
 */
const fs = require("fs");
const path = require("path");
const sharp = require("/workspace/vinacrypto/doori-news/node_modules/sharp");

const DIR = __dirname;
const SVG = path.join(DIR, "svg");
const SIZE = 1200;

const JOBS = [
  { src: "shiba-inu-shib-logo.svg", out: "shib-1200.png" },
  { src: "stellar-xlm-logo.svg", out: "xlm-white-1200.png", white: true },
  { src: "xrp-xrp-logo.svg", out: "xrp-white-1200.png", white: true },
  { src: "bitcoin-btc-logo.svg", out: "btc-1200.png" },
  { src: "ethereum-eth-logo.svg", out: "eth-white-1200.png", white: true },
  { src: "bnb-bnb-logo.svg", out: "bnb-white-1200.png", white: true },
  { src: "tron-trx-logo.svg", out: "trx-white-1200.png", white: true },
];

function whiten(svg) {
  // 단색 SVG 의 루트에 fill 을 주면 path 들이 상속받는다
  return svg.replace(/<svg([^>]*)>/i, (m, attrs) =>
    /fill=/.test(attrs) ? m : `<svg${attrs} fill="#FFFFFF">`);
}

(async () => {
  for (const j of JOBS) {
    const p = path.join(SVG, j.src);
    if (!fs.existsSync(p)) { console.log("skip(없음)", j.src); continue; }
    let buf = fs.readFileSync(p, "utf8");
    if (j.white) buf = whiten(buf);
    const out = path.join(DIR, j.out);
    await sharp(Buffer.from(buf), { density: 600, limitInputPixels: false })
      .resize(SIZE, SIZE, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(out);
    const st = fs.statSync(out);
    console.log("rendered", j.out, Math.round(st.size / 1024) + "KB");
  }
})();
