import type { Locale } from "./regions";

// ── 포트폴리오 10종 (2026-12-14 확정) ─────────────────────────────────────────
//
// [확인 근거 — 추측 아님]
// ① `notes/도리도리-학습/a3fAOg3W0JU-월-1천만-수익.md` 4:35~5:30
//    도리님이 보유 내역을 숫자로 부른 대목: 비트코인 4개 · 이더리움 10개 · XRP 5만 개 ·
//    스텔라 10만 개 · 에이다 10만 개 · 비트코인 캐시 40개 · BNB · 시바이누 10억 개,
//    그리고 "이더리움 클래식이 이렇게 있고" · 스테이킹 대상 "이더리움·에이다·트론·BNB".
//    → 비트코인·이더리움·XRP·스텔라·에이다·비트코인캐시·BNB·시바이누·이더리움클래식·트론 = 10종.
// ② `notes/다국어-자막/parts/tyKBM7mp9a8.all.txt` 35:42
//    "도리 포트폴리오 총 열 개 … 이번에 코인베이스 50 유럽 지수 상품 연계에 여덟 개가 들어갑니다"
//    36:10 "지수 상품에 들어가지 않는 거 BNB하고 트론"
//    → 10종 중 8종이 Coinbase 50 EU 지수 편입, 제외는 BNB·TRON. ①의 목록과 정확히 맞물립니다.
//
// 이 목록을 바꿀 때는 위 두 영상 근거를 먼저 확인하고, 바꾼 날짜를 여기에 적어 주세요.

export type CoinKey =
  | "btc" | "eth" | "xrp" | "xlm" | "ada"
  | "bch" | "shib" | "bnb" | "trx" | "etc";

export type Coin = {
  key: CoinKey;
  ticker: string;
  /** 전용 섹션이 있는 코인은 주소 조각 (예: "xrp" → /vi/xrp) */
  section?: string;
  /** 카드 강조색 */
  accent: string;
  /** 포트폴리오 안에서의 역할 (한 단어) */
  role: Record<Locale, string>;
  /** 두 문장 설명 — 사실 위주, 투자 권유 아님 */
  profile: Record<Locale, string>;
};

export const PORTFOLIO: Coin[] = [
  {
    key: "xrp",
    ticker: "XRP",
    section: "xrp",
    accent: "#0b6bd6",
    role: { vi: "Thanh toán xuyên biên giới", ja: "国際決済レール", "zh-tw": "跨境支付" },
    profile: {
      vi: "Tài sản gốc của XRP Ledger do Ripple phát triển, thiết kế cho thanh toán xuyên biên giới và làm cầu nối thanh khoản. Là coin được nhắc nhiều nhất trong các tài liệu chính sách và sản phẩm chỉ số thời gian gần đây.",
      ja: "リップルが開発する XRP Ledger のネイティブ資産。クロスボーダー決済と流動性ブリッジ用に設計され、政策文書や指数商品で名前が挙がる回数が多い銘柄です。",
      "zh-tw": "由瑞波（Ripple）開發的 XRP Ledger 原生資產，為跨境支付與流動性橋接而設計，是近來政策文件與指數商品中最常被點名的幣種之一。",
    },
  },
  {
    key: "shib",
    ticker: "SHIB",
    section: "shib",
    accent: "#e8590c",
    role: { vi: "Hệ sinh thái meme", ja: "ミーム生態系", "zh-tw": "迷因生態" },
    profile: {
      vi: "Shiba Inu, đồng meme coin có cộng đồng lớn nhất nhì thị trường, kèm layer 2 Shibarium và các token hệ sinh thái. Từ cuối 2026, SHIB bắt đầu đi vào sản phẩm chỉ số và ETP tại châu Âu.",
      ja: "最大級のコミュニティを持つミームコイン。レイヤー2 の Shibarium と生態系トークンを抱え、2026年末から欧州の指数商品・ETP に入り始めました。",
      "zh-tw": "擁有最大社群之一的迷因幣，旗下有 Layer 2「Shibarium」與生態系代幣，2026 年底起開始進入歐洲指數商品與 ETP。",
    },
  },
  {
    key: "xlm",
    ticker: "XLM",
    section: "xlm",
    accent: "#1c7ed6",
    role: { vi: "Hạ tầng chuyển tiền", ja: "送金インフラ", "zh-tw": "匯款基礎設施" },
    profile: {
      vi: "Tài sản của mạng Stellar, tập trung vào chuyển tiền và phát hành tài sản số. Cùng gốc với XRP (do cựu đồng sáng lập Ripple là Jed McCaleb lập nên) nên thường được so sánh và đi cùng nhau trong các bộ chỉ số.",
      ja: "ステラ―・ネットワークの資産で、送金とデジタル資産発行に特化しています。リップル共同創業者の Jed McCaleb が立ち上げた経緯から XRP と並べて語られることが多く、指数でも同時に採用されます。",
      "zh-tw": "Stellar 網路的資產，專注跨境匯款與數位資產發行。由瑞波共同創辦人 Jed McCaleb 創立，因此常與 XRP 並列討論，也經常同時被納入指數。",
    },
  },
  {
    key: "btc",
    ticker: "BTC",
    accent: "#f08c00",
    role: { vi: "Tài sản cơ sở", ja: "基軸資産", "zh-tw": "核心資產" },
    profile: {
      vi: "Bitcoin, tài sản lớn nhất theo vốn hóa và là nơi dòng tiền tổ chức đi vào trước tiên. Mọi sản phẩm chỉ số crypto đều lấy BTC làm chuẩn và bị giới hạn tỷ trọng để không biến thành \"sản phẩm bitcoin thuần\".",
      ja: "時価総額最大の資産で、機関マネーが最初に入る場所。暗号資産の指数商品はすべて BTC を基準に設計され、比重上限を置いて「ビットコイン商品化」を避けます。",
      "zh-tw": "市值最大的資產，也是機構資金最先流入的標的。所有加密指數商品都以 BTC 為基準，並設有權重上限，避免變成「純比特幣商品」。",
    },
  },
  {
    key: "eth",
    ticker: "ETH",
    accent: "#5f3dc4",
    role: { vi: "Hạ tầng hợp đồng thông minh", ja: "スマートコントラクト基盤", "zh-tw": "智慧合約底層" },
    profile: {
      vi: "Tài sản của Ethereum, nền tảng hợp đồng thông minh lớn nhất và là nơi phần lớn tài sản token hóa được phát hành. Có thể staking để tham gia bảo vệ mạng và nhận thưởng.",
      ja: "最大のスマートコントラクト基盤であるイーサリアムの資産。トークン化資産の多くがここで発行され、ステーキングでネットワーク保護に参加できます。",
      "zh-tw": "以太坊的原生資產，最大的智慧合約平台，多數代幣化資產在此發行，也可透過質押參與網路安全並取得獎勵。",
    },
  },
  {
    key: "ada",
    ticker: "ADA",
    accent: "#1971c2",
    role: { vi: "Staking", ja: "ステーキング", "zh-tw": "質押" },
    profile: {
      vi: "Tài sản của Cardano, mạng proof-of-stake đề cao thiết kế học thuật và kiểm chứng hình thức. Staking được thiết kế để người nắm giữ ủy quyền mà không cần chuyển coin ra khỏi ví.",
      ja: "学術的な設計と形式検証を重視するプルーフ・オブ・ステーク型チェーン、Cardano の資産。コインを移動せずに委任できるステーキングが特徴です。",
      "zh-tw": "Cardano 的原生資產，強調學術設計與形式驗證的權益證明鏈，質押時不必把幣轉出錢包即可委託。",
    },
  },
  {
    key: "bch",
    ticker: "BCH",
    accent: "#2f9e44",
    role: { vi: "Thanh toán", ja: "決済", "zh-tw": "支付" },
    profile: {
      vi: "Bitcoin Cash, sinh ra từ nhánh tách khỏi Bitcoin năm 2017 để tăng kích thước khối và hướng tới thanh toán hằng ngày. Trong các bộ chỉ số, BCH thường đi kèm BTC.",
      ja: "2017年にビットコインから分岐し、ブロックサイズを広げて日常決済を狙う Bitcoin Cash。指数では BTC とセットで採用されることが多い銘柄です。",
      "zh-tw": "2017 年自比特幣分叉而生，透過加大區塊容量主打日常支付，在指數中常與 BTC 成對納入。",
    },
  },
  {
    key: "bnb",
    ticker: "BNB",
    accent: "#f59f00",
    role: { vi: "Hệ sinh thái sàn", ja: "取引所エコシステム", "zh-tw": "交易所生態" },
    profile: {
      vi: "Tài sản của BNB Chain và hệ sinh thái Binance, dùng cho phí giao dịch và staking. Không nằm trong rổ Coinbase 50 Index dùng cho sản phẩm ETP châu Âu (theo video DooriArk 14/12).",
      ja: "BNB Chain とバイナンス生態系の資産で、手数料やステーキングに使われます。欧州 ETP 向け Coinbase 50 Index には採用されていません（DooriArk 12/14 の動画）。",
      "zh-tw": "BNB Chain 與幣安生態系的資產，用於手續費與質押。依 DooriArk 12/14 影片，未納入歐洲 ETP 使用的 Coinbase 50 指數。",
    },
  },
  {
    key: "trx",
    ticker: "TRX",
    accent: "#c92a2a",
    role: { vi: "Stablecoin trên chuỗi", ja: "オンチェーン・ステーブルコイン", "zh-tw": "鏈上穩定幣" },
    profile: {
      vi: "Tài sản của mạng TRON, nổi bật ở khối lượng chuyển stablecoin (USDT) lớn và phí thấp. Cũng không nằm trong rổ Coinbase 50 Index dùng cho ETP châu Âu.",
      ja: "TRON の資産。USDT などステーブルコインの送金量が多く、手数料が安いことで知られます。こちらも欧州 ETP 向け Coinbase 50 Index には入っていません。",
      "zh-tw": "TRON 的原生資產，以 USDT 等穩定幣轉帳量大、手續費低著稱，同樣未列入歐洲 ETP 使用的 Coinbase 50 指數。",
    },
  },
  {
    key: "etc",
    ticker: "ETC",
    accent: "#0c8599",
    role: { vi: "Chuỗi cũ", ja: "旧チェーン", "zh-tw": "舊鏈" },
    profile: {
      vi: "Ethereum Classic, chuỗi giữ nguyên cơ chế proof-of-work sau khi Ethereum chuyển sang proof-of-stake. Trong bộ chỉ số, ETC thường đi kèm ETH.",
      ja: "イーサリアムがプルーフ・オブ・ステークへ移行した後もプルーフ・オブ・ワークを維持する Ethereum Classic。指数では ETH とセットで採用されます。",
      "zh-tw": "以太坊轉向權益證明後仍保留工作量證明的鏈，在指數中常與 ETH 成對納入。",
    },
  },
];

export const TICKERS = PORTFOLIO.map((c) => c.ticker);

/** 기사 coins 배열에 이 코인이 있으면 그 코인 섹션에 나옵니다. */
export function customSectionTickers(section: string): string[] | null {
  if (section === "portfolio") return TICKERS;
  const found = PORTFOLIO.find((c) => c.section === section);
  return found ? [found.ticker] : null;
}

// ── v2 화면 문구 ─────────────────────────────────────────────────────────────

export type FrontText = {
  brandTag: string;
  nav: { home: string; xrp: string; shib: string; xlm: string; portfolio: string; news: string; guide: string };
  breaking: string;
  lead: string;
  latest: string;
  trending: string;
  portfolioTitle: string;
  portfolioLead: string;
  readAll: string;
  sectionLead: Record<"xrp" | "shib" | "xlm" | "portfolio", string>;
  empty: string;
  coinProfile: string;
  video: string;
  videoCta: string;
  partner: string;
  opinion: string; // 기사 안 "도리아크 시각" 상자 제목
  reference: string; // 참고 출처 표기
};

export const FRONT: Record<Locale, FrontText> = {
  vi: {
    brandTag: "Tin XRP · SHIB · XLM và danh mục 10 coin của Doori",
    nav: { home: "Trang chủ", xrp: "XRP", shib: "SHIB", xlm: "XLM", portfolio: "Danh mục 10", news: "Tin tức", guide: "Hướng dẫn" },
    breaking: "Tin nhanh",
    lead: "Tin chính hôm nay",
    latest: "Mới nhất",
    trending: "Đang được chú ý",
    portfolioTitle: "Danh mục 10 coin của Doori",
    portfolioLead:
      "Mười tài sản DooriArk theo dõi sát nhất, xếp theo vai trò trong danh mục. Tám trong số đó đã nằm trong rổ Coinbase 50 Index dùng cho sản phẩm ETP tại châu Âu; BNB và TRON thì chưa.",
    readAll: "Xem tất cả",
    sectionLead: {
      xrp: "Ripple, XRP Ledger và dòng tiền tổ chức chảy vào hạ tầng thanh toán.",
      shib: "Shiba Inu, Shibarium và các sản phẩm SHIB tại châu Âu, Nhật Bản.",
      xlm: "Stellar, XLM và mảng chuyển tiền xuyên biên giới.",
      portfolio: "Mười coin DooriArk tập trung: cấu trúc, dòng tiền và sản phẩm chỉ số liên quan.",
    },
    empty: "Chuyên mục này đang được cập nhật. Bài mới sẽ xuất hiện ở đây trước.",
    coinProfile: "Hồ sơ coin",
    video: "Video DooriArk",
    videoCta: "Xem kênh DooriArk trên YouTube",
    partner: "Đối tác",
    opinion: "Góc nhìn DooriArk",
    reference: "Tư liệu tham khảo",
  },
  ja: {
    brandTag: "XRP・SHIB・XLM と「ポートフォリオ10」を追う専門メディア",
    nav: { home: "ホーム", xrp: "XRP", shib: "SHIB", xlm: "XLM", portfolio: "ポートフォリオ10", news: "ニュース", guide: "ガイド" },
    breaking: "速報",
    lead: "今日のトップ",
    latest: "最新",
    trending: "注目記事",
    portfolioTitle: "ドーリのポートフォリオ10",
    portfolioLead:
      "DooriArk が最も重視する10資産を役割順に並べました。うち8銘柄は欧州 ETP 向け Coinbase 50 Index に採用済みで、BNB と TRON は入っていません。",
    readAll: "一覧へ",
    sectionLead: {
      xrp: "リップル、XRP Ledger、そして決済インフラに流れ込む機関マネー。",
      shib: "シバイヌ、Shibarium、欧州と日本の SHIB 商品。",
      xlm: "ステラ―、XLM、クロスボーダー送金のレール。",
      portfolio: "10銘柄の構造・資金・指数商品をまとめて追います。",
    },
    empty: "このカテゴリは準備中です。新しい記事がここから並びます。",
    coinProfile: "銘柄プロフィール",
    video: "DooriArk 動画",
    videoCta: "YouTube で DooriArk チャンネルを見る",
    partner: "パートナー",
    opinion: "DooriArk の視点",
    reference: "参照資料",
  },
  "zh-tw": {
    brandTag: "專注 XRP、SHIB、XLM 與「投資組合10」的專業媒體",
    nav: { home: "首頁", xrp: "XRP", shib: "SHIB", xlm: "XLM", portfolio: "投資組合10", news: "新聞", guide: "指南" },
    breaking: "快訊",
    lead: "今日頭條",
    latest: "最新",
    trending: "熱門",
    portfolioTitle: "Doori 投資組合 10",
    portfolioLead:
      "DooriArk 長期追蹤的 10 種資產，依在組合中的角色排列。其中 8 種已納入歐洲 ETP 使用的 Coinbase 50 指數，BNB 與 TRON 則未列入。",
    readAll: "查看全部",
    sectionLead: {
      xrp: "瑞波、XRP Ledger，以及流入支付基建的機構資金。",
      shib: "柴犬幣、Shibarium 與歐洲、日本的 SHIB 商品。",
      xlm: "恆星幣、XLM 與跨境匯款軌道。",
      portfolio: "十檔幣的結構、資金與指數商品一次追完。",
    },
    empty: "此分類正在更新，新文章會先出現在這裡。",
    coinProfile: "幣種檔案",
    video: "DooriArk 影片",
    videoCta: "前往 YouTube 觀看 DooriArk",
    partner: "合作夥伴",
    opinion: "DooriArk 觀點",
    reference: "參考資料",
  },
};
