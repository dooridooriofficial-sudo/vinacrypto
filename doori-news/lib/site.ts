// 사이트 공통 정보. 이름과 연락처 이메일은 여기 한 곳만 고치면 전체에 반영됩니다.
export const SITE_NAME = "DooriNews";
// 로고에서 앞부분 색을 다르게 칠할 글자 수입니다. "Doori" + "News"
export const LOGO_SPLIT = 5;
export const CONTACT_EMAIL = "contact@doorinews.com"; // 발행인 도메인 (2026-12-04). 받으려면 이메일 전달 설정 필요
// 아래는 비어 있으면 화면에 안 보이고, 주소를 넣으면 꼬리말에 자동으로 나타납니다.
export const TELEGRAM_URL = ""; // 공개 텔레그램 채널, 예: "https://t.me/doorinews_vn"
export const X_URL = ""; // X 계정, 예: "https://x.com/doorinews"
export const AD_EMAIL = "ads@doorinews.com"; // 광고·제휴 전용

// 사이트의 정식 주소 (https, 끝 슬래시 없음).
// sitemap.xml·robots.txt·JSON-LD·og:image 는 절대 주소가 필요해서 여기 한 곳을 쓴다.
// Vercel 환경변수 NEXT_PUBLIC_SITE_URL 이 있으면 그 값을 먼저 쓰므로, doorinews.com DNS 가 살아나면
// 코드를 고치지 않고 환경변수만 바꾸면 된다. (지금은 doorinews.com 이 SERVFAIL 이라 실제로 열리는 주소를 쓴다)
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://vinacrypto.vercel.app").replace(/\/+$/, "");

// 기사 구조화 데이터(JSON-LD)의 publisher.logo. Google 은 112×112 이상 정사각형을 권장한다.
export const SITE_LOGO = "/logo.png";
