import type { NextConfig } from "next";
import { execFileSync } from "node:child_process";

// 2026-12-14 v2: Cloudflare Pages 정적 배포 기준으로 바꿨습니다.
//
// - output: "export"  → 빌드 결과가 out/ 폴더의 HTML 파일로 나옵니다 (서버 없이 배포).
// - trailingSlash: true → out/vi/news/index.html 처럼 폴더마다 index.html 이 생겨
//   Cloudflare Pages·GitHub Pages 같은 정적 호스팅이 주소를 그대로 찾아 줍니다.
// - images.unoptimized → 정적 배포에는 Next 이미지 최적화 서버가 없으므로 원본을 그대로 씁니다.
//
// 주의: 정적 배포에서는 next/image 최적화, 서버 액션, 미들웨어(middleware.ts)를 쓸 수 없습니다.
// 나라별 자동 이동은 app/(home)/page.tsx 의 브라우저 판별로 옮겼습니다.
// 검문소(2026-12-18): `npm run build` 든 `npx next build` 든, 검수 안 된 새 기사가 있으면 여기서 빌드가 실패한다.
if (process.argv.includes("build")) execFileSync(process.execPath, ["운영/검문소/gate.mjs"], { stdio: "inherit" });

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
