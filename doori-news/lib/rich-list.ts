// ────────────────────────────────────────────────────────────────────────────
// DooriAnalyst — Rich List (2026-12-15 최초 작성 · 2027-01-01 월간 갱신)
//
// 카드 한 장 = "이 코인을 얼마나 가져야 전체 지갑의 상위 몇 %인가".
// 표의 각 줄은 **퍼센타일 구간**이고, 마지막 골드 줄은 **라운드 금액 기준**
// (예: 1,000 XLM 이상 보유 지갑 수)이다.
//
// ⚠️ 이 파일의 숫자는 아래 공개 데이터에서 그대로 옮긴 것이며, 계산·추정으로
//    채운 값은 없다. 출처가 없는 코인(SHIB)은 비워 두고 화면에서 "준비 중"으로
//    표시한다. 새 달에 갱신할 때는 각 coin 의 asOf 와 rows 를 함께 갈아 끼우면 된다.
//
//  · XLM — amiawhale.com/xlm (Updated Dec 31, 2026 4:37 PM, 2027-01-01 09:06 KST 조회).
//          원자료: Stellar Hubble (BigQuery) + Stellar Dashboard API. 총 계정 11,357,656.
//          골드 줄(1,000 XLM 이상 536,481)은 같은 페이지의 밸런스 밴드
//          (1K–5K 303,762 + 5K–50K 200,596 + 50K–500K 29,949 + 500K–5M 1,835
//           + 5M–50M 235 + 50M–500M 92 + 500M+ 12)을 더한 값. 536,481 ÷ 11,357,656 = 4.72%.
//  · BTC — amiawhale.com/btc (Updated Dec 15, 2026 2:23 AM, 2027-01-01 09:06 KST 조회).
//          원자료: 비트코인 전체 원장 (Google BigQuery, UTXO) 월간 재계산. 총 주소 57,193,593.
//          2027-01-01 기준 새 월간 스냅샷이 아직 없어 12-15 값을 그대로 둔다.
//          골드 줄 1 BTC = 857,904 주소 = 상위 1.5%.
//  · XRP — rich-list.info/api/stats/percentiles (렛저 109,368,143, 2026-12-31 19:00 UTC,
//          총 계정 8,483,754; 2027-01-01 09:06 KST 조회). 골드 줄(1,000 XRP 이상 1,195,098)은 XRPLWin
//          (xrplwin.com/accounts, 렛저 109,372,903, 총 계정 8,484,574)의 밸런스 밴드
//          1k–10k 846,173 + 10k–100k 316,208 + 100k–1M 30,587 + 1M–10M 1,612
//           + 10M–100M 422 + 100M–1B 91 + 1B+ 5 를 더한 값. 1,195,098 ÷ 8,484,574 = 14.09%.
//  · SHIB — 주소별 잔액 전수 분포를 공개하는 출처를 찾지 못해 표를 만들지 않았다.
//          (Etherscan/CryptoRank/CoinLore 는 상위 홀더와 USD 구간만 공개 → 퍼센타일 표 불가)
//
// 카드에 찍히는 문구는 전부 브랜드 고정값이다: @DooriDoorix · DooriAnalyst ·
// doorinews.com. 반드시 "Doori"(D-o-o-r-i) 표기를 유지한다.
// ────────────────────────────────────────────────────────────────────────────
import type { CoinLogoKey } from "@/components/CoinLogo";
import type { Locale } from "@/lib/regions";

export type RichCoinKey = "xrp" | "xlm" | "btc" | "shib";

export type RichRow = {
  pct: number; // 이 줄이 나타내는 상위 %
  min: number; // 이 줄의 최소 보유량 (숫자)
  label: string; // 화면에 찍는 보유량 표기 (원자료 반올림)
  accounts: number; // 해당 금액 이상 보유 지갑 수
};

export type RichCoin = {
  key: RichCoinKey;
  symbol: string;
  name: string;
  logo: CoinLogoKey;
  totalAccounts: number;
  asOf: string; // YYYY-MM-DD
  source: string; // 화면 '출처' 표에 그대로 노출
  rows: RichRow[];
  gold: { min: number; label: string; accounts: number; pct: number };
};

const xlm: RichCoin = {
  key: "xlm",
  symbol: "XLM",
  name: "Stellar",
  logo: "xlm",
  totalAccounts: 11_357_656,
  asOf: "2026-12-31",
  source: "Stellar Hubble (BigQuery) · Stellar Dashboard — amiawhale.com/xlm",
  rows: [
    { pct: 0.01, min: 953_309, label: "953,309", accounts: 1_136 },
    { pct: 0.02, min: 472_955, label: "472,955", accounts: 2_272 },
    { pct: 0.05, min: 205_200, label: "205,200", accounts: 5_679 },
    { pct: 0.1, min: 114_824, label: "114,824", accounts: 11_358 },
    { pct: 0.2, min: 65_865, label: "65,865", accounts: 22_715 },
    { pct: 0.5, min: 27_725, label: "27,725", accounts: 56_788 },
    { pct: 1, min: 12_574, label: "12,574", accounts: 113_577 },
    { pct: 1.5, min: 7_985, label: "7,985", accounts: 170_365 },
    { pct: 2, min: 5_021, label: "5,021", accounts: 227_153 },
    { pct: 3, min: 2_338, label: "2,338", accounts: 340_730 },
    { pct: 4, min: 1_383, label: "1,383", accounts: 454_306 },
  ],
  gold: { min: 1_000, label: "1,000", accounts: 536_481, pct: 4.7 },
};

const btc: RichCoin = {
  key: "btc",
  symbol: "BTC",
  name: "Bitcoin",
  logo: "btc",
  totalAccounts: 57_193_593,
  asOf: "2026-12-15",
  source: "Bitcoin full ledger (Google BigQuery, UTXO) — amiawhale.com/btc",
  rows: [
    { pct: 0.001, min: 2_769, label: "2,769", accounts: 572 },
    { pct: 0.002, min: 1_469, label: "1,469", accounts: 1_144 },
    { pct: 0.005, min: 764.47, label: "764.47", accounts: 2_860 },
    { pct: 0.01, min: 400, label: "400", accounts: 5_719 },
    { pct: 0.05, min: 54.99, label: "54.99", accounts: 28_597 },
    { pct: 0.1, min: 50, label: "50", accounts: 57_194 },
    { pct: 0.2, min: 14.97, label: "14.97", accounts: 114_387 },
    { pct: 0.5, min: 4.08, label: "4.08", accounts: 285_968 },
    { pct: 1, min: 1.72, label: "1.72", accounts: 571_936 },
  ],
  gold: { min: 1, label: "1", accounts: 857_904, pct: 1.5 },
};

const xrp: RichCoin = {
  key: "xrp",
  symbol: "XRP",
  name: "XRP Ledger",
  logo: "xrp",
  totalAccounts: 8_483_754,
  asOf: "2026-12-31",
  source: "XRP Ledger full-account scan — rich-list.info (ledger 109,368,143) · 1,000 XRP row: XRPLWin balance bands",
  rows: [
    { pct: 0.01, min: 3_500_000, label: "3,500,000", accounts: 849 },
    { pct: 0.1, min: 264_762, label: "264,762", accounts: 8_484 },
    { pct: 0.2, min: 152_073, label: "152,073", accounts: 16_968 },
    { pct: 0.5, min: 77_550, label: "77,550", accounts: 42_419 },
    { pct: 1, min: 42_860, label: "42,860", accounts: 84_838 },
    { pct: 2, min: 21_093, label: "21,093", accounts: 169_676 },
    { pct: 3, min: 13_508, label: "13,508", accounts: 254_513 },
    { pct: 4, min: 10_002, label: "10,002", accounts: 339_351 },
    { pct: 5, min: 7_188, label: "7,188", accounts: 424_188 },
    { pct: 10, min: 2_050, label: "2,050", accounts: 848_376 },
  ],
  gold: { min: 1_000, label: "1,000", accounts: 1_195_098, pct: 14.1 },
};

// SHIB — 검증된 분포표가 없어 rows 를 비운다. 화면에는 '준비 중' 안내만 나간다.
const shib: RichCoin = {
  key: "shib",
  symbol: "SHIB",
  name: "Shiba Inu",
  logo: "shib",
  totalAccounts: 0,
  asOf: "",
  source: "",
  rows: [],
  gold: { min: 0, label: "", accounts: 0, pct: 0 },
};

export const RICH_LIST: Record<RichCoinKey, RichCoin> = { xrp, xlm, btc, shib };
export const RICH_ORDER: RichCoinKey[] = ["xrp", "xlm", "btc", "shib"];

// 카드에 꼭 들어가는 브랜드 상수 (오타 방지용 한 곳)
export const RICH_BRAND = {
  handle: "@DooriDoorix",
  analyst: "DooriAnalyst",
  site: "doorinews.com",
  updated: "JANUARY 2027",
} as const;

export const isRichReady = (c: RichCoin) => c.rows.length > 0 && c.totalAccounts > 0;

export const fmtInt = (n: number) => n.toLocaleString("en-US");
export const fmtPct = (n: number) => `${n} %`;

// 카드 하단 골드 줄 문구 (레퍼런스 그대로, 전부 대문자)
export function goldLine(c: RichCoin): string {
  return `ONLY ${fmtInt(c.gold.accounts)} WALLETS HOLD ${c.gold.label} ${c.symbol} OR MORE - THAT IS TOP ${c.gold.pct}% OF THE ENTIRE NETWORK`;
}

export function cardSourceLine(): string {
  return `Source: ${RICH_BRAND.analyst} · ${RICH_BRAND.site} - Data as of ${RICH_BRAND.updated} - Accounts with balance greater than or equal to the amount shown.`;
}

// ── 화면 UI 문구 (카드 자체는 영어 고정, 페이지 안내는 각 나라 말) ───────────
type RichUI = {
  nav: string;
  h1: string;
  lead: string;
  tabs: string;
  download: string;
  share: string;
  working: string;
  shareHint: string;
  savedNote: string;
  tableTitle: string;
  colPct: string;
  colAcc: string;
  colBal: string;
  colShare: string;
  total: string;
  updated: string;
  source: string;
  pendingTitle: string;
  pendingBody: string;
  methodTitle: string;
  method: string[];
  note: string;
};

export const RICH_UI: Record<Locale, RichUI> = {
  vi: {
    nav: "Rich List",
    h1: "Bạn đang ở đâu trên bản đồ nắm giữ?",
    lead:
      "Bảng phân bố số dư thật của XRP, XLM và BTC — mỗi dòng cho biết cần bao nhiêu coin để lọt vào nhóm nắm giữ lớn nhất của toàn mạng. Bấm một lần để tải ảnh PNG và chia sẻ lên X.",
    tabs: "Chọn coin",
    download: "Tải ảnh PNG",
    share: "Chia sẻ lên X",
    working: "Đang tạo ảnh…",
    shareHint: "Trên điện thoại, ảnh được chia sẻ trực tiếp; trên máy tính, ảnh được tải về để bạn đính kèm.",
    savedNote: "Đã lưu ảnh PNG.",
    tableTitle: "Bảng dữ liệu",
    colPct: "Phần trăm",
    colAcc: "Số tài khoản",
    colBal: "Số dư bằng hoặc hơn",
    colShare: "Tỷ lệ",
    total: "Tổng số tài khoản",
    updated: "Cập nhật",
    source: "Nguồn",
    pendingTitle: "SHIB: chưa có dữ liệu kiểm chứng",
    pendingBody:
      "SHIB là token ERC-20 nên bảng phân bố theo từng địa chỉ chỉ có thể lấy từ một lần quét toàn bộ hợp đồng — hiện chưa có nguồn công khai nào cung cấp đủ. DooriAnalyst không đăng số ước lượng, nên mục này sẽ mở khi có dữ liệu thật.",
    methodTitle: "Nguồn và cách đọc",
    method: [
      "Mỗi dòng là một mốc: số coin tối thiểu để nằm trong nhóm x% tài khoản nắm giữ nhiều nhất của mạng.",
      "Số tài khoản là số ví có số dư bằng hoặc lớn hơn mốc đó, tính trên toàn bộ ví đã có số dư.",
      "Một địa chỉ không phải một người: sàn và quỹ giữ coin của rất nhiều người trong một ví.",
      "Dòng vàng cuối bảng là mốc tròn (ví dụ 1.000 XLM) và tỷ lệ tương ứng của toàn mạng.",
    ],
    note: "Nội dung chỉ nhằm cung cấp thông tin, không phải lời khuyên đầu tư.",
  },
  ja: {
    nav: "Rich List",
    h1: "あなたはネットワークの何%か",
    lead:
      "XRP・XLM・BTC の実際の残高分布です。各行は「上位何%に入るために必要なコイン量」を示します。ワンクリックで PNG を保存し、X で共有できます。",
    tabs: "コインを選ぶ",
    download: "PNGを保存",
    share: "Xで共有",
    working: "画像を生成中…",
    shareHint: "スマホでは画像がそのまま共有され、PCでは画像を保存して添付できます。",
    savedNote: "PNGを保存しました。",
    tableTitle: "データ表",
    colPct: "上位",
    colAcc: "アカウント数",
    colBal: "残高（以上）",
    colShare: "割合",
    total: "総アカウント数",
    updated: "更新",
    source: "出典",
    pendingTitle: "SHIB：検証できるデータが未取得",
    pendingBody:
      "SHIB は ERC-20 トークンのため、アドレス別の残高分布はコントラクト全体のスキャンが必要で、公開されている完全なデータが見つかっていません。DooriAnalyst は推計値を載せない方針のため、実データが取れた時点で公開します。",
    methodTitle: "出典と読み方",
    method: [
      "各行は「上位 x% に入るための最低残高」の目安です。",
      "アカウント数は、その残高以上を持つウォレット数（残高のある全ウォレットが分母）。",
      "アドレスは人ではありません。取引所やファンドは多くの利用者の残高を1つのウォレットにまとめています。",
      "最下段の金色の行はキリの良い金額（例：1,000 XLM）と、それに対応するネットワーク全体での割合です。",
    ],
    note: "掲載内容は情報提供を目的としており、投資助言ではありません。",
  },
  "zh-tw": {
    nav: "Rich List",
    h1: "你在全網持有者中排第幾？",
    lead:
      "XRP、XLM、BTC 的真實持倉分布。每一列代表「要進入前幾% 需要持有多少幣」。一鍵下載 PNG 卡片，並分享到 X。",
    tabs: "選擇幣種",
    download: "下載 PNG",
    share: "分享到 X",
    working: "正在產生圖片…",
    shareHint: "手機上會直接分享圖片；電腦上會先下載圖片，讓你自行附上。",
    savedNote: "已儲存 PNG。",
    tableTitle: "資料表",
    colPct: "前百分比",
    colAcc: "帳戶數",
    colBal: "餘額（含以上）",
    colShare: "占比",
    total: "總帳戶數",
    updated: "更新",
    source: "來源",
    pendingTitle: "SHIB：尚無可驗證資料",
    pendingBody:
      "SHIB 是 ERC-20 代幣，地址層級的持倉分布必須掃描整個合約，目前找不到公開且完整的來源。DooriAnalyst 不刊登推估值，取得真實資料後才會開放。",
    methodTitle: "來源與閱讀方式",
    method: [
      "每一列是「進入前 x% 所需的最低持幣量」。",
      "帳戶數指持有該數量以上的錢包數，分母為全網有餘額的錢包。",
      "一個地址不等於一個人：交易所與基金會把許多人的幣集中在同一錢包。",
      "最下方的金色列是整數門檻（例：1,000 XLM）與對應的全網比例。",
    ],
    note: "本站內容僅供參考，不構成投資建議。",
  },
};
