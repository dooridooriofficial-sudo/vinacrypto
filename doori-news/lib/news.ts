import type { Locale } from "./regions";

// 뉴스·가이드 기사. 새 기사는 ARTICLES 맨 위에 하나 추가하면 목록과 기사 페이지가 자동으로 생깁니다.
// slug 는 주소에 쓰이는 영문 이름입니다 (/vi/news/<slug>). 한 나라 안에서 겹치지 않게 지으세요.

export type Kind = "news" | "guide";

export type Article = {
  slug: string;
  locale: Locale;
  date: string; // YYYY-MM-DD
  kind: Kind;
  title: string;
  excerpt: string; // 목록에 보이는 한두 줄 요약
  summary?: string[]; // 맨 위 "Tóm tắt nhanh" 상자 3줄 (블루밍비트 "간단 요약" 방식)
  body: { h?: string; p: string[] }[];
  tags?: string[]; // 기사 끝 해시태그 (# 없이)
  coins?: string[]; // 기사 끝 코인 티커 칩
  author?: keyof typeof DESKS; // 기자 데스크 (기사 끝 기자 상자)
  breaking?: boolean; // 속보 표시
  tier?: "main" | "sub"; // 비우면 자동: 다루는 코인(MAIN_COINS)이 coins 에 있으면 메인, 아니면 서브
  source?: { name: string; url: string }; // 뉴스 기사의 원문 출처
  image?: string; // 썸네일 (16:9). public/thumbs/<slug>.jpg 에 넣고 "/thumbs/<slug>.jpg" 로 적는다. 만드는 법은 운영/썸네일가이드.md
  // ── v2(2026-12-14) 추가 필드 ────────────────────────────────────────────
  opinion?: string[]; // 기사 끝 "도리아크 시각" 상자 — 편집 의견이라 사실 보도와 분리해 표시한다
  figure?: { src: string; caption: string }; // 본문 중간에 넣는 자체 제작 그래픽
  video?: { id: string; title: string }; // 기사 하단 도리아크 영상 (유튜브 id)
  sourceCredit?: { name: string; url: string }; // 화면 아래 작게 남기는 참고 출처 (원문 복사 없이 인용한 경우)
};

// 메인 기사 = 도리 뉴스가 다루는 코인 기사 (발행인 2026-12-06). 나머지 일반 기사는 서브.
export const MAIN_COINS = ["XRP", "XLM", "HBAR", "SHIB", "BTC", "BCH", "TRX", "BNB", "ETC"];
export function isMain(a: Article): boolean {
  if (a.tier) return a.tier === "main";
  return a.kind === "news" && (a.coins ?? []).some((c) => MAIN_COINS.includes(c));
}

// 기사 끝 기자 상자 (블루밍비트식). 사람 이름 대신 데스크 이름.
export const DESKS = {
  market: { name: "Ban Thị trường DooriNews", intro: "Theo dõi giá, dòng tiền và những người đang làm thị trường crypto chuyển động." },
  vn: { name: "Ban Việt Nam DooriNews", intro: "Chính sách, pháp lý và các sàn crypto tại Việt Nam, viết cho người dùng trong nước." },
} as const;

type NewsText = {
  nav: string;
  title: string;
  sub: string;
  kinds: Record<Kind, string>;
  all: string;
  readMore: string;
  latest: string;
  more: string;
  empty: string;
  source: string;
  byline: string;
  note: string; // 기사 끝 안내
  summary: string; // 맨 위 요약 상자 제목
  mainNews: string; // 메인 기사 칸
  subNews: string; // 서브(일반) 기사 칸
  breaking: string; // 속보
};

export const NEWS_TEXT: Record<Locale, NewsText> = {
  vi: {
    nav: "Tin tức",
    summary: "Tóm tắt nhanh",
    mainNews: "Tin coin chính",
    subNews: "Tin khác",
    breaking: "Tin nhanh",
    title: "Tin tức và hướng dẫn crypto",
    sub: "Tin crypto quan trọng và hướng dẫn dễ hiểu cho người dùng tại Việt Nam.",
    kinds: { news: "Tin tức", guide: "Hướng dẫn" },
    all: "Tất cả",
    readMore: "Đọc tiếp",
    latest: "Bài mới nhất",
    more: "Xem tất cả bài viết",
    empty: "Chưa có bài viết.",
    source: "Nguồn",
    byline: "Ban biên tập DooriNews",
    note: "Bài viết chỉ nhằm cung cấp thông tin, không phải lời khuyên đầu tư. Crypto có rủi ro cao, hãy tự tìm hiểu kỹ trước khi quyết định.",
  },
  ja: {
    nav: "ニュース",
    summary: "かんたん要約",
    mainNews: "主要コインニュース",
    subNews: "その他のニュース",
    breaking: "速報",
    title: "暗号資産ニュースとガイド",
    sub: "日本の利用者向けの暗号資産ニュースとわかりやすいガイド。",
    kinds: { news: "ニュース", guide: "ガイド" },
    all: "すべて",
    readMore: "続きを読む",
    latest: "最新記事",
    more: "すべての記事を見る",
    empty: "記事は準備中です。",
    source: "出典",
    byline: "DooriNews編集部",
    note: "本記事は情報提供を目的としており、投資助言ではありません。",
  },
  "zh-tw": {
    nav: "新聞",
    summary: "快速摘要",
    mainNews: "主要幣種新聞",
    subNews: "其他新聞",
    breaking: "快訊",
    title: "加密貨幣新聞與指南",
    sub: "給台灣用戶的加密貨幣新聞與易懂指南。",
    kinds: { news: "新聞", guide: "指南" },
    all: "全部",
    readMore: "繼續閱讀",
    latest: "最新文章",
    more: "查看所有文章",
    empty: "文章準備中。",
    source: "來源",
    byline: "DooriNews 編輯部",
    note: "本文僅供參考，不構成投資建議。",
  },
};

export const KINDS: Kind[] = ["news", "guide"];

export const ARTICLES: Article[] = [
  {
    "slug": "tom-lee-cnbc-fed-se-noi-long-that-chat-trong-6-thang-co-hoi-bitcoin-bat-tang",
    "image": "/thumbs/tom-lee-cnbc-fed-se-noi-long-that-chat-trong-6-thang-co-hoi-bitcoin-bat-tang.jpg",
    "locale": "vi",
    "date": "2027-01-02",
    "kind": "news",
    "title": "Tom Lee trên CNBC: Fed sẽ nới lỏng lập trường thắt chặt trong 6 tháng, tiền mã hóa có thể bật tăng mạnh nếu lạm phát hạ nhiệt",
    "excerpt": "Người đứng đầu nghiên cứu của Fundstrat cho rằng Fed khó tăng lãi suất đến mức làm tổn hại ưu thế công nghệ của Mỹ; dự báo S&P 500 chạm 8.500 điểm chậm nhất vào tháng 5.",
    "summary": ["Trả lời phỏng vấn CNBC ngày 2/1, Tom Lee của Fundstrat cho rằng Fed sẽ nới lỏng lập trường thắt chặt trong vòng 6 tháng, mở ra khả năng hồi phục cho cả thị trường tiền mã hóa lẫn chứng khoán.", "Ông lập luận Fed khó tăng lãi suất đến mức làm tổn hại ưu thế công nghệ của Mỹ, và khi áp lực lạm phát từ thuế quan, giá dầu giảm dần thì Fed sẽ có dư địa hạ lãi suất.", "Lee nói thị trường tiền mã hóa có thể bật tăng mạnh nếu lạm phát chậm lại. Phép thử đầu tiên là chỉ số CPI của Mỹ công bố ngày 13/1."],
    "body": [
      {
        "p": [
          "Tom Lee, người đứng đầu bộ phận nghiên cứu của Fundstrat, cho rằng Fed sẽ nới lỏng lập trường thắt chặt trong vòng 6 tháng tới và mở ra khả năng hồi phục cho thị trường tiền mã hóa lẫn chứng khoán.",
          "Trả lời phỏng vấn kênh CNBC ngày 2/1, Lee đặt câu hỏi: \"Fed có muốn kìm hãm đầu tư vào trí tuệ nhân tạo (AI) không? Điều đó sẽ va chạm trực diện với chính sách và vị thế dẫn đầu AI của Mỹ.\"",
          "\"Cơn sốt xây dựng trung tâm dữ liệu AI đang gây ra một phần áp lực tăng giá, nhưng Fed sẽ khó tăng lãi suất đến mức làm tổn hại ưu thế công nghệ của Mỹ\", ông nói. \"Khi áp lực lạm phát từ thuế quan và giá dầu dần dịu đi, Fed sẽ có dư địa để giảm lãi suất.\" Lee cũng dự báo chỉ số S&P 500 sẽ đạt 8.500 điểm chậm nhất vào tháng 5 tới.",
          "Bitcoin bước vào năm 2027 sau khi giảm khoảng 44% trong năm ngoái. Về điều này, Lee nhận định: \"Nếu lạm phát chậm lại, thị trường tiền mã hóa có thể bật tăng mạnh.\"",
          "Phép thử đầu tiên sẽ đến vào ngày 13/1, khi Mỹ công bố số liệu CPI. Hiện thị trường đang gán xác suất 87% cho một đợt nâng lãi suất nữa tại cuộc họp của Fed ngày 27/1."
        ]
      }
    ],
    "tags": ["Bitcoin", "Tom Lee", "Fed", "CNBC"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127862" }
  },
  {
    "slug": "my-israel-khong-kich-iran-tro-lai-bitcoin-lung-lay-moc-47000-usd",
    "image": "/thumbs/my-israel-khong-kich-iran-tro-lai-bitcoin-lung-lay-moc-47000-usd.jpg",
    "locale": "vi",
    "date": "2027-01-02",
    "kind": "news",
    "title": "Mỹ và Israel không kích Iran trở lại, Bitcoin lung lay quanh mốc 47.000 USD",
    "excerpt": "Khoảng 170 triệu USD vị thế phái sinh bị thanh lý trong một giờ; Tổng thống Trump cảnh báo sẽ đánh vào hạ tầng năng lượng của Iran nếu nước này tấn công cơ sở năng lượng trong khu vực.",
    "summary": ["Sau tin Mỹ và Israel nối lại không kích Iran, Bitcoin có lúc giảm về khoảng 47.100 USD; lúc 8 giờ 15 sáng 2/1 theo giờ Seoul, giá ở 47.164 USD, giảm 4,77% trong 24 giờ.", "Theo CoinGlass, trong một giờ khoảng 170 triệu USD vị thế phái sinh tài sản số bị thanh lý, trong đó vị thế mua (long) chiếm hơn 159 triệu USD.", "Trump xác nhận cuộc tấn công trên Truth Social và cảnh báo sẽ đánh vào cơ sở năng lượng và hạ tầng khác của Iran nếu nước này tấn công cơ sở năng lượng trong khu vực."],
    "body": [
      {
        "p": [
          "Mỹ và Israel đã nối lại các cuộc không kích nhằm vào Iran, khiến Bitcoin rơi vào thế chênh vênh quanh mốc 47.000 USD.",
          "Sau khi tin tái không kích được đưa ra, Bitcoin có lúc lùi về vùng 47.100 USD. Lúc 8 giờ 15 sáng 2/1 theo giờ Seoul, Bitcoin giao dịch ở 47.164 USD, giảm 4,77% so với 24 giờ trước, với mức thấp nhất trong phiên là 47.124 USD. Trong kỳ nghỉ năm mới, giá từng vượt 49.500 USD, nhưng chỉ khoảng một giờ sau khi khả năng Mỹ tái không kích Iran được nêu ra đã trượt về vùng 47.500 USD, và đà giảm mở rộng sau khi có tin về cuộc tấn công.",
          "Theo CoinGlass, chỉ trong một giờ đó, khoảng 170 triệu USD hợp đồng phái sinh tài sản số đã bị buộc đóng, trong đó vị thế đặt cược giá tăng (long) chiếm hơn 159 triệu USD. Hợp đồng dầu thô dạng không kỳ hạn giao dịch trên Hyperliquid có lúc tăng hơn 6%.",
          "Quan chức Mỹ và Israel xác nhận đã tấn công nhiều địa điểm trong lãnh thổ Iran. Theo truyền thông Mỹ, rạng sáng 2/1 theo giờ Iran, ba tiếng nổ đã vang lên tại Mashhad, thành phố lớn thứ hai nước này, và đài truyền hình nhà nước cho biết các vụ nổ cũng xảy ra ở thủ đô Tehran và những thành phố khác. Tổng thống Donald Trump xác nhận cuộc tấn công trên Truth Social ngay sau đó, lấy lý do ngăn Iran phát triển vũ khí hạt nhân. Ông cảnh báo nếu Iran tấn công các cơ sở năng lượng trong khu vực, Mỹ sẽ đánh vào cơ sở năng lượng và các hạ tầng khác của Iran. Tổng thư ký Hội đồng An ninh Quốc gia Tối cao Iran Mohsen Rezaei cũng cảnh báo Iran sẽ đáp trả mạnh mẽ hơn trước đợt tấn công mới. Quân đội Israel xác nhận Iran đã phóng tên lửa về phía Tel Aviv và các khu vực khác.",
          "Mỹ và Iran đã đạt thỏa thuận ngừng bắn vào tháng 6/2026, nhưng giao tranh lẻ tẻ vẫn tiếp diễn ở vùng Vịnh Ba Tư, và các vụ đụng độ liên quan đến tàu buôn tại eo biển Hormuz, tuyến vận chuyển dầu chủ chốt, gần đây leo thang. Việc Iran có trả đũa hay không và việc vận chuyển dầu qua eo biển có bị gián đoạn hay không đã trở thành biến số của thị trường. Cuộc không kích lần này diễn ra chưa đầy một tuần sau khi Mỹ tấn công Cuba ngày 28/12.",
          "Tại Mỹ, theo truyền thông Mỹ, Đảng Dân chủ, bên sắp nắm quyền kiểm soát cả hai viện Quốc hội, dự kiến lần lượt đưa ra biểu quyết về việc chấm dứt chiến sự với Iran và dừng hành động quân sự với Cuba trong tuần đầu của nhiệm kỳ Quốc hội mới. Lãnh đạo phe Dân chủ tại Hạ viện Hakeem Jeffries viết trên mạng xã hội: \"Đảng Dân chủ sẽ đưa ra dự luật có tính ràng buộc để chấm dứt cuộc chiến liều lĩnh và tốn kém đang diễn ra ở Iran.\""
        ]
      }
    ],
    "tags": ["Bitcoin", "Iran", "Địa chính trị"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1186077" }
  },
  {
    "slug": "bo-tu-phap-my-khoi-kien-tich-thu-8-06-trieu-usd-xrp-bitcoin-lien-quan-vu-hack-xrp-2024",
    "image": "/thumbs/bo-tu-phap-my-khoi-kien-tich-thu-8-06-trieu-usd-xrp-bitcoin-lien-quan-vu-hack-xrp-2024.jpg",
    "locale": "vi",
    "date": "2027-01-02",
    "kind": "news",
    "title": "Bộ Tư pháp Mỹ khởi kiện tịch thu khoảng 8,06 triệu USD tài sản số liên quan vụ đánh cắp XRP năm 2024, 89% bị thu giữ qua Binance",
    "excerpt": "Tài sản gồm khoảng 2,6 triệu XRP, 66,65 BTC và khoảng 513.900 USDT; tòa án chưa ra phán quyết tịch thu cuối cùng.",
    "summary": ["Bộ Tư pháp Mỹ đã nộp đơn kiện dân sự lên Tòa án Liên bang quận Bắc California để tịch thu khoảng 8,06 triệu USD tài sản số đã thu giữ liên quan đến một vụ đánh cắp XRP quy mô lớn.", "Tài sản gồm khoảng 2,6 triệu XRP, 66,65 BTC và khoảng 513.900 USDT, thu giữ qua 5 nền tảng từ tháng 3/2025 đến tháng 7/2026; phần qua Binance khoảng 7,16 triệu USD, chiếm khoảng 89%.", "Vụ việc liên quan đến vụ đánh cắp khoảng 283 triệu XRP năm 2024; bên liên quan có 60 ngày kể từ ngày 31/12 để nộp yêu cầu về quyền sở hữu hoặc quyền lợi hợp pháp."],
    "body": [
      {
        "p": [
          "Bộ Tư pháp Mỹ (DOJ) đã bắt đầu thủ tục tịch thu khoảng 8,06 triệu USD tài sản số bị thu giữ liên quan đến một vụ đánh cắp XRP quy mô lớn.",
          "Chính phủ Mỹ đã nộp đơn kiện tịch thu dân sự lên Tòa án Liên bang quận Bắc California nhằm chuyển quyền sở hữu số tài sản đã thu giữ về cho chính phủ. Tài sản bị yêu cầu tịch thu gồm khoảng 2,6 triệu XRP, 66,65 Bitcoin và khoảng 513.900 USDT, stablecoin neo theo USD.",
          "Từ tháng 3/2025 đến tháng 7/2026, cơ quan điều tra Mỹ đã thu giữ số tài sản này qua 5 nền tảng tài sản số: Binance, ChangeNOW, ChangeHero, GateHub và n.exchange. Riêng phần thu giữ qua Binance khoảng 7,16 triệu USD, chiếm khoảng 89% tổng giá trị.",
          "Thủ tục lần này liên quan đến vụ đánh cắp XRP quy mô lớn xảy ra năm 2024. Khi đó, tin tặc đã lấy đi khoảng 283 triệu XRP, tương đương khoảng 150 triệu USD theo giá lúc bấy giờ. Cơ quan điều tra Mỹ cho rằng các đối tượng tấn công đã phân tán số XRP bị đánh cắp sang nhiều địa chỉ blockchain và đổi một phần sang Bitcoin, stablecoin và các tài sản khác để che giấu nguồn gốc tiền.",
          "Tuy vậy, tòa án vẫn chưa ra quyết định tịch thu cuối cùng. Bên nào muốn khẳng định quyền sở hữu hoặc quyền lợi hợp pháp với số tài sản này có thể nộp yêu cầu lên tòa trong vòng 60 ngày kể từ ngày 31/12/2026, ngày thông báo tịch thu đầu tiên. Sau đó, trong vòng 21 ngày kể từ ngày nộp yêu cầu, họ phải nộp văn bản trả lời hoặc đơn liên quan đối với yêu cầu tịch thu của chính phủ."
        ]
      }
    ],
    "tags": ["XRP", "Bitcoin", "DOJ", "Tịch thu"],
    "coins": ["XRP", "BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127845" }
  },
  {
    "slug": "michael-terpin-bitcoin-co-the-hoi-phuc-ve-90000-usd-cuoi-nam-2027",
    "image": "/thumbs/michael-terpin-bitcoin-co-the-hoi-phuc-ve-90000-usd-cuoi-nam-2027.jpg",
    "locale": "vi",
    "date": "2027-01-01",
    "kind": "news",
    "title": "Michael Terpin: Bitcoin hồi phục nhẹ trong quý 1 rồi tăng dần, có thể về 90.000 USD vào cuối năm",
    "excerpt": "Nhà đầu tư tiền mã hóa đời đầu cho rằng chu kỳ bốn năm vẫn là chỉ báo quan trọng nhất, và khó có chuyện giá thủng đáy 40.800 USD nếu không có tin xấu mới.",
    "summary": ["Trả lời phỏng vấn International Business Times, Michael Terpin dự báo Bitcoin sẽ hồi phục nhẹ trong quý 1 rồi tăng đều trong năm, lên khoảng 90.000 USD vào cuối năm.", "Ông cho rằng nếu không bất ngờ xuất hiện tin xấu mới, khả năng Bitcoin xuống dưới 40.800 USD, đáy của chu kỳ này, là thấp.", "Về dài hạn, Terpin nói Bitcoin có thể lên 280.000–350.000 USD năm 2029, 500.000–700.000 USD năm 2033 và 950.000–1,2 triệu USD năm 2037."],
    "body": [
      {
        "p": [
          "Michael Terpin, một trong những nhà đầu tư tài sản số đời đầu tiêu biểu của Mỹ, bày tỏ quan điểm lạc quan về Bitcoin. Trả lời phỏng vấn International Business Times, ông nói: \"Bitcoin sẽ hồi phục nhẹ trong quý 1 năm nay, sau đó tăng đều trong năm và đạt mức khoảng 90.000 USD vào cuối năm.\"",
          "\"Trừ khi bất ngờ xuất hiện một tin xấu mới, khả năng giá Bitcoin xuống dưới 40.800 USD, mức đáy của chu kỳ này, là thấp\", Terpin nói thêm.",
          "Về dài hạn, ông cho rằng Bitcoin có thể vượt mốc 1 triệu USD. \"Bitcoin có thể tăng lên 280.000–350.000 USD vào năm 2029, 500.000–700.000 USD vào năm 2033, rồi chạm 950.000–1,2 triệu USD vào năm 2037\", Terpin nói.",
          "Terpin nhấn mạnh rằng dù giới đầu tư tổ chức ngày càng tham gia thị trường nhiều hơn, chu kỳ halving bốn năm vẫn chi phối Bitcoin. \"Sức ảnh hưởng mà giới đầu tư tổ chức tạo ra trên thị trường sẽ ngày càng lớn, nhưng họ cũng không tránh khỏi biến động do yếu tố chính trị\", ông nói. \"Chu kỳ bốn năm vẫn là chỉ báo quan trọng nhất để dự đoán diễn biến giá Bitcoin.\"",
          "Ông cũng lạc quan về các doanh nghiệp tích trữ Bitcoin một cách chiến lược. \"Những công ty có mô hình kinh doanh yếu đã đóng cửa, hoặc đã bán Bitcoin để chuyển sang mảng trí tuệ nhân tạo (AI)\", Terpin nói. \"Những công ty trụ lại được như Strategy sẽ có giá cổ phiếu lập đỉnh mọi thời đại từ nay đến năm 2029.\""
        ]
      }
    ],
    "tags": ["Bitcoin", "Michael Terpin", "Dự báo giá"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127817" }
  },
  {
    "slug": "visa-thanh-toan-stablecoin-tang-khoang-7-lan-trong-chua-day-mot-nam",
    "image": "/thumbs/visa-thanh-toan-stablecoin-tang-khoang-7-lan-trong-chua-day-mot-nam.jpg",
    "locale": "vi",
    "date": "2027-01-01",
    "kind": "news",
    "title": "Giá trị thanh toán stablecoin quy năm của Visa tăng khoảng 7 lần trong chưa đầy một năm, vượt 25 tỷ USD",
    "excerpt": "Đạo luật GENIUS sẽ chính thức có hiệu lực tại Mỹ ngày 18/1; trong ngành có ý kiến cho rằng năm nay là lúc kiểm chứng stablecoin có thực sự dùng được hay không.",
    "summary": ["Giá trị thanh toán stablecoin quy năm của Visa tăng từ khoảng 3,5 tỷ USD cuối năm 2025 lên 7 tỷ USD vào tháng 4 năm ngoái và vượt 25 tỷ USD vào cuối tháng 10 năm ngoái, tức khoảng 7 lần trong chưa đầy một năm.", "Trong báo cáo kết quả kinh doanh tháng 10 năm ngoái, Visa cho biết giá trị thanh toán stablecoin quy năm tăng 10 lần so với cùng kỳ, và số blockchain được hỗ trợ đã lên 10.", "Đạo luật quản lý stablecoin GENIUS sẽ chính thức có hiệu lực tại Mỹ ngày 18/1."],
    "body": [
      {
        "p": [
          "Quy mô thanh toán bằng stablecoin của Visa đang mở rộng nhanh.",
          "Giá trị thanh toán stablecoin quy năm của Visa (giá trị thanh toán trong một khoảng thời gian được quy đổi ra cả năm) đã tăng từ khoảng 3,5 tỷ USD vào cuối năm 2025 lên 7 tỷ USD vào tháng 4 năm ngoái, rồi vượt 25 tỷ USD vào cuối tháng 10. Như vậy, chỉ trong chưa đầy một năm, con số này đã tăng khoảng 7 lần. Trong báo cáo kết quả kinh doanh hồi tháng 10 năm ngoái, Visa cũng cho biết giá trị thanh toán stablecoin quy năm tăng 10 lần so với một năm trước đó, và số blockchain công ty hỗ trợ đã tăng lên 10.",
          "Trong khi đó, Đạo luật GENIUS, luật quản lý stablecoin của Mỹ, sẽ chính thức có hiệu lực vào ngày 18/1. Vì vậy, trong ngành có ý kiến cho rằng điều quan trọng năm nay là kiểm chứng khả năng sử dụng thực tế của stablecoin.",
          "\"Nếu năm ngoái là năm ai cũng bàn về stablecoin, thì năm nay sẽ là năm xem ai thực sự xây dựng được dịch vụ dùng được\", Ran Grushkovsky, CEO của Mesh Pay, nói. \"Doanh nghiệp sẽ đánh giá tốc độ và chi phí chuyển tiền bằng stablecoin giống như với các phương thức thanh toán hiện có.\"",
          "Kevin Lehtiniitty, CEO của Borderless, dự báo: \"Tiền gửi token hóa sẽ được dùng cho thanh toán liên ngân hàng trong nước Mỹ, còn vai trò của stablecoin trong chuyển tiền xuyên biên giới sẽ ngày càng lớn.\""
        ]
      }
    ],
    "tags": ["Stablecoin", "Visa", "GENIUS Act"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127818" }
  },
  {
    "slug": "sbi-tang-xrp-cho-nguoi-nam-trai-phieu-token-chung-khoan-10-ty-yen",
    "image": "/thumbs/sbi-tang-xrp-cho-nguoi-nam-trai-phieu-token-chung-khoan-10-ty-yen.jpg",
    "locale": "vi",
    "date": "2027-01-01",
    "kind": "news",
    "title": "SBI sẽ tặng XRP cho nhà đầu tư nắm trái phiếu token chứng khoán 10 tỷ yên, mức quà 200–2.000 yên",
    "excerpt": "XRP sẽ được mua qua SBI VC Trade theo giá ngày 12/5/2027 và phân phối trước ngày 14/5; trái phiếu có lãi suất 2,15%/năm.",
    "summary": ["Theo thông báo của SBI Holdings đề ngày 29/12, nhà đầu tư đủ điều kiện nắm trái phiếu token chứng khoán trị giá 10 tỷ yên của tập đoàn sẽ được tặng XRP.", "Mức quà tùy lượng nắm giữ: từ 100.000 đến dưới 500.000 yên nhận XRP trị giá 200 yên; từ 500.000 đến dưới 1 triệu yên nhận 1.000 yên; từ 1 triệu yên trở lên nhận 2.000 yên.", "SBI sẽ mua XRP qua công ty con SBI VC Trade, tính số lượng theo giá mua ngày 12/5/2027 và phân phối trước ngày 14/5; một người bình luận nghi ngờ tính xác thực của tài liệu."],
    "body": [
      {
        "p": [
          "SBI Holdings lại có thêm một động thái gắn XRP với ngành tài chính Nhật Bản: tập đoàn này sẽ tặng XRP cho nhà đầu tư đủ điều kiện đang nắm trái phiếu token chứng khoán (security token) trị giá 10 tỷ yên của mình.",
          "Tin này được người bình luận tiền mã hóa Xaif chia sẻ trên X ngày 30/12, kèm thông báo chính thức của SBI Holdings đề ngày 29/12/2026. \"Đây không phải trò chơi meme coin. Đây là một tập đoàn tài chính lớn thật sự của Nhật đưa XRP vào một sản phẩm trái phiếu thật\", Xaif viết.",
          "Theo thông báo, quyền lợi dành cho nhà đầu tư gắn với mốc ngày 24/3/2027 và phụ thuộc lượng trái phiếu nắm giữ. Nhà đầu tư nắm từ 100.000 yên đến dưới 500.000 yên sẽ nhận XRP trị giá 200 yên; từ 500.000 yên đến dưới 1 triệu yên nhận 1.000 yên; từ 1 triệu yên trở lên nhận 2.000 yên.",
          "SBI sẽ mua XRP qua công ty con vận hành sàn tiền mã hóa là SBI VC Trade, tính số lượng theo giá mua ngày 12/5/2027 và phân phối trước ngày 14/5. Đợt trái phiếu có tổng trị giá 10 tỷ yên, lãi suất 2,15%/năm.",
          "Quan hệ giữa Ripple và SBI kéo dài từ năm 2016, khi hai bên lập SBI Ripple Asia để thúc đẩy dịch vụ tài chính dựa trên blockchain. Năm 2018, sàn tiền mã hóa của SBI ra mắt với XRP trong danh sách tài sản hỗ trợ; năm 2021, SBI Remit mở dịch vụ chuyển tiền quốc tế dùng XRP làm đồng tiền cầu nối qua công nghệ On-Demand Liquidity của Ripple.",
          "Phản ứng của cộng đồng không đồng nhất. Một người bình luận chỉ ra XRP đã chật vật trong năm 2026 và giá vẫn không nhúc nhích dù có thông báo. Một người khác thì cho rằng tài liệu là giả và đã bị chỉnh sửa, còn có người nhận xét mức quà thấp nhất khá khiêm tốn."
        ]
      }
    ],
    "tags": ["XRP", "SBI", "Nhật Bản", "Trái phiếu token"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/big-news-from-sbi-to-xrp-holders-in-japan/" }
  },
  {
    "slug": "waystone-3-ban-thao-bip-nang-cap-khang-luong-tu-bitcoin-bo-dieu-khoan-bat-buoc-ngung-secp256k1",
    "image": "/thumbs/waystone-3-ban-thao-bip-nang-cap-khang-luong-tu-bitcoin-bo-dieu-khoan-bat-buoc-ngung-secp256k1.jpg",
    "locale": "vi",
    "date": "2027-01-01",
    "kind": "news",
    "title": "Nhà phát triển Bitcoin công bố 3 bản thảo BIP nâng cấp kháng lượng tử \"Waystone\"… bỏ điều khoản bắt buộc ngừng dùng secp256k1",
    "excerpt": "Kể cả khi Waystone được kích hoạt, Bitcoin ở địa chỉ cũ không tự động được bảo vệ; người dùng sẽ phải tự chuyển sang địa chỉ mới.",
    "summary": ["Ngày 31/12, các nhà phát triển Bitcoin công bố 3 bản thảo BIP (đề xuất nâng cấp giao thức) mang tên Waystone, với trọng tâm là cách khóa Bitcoin mới, quy tắc xác minh giao dịch và hệ chữ ký bổ sung.", "Trong lần sửa gần đây, điều khoản buộc ngừng dùng chuẩn mật mã đường cong elliptic secp256k1 đã bị bỏ; Matt Corallo cho biết quy tắc ép mọi người rời chữ ký cũ khó đạt đồng thuận tương đương.", "Vì vậy người dùng ví cá nhân sẽ phải cập nhật ví và tự chuyển Bitcoin sang địa chỉ mới; Coinbase đã bắt đầu chuyển Bitcoin đang lưu ký từ ngày 4/12 và dự kiến xong khoảng ngày 19/1/2027."],
    "body": [
      {
        "p": [
          "Các nhà phát triển Bitcoin đã công bố bản thảo nâng cấp nhằm ứng phó rủi ro từ máy tính lượng tử. Tuy nhiên, kể cả khi nâng cấp được kích hoạt, hệ bảo mật mới sẽ không tự động áp dụng cho số Bitcoin đang nắm giữ, nên người dùng nhiều khả năng phải tự chuyển tài sản.",
          "Ngày 31/12, các nhà phát triển Bitcoin công bố 3 bản thảo BIP, tức đề xuất nâng cấp giao thức Bitcoin, xoay quanh việc đưa vào hệ chữ ký chống lượng tử. Bản nâng cấp mang tên \"Waystone\" có trọng tâm là cách khóa Bitcoin mới, quy tắc xác minh giao dịch và hệ chữ ký bổ sung. Hiện đây mới là bản thảo; để áp dụng lên mainnet cần qua xem xét công khai, triển khai phần mềm và sự đồng thuận rộng rãi của những người tham gia mạng Bitcoin.",
          "Đáng lưu tâm, trong lần sửa bản thảo gần đây, điều khoản buộc ngừng dùng \"secp256k1\", chuẩn mật mã đường cong elliptic hiện tại, đã bị xóa. \"Chúng tôi đánh giá phương án cung cấp công nghệ mật mã mạnh hơn như một lựa chọn có thể nhận được sự ủng hộ rộng rãi\", Matt Corallo, người tham gia phát triển Waystone, giải thích. \"Nhưng quy tắc ép mọi người dùng rời bỏ phương thức chữ ký hiện tại thì khó đạt được mức đồng thuận tương đương.\"",
          "Do đó, kể cả khi Waystone được kích hoạt, Bitcoin lưu ở địa chỉ cũ sẽ không tự động được áp quy tắc bảo mật mới. Người dùng ví cá nhân phải cập nhật lên ví hỗ trợ tính năng chống lượng tử rồi tự chuyển Bitcoin sang địa chỉ mới. Nhà đầu tư dùng sàn hoặc dịch vụ lưu ký sẽ phụ thuộc vào việc đơn vị đó có hỗ trợ nâng cấp hay không và lịch chuyển tài sản của họ.",
          "Cách ứng phó của các đơn vị lưu ký và ví cũng khác nhau. Coinbase đã bắt đầu chuyển Bitcoin đang lưu ký sang ví dùng khóa một lần từ ngày 4/12 và dự kiến hoàn tất khoảng ngày 19/1/2027; theo ước tính của Coinbase, lượng Bitcoin họ lưu ký chiếm khoảng 12% tổng cung. Ngược lại, đến nay nhà sản xuất ví cứng Trezor vẫn chưa công bố kế hoạch cập nhật cụ thể.",
          "Trong khi đó, Matthew Sigel, người phụ trách mảng nghiên cứu tài sản số tại VanEck, cho biết trên X rằng thị trường dự đoán Polymarket đã có sản phẩm đặt cược về việc nâng cấp chống lượng tử của Bitcoin có được kích hoạt muộn nhất vào ngày 30/6/2027 hay không."
        ]
      }
    ],
    "tags": ["Bitcoin", "Waystone", "BIP", "Matt Corallo"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127791" }
  },
  {
    "slug": "thuong-nghi-si-blumenthal-gui-thu-polymarket-ve-nghi-van-giao-dich-noi-gian-truoc-khong-kich-cuba",
    "image": "/thumbs/thuong-nghi-si-blumenthal-gui-thu-polymarket-ve-nghi-van-giao-dich-noi-gian-truoc-khong-kich-cuba.jpg",
    "locale": "vi",
    "date": "2027-01-01",
    "kind": "news",
    "title": "Thượng nghị sĩ Blumenthal gửi thư chất vấn Polymarket về nghi vấn giao dịch nội gián trước cuộc không kích Cuba",
    "excerpt": "61 tài khoản Polymarket mới đã đặt cược vào sự kiện trước cuộc không kích, biến 17.000 USD thành 143.000 USD, theo công ty phân tích Betting Intelligence.",
    "summary": ["Thượng nghị sĩ Mỹ Richard Blumenthal gửi thư cho CEO Polymarket Shayne Coplan, chất vấn biện pháp của nền tảng trước các khoản cược nghi là giao dịch nội gián trước cuộc không kích Cuba của quân đội Mỹ.", "Theo Betting Intelligence, 61 tài khoản Polymarket mới đã đặt cược vào sự kiện trước cuộc không kích ngày 28/12, trong đó 43 tài khoản đặt cược đầu tiên chỉ trong vòng 1 giờ sau khi mở; nhóm này biến 17.000 USD thành 143.000 USD.", "Đạo luật DEATH BETS vừa ký nhắm vào loại cược này nhưng chỉ áp dụng cho nền tảng trong nước chịu quản lý của CFTC, không áp dụng cho nền tảng quốc tế."],
    "body": [
      {
        "p": [
          "Một thượng nghị sĩ Mỹ đã gửi thư tới thị trường dự đoán Polymarket, yêu cầu làm rõ nghi vấn giao dịch nội gián liên quan đến cuộc không kích Cuba.",
          "Thượng nghị sĩ Richard Blumenthal đã gửi thư cho CEO Polymarket Shayne Coplan, chất vấn nền tảng đã làm gì trước những khoản cược nghi là giao dịch nội gián, được đặt trước khi quân đội Mỹ không kích Cuba. Ngày 28/12, quân đội Mỹ đã không kích một cơ sở sản xuất drone tại cảng Havana.",
          "Công ty phân tích cá cược Betting Intelligence cho biết: \"Trước cuộc không kích, 61 tài khoản Polymarket mới đã đặt cược vào việc sự kiện này xảy ra.\" Theo đơn vị này, 43 trong số đó đặt cược đầu tiên trong vòng 1 giờ sau khi mở tài khoản, và nhiều tài khoản không đặt thêm cược nào sau đó. 61 tài khoản này đã biến 17.000 USD thành 143.000 USD.",
          "Trong thư, Blumenthal chỉ trích nền tảng quốc tế của Polymarket \"dung túng và khuyến khích việc đặt cược về chiến tranh, hòa bình và xung đột vũ trang\". \"Đặt cược vào việc Đại sứ quán Mỹ tại Havana rút đi không phải là phòng ngừa rủi ro kinh tế hay giao dịch hàng hóa, mà là cờ bạc trên sinh mạng và sinh kế của công dân Mỹ\", ông viết, gọi Polymarket là \"vùng vô luật của những khoản cược phi đạo đức và có thể bất hợp pháp\".",
          "Blumenthal hỏi Polymarket đã đóng băng và thu hồi tiền thắng từ các khoản cược liên quan hay chưa, có lưu giữ nhật ký hợp đồng để cung cấp cho cơ quan điều tra hay không, đồng thời yêu cầu xác nhận nền tảng đã tự điều tra nghi vấn giao dịch nội gián liên quan đến các can thiệp quân sự của Mỹ ở Venezuela, Iran và Cuba hay chưa.",
          "Nền tảng quốc tế của Polymarket hoạt động không có thủ tục xác minh danh tính khách hàng (KYC), nên người dùng có thể đặt cược mà không cần cung cấp thông tin cá nhân. Đạo luật DEATH BETS vừa được ký nhắm vào loại cược này, nhưng chỉ áp dụng cho các nền tảng trong nước do cơ quan quản lý phái sinh CFTC giám sát, nên nền tảng quốc tế nằm ngoài phạm vi."
        ]
      }
    ],
    "tags": ["Polymarket", "Thị trường dự đoán", "Cuba"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127793" }
  },
  {
    "slug": "bill-miller-iv-cnbc-bitcoin-se-lap-dinh-moi-neu-cong-dong-dong-thuan-nang-cap-luong-tu",
    "image": "/thumbs/bill-miller-iv-cnbc-bitcoin-se-lap-dinh-moi-neu-cong-dong-dong-thuan-nang-cap-luong-tu.jpg",
    "locale": "vi",
    "date": "2027-01-01",
    "kind": "news",
    "title": "Bill Miller IV trên CNBC: Bitcoin sẽ lập đỉnh mới nếu cộng đồng thống nhất được hướng nâng cấp ứng phó lượng tử",
    "excerpt": "Chủ tịch Miller Value Partners cho rằng lo ngại về lượng tử đang bị thổi phồng, và chính tiền pháp định mới là thứ không làm tốt vai trò lưu giữ giá trị.",
    "summary": ["Trả lời chương trình Squawk Box của CNBC ngày 31/12, Bill Miller IV, chủ tịch kiêm giám đốc đầu tư Miller Value Partners, nói ông tin chắc Bitcoin sẽ lập đỉnh mới nếu cộng đồng thống nhất được hướng cải tiến giao thức.", "Ông cho rằng lo ngại của thị trường về an toàn trước máy tính lượng tử là quá mức, vì ngay cả người lạc quan nhất cũng thấy cần nhiều năm để mối nguy thành hiện thực.", "Miller cũng phản bác hoài nghi về vai trò lưu giữ giá trị của Bitcoin, cho rằng tiền pháp định truyền thống mới là thứ không làm tốt vai trò đó."],
    "body": [
      {
        "p": [
          "Bill Miller IV, chủ tịch kiêm giám đốc đầu tư (CIO) của Miller Value Partners, dự báo Bitcoin sẽ lập đỉnh mới khi nỗi lo về an toàn trước máy tính lượng tử được giải tỏa.",
          "Ngày 31/12, trả lời phỏng vấn chương trình Squawk Box của kênh CNBC, Miller nói: \"Tôi tin chắc rằng nếu cộng đồng Bitcoin đạt đồng thuận về hướng cải tiến giao thức (để ứng phó lượng tử) trong thời gian tới, Bitcoin sẽ lập đỉnh mới.\"",
          "Ông cho rằng mối lo của thị trường gần đây quanh rủi ro bảo mật từ lượng tử là quá mức. \"Ngay cả những người lạc quan về sự phát triển của máy tính lượng tử cũng cho rằng phải mất nhiều năm thì mối nguy thực sự mới thành hiện thực\", Miller nói. \"Bán Bitcoin vì nỗi lo này rồi chuyển tiền sang một hệ thống tài chính ngày nào cũng có vụ hack là điều nghịch lý.\"",
          "Miller cũng phản bác những hoài nghi về vai trò lưu giữ giá trị (SoV) của Bitcoin. \"Ngược lại, chính tiền pháp định truyền thống mới là thứ không làm tốt vai trò lưu giữ giá trị\", ông khẳng định."
        ]
      }
    ],
    "tags": ["Bitcoin", "Bill Miller IV", "CNBC"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127765" }
  },
  {
    "slug": "ripple-co-giay-phep-ngan-hang-tin-thac-nhung-xrp-khong-the-truy-cap-truc-tiep-fed-rlusd-huong-loi",
    "image": "/thumbs/ripple-co-giay-phep-ngan-hang-tin-thac-nhung-xrp-khong-the-truy-cap-truc-tiep-fed-rlusd-huong-loi.jpg",
    "locale": "vi",
    "date": "2027-01-01",
    "kind": "news",
    "title": "Ripple có giấy phép ngân hàng tín thác liên bang nhưng XRP không thể tự tiếp cận tài khoản tổng của Fed… phân tích: RLUSD mới là bên hưởng lợi",
    "excerpt": "Giấy phép không có quy định dùng XRP làm tài sản thanh toán; XRP giảm 39,3% so với ngày 1 tháng trước, còn 0,7585 USD.",
    "summary": ["OCC đã phê duyệt cuối cùng việc thành lập Ripple National Trust Bank ngày 26/10, và danh sách tổ chức hoạt động OCC công bố hôm 30 tháng trước cũng xác nhận tư cách ngân hàng tín thác của Ripple.", "Tài khoản tổng (master account) của Fed chỉ cấp cho pháp nhân đủ điều kiện: ngân hàng tín thác của Ripple có thể nộp đơn, còn bản thân XRP, một tài sản số, thì không.", "Theo phân tích, lợi ích trực tiếp của giấy phép sẽ tập trung vào stablecoin RLUSD và mảng lưu ký tài sản số; giấy phép không có quy định dùng XRP làm tài sản thanh toán."],
    "body": [
      {
        "p": [
          "Việc Ripple được cấp giấy phép ngân hàng tín thác liên bang Mỹ khiến nhiều người chú ý tới khả năng XRP đi vào mạng thanh toán của Fed. Tuy vậy, có phân tích cho rằng lợi ích trực tiếp của giấy phép này sẽ tập trung vào stablecoin RLUSD neo theo USD và mảng lưu ký tài sản số.",
          "Cơ quan quản lý ngân hàng liên bang OCC đã phê duyệt cuối cùng việc thành lập Ripple National Trust Bank ngày 26/10. Danh sách tổ chức đang hoạt động mà OCC công bố hôm 30 tháng trước cũng xác nhận tư cách ngân hàng tín thác của Ripple.",
          "Ngân hàng tín thác của Ripple có thể quản lý tài sản dự trữ tách biệt của RLUSD, tín thác tài sản đảm bảo và lưu ký tài sản số, nhưng khác với ngân hàng thương mại, không được nhận tiền gửi và cho vay thương mại. Hiện RLUSD do Standard Custody & Trust, công ty con của Ripple chịu sự giám sát của cơ quan tài chính bang New York, phát hành. RLUSD có vốn hóa khoảng 3,11 tỷ USD, với BNY là đơn vị lưu ký chính cho tài sản dự trữ. CEO Ripple Brad Garlinghouse gọi giấy phép này là \"bằng chứng cho thấy tài sản số và ngân hàng có thể đạt kết quả tốt hơn khi đi cùng nhau\".",
          "Tài khoản tổng (master account) của Fed là tài khoản mà tổ chức tài chính mở tại Ngân hàng Dự trữ Liên bang khu vực, cho phép nắm giữ tiền của ngân hàng trung ương và dùng trực tiếp Fedwire, mạng thanh toán thời gian thực của Fed. Tư cách nộp đơn chỉ dành cho pháp nhân đáp ứng yêu cầu: ngân hàng tín thác của Ripple có thể nộp đơn mở tài khoản, nhưng bản thân XRP, một tài sản số, thì không có tư cách đó. Standard Custody được cho là đã nộp đơn mở tài khoản tổng ngày 30/6 năm ngoái; đến nay cơ sở dữ liệu công khai của Fed chưa cho thấy Ripple hay các công ty liên kết đã được chấp thuận. Kể cả khi Ripple có quyền tiếp cận trực tiếp, lợi ích chính được dự báo sẽ tập trung vào các nghiệp vụ thanh toán USD như dịch chuyển tài sản dự trữ của RLUSD.",
          "Theo phân tích, nội dung giấy phép ngân hàng của Ripple không có quy định dùng XRP làm tài sản thanh toán, và biên bản họp gần đây của Fed cũng không cho thấy kế hoạch áp dụng XRP. XRP giao dịch ở 0,7585 USD, giảm 39,3% kể từ ngày 1 tháng trước. Mức sinh lời trung vị của XRP trong 30 ngày sau 6 lần Ripple công bố các quan hệ đối tác lớn cũng là âm 15,3%.",
          "Phân tích cho rằng việc Fed có chấp thuận tài khoản tổng hay không, và việc Ripple có thực sự dùng XRP làm phương tiện thanh toán trong sản phẩm ngân hàng hay không, sẽ là các tiêu chí then chốt để đánh giá thời gian tới."
        ]
      }
    ],
    "tags": ["XRP", "Ripple", "RLUSD", "OCC"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1185797" }
  },
  {
    "slug": "doanh-nghiep-du-tru-tien-ma-hoa-ban-coin-chuyen-sang-trung-tam-du-lieu-ai-khi-mnav-sup-do",
    "image": "/thumbs/doanh-nghiep-du-tru-tien-ma-hoa-ban-coin-chuyen-sang-trung-tam-du-lieu-ai-khi-mnav-sup-do.jpg",
    "locale": "vi",
    "date": "2027-01-01",
    "kind": "news",
    "title": "Doanh nghiệp dự trữ tiền mã hóa bán coin, chuyển sang trung tâm dữ liệu AI khi phần bù cổ phiếu biến mất",
    "excerpt": "Ít nhất 12 doanh nghiệp đã chuyển hướng sang hạ tầng AI tính đến cuối tháng 7; kết quả trên thị trường cổ phiếu trái chiều.",
    "summary": ["Năm 2026, nhiều doanh nghiệp từng giữ tiền mã hóa làm tài sản dự trữ chính đã chuyển sang mảng trung tâm dữ liệu AI khi phần bù giá cổ phiếu, động lực cốt lõi của chiến lược mua coin, biến mất.", "Khi hệ số mNAV xuống dưới 1, chiến lược phát hành cổ phiếu để mua thêm coin kém hiệu quả hẳn; theo SaylorTracker, mNAV của Strategy từng xuống 0,58 lần ngày 26/6.", "Tính đến cuối tháng 7, ít nhất 12 doanh nghiệp dự trữ tiền mã hóa đã chuyển sang hạ tầng AI; Riot Platforms và Hut 8 tăng mạnh nhờ hợp đồng thuê dài hạn, còn K Wave Media giảm 71% sau khi đổi hướng."],
    "body": [
      {
        "p": [
          "Trong năm 2026, các doanh nghiệp từng nắm giữ Bitcoin và các tài sản số khác làm tài sản dự trữ chính đã lần lượt chuyển hướng sang mảng trung tâm dữ liệu trí tuệ nhân tạo (AI). Khi phần bù giá cổ phiếu, động lực cốt lõi của chiến lược mua tiền mã hóa, biến mất, họ phải đi tìm nguồn thu mới.",
          "Ngày 20/7, CleanCore Solutions đã bán toàn bộ 463 triệu Dogecoin (DOGE) đang nắm giữ với giá khoảng 33,4 triệu USD và dùng số tiền này lập bộ phận hạ tầng AI cốt lõi, chưa đầy một năm sau khi chuyển thành doanh nghiệp dự trữ Dogecoin vào tháng 9 năm ngoái.",
          "Đằng sau xu hướng này là giới hạn mang tính cấu trúc của mô hình dự trữ tiền mã hóa. Các doanh nghiệp này thường tăng trưởng bằng cách phát hành cổ phiếu ở giá cao hơn giá trị tài sản ròng rồi dùng tiền huy động để mua thêm coin. Nhưng khi hệ số giá trị tài sản ròng (mNAV), thước đo phần bù cổ phiếu, xuống dưới 1 lần, chiến lược này kém hiệu quả hẳn. Theo nền tảng dữ liệu SaylorTracker, mNAV của Strategy, doanh nghiệp nắm giữ Bitcoin lớn nhất thế giới, từng giảm xuống 0,58 lần ngày 26/6. Theo Bloomberg, tính đến cuối tháng 7, trung vị mức giảm giá cổ phiếu từ đầu năm của các doanh nghiệp dự trữ tiền mã hóa ở Mỹ và Canada lên tới 43%, trong khi nhóm cổ phiếu trung tâm dữ liệu nằm trong top sinh lời của chỉ số S&P 500.",
          "Tính đến cuối tháng 7, ít nhất 12 doanh nghiệp dự trữ tiền mã hóa đã chuyển hướng sang hạ tầng AI. Quy mô lớn nhất là K Wave Media, công ty niêm yết trên Nasdaq, quyết định dùng 485 triệu USD huy động từ Anson Funds hồi tháng 5 cho mảng hạ tầng AI thay vì mua Bitcoin như kế hoạch ban đầu, và dự kiến đổi tên thành Talivar Technologies. Empery Digital cũng bán 1.400 Bitcoin với giá khoảng 87,1 triệu USD kể từ tháng 5, trong đó 65 triệu USD dùng để mua 25% cổ phần một cơ sở chuyển đổi thành trung tâm dữ liệu AI ở vùng Trung Tây nước Mỹ.",
          "Các công ty đào Bitcoin đã đi trước một bước. Vốn sẵn có quỹ đất và hạ tầng điện lớn, họ đẩy nhanh đa dạng hóa khi lợi nhuận đào đi xuống: chỉ số hashprice trong quý 1 giảm xuống khoảng 28–30 USD mỗi petahash/giây (PH/s) mỗi ngày, và CoinShares ước tính chi phí đào tiền mặt bình quân của các công ty đào niêm yết là khoảng 79.995 USD mỗi Bitcoin. MARA Holdings đã bán 20.880 Bitcoin với giá 1,5 tỷ USD chỉ trong quý 1 và cho biết ngừng mua thêm thiết bị đào quy mô lớn. Riot Platforms bán 20.264 Bitcoin với giá khoảng 1,5 tỷ USD tính đến tháng 9 để có tiền xây trung tâm dữ liệu, sau đó ký hợp đồng thuê dài hạn 15 năm trị giá khoảng 28 tỷ USD với một công ty AI cho khu Corsicana ở Texas.",
          "Tuy nhiên, kết quả trên thị trường cổ phiếu sau khi chuyển hướng là trái chiều. Tính đến ngày 18/12, cổ phiếu Riot Platforms và Hut 8, hai công ty đã có hợp đồng thuê dài hạn, tăng lần lượt 42,78% và 36,59% so với đầu năm, thuộc nhóm sinh lời cao nhất trong các cổ phiếu liên quan tiền mã hóa. Ngược lại, cổ phiếu K Wave Media giảm 71% kể từ khi công bố chuyển hướng vào tháng 5, còn AlphaTON Capital giảm 33% sau khi đổi tên thành Alpha Compute hồi tháng 4."
        ]
      }
    ],
    "tags": ["Doanh nghiệp dự trữ", "AI", "Trung tâm dữ liệu"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127785" }
  },
  {
    "slug": "luke-judges-ripple-tra-loi-wendy-o-xrpl-danh-gia-gl1-tai-san-tren-xrpl-len-8-1-ty-usd",
    "image": "/thumbs/luke-judges-ripple-tra-loi-wendy-o-xrpl-danh-gia-gl1-tai-san-tren-xrpl-len-8-1-ty-usd.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "Luke Judges của Ripple trả lời phỏng vấn Wendy O: XRPL được đánh giá theo chuẩn GL1, tài sản tài chính trên mạng tăng lên 8,1 tỷ USD",
    "excerpt": "Judges nói giá trị tài sản tài chính truyền thống trên XRPL đã tăng từ khoảng 100 triệu USD lên 8,1 tỷ USD trong hai năm, và kỳ vọng hoạt động trên mạng tăng thêm trong năm 2027.",
    "summary": ["YouTuber tiền mã hóa Wendy O đăng trên X ngày 29/12 cuộc phỏng vấn với Luke Judges, phụ trách thành công đối tác toàn cầu của Ripple, về sáng kiến Global Layer 1 (GL1).", "Judges cho biết sáng kiến GL1 xuất phát từ Cơ quan Tiền tệ Singapore cùng Ngân hàng Anh và Ngân hàng Pháp; bộ đánh giá gồm 12 hạng mục với hơn 112 câu hỏi về kiến trúc mạng, bảo mật và các mảng khác.", "Theo Judges, giá trị tài sản tài chính truyền thống trên XRPL, gồm cả stablecoin và RLUSD, đã tăng từ khoảng 100 triệu USD lên 8,1 tỷ USD, tức khoảng 80 lần trong hai năm."],
    "body": [
      {
        "p": [
          "Wendy O, YouTuber nổi tiếng trong giới tiền mã hóa, đã phỏng vấn Luke Judges, người phụ trách thành công đối tác toàn cầu (Global Partner Success Lead) của Ripple, về một bước tiến có thể ảnh hưởng tới việc các tổ chức áp dụng XRP Ledger (XRPL).",
          "Cuộc trò chuyện được Wendy O đăng trên X ngày 29/12, xoay quanh sáng kiến Global Layer 1 (GL1): ý nghĩa của việc XRPL được đánh giá theo chuẩn này, cách nó có thể giúp các tổ chức tài chính tự tin hơn khi dùng blockchain công khai, và giá trị tài sản ngày càng tăng trên XRPL có ý nghĩa gì với người nắm giữ XRP. Trong bài đăng, danh sách chương của Wendy O mở đầu bằng tiêu đề XRP là chuỗi công khai đầu tiên nhận \"dấu GL1\".",
          "Judges giải thích sáng kiến GL1 bắt nguồn từ Cơ quan Tiền tệ Singapore (MAS), cùng với Ngân hàng Anh và Ngân hàng Pháp. Các cơ quan quản lý này xây dựng một chuẩn chung để đánh giá công nghệ blockchain cho ứng dụng tài chính, bao gồm phát hành và thanh toán tài sản. Theo ông, bộ đánh giá gồm 12 hạng mục với hơn 112 câu hỏi về kiến trúc mạng, bảo mật và các lĩnh vực khác, giúp tổ chức tài chính xác định một blockchain có đáp ứng được nhu cầu vận hành và xử lý an toàn lượng vốn lớn hay không. Ông gọi đây là \"lớp phiên dịch\" giữa công nghệ blockchain công khai và các yêu cầu mà tài chính truyền thống dùng khi đánh giá hạ tầng.",
          "Về lợi ích cho XRP, Judges cho rằng càng nhiều tài sản tài chính trên XRPL thì càng có thêm cơ hội để XRP làm tài sản cầu nối. Ông lấy ví dụ một giao dịch đổi real Brazil sang USD: XRP có thể hỗ trợ việc chuyển đổi khi nó mang lại con đường thanh khoản tốt hơn giữa hai đồng tiền. Theo ông, vai trò này vẫn còn ý nghĩa ngay cả khi stablecoin ngày càng quan trọng.",
          "Khi Wendy O hỏi về hoạt động của các tổ chức trên XRPL, Judges cho biết giá trị tài sản tài chính truyền thống trên mạng, gồm cả stablecoin và RLUSD, đã tăng từ khoảng 100 triệu USD lên 8,1 tỷ USD, tức khoảng 80 lần trong hai năm. Ripple muốn tăng hoạt động giao dịch và tốc độ luân chuyển của các tài sản đã phát hành trên mạng, đồng thời đưa thêm hoạt động từ các mảng kinh doanh của mình như Ripple Prime và thanh toán ngân quỹ lên XRPL.",
          "Trước lo ngại ngân hàng có thể chuộng blockchain riêng hơn mạng công khai, Judges thừa nhận một số tổ chức đang thử nghiệm hạ tầng riêng, nhưng cho rằng blockchain công khai có lợi thế quan trọng về thanh khoản, và khẳng định Ripple theo đuổi môi trường đa chuỗi. Nói về 6 đến 12 tháng tới, ông nhắc tới các sáng kiến với Franklin Templeton, Aviva và CSDBR, kỳ vọng hoạt động quanh quỹ thị trường tiền tệ token hóa sẽ sôi động hơn và mảng tài sản thực (RWA) tiếp tục mở rộng sang năm 2027."
        ]
      }
    ],
    "tags": ["XRP", "Ripple", "XRP Ledger", "GL1"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/xrp-holders-waited-years-for-this-answer-wendy-o-shares-her-interview-with-ripple/" }
  },
  {
    "slug": "cryptoquant-bitcoin-co-the-da-tao-day-2026-kich-ban-2027-tu-74000-den-99000-usd",
    "image": "/thumbs/cryptoquant-bitcoin-co-the-da-tao-day-2026-kich-ban-2027-tu-74000-den-99000-usd.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "CryptoQuant: Bitcoin có thể đã tạo đáy năm 2026, kịch bản năm 2027 từ 74.000 đến 99.000 USD",
    "excerpt": "Chỉ số MVRV Z-score từng xuống -1,11, tương tự đáy năm 2018 và 2022; vùng kháng cự 68.000–76.000 USD và lộ trình lãi suất là các biến số chính.",
    "summary": ["Trong báo cáo tuần ngày 30/12, CryptoQuant cho biết Bitcoin đóng cửa hôm trước ở 49.000 USD, thấp hơn 0,9% so với giá thực hiện 49.400 USD, và có thể đã tạo đáy năm 2026.", "Áp hệ số MVRV của những năm trước các chu kỳ tăng, CryptoQuant ước tính giá năm 2027 ở mức 74.000 USD (thận trọng), 84.000 USD (cơ sở) và 99.000 USD (lạc quan).", "Tuy vậy, theo tiền lệ, quá trình tạo đáy có thể kéo dài thêm vài tháng; Coinbase Institutional thì cho rằng còn quá sớm để xác định đáy."],
    "body": [
      {
        "p": [
          "Có dự báo cho rằng Bitcoin có thể đã chạm đáy của thị trường giá xuống trong năm nay và có thể tăng lên 74.000–99.000 USD vào năm tới. Các biến số quyết định mức tăng gồm những ngưỡng kháng cự kỹ thuật chính, chính sách lãi suất và việc nâng cấp chữ ký chống lượng tử.",
          "Trong báo cáo tuần công bố ngày 30/12, CryptoQuant viết: \"Bitcoin đóng cửa hôm qua ở 49.000 USD, thấp hơn 0,9% so với giá thực hiện 49.400 USD\", giá thực hiện là giá mua bình quân của toàn mạng. \"Ngày 5/12, chỉ số MVRV Z-score ghi nhận -1,11, giống với lúc thị trường chạm đáy vào các năm 2018, 2022. Bitcoin đã đi vào vùng bị định giá thấp và có khả năng đã hình thành đáy năm 2026\", báo cáo nói thêm.",
          "Các chu kỳ giảm trước đây ủng hộ khả năng phục hồi dài hạn. Trong bốn lần thị trường giá xuống, Bitcoin nằm dưới giá thực hiện trung bình 253 ngày. Ba tháng sau lần đầu thủng giá thực hiện, cả bốn lần giá đều giảm thêm, trung bình 22%. Ngược lại, sau 12 tháng, ba trong bốn lần giá tăng, với mức sinh lời trung bình 31%. CryptoQuant cho biết Bitcoin hiện mới nằm dưới giá thực hiện 25 ngày, nên xét theo tiền lệ, quá trình tạo đáy có thể kéo dài thêm vài tháng.",
          "CryptoQuant áp hệ số MVRV của những năm ngay trước các chu kỳ tăng để ước tính giá năm 2027. Dựa trên giá thực hiện 49.400 USD, kịch bản thận trọng là 74.000 USD, kịch bản cơ sở 84.000 USD và kịch bản lạc quan 99.000 USD. Trước khi các chu kỳ tăng năm 2019 và 2023 bắt đầu, Bitcoin đã lên mức 1,5 lần, 1,7 lần và 2 lần giá thực hiện; nếu các hệ số đó lặp lại, đỉnh năm 2027 có thể đạt 99.000 USD.",
          "Mấu chốt là các ngưỡng kháng cự. Theo CryptoQuant, đường trung bình 200 ngày của Bitcoin hiện ở 68.300 USD, đường 365 ngày ở 71.600 USD và giá thực hiện của nhà giao dịch ở 75.600 USD. Vì kháng cự tập trung ở vùng 68.000–76.000 USD, Bitcoin sẽ phải hấp thụ áp lực bán đáng kể ngay trên đường lên 74.000 USD.",
          "Lãi suất cũng là biến số. CryptoQuant phân tích rằng giới giao dịch futures lãi suất quỹ liên bang đang phản ánh khả năng tăng lãi suất thêm trong năm 2027; trong biên bản FOMC tháng 12, lộ trình lãi suất hàm ý từ thị trường tương ứng với ba lần tăng 25 điểm cơ bản đến cuối năm 2027, còn lộ trình cơ sở của những người được Fed khảo sát là hai lần. Nếu lạm phát tăng trở lại và chính sách thắt chặt kéo dài, đà tăng của Bitcoin có thể bị hạn chế.",
          "Về kỹ thuật, nâng cấp chữ ký chống lượng tử được chú ý. Phương án SHRINCS đã được cấp số đề xuất cải tiến Bitcoin (BIP) 363 ngày 15/12, nhưng vẫn ở giai đoạn xem xét và cần thay đổi giao thức riêng cùng sự đồng thuận của nhà phát triển và cộng đồng. Theo Glassnode, tính đến ngày 29/12, khóa công khai của 5,44 triệu BTC, tương đương 27% tổng cung, đang lộ trên chuỗi.",
          "Ngược lại, trong báo cáo \"Triển vọng thị trường tiền mã hóa 2027\" công bố ngày 22/12, Coinbase Institutional tỏ ra thận trọng hơn: \"Các chỉ báo xu hướng và động lượng của Bitcoin vẫn tiêu cực, và còn quá sớm để xác định đợt giảm hiện tại sẽ tạo đáy ở đâu.\" Đơn vị này nhấn mạnh Bitcoin cần lấy lại bền vững đường trung bình 200 ngày để xác nhận xu hướng tăng."
        ]
      }
    ],
    "tags": ["Bitcoin", "CryptoQuant", "Dự báo 2027"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1185491" }
  },
  {
    "slug": "campuchia-tam-giam-cong-dan-trieu-tien-25-tuoi-giao-dich-12888-btc",
    "image": "/thumbs/campuchia-tam-giam-cong-dan-trieu-tien-25-tuoi-giao-dich-12888-btc.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "Campuchia tạm giam công dân Triều Tiên 25 tuổi bị cáo buộc lừa đảo trực tuyến, theo tòa đã giao dịch tổng cộng 12.888 BTC",
    "excerpt": "Trong 1 năm 7 tháng 12 ngày, nghi phạm thực hiện 1.154 giao dịch tiền mã hóa, tổng giá trị khoảng 1,21 tỷ USD theo giá lúc giao dịch; người này chưa bị kết tội.",
    "summary": ["Ngày 30/12, Tòa án thành phố Phnom Penh ra lệnh tạm giam trước xét xử đối với Tong Kang Ryok, 25 tuổi, quốc tịch Triều Tiên, bị cáo buộc lừa đảo trực tuyến, rửa tiền và dùng hộ chiếu giả.", "Theo tòa, trong 1 năm 7 tháng 12 ngày, người này thực hiện 1.154 giao dịch tiền mã hóa với tổng khối lượng 12.888,939211 BTC, trị giá cộng dồn khoảng 1,211 tỷ USD theo giá lúc giao dịch.", "Chưa có xác nhận nghi phạm hành động theo chỉ đạo của chính quyền Triều Tiên hay nhóm tin tặc Triều Tiên."],
    "body": [
      {
        "p": [
          "Một tòa án Campuchia đã ra lệnh tạm giam trước xét xử đối với một nam công dân Triều Tiên 25 tuổi bị cáo buộc lừa đảo trực tuyến, rửa tiền và sử dụng hộ chiếu giả. Các giao dịch Bitcoin được phát hiện trong quá trình điều tra lên tới 1.154 lần, với tổng giá trị khoảng 1,21 tỷ USD.",
          "Theo truyền thông Campuchia, ngày 30/12, Tòa án thành phố Phnom Penh đã ra lệnh tạm giam Tong Kang Ryok, 25 tuổi, để phục vụ điều tra thêm các cáo buộc lừa đảo trực tuyến, rửa tiền và sử dụng giấy tờ giả. Người này chưa bị kết tội.",
          "Tong bị cáo buộc điều hành 5 nhóm lừa đảo trực tuyến nhắm vào công dân Mỹ và Canada, với thủ đoạn dụ nạn nhân vay ngân hàng. Trong quá trình điều tra, nhà chức trách phát hiện ông ta mang hộ chiếu Triều Tiên cùng một hộ chiếu Lào giả mang tên \"Xayyasone Phoumek\". Vụ việc được phát hiện qua điều tra của Ban thư ký Ủy ban ứng phó lừa đảo công nghệ của Campuchia.",
          "Theo thông báo của tòa, trong 1 năm 7 tháng 12 ngày, Tong thực hiện tổng cộng 1.154 giao dịch tiền mã hóa với khối lượng 12.888,939211 BTC. Cộng dồn theo giá trị tại thời điểm giao dịch, quy mô này vào khoảng 1.210,96 triệu USD. Lực lượng chức năng thu giữ 768.135,96 USD tiền mặt cùng 2 xe ô tô; số tài sản này sẽ qua thủ tục tòa án để phong tỏa và sung công.",
          "Campuchia gần đây đang đẩy mạnh truy quét các điểm lừa đảo trực tuyến trong nước, nơi từng có báo cáo nạn nhân buôn người bị ép tham gia lừa đảo. Văn phòng Liên Hợp Quốc về Ma túy và Tội phạm (UNODC) từng chỉ ra các nhóm tin tặc Triều Tiên chia sẻ mạng lưới rửa tiền và tài chính ngầm với tổ chức tội phạm Đông Nam Á. Tuy nhiên, chưa có xác nhận nghi phạm trong vụ này hành động theo chỉ đạo của chính quyền Triều Tiên hay các nhóm tin tặc đó."
        ]
      }
    ],
    "tags": ["Bitcoin", "Campuchia", "Triều Tiên", "Lừa đảo"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1185621" }
  },
  {
    "slug": "hop-dong-mo-xrp-con-397-trieu-usd-giam-89-thap-nhat-tu-thang-12-2024",
    "image": "/thumbs/hop-dong-mo-xrp-con-397-trieu-usd-giam-89-thap-nhat-tu-thang-12-2024.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "Hợp đồng mở XRP trên 5 sàn lớn còn khoảng 397 triệu USD, giảm khoảng 89% so với tháng 7 năm ngoái",
    "excerpt": "Mức thấp nhất kể từ tháng 12/2024; Binance chiếm khoảng một nửa. Amr Taha lưu ý con số tính bằng USD nên không có nghĩa lượng XRP bị khóa giảm cùng tỷ lệ.",
    "summary": ["Theo Amr Taha, cây bút đóng góp cho CryptoQuant, hợp đồng mở (OI) XRP trên 5 sàn tiền mã hóa lớn ở mức khoảng 397 triệu USD, thấp nhất kể từ tháng 12/2024.", "Con số này giảm khoảng 89% so với 3,59 tỷ USD ngày 22/7 năm ngoái và giảm 56% so với 908 triệu USD cuối năm ngoái.", "Giá XRP giảm khoảng 79%, từ 3,51 USD xuống quanh 0,75 USD, được phân tích là cũng đã tác động đáng kể tới mức giảm của OI tính bằng USD."],
    "body": [
      {
        "p": [
          "Hợp đồng mở (open interest, OI) trên thị trường phái sinh XRP đã rơi xuống mức thấp nhất khoảng hai năm. Cùng với đà giảm giá XRP, quy mô vị thế trên thị trường phái sinh cũng co lại mạnh.",
          "Ngày 30/12, Amr Taha, cây bút đóng góp cho CryptoQuant, cho biết qua mục Quicktake rằng OI XRP trên 5 sàn tiền mã hóa lớn ở mức khoảng 397 triệu USD, thấp nhất kể từ tháng 12/2024. So với 3,59 tỷ USD ghi nhận ngày 22/7 năm ngoái, con số này giảm khoảng 89%; so với 908 triệu USD vào cuối năm ngoái, mức giảm là 56%.",
          "Xét theo sàn, Binance chiếm khoảng một nửa tổng OI với 200,8 triệu USD, tiếp theo là Bybit (128,9 triệu USD) và OKX (67,3 triệu USD). So với tháng 7 năm ngoái, OI trên Binance và OKX cùng giảm 88%, còn Bybit giảm 90%.",
          "Tuy nhiên, đà giảm giá XRP cũng được phân tích là đã tác động đáng kể tới mức giảm OI. Giá XRP đã giảm khoảng 79%, từ 3,51 USD ngày 22/7 năm ngoái xuống quanh 0,75 USD hiện nay.",
          "\"Vì OI được tính bằng USD, không nên hiểu rằng lượng XRP nằm trong các vị thế mở cũng giảm theo cùng tỷ lệ\", Taha giải thích. \"Dẫu vậy, giá trị danh nghĩa của các vị thế phái sinh XRP trên những sàn lớn đã chỉ còn bằng một phần nhỏ so với năm ngoái.\""
        ]
      }
    ],
    "tags": ["XRP", "Hợp đồng mở", "CryptoQuant"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127732" }
  },
  {
    "slug": "bnb-chain-lo-trinh-2027-nang-gas-limit-len-100-trieu-l1-moi-lui-sang-nua-cuoi-nam",
    "image": "/thumbs/bnb-chain-lo-trinh-2027-nang-gas-limit-len-100-trieu-l1-moi-lui-sang-nua-cuoi-nam.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "BNB Chain công bố lộ trình kỹ thuật 2027: nâng giới hạn gas mỗi khối lên trên 100 triệu, mainnet L1 mới lùi sang nửa cuối năm",
    "excerpt": "Blockchain L1 mới nhắm tới 100.000 giao dịch mỗi giây, phục vụ giao dịch tần suất cao, tác nhân AI và thanh toán; mật mã kháng lượng tử sẽ được áp dụng từng bước.",
    "summary": ["BNB Chain công bố lộ trình kỹ thuật 2027 trên blog chính thức, trong đó có kế hoạch nâng giới hạn gas mỗi khối của BNB Smart Chain từ 80 triệu lên trên 100 triệu.", "Mục tiêu ra mainnet của blockchain lớp 1 (L1) mới bị lùi từ đầu năm sang nửa cuối năm; testnet công khai dự kiến chạy trong quý 1.", "L1 mới nhắm tới 100.000 giao dịch mỗi giây (TPS); BNB Chain cũng dự kiến công bố các biện pháp bảo vệ tài sản trong quý 1 và áp dụng dần mật mã hậu lượng tử (PQC)."],
    "body": [
      {
        "p": [
          "BNB Chain đang chuẩn bị mở rộng năng lực xử lý của mạng lưới và ra mắt một blockchain lớp 1 (L1) mới trong năm tới, đồng thời siết chặt bảo mật để đối phó với rủi ro mà máy lượng tử có thể gây ra.",
          "Ngày 30/12, BNB Chain công bố \"Lộ trình kỹ thuật 2027\" trên blog chính thức. Trước hết, giới hạn gas mỗi khối của BNB Smart Chain (BSC) sẽ được nâng từ 80 triệu lên trên 100 triệu. Giới hạn gas là mức trần khối lượng tính toán một khối có thể xử lý; nâng giới hạn này giúp mạng xử lý được nhiều giao dịch và phép tính hợp đồng thông minh hơn.",
          "Trước đó, từ tháng 9 đến tháng 11, BSC đã nâng giới hạn gas mỗi khối từ 55 triệu lên 80 triệu, tức khoảng 45%. Với thời gian tạo khối hiện tại là 0,45 giây, về lý thuyết mạng có thể xử lý khoảng 8.460 giao dịch chuyển BNB đơn giản mỗi giây.",
          "Mục tiêu ra mainnet của blockchain L1 mới đã bị lùi từ đầu năm sang nửa cuối năm tới. Testnet công khai dự kiến chạy trong quý 1, rồi trong nửa đầu năm sẽ có quy trình kiểm chứng với sự tham gia của các nhà vận hành mạng và nhà cung cấp ví bên ngoài. Thời điểm ra mainnet sẽ được quyết định dựa trên kết quả rà soát bảo mật và độ ổn định của mạng. Blockchain mới đang được phát triển với mục tiêu 100.000 giao dịch mỗi giây (TPS); mạng này dự kiến cung cấp các tính năng chuyên biệt cho giao dịch tần suất cao, tác nhân trí tuệ nhân tạo (AI) và thanh toán.",
          "\"Các ứng dụng hiện có vẫn có thể tiếp tục chạy trên BNB Smart Chain, mạng đa dụng\", BNB Chain giải thích, \"còn các đội phát triển ứng dụng cần tốc độ phản hồi nhanh hơn và năng lực xử lý riêng có thể dùng L1 mới.\"",
          "Về bảo mật, trong quý 1 năm tới BNB Chain sẽ công bố các biện pháp bảo vệ tài sản như giới hạn quyền truy cập ví, đặt hạn mức chi tiêu tài sản và cảnh báo trước giao dịch rủi ro. Mật mã hậu lượng tử (PQC) cũng sẽ được đưa vào từng bước, khởi đầu bằng việc cho tài khoản thông minh dùng loại chữ ký PQC, sau đó mở rộng sang truyền thông mạng, xác thực tài khoản và thuật toán đồng thuận."
        ]
      }
    ],
    "tags": ["BNB Chain", "BNB", "Lộ trình"],
    "coins": ["BNB"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127731" }
  },
  {
    "slug": "bitcoin-giam-khoang-45-nam-2026-sap-lan-dau-giam-hai-nam-lien-tiep",
    "image": "/thumbs/bitcoin-giam-khoang-45-nam-2026-sap-lan-dau-giam-hai-nam-lien-tiep.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "Bitcoin giảm khoảng 45% trong năm 2026, nhiều khả năng lần đầu tiên giảm hai năm liên tiếp",
    "excerpt": "Lo ngại thắt chặt, vụ hack Binance 6,3 tỷ USD và nỗi sợ điện toán lượng tử nối tiếp nhau; để lấy lại giá đầu năm, Bitcoin cần tăng 80%.",
    "summary": ["Theo Yahoo Finance, sau khi giảm 6% năm ngoái, Bitcoin đang giảm khoảng 45% trong năm nay, nhiều khả năng lần đầu tiên giảm hai năm liên tiếp; vốn hóa toàn thị trường tiền mã hóa mất 1.200 tỷ USD.", "Năm nay thị trường chịu loạt cú sốc: lo ngại thắt chặt tiền tệ hồi tháng 2, Strategy bán 32 BTC hồi tháng 6, vụ hack Binance 6,3 tỷ USD ngày 29/10 và tin đồn về điện toán lượng tử trong tháng 12.", "Trong quá khứ, sau mỗi năm giảm (2014, 2018, 2022), Bitcoin đều hồi phục vào năm kế tiếp với mức tăng 34–156%."],
    "body": [
      {
        "p": [
          "Bitcoin đã giảm khoảng 45% trong năm nay và nhiều khả năng lần đầu tiên trong lịch sử ghi nhận hai năm giảm liên tiếp.",
          "Theo Yahoo Finance, sau khi giảm 6% năm ngoái, Bitcoin năm nay tiếp tục mất khoảng 45%. Từ đầu năm, tổng vốn hóa thị trường tiền mã hóa đã giảm 1.200 tỷ USD.",
          "Đè nặng lên thị trường từ đầu năm là lo ngại thắt chặt tiền tệ. Ngày 5/2, Bitcoin có phiên giảm mạnh nhất trong một ngày kể từ vụ FTX phá sản, khi lo ngại về chính sách tiền tệ cứng rắn của Kevin Warsh, người được đề cử làm Chủ tịch Fed, khiến cổ phiếu công nghệ, vàng và bạc cùng giảm.",
          "Tháng 6, tin Strategy bán Bitcoin làm tâm lý nhà đầu tư chùng xuống. Khi đó Strategy công bố đã bán 32 BTC, lần bán đầu tiên kể từ năm 2022. Cộng thêm dòng tiền rút khỏi các quỹ ETF Bitcoin, riêng tháng 6 Bitcoin giảm khoảng 20%.",
          "Sang nửa cuối năm, Bitcoin hồi phục với mức tăng 25% trong tháng 8. Ngày 21/9, giá đã bật 50% so với đáy mùa hè, tiến sát mức đầu năm. Nhưng ngày 29/10, vụ hack lớn nhất lịch sử tiền mã hóa, gây thiệt hại 6,3 tỷ USD tại Binance, đã bẻ gãy đà tăng. Tháng 11 sau đó là tháng có mức sinh lời tệ nhất kể từ mùa hè năm 2022.",
          "Tháng 12, lo ngại về bảo mật của Bitcoin trước tiến bộ của điện toán lượng tử ập tới, sau khi Martin Shkreli lan truyền tin đồn liên quan đến đột phá lượng tử của OpenAI. Dù OpenAI phủ nhận, Bitcoin vẫn giảm khoảng 30% trong ba ngày sau khi tin đồn lan rộng, xuống dưới 41.000 USD.",
          "Tuy vậy, trong quá khứ, năm nào Bitcoin ghi lỗ thì năm kế tiếp đều hồi phục. Sau các năm giảm 2014, 2018 và 2022, Bitcoin đều tăng trong khoảng 34–156% vào năm kế tiếp. Mark Palmer, chuyên gia phân tích của StoneX, đánh giá năm nay là giai đoạn tái cấu trúc của thị trường Bitcoin và cho rằng giá có thể hồi phục nếu có tiến triển trong phát triển công nghệ mật mã ứng phó mối đe dọa lượng tử. \"Thị trường hiện đã chạm mức tuyệt vọng sâu nhất về ngành này\", Palmer nói."
        ]
      }
    ],
    "tags": ["Bitcoin", "Tổng kết năm", "StoneX"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127725" }
  },
  {
    "slug": "google-ibm-nomura-cung-6-to-chuc-roi-hoi-dong-quan-tri-hedera",
    "image": "/thumbs/google-ibm-nomura-cung-6-to-chuc-roi-hoi-dong-quan-tri-hedera.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "Google, IBM, Nomura và 3 tổ chức khác rời Hội đồng Hedera… số thành viên giảm từ 34 xuống 28",
    "excerpt": "5 trong 6 tổ chức được biết là kết thúc đúng nhiệm kỳ, riêng Australian Payments Plus rút sớm một năm; LG Electronics và Ngân hàng Shinhan vẫn ở lại.",
    "summary": ["Hedera thông báo trên X rằng Google, IBM, Nomura, Deutsche Telekom, Wipro và Australian Payments Plus sẽ kết thúc hoạt động trong Hội đồng Hedera từ ngày 31/12.", "Sau đợt thay đổi này, số tổ chức trong hội đồng giảm từ 34 xuống 28; LG Electronics và Ngân hàng Shinhan của Hàn Quốc vẫn giữ vị trí.", "Hedera cho biết các node do thành viên rời đi vận hành sẽ ngừng qua bản cập nhật phần mềm đã lên lịch và mạng lưới sẽ không bị gián đoạn."],
    "body": [
      {
        "p": [
          "Sáu tập đoàn toàn cầu, trong đó có Google, IBM và Nomura, sẽ rời Hội đồng Hedera (Hedera Council), cơ quan ra quyết định quản trị của mạng Hedera (HBAR).",
          "Ngày 29/12, Hedera thông báo qua tài khoản X chính thức rằng 6 tổ chức gồm Google, IBM, Nomura, Deutsche Telekom, Wipro và Australian Payments Plus sẽ kết thúc hoạt động trong hội đồng từ ngày 31/12.",
          "Hội đồng Hedera là ủy ban vận hành mạng lưới gồm các doanh nghiệp, tổ chức tài chính và trường đại học trên thế giới. Các thành viên có quyền biểu quyết ngang nhau và tham gia những quyết định quan trọng như định mức phí mạng lưới và nâng cấp phần mềm.",
          "Với đợt thay đổi này, số tổ chức trong hội đồng giảm từ 34 xuống 28. Hai doanh nghiệp Hàn Quốc là LG Electronics và Ngân hàng Shinhan vẫn giữ vị trí của mình.",
          "Theo thông tin được biết, 5 trong 6 tổ chức rời đi là do kết thúc nhiệm kỳ như dự kiến. Riêng Australian Payments Plus kết thúc sớm một năm so với nhiệm kỳ vốn kéo dài tới cuối năm sau; lý do cụ thể không được công bố.",
          "\"Các node do những thành viên kết thúc hoạt động vận hành sẽ ngừng hoạt động thông qua bản cập nhật phần mềm đã lên lịch\", Hedera cho biết, đồng thời khẳng định \"hoạt động của mạng lưới sẽ không bị gián đoạn\".",
          "Gần đây, Hội đồng Hedera cũng tiến hành cải tổ quản trị, chẳng hạn bãi bỏ quy định giới hạn số lần tái nhiệm của thành viên. Ngày 23/12, Chủ tịch hội đồng Tom Sylvester nói rằng \"các dự án của doanh nghiệp có thể mất nhiều năm để xây dựng\", và cho biết đơn xin tái nhiệm của thành viên hiện tại sẽ được xét cùng với đơn đăng ký gia nhập mới."
        ]
      }
    ],
    "tags": ["Hedera", "HBAR", "Google", "IBM"],
    "coins": ["HBAR"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127716" }
  },
  {
    "slug": "bitcoin-vuot-50000-usd-du-fed-phat-tin-hieu-tang-lai-vi-the-ban-khong-bi-thanh-ly",
    "image": "/thumbs/bitcoin-vuot-50000-usd-du-fed-phat-tin-hieu-tang-lai-vi-the-ban-khong-bi-thanh-ly.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "Bitcoin vượt 50.000 USD dù Fed phát tín hiệu tăng lãi suất thêm… vị thế bán khống bị thanh lý gấp hơn 20 lần vị thế mua",
    "excerpt": "Lệnh bán khống Bitcoin trị giá khoảng 49,79 triệu USD bị thanh lý trong 4 giờ; Glassnode ghi nhận lực mua giao ngay đổ vào, chủ yếu trên Coinbase.",
    "summary": ["Theo CoinMarketCap, ngày 31/12 Bitcoin có lúc lên 50.090 USD, sau đó giao dịch quanh 49.900 USD, tăng khoảng 3,8% trong 24 giờ; khối lượng giao dịch tăng khoảng 15% lên 22 tỷ USD.", "Bitcoin nới rộng đà tăng sau giờ đóng cửa chứng khoán Mỹ, dù biên bản FOMC công bố ngày 30/12 hé lộ Fed có thể còn nâng lãi suất.", "Theo CoinGlass, lượng bán khống Bitcoin bị thanh lý trong 4 giờ đạt khoảng 49,79 triệu USD, gấp hơn 20 lần mức 2,46 triệu USD của vị thế mua."],
    "body": [
      {
        "p": [
          "Bitcoin đã vượt mốc 50.000 USD trong phiên nhờ lực mua tăng lên, bất chấp lo ngại Fed sẽ tăng lãi suất thêm.",
          "Theo CoinMarketCap, ngày 31/12 Bitcoin có lúc lên tới 50.090 USD, sau đó giao dịch quanh 49.900 USD, tăng khoảng 3,8% so với 24 giờ trước. Khối lượng giao dịch cùng kỳ tăng khoảng 15%, đạt 22 tỷ USD.",
          "Bitcoin đi lên dù Fed giữ lập trường diều hâu. Trước đó, trong biên bản cuộc họp chính sách tiền tệ (FOMC) công bố ngày 30/12, Fed đã ám chỉ khả năng tiếp tục nâng lãi suất cơ bản. Ba chỉ số chính của chứng khoán New York đồng loạt giảm, nhưng Bitcoin lại nới rộng đà tăng sau khi thị trường Mỹ đóng cửa.",
          "Giá tăng kéo theo hàng loạt vị thế bán khống bị thanh lý trên thị trường phái sinh. Theo CoinGlass, trong 4 giờ gần nhất, khoảng 49,79 triệu USD vị thế short Bitcoin đã bị thanh lý, gấp hơn 20 lần mức 2,46 triệu USD của vị thế mua.",
          "Các altcoin lớn cũng đồng loạt tăng. Ethereum (ETH) tăng gần 3%, Solana (SOL) và XRP cũng đi lên, còn đồng riêng tư Zcash (ZEC) tiếp tục tăng ở mức hai chữ số.",
          "Trên thị trường giao ngay, cung cầu cũng có dấu hiệu cải thiện. Trong báo cáo ngày 29/12, Glassnode cho rằng lực mua giao ngay gần đây đang đổ vào, chủ yếu trên Coinbase. Lượng lệnh mua chờ ở vùng 40.000–42.000 USD trên các sàn lớn cũng nhiều hơn lượng lệnh bán chờ ở vùng 50.000–52.000 USD.",
          "Thị trường giờ dõi theo việc Bitcoin có trụ vững ở 50.000 USD và tiếp tục đi lên hay không. Glassnode dự báo việc vượt 51.000 USD đi kèm nhu cầu mua giao ngay mới có thể là tín hiệu cho thấy cấu trúc thị trường thay đổi rõ rệt."
        ]
      }
    ],
    "tags": ["Bitcoin", "Fed", "Phái sinh"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127723" }
  },
  {
    "slug": "bien-ban-fomc-thang-12-gan-nhu-toan-bo-thanh-vien-ung-ho-tang-lai-suat-them",
    "image": "/thumbs/bien-ban-fomc-thang-12-gan-nhu-toan-bo-thanh-vien-ung-ho-tang-lai-suat-them.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "Biên bản FOMC tháng 12: gần như toàn bộ người tham dự thấy tăng lãi suất thêm là phù hợp, hai người từng cân nhắc mức 50 điểm cơ bản",
    "excerpt": "Lạm phát PCE tháng 10 ở mức 3,8%; chỉ số Dow Jones có lúc thủng 50.000 điểm, lợi suất trái phiếu 10 năm có lúc vượt 5,09%.",
    "summary": ["Biên bản cuộc họp FOMC ngày 8–9/12 cho thấy gần như toàn bộ người tham dự cho rằng tăng lãi suất thêm là phù hợp nếu kinh tế diễn biến như dự báo cơ sở.", "Hai người tham dự thấy có cơ sở cho mức tăng 50 điểm cơ bản nhưng cuối cùng ủng hộ 25 điểm; hai người khác cho rằng có thể cần tăng hơn 25 điểm nếu lạm phát không giảm rõ về 2%.", "Chỉ số Dow Jones có lúc thủng mốc 50.000 điểm; Bitcoin dao động quanh 48.000 USD."],
    "body": [
      {
        "p": [
          "Biên bản cho thấy Fed đã hình thành đồng thuận mạnh về việc tiếp tục nâng lãi suất cơ bản trong năm tới. Khi đà giảm lạm phát chững lại, một số thành viên còn để ngỏ khả năng tăng mạnh 0,5 điểm phần trăm.",
          "Theo biên bản cuộc họp FOMC ngày 8–9/12 do Fed công bố hôm 30/12, gần như toàn bộ người tham dự đánh giá rằng tăng lãi suất thêm là phù hợp nếu kinh tế diễn biến như dự báo cơ sở. Tại cuộc họp đó, Fed đã nâng lãi suất thêm 25 điểm cơ bản lên 4,00–4,25%/năm, với kết quả biểu quyết 12 phiếu thuận, 0 phiếu chống.",
          "Phần lớn người tham dự nhận định quá trình đưa lạm phát về mục tiêu 2% đang chững lại. Một số người đã nâng dự báo lãi suất phù hợp so với bản Tóm tắt dự báo kinh tế (SEP) tháng 9, do hoạt động kinh tế mạnh hơn dự kiến và áp lực giá kéo dài. Hai người tham dự cho rằng mức tăng 50 điểm cơ bản cũng có cơ sở nhưng cuối cùng ủng hộ 25 điểm. Hai người khác cho biết nếu lạm phát không giảm rõ rệt về 2%, việc tăng lãi suất hơn 25 điểm cơ bản trong thời gian tới có thể trở nên phù hợp.",
          "Chỉ số giá chi tiêu tiêu dùng cá nhân (PCE) tháng 10 tăng 3,8% so với cùng kỳ, PCE lõi (loại trừ thực phẩm và năng lượng) tăng 3,3%. Đội ngũ nhân viên của Fed chỉ ra các nguyên nhân chính gồm thuế quan đã tăng, giá năng lượng tăng do xung đột địa chính trị và giá sản phẩm công nghệ tăng do việc xây dựng trung tâm dữ liệu AI được mở rộng. Nhiều người tham dự lo ngại lạm phát cao có thể bám rễ khi doanh nghiệp tăng giá để bảo vệ lợi nhuận. Tỷ lệ thất nghiệp tháng 11 của Mỹ giảm xuống 4,0%, nhưng một số người cảnh giác rằng thị trường lao động có thể yếu đi trong quá trình thắt chặt.",
          "Cùng ngày, ba chỉ số chính của chứng khoán New York nới rộng đà giảm. Khoảng 2 giờ chiều, chỉ số Dow Jones giảm 488,30 điểm (0,97%) xuống 49.967,60, đánh mất mốc 50.000 điểm. S&P 500 giảm 73,38 điểm (0,99%) còn 7.320,02, Nasdaq giảm 288,93 điểm (1,16%) còn 24.647,40. Lợi suất trái phiếu Mỹ kỳ hạn 10 năm có lúc vượt 5,09% trước khi hạ nhiệt về 5,058%.",
          "Theo CoinMarketCap, vào thời điểm đó Bitcoin giao dịch ở 48.236,51 USD, tăng 0,70% so với hôm trước."
        ]
      }
    ],
    "tags": ["Fed", "FOMC", "Lãi suất"],
    "coins": [],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1185397" }
  },
  {
    "slug": "trump-putin-muon-ket-thuc-chien-tranh-bitcoin-lay-lai-49000-usd",
    "image": "/thumbs/trump-putin-muon-ket-thuc-chien-tranh-bitcoin-lay-lai-49000-usd.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "Trump nói \"có cảm giác mạnh mẽ\" Putin muốn kết thúc chiến tranh, Bitcoin lấy lại mốc 49.000 USD",
    "excerpt": "Điện Kremlin xác nhận cuộc điện đàm; giá dầu giảm 5 phiên liên tiếp, nhưng thị trường vẫn thận trọng vì phát ngôn tương tự năm ngoái không dẫn tới tiến triển thực chất.",
    "summary": ["Sau cuộc trao đổi với Tổng thống Nga Vladimir Putin về cách chấm dứt chiến tranh Ukraine, Donald Trump đăng bài cho biết ông \"có cảm giác mạnh mẽ\" Putin muốn kết thúc chiến tranh và muốn hòa bình.", "Bitcoin tiếp nối đà hồi đã có từ trước phát ngôn này và lấy lại mốc 49.000 USD, làm tăng kỳ vọng vượt lại ngưỡng tâm lý 50.000 USD.", "Giá dầu giảm 5 phiên liên tiếp, tổng cộng khoảng 9%; tuy vậy, liệu đàm phán chấm dứt chiến tranh có đi tới kết quả hay không vẫn chưa rõ."],
    "body": [
      {
        "p": [
          "Bitcoin đã quay lại vùng 49.000 USD sau khi Tổng thống Mỹ Donald Trump cho biết ông đã bàn với Tổng thống Nga Vladimir Putin về cách chấm dứt chiến tranh Ukraine.",
          "Trump đăng trên nền tảng Truth Social của mình: \"Tôi có cảm giác mạnh mẽ rằng Tổng thống Putin muốn kết thúc chiến tranh và muốn hòa bình.\" Điện Kremlin cũng xác nhận cuộc điện đàm giữa hai nhà lãnh đạo và cho biết Nga muốn ký một thỏa thuận hòa bình toàn diện. Ngày 30/12, Nga và Ukraine trao đổi tổng cộng 700 tù binh, mỗi bên 350 người.",
          "Bitcoin giữ đà hồi đã có từ trước phát ngôn của Trump và lấy lại mốc 49.000 USD, khiến kỳ vọng vượt lại ngưỡng tâm lý 50.000 USD tăng lên.",
          "Trên thị trường chứng khoán Mỹ, cổ phiếu hàng không tăng nhờ kỳ vọng tiết kiệm chi phí nhiên liệu khi giá dầu đi xuống. American Airlines và Delta Air Lines lần lượt tăng 2,5% và 2,4% chỉ 25 phút sau giờ mở cửa. Trong quý 3, chi phí nhiên liệu của Delta đã tăng vọt 69% so với cùng kỳ, lên 4,35 tỷ USD. Ngược lại, nhóm cổ phiếu năng lượng giảm 0,55%.",
          "Giá dầu thế giới giảm 5 phiên liên tiếp, cộng dồn khoảng 9%. Tồn kho dầu thô Mỹ tuần trước tăng 5 triệu thùng, cao hơn dự báo, cũng gây áp lực lên giá. S&P Global phân tích rằng nếu Nga và Ukraine ký thỏa thuận hòa bình, các nhà máy lọc dầu của Nga có thể hoạt động trở lại và sản lượng dầu có thể tăng nhờ phương Tây nới trừng phạt.",
          "Tuy nhiên, việc đàm phán kết thúc chiến tranh có thành công hay không vẫn chưa chắc chắn. Có nhận định chỉ ra rằng năm ngoái Trump cũng từng có phát ngôn tương tự nhưng không dẫn tới tiến triển thực chất, và thị trường vẫn thận trọng về khả năng có một thỏa thuận hòa bình bền vững."
        ]
      }
    ],
    "tags": ["Bitcoin", "Donald Trump", "Nga", "Ukraine"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127703" }
  },
  {
    "slug": "coinbase-doi-mat-nguy-co-hop-dong-vinh-cuu-bitcoin-bi-xep-lai-thanh-swap",
    "image": "/thumbs/coinbase-doi-mat-nguy-co-hop-dong-vinh-cuu-bitcoin-bi-xep-lai-thanh-swap.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "Coinbase đối mặt nguy cơ hợp đồng vĩnh cửu Bitcoin bị xếp lại thành \"swap\"… thiếu nhà thanh toán bù trừ phù hợp, gánh nặng ký quỹ có thể tăng",
    "excerpt": "CME kiện đòi xếp hợp đồng vĩnh cửu Bitcoin vào loại swap; thời gian thanh lý tối thiểu để tính ký quỹ với swap Bitcoin về nguyên tắc là 5 ngày, so với 1 ngày ở hợp đồng tương lai thông thường.",
    "summary": ["CME đã kiện ra tòa liên bang Mỹ, đòi xếp hợp đồng vĩnh cửu Bitcoin vào loại swap thay vì hợp đồng tương lai; theo phân tích, mảng phái sinh đòn bẩy của Coinbase có thể bị ảnh hưởng.", "Nhà thanh toán bù trừ Nodal Clear mà Coinbase đang dùng chỉ được cấp phép cho hợp đồng tương lai và quyền chọn trên hợp đồng tương lai, không hỗ trợ swap.", "Theo quy định của CFTC, thời gian thanh lý tối thiểu để tính ký quỹ là 1 ngày với hợp đồng tương lai thông thường nhưng về nguyên tắc là 5 ngày với swap Bitcoin, nên có thể cần nhiều tài sản thế chấp hơn."],
    "body": [
      {
        "p": [
          "Có phân tích cho rằng mảng phái sinh đòn bẩy của Coinbase có thể gặp trục trặc, sau khi Sàn giao dịch hàng hóa Chicago (CME) khởi kiện đòi xếp lại hợp đồng vĩnh cửu Bitcoin thành swap.",
          "CME đã nộp đơn lên tòa án liên bang Mỹ, lập luận rằng hợp đồng vĩnh cửu Bitcoin phải được xếp vào loại swap chứ không phải hợp đồng tương lai. Ủy ban Giao dịch Hàng hóa Tương lai Mỹ (CFTC) cho rằng kể cả khi phải xếp lại thành swap, các sàn tài sản số vẫn có thể niêm yết lại sản phẩm gần như ngay lập tức.",
          "Với Coinbase, trở ngại chính là tìm được nhà thanh toán bù trừ đủ điều kiện để duy trì giao dịch. Nodal Clear, đơn vị Coinbase đang dùng, chỉ được cấp phép cho hợp đồng tương lai và quyền chọn trên hợp đồng tương lai, không hỗ trợ swap. Coinbase đã được cấp phép cho nhà thanh toán bù trừ riêng là Coinbase Clearing hồi tháng 9, nhưng giấy phép này chỉ áp dụng cho phái sinh ký quỹ toàn phần, nên khó xử lý các sản phẩm đòn bẩy hiện có.",
          "Bất định pháp lý còn tăng thêm khi tòa án liên bang chặn giao dịch hợp đồng vĩnh cửu cổ phiếu. Ngày 29/12, thẩm phán Lorna Schofield của Tòa án Quận Nam New York ra lệnh tạm đình chỉ hiệu lực phê duyệt của CFTC đối với giao dịch hợp đồng vĩnh cửu trên từng cổ phiếu riêng lẻ của Coinbase Derivatives, Kalshi và Bitnomial. Quyết định này không áp dụng trực tiếp cho hợp đồng vĩnh cửu tài sản số, nhưng vì tòa đặt dấu hỏi về cách diễn giải và căn cứ phê duyệt của CFTC, nó có thể ảnh hưởng tới vụ kiện của CME.",
          "Gánh nặng ký quỹ của nhà đầu tư tổ chức cũng có thể tăng. Theo quy định của CFTC, thời gian thanh lý tối thiểu dùng để tính ký quỹ là 1 ngày với hợp đồng tương lai thông thường, nhưng về nguyên tắc là 5 ngày với swap Bitcoin, nên để giữ cùng một quy mô vị thế có thể cần nhiều tài sản thế chấp hơn. Đáng lưu tâm, 48,8% vị thế bán khống mở trên hợp đồng vĩnh cửu nano Bitcoin của Coinbase nằm trong tay chỉ 12 nhà giao dịch quỹ đòn bẩy, nên tác động của thay đổi quy định có thể lớn.",
          "Coinbase được cho là đang tìm cách giữ tối đa mảng phái sinh hiện có trong khi đối phó với vụ kiện của CME. Một phương án được nhắc tới là khôi phục ngày đáo hạn tháng 12/2030, điều mà trước đây Coinbase từng mô tả là \"vô nghĩa về mặt kinh tế\", để thay đổi cấu trúc sản phẩm vĩnh cửu hiện tại."
        ]
      }
    ],
    "tags": ["Bitcoin", "Coinbase", "CME", "CFTC"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127699" }
  },
  {
    "slug": "tho-dao-ca-nhan-2026-tim-duoc-32-khoi-bitcoin-may-150-usd-trung-sau-8-gio",
    "image": "/thumbs/tho-dao-ca-nhan-2026-tim-duoc-32-khoi-bitcoin-may-150-usd-trung-sau-8-gio.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "Thợ đào Bitcoin cá nhân năm 2026 vẫn tìm được 32 khối… máy đào 150 USD trúng khối sau 8 giờ dù ước tính trung bình phải mất 18.000 năm",
    "excerpt": "Bốn pool đào cá nhân lớn chỉ chiếm 0,077% hashrate toàn mạng; với giá điện 0,10 USD/kWh, không có mẫu máy ASIC nào trong 35 loại được phân tích có lãi kỳ vọng dương.",
    "summary": ["Theo trang thống kê Soloblocks.io, từ đầu năm đến 21/12 có 44 khối được xếp vào loại đào cá nhân, tổng phần thưởng 138,366 BTC; nhưng sau khi lọc theo tiêu chí độc lập nghiêm ngặt, một phân tích khác chỉ ghi nhận 32 ca thành công.", "Ngày 10/7, máy đào mini Bitaxe Gamma giá khoảng 150 USD với sức mạnh khoảng 995 GH/s đã tìm ra khối 957.382 sau khoảng 8 giờ chạy, dù theo ước tính trung bình phải mất 18.000 năm.", "Tuy vậy, với giá điện 0,10 USD/kWh, không mẫu máy nào trong 35 loại ASIC được phân tích có lãi kỳ vọng dương; phần lớn thợ đào cá nhân nhiều khả năng chỉ gánh tiền điện mà chưa từng nhận phần thưởng khối."],
    "body": [
      {
        "p": [
          "Dù giá Bitcoin giảm và lợi nhuận đào đi xuống, năm nay các thợ đào cá nhân vẫn nhiều lần giành được khối trong cuộc cạnh tranh với những doanh nghiệp đào quy mô công nghiệp. Thậm chí có trường hợp một máy đào mini giá 150 USD tìm được khối chỉ sau 8 giờ, trong khi theo ước tính trung bình phải mất 18.000 năm.",
          "Trang thống kê đào cá nhân Soloblocks.io ghi nhận 44 khối được xếp vào loại đào cá nhân từ đầu năm đến ngày 21/12. Tổng phần thưởng là 138,366 BTC, khoảng 6,23 triệu USD theo giá lúc phân tích; phần thưởng trung bình mỗi khối là 3,1447 BTC, khoảng 141.500 USD. Tuy nhiên, theo một phân tích độc lập khác, khi loại trừ các trường hợp gắn với pool đào lớn, cơ chế chia thưởng hay sức mạnh tính toán thuê và bổ sung các ca bị sót, số lần đào độc lập thành công theo tiêu chí nghiêm ngặt là 32.",
          "Trường hợp gây chú ý nhất diễn ra ngày 10/7, khi máy đào mini Bitaxe Gamma giá khoảng 150 USD tìm ra khối Bitcoin thứ 957.382. Sức mạnh tính toán của máy chỉ khoảng 995 gigahash/giây (GH/s). Theo độ khó lúc đó, ước tính trung bình phải mất 18.000 năm mới tìm được khối, nhưng thời gian chạy thực tế chỉ khoảng 8 giờ. Trước đó, ngày 3/4, một máy đào nhỏ 9,6 terahash/giây (TH/s) cũng tạo được khối, và ngày 31/5 máy đào gia đình Avalon Nano 3S tìm thấy một khối.",
          "Các ca đào cá nhân thành công liên tiếp là nhờ cơ chế bằng chứng công việc (PoW) dựa trên xác suất của Bitcoin. Tính đến ngày 13/12, tổng sức mạnh tính toán của 4 pool đào cá nhân lớn là khoảng 756 petahash/giây (PH/s), chiếm 0,077% sức mạnh toàn mạng. Nếu điều kiện giữ nguyên, về lý thuyết quy mô này có thể tìm được khoảng 40 khối mỗi năm, vì hàng nghìn máy nhỏ cùng lúc tính toán sẽ bù cho xác suất thành công thấp của từng máy.",
          "Dẫu vậy, khả năng sinh lời của đào cá nhân vẫn mong manh. Phân tích 35 mẫu máy đào chuyên dụng (ASIC) cho thấy với giá điện 0,10 USD/kWh, không mẫu nào có lãi kỳ vọng dương; khi giá điện giảm xuống 0,05 USD, 21 mẫu chuyển sang có lãi. Phép tính này chưa gồm chi phí mua máy, làm mát, bảo trì và thuế, và phần lớn thợ đào cá nhân trên thực tế nhiều khả năng chỉ gánh tiền điện mà chưa từng nhận được phần thưởng khối nào."
        ]
      }
    ],
    "tags": ["Bitcoin", "Đào Bitcoin", "Bitaxe"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1185283" }
  },
  {
    "slug": "james-talarico-ung-ho-du-tru-bitcoin-texas-vao-uy-ban-ngan-hang-thuong-vien",
    "image": "/thumbs/james-talarico-ung-ho-du-tru-bitcoin-texas-vao-uy-ban-ngan-hang-thuong-vien.jpg",
    "locale": "vi",
    "date": "2026-12-31",
    "kind": "news",
    "title": "James Talarico, người ủng hộ dự trữ Bitcoin của Texas, gia nhập Ủy ban Ngân hàng Thượng viện Mỹ",
    "excerpt": "Trong khi đó, Thượng nghị sĩ Cynthia Lummis mãn nhiệm vào tháng 1, và Đạo luật BITCOIN do bà đề xuất sẽ tự động bị hủy bỏ khi nhiệm kỳ Quốc hội hiện tại kết thúc.",
    "summary": ["Thượng nghị sĩ đắc cử James Talarico (Đảng Dân chủ, Texas), người từng ủng hộ dự trữ chiến lược Bitcoin cấp bang, được xếp vào Ủy ban Ngân hàng Thượng viện.", "Khi còn là hạ nghị sĩ bang Texas, tháng 5 năm ngoái ông bỏ phiếu thuận cho dự luật SB21 lập quỹ dự trữ chiến lược Bitcoin của bang.", "Thượng nghị sĩ Cynthia Lummis kết thúc nhiệm kỳ vào tháng 1, và Đạo luật BITCOIN yêu cầu Bộ Tài chính mua 1 triệu Bitcoin sẽ tự động bị hủy bỏ khi nhiệm kỳ Quốc hội hiện tại khép lại."],
    "body": [
      {
        "p": [
          "James Talarico, thượng nghị sĩ đắc cử thuộc Đảng Dân chủ từ bang Texas và là người từng ủng hộ dự trữ chiến lược Bitcoin của bang, sẽ gia nhập Ủy ban Ngân hàng Thượng viện Mỹ.",
          "Ngày 29/12, Chuck Schumer, lãnh đạo phe đa số sắp tới tại Thượng viện, đã xếp Talarico vào Ủy ban Ngân hàng. Talarico sẽ bắt đầu làm thành viên ủy ban khi nhậm chức vào tháng 1 tới. Ủy ban Ngân hàng Thượng viện phụ trách chính sách tài chính, giám sát Fed và chính sách nhà ở của Mỹ.",
          "Khi còn là hạ nghị sĩ bang Texas, tháng 5 năm ngoái Talarico đã bỏ phiếu thuận cho dự luật SB21, lập quỹ dự trữ chiến lược Bitcoin ở cấp chính quyền bang.",
          "Trong khi đó, Thượng nghị sĩ Cộng hòa Cynthia Lummis, người dẫn dắt nỗ lực xây dựng dự trữ chiến lược Bitcoin ở cấp liên bang, sẽ kết thúc nhiệm kỳ vào tháng 1. Đạo luật BITCOIN (BITCOIN Act) do bà đề xuất, yêu cầu Bộ Tài chính Mỹ bắt buộc mua 1 triệu Bitcoin, cũng sẽ tự động bị hủy bỏ khi nhiệm kỳ Quốc hội hiện tại kết thúc."
        ]
      }
    ],
    "tags": ["Bitcoin", "Thượng viện Mỹ", "Dự trữ Bitcoin"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127691" }
  },
  {
    "slug": "validator-vet-bao-mat-xrpl-khong-phu-thuoc-gia-xrp-do-kho-bitcoin-lan-dau-giam-theo-nam",
    "image": "/thumbs/validator-vet-bao-mat-xrpl-khong-phu-thuoc-gia-xrp-do-kho-bitcoin-lan-dau-giam-theo-nam.jpg",
    "locale": "vi",
    "date": "2026-12-30",
    "kind": "news",
    "title": "Validator Vet: bảo mật XRP Ledger không phụ thuộc giá XRP, trong khi độ khó đào Bitcoin lần đầu giảm theo năm",
    "excerpt": "Vet dẫn biểu đồ cho thấy độ khó đào Bitcoin năm 2026 giảm 14,6%; ông cũng cho biết phần thưởng thợ đào mỗi ngày giảm từ khoảng 40,3 triệu USD xuống 21,9 triệu USD.",
    "summary": ["Validator XRP Ledger Vet viết trên X ngày 28/12 rằng cơ chế đồng thuận của XRPL giữ được bảo mật bất kể giá trị của đồng coin, khác với Bitcoin vốn dựa vào lợi nhuận của thợ đào.", "Theo biểu đồ Vet đăng kèm, độ khó đào Bitcoin tăng liên tục từ 2009 đến 2025 nhưng năm 2026 lần đầu giảm, với mức giảm 14,6%; Vet cũng cho biết phần thưởng thợ đào mỗi ngày từ khoảng 40,3 triệu USD một năm trước còn khoảng 21,9 triệu USD.", "Vet cho rằng để giữ mức bảo mật hiện nay sau đợt halving dự kiến vào năm 2028, giá Bitcoin sẽ phải tăng gấp đôi; một người bình luận phản bác rằng cơ chế điều chỉnh độ khó giúp Bitcoin thích nghi."],
    "body": [
      {
        "p": [
          "Vet, một validator lâu năm của XRP Ledger (XRPL), giải thích vì sao ông cho rằng cơ chế đồng thuận của XRPL có lợi thế về bảo mật so với Bitcoin, nhất là khi giá tiền mã hóa đi xuống.",
          "Ngày 28/12, Vet viết trên X: \"Đó là lý do tôi yêu cơ chế đồng thuận của XRP Ledger. Bảo mật không phụ thuộc vào giá trị đồng coin. Bảo mật của Bitcoin đang giảm khi thợ đào tắt máy vì vấn đề lợi nhuận, thời gian tạo khối vượt quá 10 phút và độ khó đang điều chỉnh xuống.\"",
          "Vet đăng kèm biểu đồ thay đổi độ khó đào Bitcoin từ 2018 đến 2026. Theo số liệu này, độ khó đào tăng mỗi năm từ 2009 đến 2025, có năm tăng tới 200% (2018) và 104% (2023). Tuy nhiên, năm 2026 là lần đầu tiên độ khó giảm theo năm, với mức giảm 14,6%.",
          "Ông cũng so sánh phần thưởng thợ đào nhận được mỗi ngày: khoảng 40,3 triệu USD một năm trước, so với khoảng 21,9 triệu USD hiện nay. Theo Vet, đây là sự sụt giảm lớn về nguồn lực dùng để bù đắp cho thợ đào duy trì bảo mật mạng lưới và tạo khối.",
          "Nhắc tới đợt halving tiếp theo của Bitcoin, dự kiến vào năm 2028, Vet lập luận rằng sau khi phần thưởng khối bị cắt thêm một lần nữa, giá Bitcoin sẽ phải tăng gấp đôi thì mạng lưới mới giữ được mức bảo mật hiện tại. Ngược lại, ông nhấn mạnh XRPL không dựa vào phần thưởng đào để duy trì đồng thuận, nên bảo mật vẫn nguyên vẹn dù XRP giao dịch ở 0,10 USD hay 589 USD.",
          "Không phải ai cũng đồng tình. Một người dùng có tên FortunaShield cho rằng cơ chế điều chỉnh độ khó giúp Bitcoin hấp thụ các thay đổi trong hoạt động đào theo thời gian. Một người bình luận khác thì đặt câu hỏi về phép so sánh của Vet, chỉ ra cách phân bổ nguồn cung XRP và cáo buộc các nhà sáng lập Ripple cùng công ty đã bán XRP."
        ]
      }
    ],
    "tags": ["XRP", "XRP Ledger", "Bitcoin"],
    "coins": ["XRP", "BTC"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/xrp-validator-vet-states-why-xrpl-security-does-not-depend-on-xrp-price/" }
  },
  {
    "slug": "glassnode-quyen-chon-ibit-ngang-4-san-lon-hoi-nua-thi-truong-bitcoin",
    "image": "/thumbs/glassnode-quyen-chon-ibit-ngang-4-san-lon-hoi-nua-thi-truong-bitcoin.jpg",
    "locale": "vi",
    "date": "2026-12-30",
    "kind": "news",
    "title": "Glassnode: hợp đồng mở quyền chọn ETF IBIT của BlackRock gần bằng tổng 4 sàn lớn, chiếm khoảng một nửa thị trường quyền chọn Bitcoin",
    "excerpt": "Trung vị biến động hàm ý kỳ hạn 3 tháng giảm từ khoảng 55% xuống 44%, nhưng Glassnode lưu ý rủi ro từ các cú sốc giá cực đoan vẫn còn.",
    "summary": ["Trong báo cáo tuần công bố ngày 29/12, Glassnode cho biết hợp đồng mở quyền chọn của IBIT, quỹ ETF Bitcoin do BlackRock phát hành, đã gần bằng tổng của Deribit, OKX, Bybit và Binance cộng lại.", "Theo Glassnode, thị trường quyền chọn lớn lên có thể làm giảm biến động giá thường ngày của Bitcoin; trung vị biến động hàm ý 3 tháng đã giảm từ khoảng 55% giai đoạn 2023–2024 xuống 44%.", "Glassnode nhận định Bitcoin cần đóng cửa vững trên 51.000 USD, kèm lực mua giao ngay và dòng tiền vào ETF, để cấu trúc thị trường được xem là cải thiện, còn nếu thủng 41.000 USD thì giá có thể thử lại vùng mua quanh 40.000 USD."],
    "body": [
      {
        "p": [
          "Thị trường quyền chọn của quỹ ETF Bitcoin giao ngay do BlackRock quản lý đang lớn nhanh và nổi lên như một trụ đỡ mới giúp làm dịu biến động giá Bitcoin.",
          "Trong báo cáo tuần công bố ngày 29/12, Glassnode cho biết hợp đồng mở (open interest) quyền chọn của iShares Bitcoin Trust (IBIT) đã tiến sát tổng quy mô của 4 sàn tài sản số lớn là Deribit, OKX, Bybit và Binance cộng lại, tương đương khoảng một nửa tổng hợp đồng mở quyền chọn Bitcoin.",
          "Quyền chọn IBIT bắt đầu giao dịch từ tháng 11/2024. Từ đó, đây trở thành kênh để nhà đầu tư tổ chức đầu tư theo giá Bitcoin hoặc quản lý rủi ro ngay qua tài khoản chứng khoán sẵn có. Thị trường quyền chọn vốn xoay quanh các sàn tài sản số chuyên biệt nay chịu ảnh hưởng ngày càng lớn từ giới tài chính truyền thống.",
          "Glassnode phân tích rằng việc thị trường quyền chọn mở rộng có thể là yếu tố làm giảm biến động giá thường ngày của Bitcoin. Chiến lược tiêu biểu là bán quyền chọn mua có bảo đảm (covered call): nhà đầu tư nắm Bitcoin hoặc ETF bán quyền chọn mua để thu phí. Nhà tạo lập thị trường nhận các hợp đồng này sẽ phòng hộ bằng cách mua bán tài sản cơ sở và sản phẩm liên quan, qua đó có thể hấp thụ những đợt giá chạy một chiều. Ở một số vị thế, giao dịch phòng hộ diễn ra theo kiểu bán khi giá lên và mua khi giá xuống, có thể giúp thu hẹp biên độ dao động lúc bình thường, dù hướng phòng hộ thực tế còn tùy cấu trúc vị thế của nhà tạo lập thị trường.",
          "Các chỉ số biến động cũng đi xuống. Theo Glassnode, trung vị biến động hàm ý kỳ hạn 3 tháng, vốn khoảng 55% trong giai đoạn 2023–2024 trước khi có quyền chọn IBIT, nay đã giảm còn 44%. Biến động thực tế 90 ngày gần nhất cũng có diễn biến tương tự.",
          "Dẫu vậy, thị trường quyền chọn lớn hơn không chặn được mọi cú biến động mạnh. Giao dịch phòng hộ có thể làm dịu biến động thường ngày, nhưng không đỡ được khi thanh khoản cạn nhanh hoặc khi xuất hiện làn sóng bán tháo lớn. Lấy cú sập tháng 12 làm ví dụ, Glassnode nhận xét: \"Dù thị trường quyền chọn tăng trưởng, rủi ro từ các cú sốc giá cực đoan vẫn còn.\" Sau cú sập, Bitcoin đang dao động trong vùng 41.000–51.000 USD.",
          "\"Chỉ khi Bitcoin đóng cửa vững trên 51.000 USD, cùng với lực mua giao ngay và dòng tiền vào ETF hỗ trợ, mới có thể đánh giá rằng cấu trúc thị trường đã cải thiện\", Glassnode viết. \"Ngược lại, nếu xuống dưới 41.000 USD, giá có thể thử lại lượng lệnh mua chờ quanh 40.000 USD.\""
        ]
      }
    ],
    "tags": ["Bitcoin", "Glassnode", "IBIT", "Quyền chọn"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1185061" }
  },
  {
    "slug": "arthur-hayes-scott-melker-openai-anthropic-kinh-doanh-te-uu-tien-bitcoin-va-vang",
    "image": "/thumbs/arthur-hayes-scott-melker-openai-anthropic-kinh-doanh-te-uu-tien-bitcoin-va-vang.jpg",
    "locale": "vi",
    "date": "2026-12-30",
    "kind": "news",
    "title": "Arthur Hayes trả lời phỏng vấn Scott Melker: OpenAI, Anthropic là \"mô hình kinh doanh tệ\", ưu tiên Bitcoin và vàng để phòng rủi ro AI",
    "excerpt": "Hayes dự báo nếu ngành AI gặp khủng hoảng, Fed sẽ buộc phải bơm thanh khoản và điều đó sẽ đẩy giá Bitcoin đi lên.",
    "summary": ["Đồng sáng lập Maelstrom Arthur Hayes, khi trò chuyện với người dẫn podcast Scott Melker, gọi OpenAI và Anthropic là \"mô hình kinh doanh tệ\".", "Tuy vậy, ông nói sẽ không bán khống các công ty này vì các ngân hàng như Goldman Sachs có lợi ích gắn với sự tồn tại của họ.", "Hayes dự báo nếu ngành AI gặp khủng hoảng, Fed sẽ buộc phải bơm thanh khoản và điều này sẽ đẩy giá Bitcoin lên; vì vậy ông ưu tiên Bitcoin và vàng."],
    "body": [
      {
        "p": [
          "Arthur Hayes, đồng sáng lập công ty đầu tư tài sản số Maelstrom, chỉ trích mô hình kinh doanh của các công ty trí tuệ nhân tạo (AI) lớn và đề xuất Bitcoin cùng vàng làm công cụ phòng ngừa rủi ro cho ngành AI.",
          "Trao đổi với người dẫn podcast Scott Melker, Hayes gọi OpenAI và Anthropic là \"mô hình kinh doanh tệ\". Dù vậy, ông cho biết sẽ không bán khống các công ty này vì lợi ích của các ngân hàng đầu tư lớn ở Phố Wall gắn chặt với họ. \"Các ngân hàng như Goldman Sachs có lợi ích trong việc các công ty này tồn tại, nên bán khống là rất khó\", ông nói. Theo ông, các ngân hàng đầu tư đã thu phí đáng kể trong quá trình huy động vốn của các công ty AI nên có động cơ hỗ trợ họ. Goldman Sachs và Morgan Stanley được cho là mỗi bên nhận 113 triệu USD phí trong đợt IPO của Anthropic hồi tháng 11; Morgan Stanley dự báo Anthropic sẽ lỗ 20 tỷ USD vào năm sau nhưng vẫn giữ giá mục tiêu 175 USD, cao hơn giá đóng cửa gần nhất là 154,16 USD.",
          "Hayes cho rằng về dài hạn, OpenAI và Anthropic khó giữ được lợi thế cạnh tranh, vì doanh nghiệp có thể chạy các mô hình AI mã nguồn mở miễn phí trên máy chủ riêng, nên mức phụ thuộc vào dịch vụ AI thương mại có thể giảm xuống. OpenAI ghi nhận lỗ hoạt động 10,9 tỷ USD trong quý 3 năm nay, còn Anthropic lỗ 567 triệu USD cùng kỳ, dù doanh thu quý của Anthropic tăng vọt từ 1,38 tỷ USD cùng kỳ năm ngoái lên 16,96 tỷ USD.",
          "Hayes dự báo nếu ngành AI rơi vào khủng hoảng, Cục Dự trữ Liên bang (Fed) sẽ buộc phải bơm thanh khoản, và điều đó sẽ dẫn đến giá Bitcoin tăng. Vì thế, ông cho biết ưu tiên Bitcoin và vàng làm tài sản phòng ngừa rủi ro của ngành AI.",
          "Trong khi đó, những nhà đầu tư bán khống cổ phiếu Anthropic được cho là đã chịu khoản lỗ chưa thực hiện khoảng 4,9 tỷ USD kể từ giữa tháng này. Ngày 5/1 năm sau, 303 triệu cổ phiếu Anthropic phát hành trước niêm yết sẽ hết thời gian hạn chế chuyển nhượng, được xem là biến số có thể làm giá cổ phiếu biến động mạnh hơn."
        ]
      }
    ],
    "tags": ["Bitcoin", "Arthur Hayes", "AI"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127658" }
  },
  {
    "slug": "coinbase-premium-am-98-ngay-lien-tiep-dai-nhat-lich-su",
    "image": "/thumbs/coinbase-premium-am-98-ngay-lien-tiep-dai-nhat-lich-su.jpg",
    "locale": "vi",
    "date": "2026-12-30",
    "kind": "news",
    "title": "Chỉ số Coinbase Premium của Bitcoin âm 98 ngày liên tiếp, chuỗi dài nhất từ trước tới nay",
    "excerpt": "Chỉ số đứng ở -0,10%, bằng mức trung bình 30 ngày; chuỗi âm kéo dài phản ánh nhu cầu mua tương đối từ thị trường Mỹ yếu hoặc áp lực bán cao.",
    "summary": ["Theo dữ liệu CoinGlass, chỉ số Coinbase Premium của Bitcoin đã âm 98 ngày liên tiếp, phá kỷ lục cũ.", "Chỉ số hiện ở -0,10%, mức trung bình 30 ngày gần nhất cũng là -0,10%.", "Chỉ số đo chênh lệch giá Bitcoin giữa Coinbase và Binance; âm kéo dài nghĩa là nhu cầu mua tương đối từ Mỹ yếu hoặc áp lực bán cao."],
    "body": [
      {
        "p": [
          "Trong lúc lực mua Bitcoin từ nhà đầu tư Mỹ còn yếu, chỉ số Coinbase Premium đang kéo dài chuỗi âm dài nhất từ trước tới nay.",
          "Theo dữ liệu CoinGlass, chỉ số Coinbase Premium của Bitcoin đã âm 98 ngày liên tiếp. Hiện chỉ số ở mức -0,10%, và trung bình 30 ngày gần nhất cũng là -0,10%.",
          "Chỉ số Coinbase Premium thể hiện chênh lệch giá Bitcoin giữa sàn Coinbase của Mỹ và sàn Binance. Việc chỉ số liên tục âm có nghĩa là nhu cầu mua tương đối trên thị trường Mỹ yếu, hoặc áp lực bán cao hơn.",
          "Trước đó, ngày 24/8, chỉ số từng chuyển sang dương, chấm dứt chuỗi 97 ngày âm. Tuy nhiên, sau đó chỉ số lại âm kéo dài và nay đã phá kỷ lục cũ."
        ]
      }
    ],
    "tags": ["Bitcoin", "Coinbase Premium", "CoinGlass"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127660" }
  },
  {
    "slug": "casascius-mot-nguoi-giu-rut-1012-btc-trong-16-ngay",
    "image": "/thumbs/casascius-mot-nguoi-giu-rut-1012-btc-trong-16-ngay.jpg",
    "locale": "vi",
    "date": "2026-12-30",
    "kind": "news",
    "title": "Một người giữ đồng Bitcoin vật lý Casascius được cho là đã rút 1.012 BTC trong 16 ngày, khoảng 49,8 triệu USD",
    "excerpt": "Lượng rút từ Casascius trong tháng này ước khoảng 1.412 BTC từ 185 đồng, vượt tổng lượng rút của 11 tháng đầu năm.",
    "summary": ["Galaxy Research phát hiện dấu hiệu một người, được cho là cùng một chủ sở hữu, đã rút tổng cộng 1.012 BTC (49,8 triệu USD) từ 103 đồng Casascius trong 16 ngày gần đây.", "Galaxy Research dựa vào việc 772 BTC rút từ 59 đồng trong ba đợt trước đó được chi tiêu cùng nhau trong một giao dịch để nhận định khả năng cao là cùng một người.", "Danh tính, mục đích rút và việc số Bitcoin này đã bị bán ra thị trường hay chưa đều chưa được biết."],
    "body": [
      {
        "p": [
          "Một người nắm giữ Casascius, loại đồng Bitcoin vật lý sưu tầm thời kỳ đầu, được cho là đã rút về lượng Bitcoin khoảng 50 triệu USD trong 16 ngày gần đây.",
          "Galaxy Research phát hiện dấu hiệu một người, được cho là cùng một chủ, đã rút tổng cộng 1.012 BTC (49,8 triệu USD) từ 103 đồng Casascius trong 16 ngày qua. Ngày 28/12, Alex Thorn, người đứng đầu Galaxy Research, cho biết trên X rằng 170 BTC đã được rút từ 29 đồng chứa 5 BTC và một đồng chứa 25 BTC; sau đó, 70 BTC khác cũng được rút từ 14 đồng loại 5 BTC.",
          "Galaxy Research nhận định khả năng cao đây là cùng một người, dựa vào việc 772 BTC được rút từ 59 đồng trong ba đợt trước đó sau này được chi tiêu cùng nhau trong một giao dịch duy nhất. Các đồng được rút gần đây cũng có đặc điểm lô sản xuất và kiểu dịch chuyển tiền tương tự, dù chưa xác nhận được số này có cùng chủ hay không.",
          "Casascius là đồng Bitcoin vật lý phát hành thời kỳ đầu, bên trong chứa khóa riêng để có thể rút Bitcoin. Mỗi lần Bitcoin được rút ra, số đồng còn nguyên niêm phong giảm đi. Theo ước tính dựa trên phân tích của Galaxy Research, lượng rút trong tháng này vào khoảng 1.412 BTC từ 185 đồng, vượt tổng lượng rút từ tháng 1 đến tháng 11 năm nay. Đầu tháng, các đồng mệnh giá lớn 100 BTC và 25 BTC bị rút nhiều, nhưng từ ngày 13/12, dòng dịch chuyển chủ yếu đến từ các đồng loại 5 BTC.",
          "Tuy vậy, danh tính người nắm giữ và mục đích rút Bitcoin vẫn chưa được biết, và cũng chưa rõ số Bitcoin này đã thực sự bị bán ra thị trường hay chưa."
        ]
      }
    ],
    "tags": ["Bitcoin", "Casascius", "Galaxy Research"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127650" }
  },
  {
    "slug": "conor-grogan-satoshi-nam-giu-1116702-btc-nhieu-hon-uoc-tinh-cu-20800",
    "image": "/thumbs/conor-grogan-satoshi-nam-giu-1116702-btc-nhieu-hon-uoc-tinh-cu-20800.jpg",
    "locale": "vi",
    "date": "2026-12-30",
    "kind": "news",
    "title": "Conor Grogan: Satoshi có thể liên quan tới 1.116.702 BTC, nhiều hơn ước tính trước đây khoảng 20.800 BTC",
    "excerpt": "Phân tích pháp chứng dữ liệu đào thời kỳ đầu còn xác định thêm 350 khối chưa từng được tính; quyền sở hữu thực tế vẫn chưa được kiểm chứng độc lập.",
    "summary": ["Conor Grogan, giám đốc tại Coinbase, viết trên X rằng phân tích pháp chứng lịch sử đào Bitcoin thời kỳ đầu đã xác định 1.116.702 BTC liên quan đến Satoshi Nakamoto, trị giá khoảng 53,6 tỷ USD với giá hiện nay.", "Con số này cao hơn khoảng 20.800 BTC so với ước tính khoảng 1,096 triệu BTC trước đây của các đơn vị như Arkham; phân tích cũng tìm thêm 350 khối đào chưa từng được tính.", "Grogan công khai sổ phân tích để cộng đồng kiểm chứng, nhưng việc số Bitcoin này có thực sự thuộc về Satoshi hay không vẫn chưa được kiểm chứng độc lập."],
    "body": [
      {
        "p": [
          "Một phân tích mới cho rằng số Bitcoin mà Satoshi Nakamoto, cha đẻ Bitcoin, có thể đang giữ còn lớn hơn con số được biết đến lâu nay.",
          "Ngày 29/12, Conor Grogan, giám đốc tại Coinbase, viết trên X: \"Phân tích lịch sử đào của mạng Bitcoin thời kỳ đầu bằng kỹ thuật pháp chứng, tôi đã xác định được 1.116.702 BTC liên quan đến Satoshi.\" Với giá hiện nay, số này trị giá khoảng 53,6 tỷ USD.",
          "Con số này nhiều hơn khoảng 20.800 BTC so với ước tính khoảng 1,096 triệu BTC mà các đơn vị phân tích blockchain như Arkham đưa ra trước đây. Phân tích lần này cũng xác định thêm 350 khối đào chưa được đưa vào các thống kê cũ.",
          "Một số giao dịch Bitcoin đầu tiên của Satoshi cũng được công bố. Theo phân tích, năm 2009, trong cùng ngày gửi 10 BTC cho Hal Finney, Satoshi đã chuyển 40 BTC còn lại qua bốn lần và cuối cùng giữ lại 18 BTC. Dấu hiệu Satoshi chuyển khoảng 700 BTC vào năm 2010 cũng được ghi nhận.",
          "Tỷ trọng sức mạnh tính toán của Satoshi trên mạng Bitcoin giảm mạnh theo thời gian: từ 79,7% hashrate vào tháng 1/2009 xuống 8,6% vào tháng 4/2010. Thời điểm Satoshi ngừng đào được ước tính là ngày 3/5/2010.",
          "Grogan đã công khai sổ phân tích liên quan để cộng đồng có thể kiểm chứng từ bên ngoài. Tuy vậy, việc lượng Bitcoin được xác định lần này có thực sự thuộc về Satoshi hay không vẫn chưa được kiểm chứng độc lập."
        ]
      }
    ],
    "tags": ["Bitcoin", "Satoshi Nakamoto", "Conor Grogan"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127637" }
  },
  {
    "slug": "glassnode-bitcoin-hoi-nhanh-hon-trung-vi-co-the-thu-lai-day-trong-3-thang",
    "image": "/thumbs/glassnode-bitcoin-hoi-nhanh-hon-trung-vi-co-the-thu-lai-day-trong-3-thang.jpg",
    "locale": "vi",
    "date": "2026-12-30",
    "kind": "news",
    "title": "Glassnode: Bitcoin hồi nhanh hơn mức trung vị các cú sập trước, nhưng nhiều lần trước đây giá đã thử lại đáy trong 3 tháng",
    "excerpt": "So với 7 đợt sập lớn trước đây, nhịp hồi sau cú giảm tháng 12 đang nhanh hơn mức trung vị, nhưng vẫn còn quá sớm để kết luận xu hướng đã đảo chiều.",
    "summary": ["Glassnode so sánh diễn biến giá sau cú sập tháng 12 năm nay với 7 đợt giảm mạnh trước đây và thấy tốc độ hồi phục hiện nhanh hơn mức trung vị tại cùng thời điểm.", "Tuy vậy, trong nhiều trường hợp trước đây, Bitcoin dù hồi tạm thời vẫn quay lại thử đáy đầu tiên trong vòng 3 tháng, thậm chí thủng đáy cũ.", "Theo phân tích, việc giữ được đáy cũ hay không có thể là biến số chính quyết định hướng đi trung hạn; sáng 30/12, Bitcoin giao dịch quanh 47.955 USD trên Binance."],
    "body": [
      {
        "p": [
          "Glassnode, đơn vị chuyên dữ liệu chuỗi khối, đã so sánh diễn biến giá Bitcoin sau cú sập tháng 12 năm nay với 7 đợt giảm mạnh lớn trong quá khứ.",
          "Kết quả cho thấy tốc độ hồi phục gần đây của Bitcoin đang cao hơn mức trung vị của các lần hồi phục tại cùng thời điểm sau những cú sập trước.",
          "Tuy nhiên, theo Glassnode, trong nhiều trường hợp trước đây, dù đã bật lên tạm thời sau đợt giảm sâu, Bitcoin vẫn quay lại thử đáy đầu tiên trong vòng 3 tháng. Đặc biệt, áp lực bán thường tăng trở lại sau nhịp hồi ban đầu và giá nhiều lần rơi xuống dưới đáy cũ, nên khó loại trừ khả năng giảm thêm.",
          "Vì vậy, dù Bitcoin đang hồi khá nhanh, vẫn còn quá sớm để kết luận xu hướng đã đảo chiều thực sự, và việc giữ được đáy cũ hay không được dự báo sẽ là biến số chính quyết định hướng đi trung hạn của giá.",
          "Lúc 5 giờ 07 phút sáng 30/12 theo giờ Hàn Quốc, giá Bitcoin là 47.955,36 USD trên thị trường USDT của Binance, giảm 1,57% so với hôm trước."
        ]
      }
    ],
    "tags": ["Bitcoin", "Glassnode", "Phân tích giá"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127627" }
  },
  {
    "slug": "dave-ripley-kraken-salt-london-stablecoin-doi-cach-pho-wall-nhin-blockchain-tiep-theo-la-co-phieu-token-hoa",
    "image": "/thumbs/dave-ripley-kraken-salt-london-stablecoin-doi-cach-pho-wall-nhin-blockchain-tiep-theo-la-co-phieu-token-hoa.jpg",
    "locale": "vi",
    "date": "2026-12-30",
    "kind": "news",
    "title": "Đồng CEO Kraken Dave Ripley tại SALT London: Stablecoin đang thay đổi cách Phố Wall nhìn blockchain công khai, cổ phiếu token hóa có thể là bước tiếp theo",
    "excerpt": "Ông Ripley cho rằng sau USD, tài sản có thanh khoản cao nhất là cổ phiếu Mỹ, nên cổ phiếu token hóa sẽ lặp lại thành công của stablecoin.",
    "summary": ["Phát biểu tại sự kiện SALT London, đồng CEO Kraken Dave Ripley cho rằng thành công của stablecoin đã thay đổi cách các tổ chức tài chính Phố Wall nhìn nhận blockchain công khai.", "Ông nhắc lại rằng giai đoạn 2014–2015, các tổ chức tài chính từng tự xây blockchain riêng tư, bỏ đi tính không cần cấp phép, nhưng \"tất cả đều thất bại\".", "Ripley dự báo cổ phiếu token hóa sẽ là động lực tiếp theo, vì \"sau USD, tài sản có thanh khoản cao nhất là cổ phiếu Mỹ\"."],
    "body": [
      {
        "p": [
          "Thành công của stablecoin đang làm thay đổi cách các tổ chức tài chính Phố Wall nhìn nhận blockchain công khai, và cổ phiếu token hóa có thể là nguồn tăng trưởng kế tiếp, theo đồng CEO Kraken Dave Ripley.",
          "Phát biểu tại sự kiện SALT London tổ chức tại London (Anh), ông Ripley nói: \"Giai đoạn 2014–2015, các tổ chức tài chính đã cố bỏ đi tính không cần cấp phép (permissionless), đặc điểm cốt lõi của blockchain công khai, để tự xây blockchain riêng tư, nhưng tất cả đều thất bại. Không có người dùng, cũng không có sự chấp nhận thực sự từ thị trường.\"",
          "Theo ông, bước ngoặt nằm ở thành công của stablecoin. Khi các đơn vị phát hành stablecoin đưa USD lên blockchain công khai, bất kỳ ai cũng có thể dùng tài sản neo theo USD mà không cần ngân hàng phê duyệt trước, và từ đó nhận thức của các tổ chức tài chính truyền thống cũng thay đổi. Theo nền tảng dữ liệu DefiLlama, quy mô thị trường stablecoin toàn cầu tính đến cuối năm nay vào khoảng 278 tỷ USD, trong đó Tether (USDT) chiếm khoảng 61%.",
          "Ngân hàng truyền thống cũng đang đưa blockchain vào hoạt động thực tế. Cross River Bank và Lead Bank của Mỹ từ tháng 12 năm ngoái đang dùng USDC của Circle trên Solana để thanh toán bù trừ với Visa cả 7 ngày trong tuần; quy mô thanh toán stablecoin quy đổi theo năm của Visa tăng hơn 15 lần trong một năm, vượt 20 tỷ USD vào tháng 9. JPMorgan ra mắt token tiền gửi \"JPM Coin\" trên Base, mạng lớp 2 của Ethereum, hồi tháng 11 năm ngoái; token này dựa trên USD gửi tại JPMorgan, giao dịch được 24/24 giờ nhưng cả hai bên đều phải được ngân hàng chấp thuận. JPMorgan cho biết tính đến tháng 9, toàn bộ mảng blockchain của ngân hàng xử lý trung bình 7 tỷ USD mỗi ngày, lũy kế hơn 4.000 tỷ USD.",
          "Ông Ripley dự báo sau stablecoin, cổ phiếu token hóa sẽ dẫn dắt việc phổ cập blockchain công khai. \"Sau USD, tài sản có thanh khoản cao nhất là cổ phiếu Mỹ\", ông nói, cho rằng cổ phiếu token hóa sẽ lặp lại thành công của stablecoin. Payward, công ty mẹ của Kraken, đang cùng Nasdaq và BNY thử nghiệm thanh toán bù trừ giao dịch cổ phiếu trên Canton, blockchain công khai do Digital Asset phát triển; tài sản quản lý của nền tảng cổ phiếu token hóa xStocks của Payward hiện đã vượt 1 tỷ USD."
        ]
      }
    ],
    "tags": ["Kraken", "Stablecoin", "Token hóa"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127611" }
  },
  {
    "slug": "david-rubenstein-carlyle-my-se-tra-no-41000-ty-usd-bang-lam-phat-vi-the-usd-lung-lay",
    "image": "/thumbs/david-rubenstein-carlyle-my-se-tra-no-41000-ty-usd-bang-lam-phat-vi-the-usd-lung-lay.jpg",
    "locale": "vi",
    "date": "2026-12-30",
    "kind": "news",
    "title": "Nhà đồng sáng lập Carlyle David Rubenstein: Mỹ rốt cuộc sẽ trả khoản nợ 41.000 tỷ USD bằng lạm phát, vị thế đồng USD có thể suy yếu",
    "excerpt": "\"Mỹ không có quỹ tài sản quốc gia. Chỉ có cái máy in tiền\", ông nói trong cuộc phỏng vấn ngày 26/12.",
    "summary": ["Trong cuộc phỏng vấn với Felix Prehn ngày 26/12, đồng sáng lập Carlyle Group David Rubenstein cho rằng gần như không có cách thực tế để xử lý khoản nợ công khoảng 41.000 tỷ USD của Mỹ.", "Ông dự báo Mỹ sẽ chọn cách để lạm phát làm giảm giá trị đồng tiền và gánh nặng thực của nợ, và cảnh báo vị thế tiền tệ dự trữ của USD có thể suy yếu.", "\"Đồng USD đang đi theo con đường mà đồng bảng Anh và đồng guilder Hà Lan từng đi\", ông nói."],
    "body": [
      {
        "p": [
          "David Rubenstein, đồng sáng lập quỹ đầu tư tư nhân toàn cầu Carlyle Group, cảnh báo khoản nợ công khổng lồ của Mỹ rốt cuộc sẽ dẫn tới lạm phát và đồng USD mất giá.",
          "Trong cuộc phỏng vấn với Felix Prehn ngày 26/12, ông Rubenstein nhận định gần như không có phương án thực tế nào để giải quyết khoản nợ công khoảng 41.000 tỷ USD của Mỹ. Theo ông, các cách thường được nhắc tới như tăng thuế, cắt chi tiêu hay tăng trưởng kinh tế đều vấp phải giới hạn thực tế. \"Một nền kinh tế 30.000 tỷ USD không thể đạt tăng trưởng 4–6% để giải quyết vấn đề nợ\", ông nói, tỏ ra hoài nghi với chiến lược giảm nợ dựa vào tăng trưởng mà Tổng thống Donald Trump đưa ra trong cuộc bầu cử năm 2024.",
          "Ông dự báo Mỹ cuối cùng sẽ chọn cách để lạm phát kéo giảm giá trị đồng tiền, qua đó giảm gánh nặng thực của nợ công. \"Giải pháp thực tế duy nhất là tiếp tục vay với tốc độ chậm hơn hiện nay và trả nợ bằng đồng USD đã mất giá\", ông giải thích.",
          "Rubenstein cũng cảnh báo khả năng vị thế tiền tệ dự trữ toàn cầu của USD suy yếu. \"Mỹ không có quỹ tài sản quốc gia. Chỉ có cái máy in tiền\", ông nói. \"Nếu tận dụng vị thế tiền tệ dự trữ để tiếp tục vay quá mức, rốt cuộc đồng tiền sẽ mất giá.\" Ông nói thêm: \"Đồng USD đang đi theo con đường mà đồng bảng Anh và đồng guilder Hà Lan từng đi.\"",
          "Chỉ ra việc chi trả lãi nợ của Mỹ đã vượt chi tiêu quốc phòng, ông cho rằng sự thay đổi này đã bắt đầu. \"Hiện chi phí lãi vay của Mỹ đã nhỉnh hơn ngân sách quốc phòng một chút\", ông nói. \"Rốt cuộc, các thế hệ tương lai sẽ phải gánh khoản này dưới dạng lạm phát cao hơn và đồng USD mất giá.\""
        ]
      }
    ],
    "tags": ["Nợ công Mỹ", "USD", "Lạm phát"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127617" }
  },
  {
    "slug": "etf-bitcoin-spot-my-lan-dau-rut-rong-ca-nam-7-45-ty-usd",
    "image": "/thumbs/etf-bitcoin-spot-my-lan-dau-rut-rong-ca-nam-7-45-ty-usd.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "ETF Bitcoin spot ở Mỹ sắp ghi nhận năm rút ròng đầu tiên kể từ khi ra mắt, lũy kế khoảng 7,45 tỷ USD",
    "excerpt": "Năm 2024 hút ròng khoảng 35,2 tỷ USD, năm 2025 khoảng 21,3 tỷ USD; riêng tháng 11 năm nay mất khoảng 6,2 tỷ USD, mức rút theo tháng lớn nhất kể từ khi ra mắt.",
    "summary": ["Theo Farside Investors, tính đến 24/12, nhóm ETF Bitcoin giao ngay của Mỹ bị rút ròng lũy kế khoảng 7,4487 tỷ USD trong năm, lần đầu rút ròng theo năm kể từ khi ra mắt năm 2024.", "Tháng 11 bị rút khoảng 6,2 tỷ USD, lớn nhất theo tháng từ khi ra mắt; tháng 6 mất khoảng 4,5 tỷ USD và tháng 12 tính đến 24/12 mất khoảng 1,7 tỷ USD.", "Rick Maeda của Levitas cho rằng nhà đầu tư đang chấp nhận lỗ để giảm vị thế tài sản số, vì giá mua bình quân của nhà đầu tư ETF cao hơn giá hiện tại."],
    "body": [
      {
        "p": [
          "Nhóm ETF Bitcoin giao ngay niêm yết tại Mỹ nhiều khả năng sẽ khép lại năm nay với dòng tiền rút ròng, lần đầu tiên kể từ khi ra mắt năm 2024. Giá Bitcoin điều chỉnh cộng với bất ổn vĩ mô được cho là đã khiến tâm lý của nhà đầu tư tổ chức chùng xuống rõ rệt.",
          "Theo nền tảng dữ liệu ETF Farside Investors, tính đến ngày 24/12, tổng dòng tiền rút ròng lũy kế từ đầu năm của nhóm ETF này vào khoảng 7,4487 tỷ USD. Năm 2024, các quỹ hút ròng khoảng 35,2 tỷ USD, năm 2025 khoảng 21,3 tỷ USD.",
          "Dòng tiền rời đi mạnh từ nửa cuối năm. Riêng tháng 11, khoảng 6,2 tỷ USD bị rút ra, mức lớn nhất theo tháng kể từ khi ra mắt; trước đó tháng 6 cũng mất khoảng 4,5 tỷ USD, còn tháng 12 tính đến ngày 24 bị rút thêm khoảng 1,7 tỷ USD.",
          "Không phải chỉ toàn rút. Tháng 8 và tháng 9, các quỹ lần lượt hút ròng khoảng 3,5 tỷ USD và 2,6 tỷ USD, và tới cuối tháng 10 vẫn giữ trạng thái hút ròng lũy kế cả năm, trước khi đợt rút lớn tháng 11 kéo cán cân về âm. Ngày 24/12 vừa qua, nhóm quỹ đón khoảng 281,7 triệu USD, dẫn đầu là IBIT của BlackRock và FBTC của Fidelity, nhưng chưa đủ bù cho lượng rút trong tháng.",
          "Dòng tiền rút ròng kéo dài có thể được hiểu là tín hiệu nhu cầu đầu tư của tổ chức qua thị trường tài chính truyền thống đã yếu đi. Dù vậy, cũng có ý kiến cho rằng không nên đồng nhất dòng tiền rút khỏi ETF với việc tổ chức từ bỏ Bitcoin. \"Các đợt rút vốn lớn hằng tuần diễn ra trong lúc giá mua bình quân của nhà đầu tư ETF cao hơn giá hiện tại\", Rick Maeda, trưởng bộ phận thị trường của Levitas, nói. \"Nhà đầu tư đang giảm vị thế tài sản số ngay cả khi phải chịu lỗ.\""
        ]
      }
    ],
    "tags": ["Bitcoin", "ETF", "Farside"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1184489" }
  },
  {
    "slug": "kazakhstan-khoi-dong-du-an-dao-bitcoin-chien-luoc-dua-vao-du-tru-quoc-gia",
    "image": "/thumbs/kazakhstan-khoi-dong-du-an-dao-bitcoin-chien-luoc-dua-vao-du-tru-quoc-gia.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "Kazakhstan khởi động dự án đào tiền mã hóa chiến lược đầu tiên, một phần Bitcoin đào được sẽ vào quỹ dự trữ quốc gia",
    "excerpt": "Người dân Kazakhstan hiện đã có thể thanh toán bằng tài sản số qua thiết bị thanh toán của Alatau City Bank.",
    "summary": ["Ngày 29/12, Phó Thủ tướng kiêm Bộ trưởng Trí tuệ nhân tạo và Phát triển số Kazakhstan Zhaslan Madiyev cho biết nước này đã bắt đầu dự án đào coin chiến lược đầu tiên.", "Một phần Bitcoin đào được sẽ được đưa vào quỹ dự trữ tài sản số quốc gia.", "Kazakhstan cũng mở rộng hạ tầng thanh toán: người dân đã có thể thanh toán bằng tài sản số qua thiết bị của Alatau City Bank."],
    "body": [
      {
        "p": [
          "Kazakhstan bắt tay vào dự án khai thác tài sản số chiến lược ở cấp quốc gia và sẽ tích trữ một phần Bitcoin khai thác được làm tài sản dự trữ của nhà nước.",
          "Theo hãng thông tấn nhà nước Kazinform, tại cuộc họp chính phủ ngày 29/12, Phó Thủ tướng kiêm Bộ trưởng Trí tuệ nhân tạo và Phát triển số Zhaslan Madiyev cho biết: \"Chúng tôi đã khởi động dự án đào coin chiến lược đầu tiên, và một phần Bitcoin đào được sẽ được đưa vào quỹ dự trữ tài sản số quốc gia.\"",
          "Kazakhstan cũng đang mở rộng hạ tầng thanh toán bằng tài sản số. Hiện người dân nước này đã có thể thanh toán bằng tài sản số qua thiết bị thanh toán của Alatau City Bank.",
          "\"Dựa trên môi trường pháp lý có hệ thống và dễ dự đoán, chúng tôi đang thu hút các doanh nghiệp tài sản số lớn trên thế giới đến Kazakhstan\", ông Madiyev nhấn mạnh."
        ]
      }
    ],
    "tags": ["Bitcoin", "Kazakhstan", "Dự trữ quốc gia"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127584" }
  },
  {
    "slug": "xrpl-fixcleanup3-5-0-34-tren-35-validator-co-the-kich-hoat-31-12",
    "image": "/thumbs/xrpl-fixcleanup3-5-0-34-tren-35-validator-co-the-kich-hoat-31-12.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "Bản sửa đổi fixCleanup3_5_0 của XRP Ledger được 34/35 validator ủng hộ, có thể kích hoạt ngày 31/12… người giữ XRP không cần làm gì",
    "excerpt": "Nếu mức ủng hộ giữ nguyên, bản sửa đổi có thể kích hoạt vào khoảng 20:28 UTC ngày 31/12; nhà vận hành máy chủ được khuyên nâng cấp lên bản 3.5.0.",
    "summary": ["Theo bài viết đi kèm bài đăng trên X của James Rule XRP, tính đến 27/12, fixCleanup3_5_0 được 34 trên 35 validator tin cậy ủng hộ, khoảng 97,1%.", "Bản sửa đổi vượt ngưỡng đa số từ 17/12 và nếu giữ trên 80% suốt hai tuần chờ, có thể kích hoạt vào khoảng 20:28 UTC ngày 31/12; mốc này chưa được bảo đảm.", "Bản nâng cấp siết kiểm tra chữ ký, chống tràn số khi thanh toán XRP và MPT, cải thiện AMM và giao dịch batch; số dư, địa chỉ ví và khóa riêng hiện có vẫn giữ nguyên."],
    "body": [
      {
        "p": [
          "James Rule XRP, người làm nội dung giáo dục về tiền mã hóa, đã thu hút sự chú ý tới một bản nâng cấp XRP Ledger có thể được kích hoạt trước khi năm 2026 kết thúc. Theo bài đăng trên X của ông, bản sửa đổi fixCleanup3_5_0 đã nhận khoảng 97% ủng hộ từ các validator tin cậy và đang tiến gần tới mốc kích hoạt ngày 31/12.",
          "Theo bài viết đi kèm, tính đến 27/12, fixCleanup3_5_0 được 34 trên 35 validator tin cậy của XRP Ledger ủng hộ, tương đương khoảng 97,1%, vượt xa ngưỡng yêu cầu. Bản sửa đổi lần đầu đạt đa số cần thiết vào ngày 17/12, mở ra giai đoạn chờ bắt buộc hai tuần; trong suốt giai đoạn này, đề xuất phải duy trì sự ủng hộ của hơn 80% validator tin cậy mới được kích hoạt vĩnh viễn. Nếu các validator giữ nguyên lập trường, bản sửa đổi có thể kích hoạt vào khoảng 20:28 UTC ngày 31/12, dù thời điểm này vẫn có thể thay đổi.",
          "Bản nâng cấp nhằm tăng độ tin cậy cho các hoạt động hiện có của XRP Ledger. Cụ thể, các quy tắc mới áp dụng kiểm tra chặt hơn với một số khóa công khai Ed25519 và cải thiện việc xác thực thông tin đa chữ ký dùng trong giao dịch được tài trợ và giao dịch batch. Bản sửa đổi cũng bổ sung cơ chế chống tràn số khi xử lý thanh toán XRP và Multi-Purpose Token (MPT), đồng thời cải thiện cách tính thanh toán MPT để giao dịch tuân thủ hạn mức chi tiêu do người gửi đặt.",
          "Các nhà tạo lập thị trường tự động (AMM) cũng được nâng cấp kỹ thuật: yêu cầu ủy quyền chặt hơn với tài khoản tham gia một số thao tác AMM, và một số giao dịch đấu giá sẽ không thành công khi phép làm tròn cho ra số tiền thanh toán không đủ. Ngoài ra, mạng lưới có thể phát hiện sớm hơn một số giao dịch không hợp lệ trong giao dịch batch, giúp các batch kiểu \"tất cả hoặc không\" đã xác định trước là sẽ thất bại có thể tránh phải trả phí giao dịch bên ngoài. Một số điều chỉnh khác liên quan đến escrow, kho tài sản (vault), quy tắc cho vay và các tài khoản sổ cái chuyên dụng.",
          "Với người giữ XRP, bản nâng cấp không tạo ra token thay thế và không yêu cầu thay đổi ví. Số dư, địa chỉ ví và khóa riêng hiện có vẫn hợp lệ sau khi kích hoạt; người dùng không cần chuyển token, kết nối ví với trang web bên ngoài hay làm bất kỳ thủ tục chuyển đổi nào. Tuy nhiên, các doanh nghiệp vận hành hạ tầng XRP Ledger cần bảo đảm hệ thống hỗ trợ quy tắc mới; nhà vận hành máy chủ được khuyên nâng cấp lên phiên bản 3.5.0 để tránh bị chặn sau khi bản sửa đổi kích hoạt. Nếu mức ủng hộ rơi xuống dưới ngưỡng, giai đoạn chờ có thể bắt đầu lại và việc kích hoạt bị lùi."
        ]
      }
    ],
    "tags": ["XRP", "XRP Ledger", "Amendment"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/heres-what-this-december-31-major-changes-for-xrp-holders/" }
  },
  {
    "slug": "metaplanet-chuan-bi-ra-mat-the-tin-dung-hoan-tien-bang-bitcoin",
    "image": "/thumbs/metaplanet-chuan-bi-ra-mat-the-tin-dung-hoan-tien-bang-bitcoin.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "Metaplanet chuẩn bị ra mắt thẻ tín dụng Visa hoàn một phần chi tiêu bằng Bitcoin, mở đăng ký trước",
    "excerpt": "Tỷ lệ tích lũy Bitcoin, phí thường niên và ngày nhận hồ sơ chính thức chưa được công bố; dư nợ thẻ dự kiến còn có thể trả bằng stablecoin JPYC.",
    "summary": ["Metaplanet hợp tác với đơn vị phát hành thẻ Nhật Bản Nudge để ra mắt \"Metaplanet Card\" thương hiệu Visa, hoàn một phần chi tiêu bằng Bitcoin; ngày 29/12 bắt đầu nhận đăng ký trước.", "Tỷ lệ tích lũy Bitcoin, phí thường niên và ngày nhận hồ sơ chính thức chưa được công bố; Metaplanet cũng đầu tư vào Nudge qua công ty con Metaplanet Ventures.", "Metaplanet chịu chi phí bằng yen, còn Bitcoin được trao cho người dùng qua một sàn giao dịch đã đăng ký với cơ quan tài chính Nhật Bản."],
    "body": [
      {
        "p": [
          "Metaplanet, công ty Nhật Bản tích trữ Bitcoin, đang chuẩn bị ra mắt thẻ tín dụng hoàn lại một phần số tiền thanh toán bằng Bitcoin.",
          "Metaplanet sẽ hợp tác với Nudge, đơn vị phát hành thẻ tín dụng Nhật Bản, để giới thiệu \"Metaplanet Card\" mang thương hiệu Visa. Công ty bắt đầu nhận đăng ký trước từ ngày 29/12, còn ngày mở nhận hồ sơ chính thức, tỷ lệ tích lũy Bitcoin và phí thường niên vẫn chưa được công bố.",
          "Metaplanet quyết định đầu tư vào Nudge thông qua công ty con sở hữu toàn phần Metaplanet Ventures, và hai bên đã ký thỏa thuận cơ bản về hợp tác vốn và kinh doanh nhằm xây dựng quan hệ lâu dài. Số tiền đầu tư và tỷ lệ sở hữu cụ thể không được công bố.",
          "Theo mô hình này, Metaplanet chịu phần chi phí tích lũy Bitcoin bằng yen, còn một đơn vị kinh doanh tài sản số đã đăng ký với cơ quan tài chính Nhật Bản sẽ trao Bitcoin cho người dùng. Ngoài ghi nợ tự động từ tài khoản ngân hàng, ATM và chuyển khoản, chủ thẻ dự kiến còn có thể trả dư nợ bằng stablecoin yen JPYC.",
          "Hồi tháng 3, Metaplanet từng công bố kế hoạch ra mắt thẻ tín dụng dành riêng cho cổ đông, tích lũy 1,6% số tiền thanh toán dưới dạng Bitcoin, nhưng lần công bố này không nêu cụ thể tỷ lệ tích lũy hay điều kiện chỉ phát hành cho cổ đông. Dự án nằm trong \"Project Nova\", kế hoạch xây dựng nền tảng tài chính dựa trên Bitcoin của Metaplanet, và công ty cũng dự kiến xem xét việc kết nối mảng thẻ tín dụng với các dịch vụ tài chính khác trong tập đoàn như chứng khoán và quản lý tài sản."
        ]
      }
    ],
    "tags": ["Bitcoin", "Metaplanet", "Thẻ tín dụng"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127586" }
  },
  {
    "slug": "putin-ky-luat-phat-tu-den-5-nam-dao-bitcoin-trai-phep-nga",
    "image": "/thumbs/putin-ky-luat-phat-tu-den-5-nam-dao-bitcoin-trai-phep-nga.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "Putin ký luật phạt tù tới 5 năm với đào coin trái phép… Nga đang là nước đào Bitcoin lớn thứ hai thế giới",
    "excerpt": "Khoảng 50.000 cá nhân và doanh nghiệp được ước tính đang đào coin ở Nga, nhưng chỉ 1.489 đơn vị đã đăng ký chính thức.",
    "summary": ["Tổng thống Nga Vladimir Putin đã ký sửa đổi Bộ luật Hình sự, bổ sung chế tài với hoạt động đào tài sản số trái phép và vận hành hạ tầng đào chưa đăng ký; luật có hiệu lực 10 ngày sau khi công bố.", "Đơn vị vi phạm nghĩa vụ đăng ký có thu nhập hoặc gây thiệt hại trên 3,5 triệu rúp có thể bị phạt tới 1,5 triệu rúp hoặc 2 năm lao động cưỡng bức; phạm tội có tổ chức hoặc quy mô trên 13 triệu rúp có thể lĩnh tới 5 năm tù.", "Theo Hashrate Index, đến cuối quý 3, Nga chiếm 18,1% hashrate Bitcoin toàn cầu, đứng thứ hai sau Mỹ (35,6%) và cao hơn Trung Quốc (11,7%)."],
    "body": [
      {
        "p": [
          "Tổng thống Nga Vladimir Putin đã ký luật áp mức án tối đa 5 năm tù với hoạt động đào tài sản số trái phép. Từng hợp pháp hóa việc đào Bitcoin để đối phó lệnh trừng phạt tài chính của phương Tây, Nga nay siết mạnh tay hơn với các đơn vị đào chưa đăng ký.",
          "Theo thông tin công bố ngày 28/12, ông Putin đã ký sửa đổi Bộ luật Hình sự, bổ sung điều khoản xử lý hình sự với việc đào tài sản số trái phép và vận hành hạ tầng đào chưa đăng ký. Luật có hiệu lực 10 ngày sau khi được công bố chính thức.",
          "Theo luật mới, đơn vị đào vi phạm nghĩa vụ đăng ký mà có thu nhập hoặc gây thiệt hại vượt 3,5 triệu rúp có thể bị phạt tới 1,5 triệu rúp hoặc chịu 2 năm lao động cưỡng bức. Trường hợp phạm tội có tổ chức, hoặc thu nhập, thiệt hại vượt 13 triệu rúp, mức án có thể lên tới 5 năm tù. Tài sản có được từ đào trái phép cũng có thể bị tịch thu.",
          "Nga vốn giữ thái độ tiêu cực với tài sản số. Năm 2020, nước này công nhận địa vị pháp lý của tài sản số nhưng cấm dùng để thanh toán hàng hóa, dịch vụ; tháng 1/2022, ngân hàng trung ương Nga còn đề xuất cấm hoàn toàn giao dịch và đào coin. Chính sách đổi hướng khi phương Tây tăng trừng phạt tài chính sau cuộc xâm lược Ukraine: tháng 11/2024, Nga hợp pháp hóa đào coin và cho phép dùng tài sản số trong thanh toán ngoại thương, từ tháng 9 năm nay cho phép nhà đầu tư cá nhân đáp ứng điều kiện được đầu tư tài sản số. Việc dùng tài sản số làm phương tiện thanh toán trong nước vẫn bị cấm.",
          "Vấn đề là sau khi hợp pháp hóa, phần lớn hoạt động đào vẫn nằm ngoài tầm quản lý. Cơ quan Thuế Liên bang Nga ước tính, tính đến tháng 3 năm nay, khoảng 50.000 cá nhân và doanh nghiệp đang đào coin trong nước, nhưng chỉ 1.489 đơn vị đăng ký chính thức. Mức tiêu thụ điện cũng là gánh nặng: để giải quyết thiếu điện, từ tháng 1 năm ngoái chính phủ đã cấm đào coin ở 10 vùng, gồm Dagestan và Chechnya, cho tới năm 2031.",
          "Theo công ty dữ liệu đào coin Hashrate Index, đến cuối quý 3 năm nay, Nga chiếm 18,1% hashrate Bitcoin toàn cầu, đứng thứ hai sau Mỹ (35,6%) và cao hơn Trung Quốc (11,7%)."
        ]
      }
    ],
    "tags": ["Bitcoin", "Nga", "Khai thác"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1184550" }
  },
  {
    "slug": "glassnode-phi-giao-dich-bitcoin-thap-nhat-7-nam-dia-chi-hoat-dong-thap-nhat-tu-2020",
    "image": "/thumbs/glassnode-phi-giao-dich-bitcoin-thap-nhat-7-nam-dia-chi-hoat-dong-thap-nhat-tu-2020.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "Glassnode: Bitcoin tăng khoảng 6% tuần qua nhưng thu nhập phí của thợ đào thấp nhất khoảng 7 năm, địa chỉ hoạt động thấp nhất từ 2020",
    "excerpt": "Lực mua trên thị trường giao ngay và phái sinh mạnh lên, nhưng nhu cầu giao dịch thực trên mạng lưới chưa hồi phục rõ.",
    "summary": ["Theo báo cáo tuần của Glassnode, Bitcoin tăng khoảng 6% tuần qua nhưng thu nhập từ phí giao dịch của thợ đào xuống mức thấp nhất khoảng 7 năm.", "Số địa chỉ hoạt động trên mạng Bitcoin giảm về mức thấp nhất kể từ năm 2020, khi Glassnode bắt đầu thu thập dữ liệu này.", "Glassnode cho rằng lực mua trên thị trường giao ngay và phái sinh đã mạnh lên, nhưng nhu cầu giao dịch thực trên mạng lưới chưa hồi phục rõ rệt."],
    "body": [
      {
        "p": [
          "Bitcoin bật tăng quanh kỳ nghỉ Giáng sinh, nhưng phí giao dịch trên mạng lưới và số địa chỉ hoạt động lại rơi về mức thấp nhất trong nhiều năm.",
          "Trong báo cáo thị trường hằng tuần, công ty dữ liệu on-chain Glassnode cho biết Bitcoin tăng khoảng 6% tuần qua, trong khi thu nhập thợ đào nhận được từ phí giao dịch xuống mức thấp nhất khoảng 7 năm. Bitcoin có lúc vượt 50.000 USD hôm 25/12, hiện giao dịch quanh 49.000 USD.",
          "Số địa chỉ hoạt động trên mạng Bitcoin cũng giảm về mức thấp nhất kể từ năm 2020, thời điểm Glassnode bắt đầu tổng hợp dữ liệu này. Theo Glassnode, lực mua trên cả thị trường giao ngay lẫn phái sinh đã mạnh lên trong nhịp hồi vừa qua, nhưng nhu cầu giao dịch thực trên mạng lưới chưa phục hồi rõ rệt.",
          "Trên thị trường giao ngay, dòng tiền mua chủ động chấp nhận giá chào bán đã xuất hiện; trên thị trường hợp đồng tương lai không kỳ hạn, dòng lệnh của bên khớp giá thị trường (taker) cũng chuyển sang mua ròng từ ngày 22/12. Tuy nhiên, nhu cầu mua tăng trên sàn chưa chuyển thành hoạt động on-chain nhiều hơn. Thu nhập của thợ đào gồm phần thưởng khối mới và phí giao dịch, nhưng dù giá hồi phục, thu nhập từ phí lại giảm.",
          "Theo một phân tích về báo cáo này, nếu phí giao dịch và số địa chỉ hoạt động cùng tăng sau kỳ nghỉ Giáng sinh, đó có thể là bằng chứng cho thấy nhu cầu Bitcoin đang hồi phục lan rộng ra toàn mạng lưới chứ không chỉ trên sàn. Tuy vậy, hiện vẫn khó đánh giá tình trạng hoạt động on-chain trầm lắng sẽ kéo dài bao lâu."
        ]
      }
    ],
    "tags": ["Bitcoin", "Glassnode", "Phí giao dịch"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127562" }
  },
  {
    "slug": "peter-schiff-strategy-mua-lai-strc-co-the-mat-37-bitcoin-moi-co-phieu",
    "image": "/thumbs/peter-schiff-strategy-mua-lai-strc-co-the-mat-37-bitcoin-moi-co-phieu.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "Peter Schiff: Việc Strategy mua lại STRC có thể khiến cổ đông mất khoảng 37% lượng Bitcoin trên mỗi cổ phiếu",
    "excerpt": "Schiff khẳng định cổ đông MSTR sẽ mất khoảng 37% lượng Bitcoin trên mỗi cổ phiếu; tuy vậy, phân tích đi kèm cho rằng dự báo này dựa trên giả định cực đoan.",
    "summary": ["Peter Schiff viết trên X rằng \"quyết định sai lầm\" mua lại STRC sẽ khiến cổ đông MSTR mất khoảng 37% lượng Bitcoin trên mỗi cổ phiếu.", "Ông dự báo nếu xu hướng giảm của quý 4 kéo dài tới tháng 5 năm sau, cổ phiếu MSTR có thể rơi từ khoảng 63 USD xuống dưới 16 USD, còn Bitcoin có thể về quanh 20.000 USD.", "Theo phân tích được trích dẫn, kịch bản 37% đòi hỏi MSTR tiếp tục giảm khoảng 59% và Strategy mua lại toàn bộ khoảng 6,1 tỷ USD STRC còn lại; còn nếu lượng STRC giữ quanh 5 tỷ USD và MSTR trụ ở 63 USD, mức giảm có thể chỉ khoảng 3%."],
    "body": [
      {
        "p": [
          "Peter Schiff, người hoài nghi Bitcoin nổi tiếng và là người ủng hộ đầu tư vàng, cảnh báo chiến lược thu hồi cổ phiếu ưu đãi của Strategy (trước đây là MicroStrategy) có thể gây thiệt hại lớn cho cổ đông hiện hữu.",
          "Tuần trước, Strategy bán 300 triệu USD cổ phiếu phổ thông (MSTR) nhưng không mua thêm Bitcoin. Thay vào đó, công ty dùng 242,6 triệu USD trong số tiền thu được để mua về STRC - cổ phần ưu đãi lãi suất thả nổi với cổ tức 12% mỗi năm.",
          "\"Vì quyết định sai lầm là mua lại STRC, cổ đông MSTR sẽ mất khoảng 37% lượng Bitcoin trên mỗi cổ phiếu\", Schiff viết trên X. Ông dự báo nếu đà giảm của quý 4 năm nay kéo dài đến tháng 5 năm sau, giá cổ phiếu MSTR có thể rơi từ khoảng 63 USD hiện nay xuống dưới 16 USD, còn Bitcoin có thể giảm từ 48.600 USD về quanh 20.000 USD. Theo một thống kê, lượng Bitcoin trên mỗi cổ phiếu của Strategy đã giảm 9,6% từ đầu năm.",
          "Strategy hiện nắm 855.000 BTC. Việc tạm dừng mua lần này cũng chấm dứt chuỗi 8 tuần mua liên tiếp, trong đó công ty đã chi khoảng 398 triệu USD để mua 6.480 BTC. Hồi tháng 11, Chủ tịch hội đồng quản trị Michael Saylor nói \"ưu tiên hàng đầu lúc này là hỗ trợ tín dụng số và củng cố STRC\". Saylor từng đặt tiêu chí chỉ bán cổ phiếu phổ thông để mua Bitcoin khi giá MSTR cao hơn ít nhất 1,3 lần giá trị tài sản ròng Bitcoin trên mỗi cổ phiếu, nhưng hiện tỷ lệ này chỉ khoảng 1,03 lần.",
          "Dù vậy, phân tích đi kèm cho rằng dự báo giảm 37% của Schiff dựa trên giả định cực đoan. Để kịch bản đó thành hiện thực, MSTR phải tiếp tục giảm khoảng 59% với tốc độ như quý 4, và Strategy phải mua lại toàn bộ lượng STRC còn lại có mệnh giá khoảng 6,1 tỷ USD. Ngược lại, nếu lượng STRC đang lưu hành giữ quanh 5 tỷ USD và MSTR trụ được ở 63 USD, lượng Bitcoin trên mỗi cổ phiếu có thể chỉ giảm khoảng 3%."
        ]
      }
    ],
    "tags": ["Bitcoin", "Strategy", "Peter Schiff"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127537" }
  },
  {
    "slug": "metaplanet-chuyen-2810-btc-tu-vi-lanh-lo-them-2-vi-moi",
    "image": "/thumbs/metaplanet-chuyen-2810-btc-tu-vi-lanh-lo-them-2-vi-moi.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "Metaplanet chuyển 2.810 BTC khỏi ví lạnh, lộ thêm 2 ví mới thuộc sở hữu công ty",
    "excerpt": "Khoản chuyển trị giá khoảng 136,5 triệu USD; hiện chưa rõ mục đích cụ thể và liệu đây có phải đợt mua mới.",
    "summary": ["Theo Onchain Lens, ngày 28/12 Metaplanet chuyển tổng cộng 2.810 BTC, khoảng 136,5 triệu USD, từ ví lạnh.", "Trong đó 790 BTC (38,38 triệu USD) đi vào 2 ví mới được xác định là của Metaplanet; 260 BTC (12,62 triệu USD) trong tổng số có nguồn gốc từ QCP Capital.", "Metaplanet đã ngừng công khai địa chỉ ví Bitcoin từ ngày 1/12; mục đích đợt chuyển và chuyện có mua thêm hay không vẫn còn bỏ ngỏ."],
    "body": [
      {
        "p": [
          "Metaplanet, công ty Nhật Bản tích trữ Bitcoin, vừa di chuyển một lượng lớn Bitcoin, đồng thời giới quan sát xác định thêm 2 địa chỉ ví thuộc sở hữu của công ty.",
          "Theo công ty dữ liệu on-chain Onchain Lens, ngày 28/12 Metaplanet đã chuyển tổng cộng 2.810 BTC từ ví lạnh, trị giá khoảng 136,5 triệu USD. Trong số này, 790 BTC (khoảng 38,38 triệu USD) được chuyển vào 2 ví mới được xác định là của Metaplanet.",
          "Cũng theo dữ liệu này, 260 BTC (khoảng 12,62 triệu USD) trong tổng lượng được chuyển có nguồn gốc từ QCP Capital, công ty giao dịch tài sản số.",
          "Từ ngày 1/12, Metaplanet đã ngừng công khai địa chỉ ví Bitcoin của mình. Hiện chưa rõ công ty chuyển số Bitcoin này để làm gì, cũng như có mua thêm hay không."
        ]
      }
    ],
    "tags": ["Bitcoin", "Metaplanet", "Ví lạnh"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127541" }
  },
  {
    "slug": "sec-sua-quy-dinh-von-cong-ty-chung-khoan-tai-san-so-chiet-khau-20-stablecoin-2",
    "image": "/thumbs/sec-sua-quy-dinh-von-cong-ty-chung-khoan-tai-san-so-chiet-khau-20-stablecoin-2.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "SEC đề xuất sửa quy định vốn cho công ty chứng khoán: tài sản số chiết khấu 20%, stablecoin 2%… Bitcoin có thể vào tài khoản chứng khoán thông thường",
    "excerpt": "Nếu được thông qua, công ty chứng khoán có thể cung cấp tài sản số và chứng khoán token hóa mà không cần lập pháp nhân riêng.",
    "summary": ["Ngày 8/12, SEC công bố dự thảo sửa quy tắc an toàn tài chính cho công ty chứng khoán, gồm tiêu chuẩn lưu ký tài sản số và tính vốn tự có; dự thảo lấy ý kiến 60 ngày.", "Dự thảo đề xuất mức chiết khấu (haircut) 20% cho tài sản số đủ điều kiện, 2% cho stablecoin thanh toán tuân thủ Đạo luật GENIUS, và 15% cho cổ phiếu token hóa do chính doanh nghiệp phát hành.", "Giới trong ngành dự báo mô hình giao dịch Bitcoin, cổ phiếu token hóa và cổ phiếu niêm yết trong cùng một tài khoản chứng khoán có thể lan rộng, kéo theo cạnh tranh giữa Phố Wall và các sàn tài sản số."],
    "body": [
      {
        "p": [
          "SEC, cơ quan giám sát thị trường vốn Mỹ, đang thúc đẩy sửa quy định về lưu ký tài sản số và vốn tự có của công ty chứng khoán. Theo dự báo, cách giao dịch Bitcoin, cổ phiếu token hóa và cổ phiếu niêm yết truyền thống trong cùng một tài khoản chứng khoán thông thường có thể sẽ lan rộng, và cạnh tranh trực tiếp giữa các công ty chứng khoán Phố Wall với sàn tài sản số cũng có thể nóng lên.",
          "Ngày 8/12, SEC công bố dự thảo sửa đổi quy tắc an toàn tài chính, trong đó có tiêu chuẩn lưu ký tài sản số và cách tính vốn tự có của công ty chứng khoán. Dự thảo sẽ trải qua 60 ngày lấy ý kiến. Nếu được thông qua, các công ty chứng khoán hiện hữu có thể cung cấp tài sản số và chứng khoán token hóa cùng các sản phẩm đầu tư truyền thống mà không cần thành lập pháp nhân riêng.",
          "\"Có hàng triệu khách hàng muốn đầu tư vào tài sản số mà không phải tự dùng ví tài sản số\", Aaron Kaplan, đồng sáng lập kiêm đồng CEO công ty hạ tầng tài sản số Prometheum, nói. Tuy vậy, công ty chứng khoán muốn tự lưu ký tài sản số phải có hệ thống bảo vệ khóa riêng, đối chiếu lịch sử giao dịch trên blockchain và báo cáo cho cơ quan quản lý. Edward Nasty, phó chủ tịch cấp cao phụ trách pháp lý của Alpaca, cho biết tài sản số không được xếp là chứng khoán vẫn nằm ngoài phạm vi bảo vệ của Tập đoàn Bảo vệ Nhà đầu tư Chứng khoán Mỹ (SIPC).",
          "Một điểm cốt lõi của dự thảo là mức chiết khấu giá trị (haircut) mà công ty chứng khoán phải trừ khỏi tài sản số nắm giữ khi tính vốn tự có. SEC đề xuất áp mức 20% cho tài sản số đủ điều kiện, ngang với hàng hóa giao ngay có thanh khoản cao, và 2% cho stablecoin thanh toán tuân thủ Đạo luật GENIUS. Như vậy, với tài sản trị giá 1 triệu USD, tài sản số đủ điều kiện thông thường bị trừ 200.000 USD, còn stablecoin đủ điều kiện chỉ bị trừ 20.000 USD. Cổ phiếu token hóa do chính doanh nghiệp chủ động phát hành chịu mức 15% như cổ phiếu niêm yết, còn loại do bên thứ ba phát hành sẽ được đánh giá riêng theo thanh khoản và rủi ro đối tác. \"Tiêu chuẩn vốn theo quy định phải phản ánh rủi ro kinh tế, chứ không phải độ mới lạ của công nghệ\", Chủ tịch SEC Paul Atkins nhấn mạnh.",
          "Olivia Vanderwoude, phụ trách mảng token hóa của Ava Labs, dự báo mô hình công ty chứng khoán truyền thống giữ quan hệ khách hàng còn blockchain đảm nhận thanh toán giao dịch sẽ lan rộng. Dù vậy, thanh khoản phân tán giữa các sàn và mạng blockchain cùng khó khăn khi chuyển tài sản vẫn là bài toán phải giải. \"Dự thảo lần này mở ra kênh phân phối mới, nhưng khối lượng giao dịch thực tế sẽ phụ thuộc vào việc hệ thống thanh toán, thanh khoản và khả năng tương tác phát triển nhanh đến đâu\", bà nói."
        ]
      }
    ],
    "tags": ["SEC", "Token hóa", "Stablecoin"],
    "coins": [],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1184430" }
  },
  {
    "slug": "strategy-khong-mua-bitcoin-tuan-qua-mua-lai-243-trieu-usd-co-phieu-uu-dai-strc",
    "image": "/thumbs/strategy-khong-mua-bitcoin-tuan-qua-mua-lai-243-trieu-usd-co-phieu-uu-dai-strc.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "Strategy không mua Bitcoin tuần qua, chi khoảng 243 triệu USD mua về cổ phiếu STRC",
    "excerpt": "Lượng nắm giữ đứng ở 855.000 BTC; tài sản bằng USD của công ty đạt khoảng 4,78 tỷ USD.",
    "summary": ["Theo hồ sơ 8-K nộp SEC ngày 28/12, Strategy không mua cũng không bán Bitcoin từ 21 đến 27/12, giữ nguyên 855.000 BTC với giá mua bình quân 75.340 USD.", "Công ty bán 4.870.765 cổ phiếu phổ thông qua chương trình ATM thu về 300 triệu USD, dùng 242,6 triệu USD mua lại 2.477.886 cổ phiếu ưu đãi lãi suất thả nổi STRC.", "Dự trữ USD đạt 3,64 tỷ USD và tiền mặt USD 1,14 tỷ USD, tổng cộng 4,78 tỷ USD."],
    "body": [
      {
        "p": [
          "Strategy (MSTR), công ty niêm yết nắm nhiều Bitcoin nhất thế giới, tuần qua không mua thêm Bitcoin mà chi khoảng 243 triệu USD mua về STRC, loại cổ phiếu ưu đãi không kỳ hạn có lãi suất thả nổi. Tài sản bằng USD của công ty đạt khoảng 4,8 tỷ USD.",
          "Theo báo cáo 8-K nộp lên SEC ngày 28/12, từ 21 đến 27/12 Strategy không mua và cũng không bán Bitcoin. Lượng nắm giữ tính đến 27/12 giữ ở mức 855.000 BTC, tổng chi phí mua lũy kế 64,42 tỷ USD (gồm phí và chi phí), giá bình quân 75.340 USD mỗi đồng.",
          "Trong tuần, công ty bán 4.870.765 cổ phiếu phổ thông qua chương trình phát hành theo giá thị trường (ATM), thu về 300 triệu USD sau phí. Trong đó 242,6 triệu USD được dùng để mua lại 2.477.886 cổ phiếu STRC, còn 57,4 triệu USD đưa vào tiền mặt USD. Công ty không mua lại các loại cổ phiếu ưu đãi khác như STRF, STRK, STRD hay cổ phiếu phổ thông, và cũng không phát hành cổ phiếu ưu đãi mới. Chương trình mua lại chứng khoán tín dụng số còn có thể dùng thêm 722,5 triệu USD cho cổ phiếu ưu đãi, còn chương trình mua lại cổ phiếu phổ thông vẫn còn hạn mức 1 tỷ USD.",
          "Strategy đã dùng 13,6 triệu USD từ quỹ dự trữ USD để trả cổ tức cổ phiếu ưu đãi trong tuần. Tính đến 27/12, dự trữ USD (dùng trả cổ tức ưu đãi và lãi nợ) là 3,64 tỷ USD, tiền mặt USD (có thể dùng mua thêm Bitcoin, bổ sung dự trữ hay quản lý vốn) là 1,14 tỷ USD, tổng cộng 4,78 tỷ USD.",
          "Trên tài khoản X chính thức, Strategy cho biết các giao dịch này giúp dự trữ ròng (trước khi trả cổ tức ưu đãi) tăng 305 triệu USD, và lượng Bitcoin ròng trên mỗi cổ phiếu tăng 77 satoshi, tính theo giá bình quân gia quyền theo khối lượng (VWAP) của Bitcoin trong phiên là 46.969 USD."
        ]
      }
    ],
    "tags": ["Bitcoin", "Strategy", "STRC"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1184307" }
  },
  {
    "slug": "xrp-giam-5-xuong-0-763-usd-ca-voi-nap-binance-giam-73",
    "image": "/thumbs/xrp-giam-5-xuong-0-763-usd-ca-voi-nap-binance-giam-73.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "XRP giảm hơn 5% xuống 0,763 USD sau tin Mỹ không kích Cuba, số lần cá voi nạp lên Binance giảm 73% trong tháng",
    "excerpt": "Nhà phân tích Arab Chain của CryptoQuant cho rằng hoạt động nạp sàn chậm lại có thể làm giảm áp lực bán tiềm tàng.",
    "summary": ["Theo CoinMarketCap, ngày 28/12 XRP giảm 5,09% xuống 0,7630 USD, trong khi khối lượng giao dịch 24 giờ tăng 66,01% lên 1,07 tỷ USD.", "Theo dữ liệu CryptoQuant, số lần cá voi XRP nạp lên Binance giảm từ 48.953 ngày 5/12 xuống 13.124 ngày 25/12, tức khoảng 73%.", "Nhà phân tích Arab Chain cho rằng điều đó có thể làm giảm áp lực bán; theo phân tích kỹ thuật được dẫn lại, nếu thủng hỗ trợ, XRP có thể lùi về 0,71 USD."],
    "body": [
      {
        "p": [
          "XRP giảm hơn 5%, xuống vùng 0,76 USD khi căng thẳng địa chính trị tăng sau đợt không kích của Mỹ vào Cuba. Khối lượng giao dịch tăng 66%, trong khi số lần cá voi nạp XRP lên sàn giảm 73% kể từ đầu tháng.",
          "Theo CoinMarketCap, ngày 28/12 XRP giao dịch ở 0,7630 USD, giảm 5,09% so với hôm trước. Hôm 27/12, XRP có lúc lên gần 0,808 USD rồi quay đầu giảm, mất mốc 0,80 USD; đến rạng sáng 28/12, giá rơi xuống vùng 0,77 USD. Vốn hóa giảm 5,1% còn 48,64 tỷ USD, đứng thứ 6 thị trường tài sản số, còn khối lượng giao dịch 24 giờ tăng 66,01% lên 1,07 tỷ USD.",
          "Theo dữ liệu CryptoQuant, số lần cá voi XRP nạp lên Binance giảm từ 48.953 lần ngày 5/12 xuống 13.124 lần ngày 25/12, tức khoảng 73%. Nhà phân tích Arab Chain của CryptoQuant cho rằng, khi so với các đợt cá voi nạp sàn tăng vọt hồi tháng 8 và tháng 10, mức giảm lần này phản ánh thay đổi đáng kể trong hành vi của nhóm nắm giữ lớn. \"Hoạt động chuyển lên sàn của những người nắm giữ XRP lớn đang chậm lại\", ông viết. \"Việc họ nạp ít đi có thể làm giảm áp lực bán tiềm tàng.\" Tuy vậy, theo một số phân tích, để chuyển sang xu hướng tăng thực sự, lực mua từ cả nhà đầu tư cá nhân lẫn cá voi cần hồi phục.",
          "Tin Mỹ không kích Cuba làm tâm lý với tài sản rủi ro chùng xuống, Bitcoin có lúc lùi về vùng 47.000 USD và XRP cũng giảm theo. Trên biểu đồ 4 giờ, XRP đã lùi về đường xu hướng dưới của mô hình tam giác tăng, còn MACD đi vào vùng âm. Theo phân tích kỹ thuật được dẫn lại, nếu nến 4 giờ đóng cửa dưới hỗ trợ, kịch bản tăng sẽ bị vô hiệu và XRP có thể giảm thêm về 0,71 USD; ngược lại, để mô hình tăng thành hiện thực, giá cần đóng cửa vượt kháng cự 0,82 USD.",
          "Theo CoinGlass, khối lượng hợp đồng mở (OI) của XRP tăng từ giữa tháng và đạt 1,98 tỷ XRP, cao nhất trong tháng, nhưng tỷ lệ OI trên vốn hóa chỉ 2,98%, cho thấy đòn bẩy chưa tập trung quá mức. Funding rate khung 4 giờ vẫn dương, nghĩa là bên mua đang trả phí cho bên bán và kỳ vọng tăng vẫn chiếm ưu thế trên thị trường phái sinh."
        ]
      }
    ],
    "tags": ["XRP", "CryptoQuant", "Cá voi"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1184345" }
  },
  {
    "slug": "trump-goi-fed-la-ke-thu-nguy-hiem-nhat-cua-my-giuc-ha-lai-suat",
    "image": "/thumbs/trump-goi-fed-la-ke-thu-nguy-hiem-nhat-cua-my-giuc-ha-lai-suat.jpg",
    "locale": "vi",
    "date": "2026-12-29",
    "kind": "news",
    "title": "Trump gọi Fed là \"kẻ thù lớn nhất và nguy hiểm nhất\" của Mỹ, tiếp tục đòi hạ lãi suất",
    "excerpt": "Lần thứ hai trong chưa đầy một tuần ông công khai chỉ trích Fed; trong khi đó biểu đồ dot plot dự báo ít nhất hai lần tăng lãi suất nữa vào năm sau.",
    "summary": ["Ngày 28/12, Tổng thống Donald Trump viết trên Truth Social rằng Cục Dự trữ Liên bang là \"kẻ thù lớn nhất và nguy hiểm nhất\" của Mỹ, và kêu gọi hạ lãi suất.", "Ông so sánh mức trần lãi suất 4,25% của Mỹ với lãi suất bằng 0 ở Thụy Sĩ và gần 0 ở một số nước khác, cho rằng Mỹ phải được hưởng lãi suất thấp nhất thế giới.", "Fed vẫn để ngỏ khả năng thắt chặt: dot plot sau đợt tăng 0,25 điểm phần trăm tháng này dự báo ít nhất hai lần tăng cùng biên độ vào năm sau."],
    "body": [
      {
        "p": [
          "Tổng thống Mỹ Donald Trump chỉ đích danh Cục Dự trữ Liên bang (Fed) là kẻ thù lớn nhất của Mỹ, nguy hiểm hơn cả Trung Quốc và Nga, và một lần nữa giục hạ lãi suất cơ bản. Ông cho rằng khi nợ công Mỹ tiến sát mức kỷ lục 41.000 tỷ USD, chi phí lãi vay do lãi suất cao đã vượt cả ngân sách quốc phòng.",
          "Ngày 28/12, trên mạng xã hội Truth Social, ông Trump gọi Fed là \"kẻ thù lớn nhất và nguy hiểm nhất\" của Mỹ. Chỉ trích chính sách tiền tệ diều hâu của Fed, ông so sánh mức trần lãi suất cơ bản 4,25% hiện nay của Mỹ với lãi suất của những nước mà ông cho là có tín nhiệm thấp hơn Mỹ.",
          "\"Thụy Sĩ có lãi suất bằng 0 chỉ vì chúng ta mua rất nhiều hàng của họ, và các nước khác cũng gần mức 0\", ông viết. \"Mỹ phải xem xét lại nghiêm túc cơ cấu chi phí trong tương lai.\" Ông cho rằng các nước duy trì được lãi suất thấp hơn Mỹ là nhờ hỗ trợ kinh tế từ Mỹ: \"Vì hầu như mọi nước trả lãi suất thấp hơn chúng ta đều đang nhận trợ cấp đáng kể từ Mỹ, chúng ta phải trả mức lãi suất thấp nhất thế giới.\"",
          "\"Nếu Fed phá hủy tài sản của chúng ta và khiến cỗ máy kinh tế vĩ đại mà chúng ta xây dựng trong hai năm qua không vận hành được, những điều rất tồi tệ sẽ xảy ra rất nhanh\", ông cảnh báo. Ông cũng khẳng định chi phí lãi nợ của chính phủ liên bang đã lên mức cao kỷ lục, vượt toàn bộ ngân sách quốc phòng và trở thành khoản chi lớn nhất của Mỹ. Đây là lần thứ hai trong chưa đầy một tuần ông công khai chỉ trích Fed; hôm 23/12, ông cũng nói Fed và những \"đợt tăng lãi suất vô lý\" là vấn đề lớn với Mỹ hơn cả Trung Quốc.",
          "Dù vậy, Fed vẫn để ngỏ khả năng thắt chặt thêm. Sau đợt nâng lãi suất thêm 0,25 điểm phần trăm trong tháng này, biểu đồ dot plot của Fed dự báo năm sau sẽ có ít nhất hai lần tăng cùng biên độ, và một số chủ tịch Fed khu vực cũng nêu nhu cầu tăng tiếp. Chủ tịch Fed Kevin Warsh nhận định kinh tế Mỹ vẫn tăng trưởng vững sau đợt tăng lãi suất nhưng lạm phát còn cao. \"Ủy ban Thị trường Mở Liên bang (FOMC) sẽ đạt được ổn định giá cả\", ông nói, nhấn mạnh lạm phát là một trong những gánh nặng mang tính lũy thoái và bất công nhất với người Mỹ."
        ]
      }
    ],
    "tags": ["Fed", "Donald Trump", "Lãi suất"],
    "coins": [],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1184310" }
  },
  {
    "slug": "trump-tuyen-bo-khong-kich-cuba-bitcoin-duoi-48500-usd-rui-ro-leo-thang",
    "image": "/thumbs/trump-tuyen-bo-khong-kich-cuba-bitcoin-duoi-48500-usd-rui-ro-leo-thang.jpg",
    "locale": "vi",
    "date": "2026-12-28",
    "kind": "news",
    "title": "Trump tuyên bố không kích chính xác cảng Havana của Cuba… Bitcoin đi ngang dưới 48.500 USD, thị trường lo rủi ro leo thang",
    "excerpt": "Thị trường chưa định giá lại mạnh ngay sau thông báo, nhưng nếu xung đột lan rộng khắp Caribe, áp lực bán với tài sản rủi ro có thể tăng.",
    "summary": ["Ngày 28/12, Tổng thống Mỹ Donald Trump viết trên Truth Social rằng quân đội Mỹ và Bộ Tư lệnh Miền Nam (SOUTHCOM) đã tấn công chính xác các cơ sở quân sự và xưởng đóng tàu hải quân ở cảng Havana, Cuba.", "Bitcoin xuống dưới 48.500 USD trong phiên châu Á và đi ngang, chủ yếu do tâm lý đầu tư yếu đi vì Mỹ siết xuất khẩu chip tiên tiến sang Trung Quốc; thị trường chưa định giá lại mạnh ngay sau thông báo không kích.", "Giới quan sát cho rằng nếu xung đột kéo dài hoặc lan sang nước khác, nhà đầu tư có thể bán trước các tài sản biến động mạnh như Bitcoin và cổ phiếu công nghệ."],
    "body": [
      {
        "p": [
          "Thông báo của Tổng thống Mỹ Donald Trump về đòn tấn công chính xác vào Cuba đã thêm một biến số địa chính trị mới cho thị trường tài chính toàn cầu. Theo các phân tích, nếu xung đột quân sự lan rộng khắp vùng Caribe, áp lực bán với Bitcoin, altcoin và những tài sản nhiều rủi ro khác có thể tăng lên, và chứng khoán toàn cầu cũng có thể chịu biến động.",
          "Ngày 28/12, ông Trump viết trên mạng xã hội Truth Social: \"Quân đội Mỹ và Bộ Tư lệnh Miền Nam Hoa Kỳ (SOUTHCOM) đã tấn công chính xác các cơ sở quân sự và xưởng đóng tàu hải quân tại cảng Havana của Cuba\", đồng thời khẳng định đã loại bỏ toàn bộ chương trình drone và tên lửa tấn công của Cuba. Bộ trưởng Quốc phòng Mỹ Pete Hegseth cũng cho biết trên X rằng cuộc không kích đã phá hủy các drone tấn công trên không và trên biển.",
          "Trên thị trường, một số ý kiến cho rằng nếu xung đột kéo dài hoặc lan sang các nước lân cận, nhà đầu tư có thể đổ về tiền mặt và tài sản an toàn, bán trước các tài sản biến động mạnh như Bitcoin và cổ phiếu công nghệ.",
          "Trong phiên châu Á cùng ngày, Bitcoin xuống dưới 48.500 USD và tiếp tục đi ngang. Nguyên nhân chính được chỉ ra là tâm lý đầu tư suy yếu sau khi Mỹ siết chặt kiểm soát xuất khẩu chip bán dẫn tiên tiến sang Trung Quốc. Ethereum cũng giảm 0,10%, xuống 1.546,24 USD. Tuy nhiên, thị trường chưa cho thấy đợt định giá lại đột ngột nào ngay sau thông báo không kích.",
          "Ngành tài sản số cũng đang theo dõi dòng tiền tổ chức. Ngày 24/12, các quỹ ETF Bitcoin spot giao dịch tại Mỹ ghi nhận dòng vốn ròng 281,71 triệu USD và có dấu hiệu hồi phục, nhưng từ 1 đến 24/12 vẫn bị rút ròng lũy kế khoảng 1,7 tỷ USD. Có lo ngại rằng khi nhu cầu từ tổ chức chưa hồi phục hoàn toàn mà lại thêm cú sốc địa chính trị, khả năng giữ giá có thể yếu đi.",
          "Tác động lên giá dầu được dự báo hạn chế: theo S&P Global, lượng dầu thô Cuba nhập khẩu năm 2025 trung bình khoảng 1,2 triệu thùng mỗi tháng, và Cuba là nước nhập khẩu chứ không phải xuất khẩu dầu lớn. Tổng thống Cuba Miguel Díaz-Canel tuyên bố: \"Chúng tôi không muốn chiến tranh nhưng cũng không sợ chiến tranh. Chúng tôi sẽ bảo vệ chủ quyền đến cùng.\" Cộng đồng Caribe (CARICOM) bày tỏ sẵn sàng làm trung gian giữa hai nước."
        ]
      }
    ],
    "tags": ["Bitcoin", "Cuba", "Địa chính trị"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1184214" }
  },
  {
    "slug": "rlusd-ethereum-chiem-77-4-nguon-cung-xrp-ledger-giam-con-22",
    "image": "/thumbs/rlusd-ethereum-chiem-77-4-nguon-cung-xrp-ledger-giam-con-22.jpg",
    "locale": "vi",
    "date": "2026-12-28",
    "kind": "news",
    "title": "Ethereum nắm 77,4% nguồn cung RLUSD của Ripple, tỷ trọng trên XRP Ledger giảm còn 22% trong 30 ngày",
    "excerpt": "Lượng RLUSD trên Ethereum tăng 405,5 triệu trong 30 ngày, còn trên XRPL giảm 55,4 triệu; tuy vậy theo bài phân tích, điều này không có nghĩa là người nắm giữ chuyển tiền giữa hai chuỗi.",
    "summary": ["Theo DefiLlama, lượng RLUSD lưu hành trên Ethereum tăng 405,5 triệu trong 30 ngày qua, vượt mức tăng ròng 353,3 triệu của toàn bộ 6 mạng lưới.", "Lượng RLUSD trên XRP Ledger giảm 55,4 triệu, tương đương khoảng 96% mức giảm của toàn thị trường stablecoin trên XRPL; tỷ trọng XRPL giảm từ 26,7% xuống 22%, còn Ethereum tăng từ 72,7% lên khoảng 77,4%.", "Bài phân tích gốc lưu ý việc hai con số đi ngược chiều không có nghĩa là người nắm giữ đang chuyển RLUSD từ chuỗi này sang chuỗi khác."],
    "body": [
      {
        "p": [
          "RLUSD, stablecoin neo theo USD của Ripple, đang tăng nhanh lượng lưu hành trên mạng Ethereum, trong khi trên blockchain riêng của công ty là XRP Ledger (XRPL) lại giảm.",
          "Theo số liệu DefiLlama, lượng RLUSD trên Ethereum tăng 405,5 triệu đơn vị trong 30 ngày gần nhất, vượt mức tăng ròng nguồn cung 353,3 triệu của cả 6 mạng lưới cộng lại trong cùng kỳ. Ethereum vượt tổng mức tăng là vì lượng lưu hành trên XRPL giảm: trong 30 ngày, RLUSD trên XRPL giảm 55,4 triệu, tương đương khoảng 96% mức sụt của toàn thị trường stablecoin trên XRPL.",
          "Hiện Ethereum chiếm khoảng 77,4% trong tổng lượng lưu hành 3,154 tỷ RLUSD, tăng từ 72,7% một tháng trước, còn tỷ trọng của XRPL giảm từ 26,7% xuống 22%. Ngoài Ethereum, mạng Base tăng thêm 3,17 triệu lên 19,58 triệu RLUSD, còn OP Mainnet, Ink và Unichain gần như không đổi.",
          "Toàn thị trường stablecoin trên XRPL cũng thu hẹp: quy mô giảm 6,9% trong 30 ngày, còn 779,21 triệu USD, trong đó RLUSD đóng góp mức giảm 55,5 triệu USD. Giá trị RLUSD trên XRPL xuống 692,71 triệu USD, dù tỷ trọng của RLUSD trong thị trường stablecoin XRPL chỉ giảm nhẹ từ 89,4% xuống 88,9%.",
          "Theo nhận định của bài phân tích gốc, việc lượng lưu hành trên Ethereum tăng và trên XRPL giảm cùng lúc không có nghĩa là người nắm giữ RLUSD đang chuyển tiền từ blockchain này sang blockchain khác. Ngày 30/11, khoảng 139,19 triệu RLUSD trên XRPL đã được trả về đơn vị phát hành rồi phân phối lại đúng quy mô đó vào hôm sau, và theo bài phân tích, đây là ví dụ minh họa rằng chỉ dựa vào thay đổi nguồn cung ròng để đánh giá nhu cầu là có giới hạn."
        ]
      }
    ],
    "tags": ["XRP", "RLUSD", "Stablecoin"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127495" }
  },
  {
    "slug": "darkfost-lo-thuc-hien-luy-ke-thi-truong-gau-bitcoin-292-ty-usd-ky-luc",
    "image": "/thumbs/darkfost-lo-thuc-hien-luy-ke-thi-truong-gau-bitcoin-292-ty-usd-ky-luc.jpg",
    "locale": "vi",
    "date": "2026-12-28",
    "kind": "news",
    "title": "Darkfost: Lỗ thực hiện lũy kế của đợt thị trường gấu Bitcoin lần này đạt 292 tỷ USD, cao nhất lịch sử",
    "excerpt": "Vượt mức kỷ lục cũ 211 tỷ USD năm 2023, dù vốn hóa Bitcoin đã tăng 746% và việc chuyển ví quy mô lớn cũng làm con số phình ra.",
    "summary": ["Nhà phân tích Darkfost cho biết trên X rằng tính đến ngày 5/12, đáy của đợt giảm lần này, lỗ thực hiện lũy kế ghi nhận trên chuỗi đã lên tới 292 tỷ USD.", "Con số vượt kỷ lục cũ 211 tỷ USD của thị trường gấu năm 2023, nhưng ông lưu ý vốn hóa Bitcoin đã tăng 746% trong giai đoạn đó.", "Việc chuyển ví quy mô lớn để tăng bảo mật cũng làm số lỗ phình ra; dù vậy, tính bằng USD, đây vẫn là đợt bán tháo lớn nhất lịch sử Bitcoin, theo Darkfost."],
    "body": [
      {
        "p": [
          "Tổng lỗ thực hiện lũy kế ghi nhận trên chuỗi trong đợt thị trường gấu Bitcoin lần này đã lập kỷ lục mới.",
          "Ngày 28/12, nhà phân tích Darkfost cho biết trên X rằng tính đến ngày 5/12, khi Bitcoin chạm đáy của đợt giảm này, lỗ thực hiện lũy kế đã lên tới 292 tỷ USD, vượt mức cao nhất trước đó là 211 tỷ USD ghi nhận trong thị trường gấu năm 2023.",
          "Tuy vậy, ông cho rằng cần tính đến việc vốn hóa Bitcoin đã tăng 746% trong khoảng thời gian đó. Darkfost cũng chỉ ra việc chuyển ví quy mô lớn nhằm tăng cường bảo mật là một yếu tố làm con số lỗ thực hiện phình to, vì ngay cả khi không có giao dịch bán thực sự, việc Bitcoin chuyển sang ví khác vẫn có thể được phản ánh thành lỗ trên các chỉ số on-chain.",
          "\"Dù có những yếu tố đó, tính theo USD, đợt thị trường gấu lần này vẫn ghi nhận giai đoạn bán tháo lớn nhất trong lịch sử Bitcoin\", Darkfost nhận định."
        ]
      }
    ],
    "tags": ["Bitcoin", "Darkfost", "Lỗ thực hiện"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127499" }
  },
  {
    "slug": "mt-gox-chuyen-34358-btc-sau-6-thang-1-66-ty-usd",
    "image": "/thumbs/mt-gox-chuyen-34358-btc-sau-6-thang-1-66-ty-usd.jpg",
    "locale": "vi",
    "date": "2026-12-28",
    "kind": "news",
    "title": "Mt. Gox chuyển 34.358 BTC trị giá khoảng 1,66 tỷ USD ra ngoài sau khoảng 6 tháng im ắng",
    "excerpt": "Mục đích cụ thể của đợt chuyển và việc có liên quan đến trả nợ chủ nợ hay không vẫn chưa được xác nhận; hạn trả nợ đã được lùi tới 31/10/2027.",
    "summary": ["Theo nền tảng phân tích dữ liệu chuỗi khối Lookonchain, sàn Mt. Gox đã phá sản vừa chuyển tổng cộng 34.358 BTC, trị giá khoảng 1,66 tỷ USD, trong vòng một giờ.", "Đây là đợt chuyển Bitcoin quy mô lớn đầu tiên của Mt. Gox sau khoảng 6 tháng.", "Các đợt di chuyển tài sản của Mt. Gox thường gắn với quy trình trả nợ chủ nợ dưới sự giám sát của tòa án, nhưng mục đích lần này chưa được xác nhận."],
    "body": [
      {
        "p": [
          "Mt. Gox, sàn giao dịch tài sản số đã phá sản, vừa chuyển một lượng lớn Bitcoin ra bên ngoài sau khoảng 6 tháng.",
          "Theo nền tảng phân tích dữ liệu chuỗi khối Lookonchain, ngày 28/12 Mt. Gox đã di chuyển tổng cộng 34.358 BTC trong vòng một giờ, trị giá khoảng 1,66 tỷ USD.",
          "Việc di chuyển tài sản của Mt. Gox thường liên quan đến quy trình hoàn trả cho chủ nợ được tiến hành dưới sự giám sát của tòa án. Hạn chót trả nợ cho chủ nợ hiện đã được gia hạn đến ngày 31/10/2027.",
          "Tuy nhiên, mục đích cụ thể của đợt chuyển tiền lần này và việc có phải để trả nợ chủ nợ hay không vẫn chưa được xác nhận."
        ]
      }
    ],
    "tags": ["Bitcoin", "Mt. Gox", "Lookonchain"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127469" }
  },
  {
    "slug": "haseeb-qureshi-dragonfly-thua-nhan-du-bao-bitcoin-150000-usd-sai",
    "image": "/thumbs/haseeb-qureshi-dragonfly-thua-nhan-du-bao-bitcoin-150000-usd-sai.jpg",
    "locale": "vi",
    "date": "2026-12-28",
    "kind": "news",
    "title": "Haseeb Qureshi của Dragonfly tự chấm dự báo 2026: đúng 21/32 nhưng sai hoàn toàn giá Bitcoin 150.000 USD và thiệt hại do hack",
    "excerpt": "\"Con số này đánh giá quá cao kết quả thực tế\", ông viết; nguồn cung stablecoin giảm khoảng 8% thay vì tăng 60% như dự báo.",
    "summary": ["Ngày 27/12, đối tác điều hành quỹ đầu tư mạo hiểm Dragonfly Haseeb Qureshi viết trên X rằng trong 32 dự báo về thị trường năm nay, 21 đúng, 7 sai và 4 chưa phân định.", "Ông thừa nhận đã đoán sai hoàn toàn hai vấn đề quan trọng nhất là giá Bitcoin và thiệt hại do hack; giá thực tế thấp hơn khoảng 67% so với dự báo Bitcoin vượt 150.000 USD cuối năm.", "Nguồn cung stablecoin giảm khoảng 8% thay vì tăng 60%, nhưng khối lượng thanh toán bằng stablecoin tăng khoảng 50%."],
    "body": [
      {
        "p": [
          "Haseeb Qureshi, đối tác điều hành của quỹ đầu tư mạo hiểm chuyên về tài sản số Dragonfly, nhìn lại các dự báo thị trường năm nay và thừa nhận những dự đoán chính như giá Bitcoin đã sai. Ông đoán khá đúng các thay đổi chi tiết trong ngành nhưng lạc quan quá mức về toàn thị trường.",
          "Trên X ngày 27/12, Qureshi cho biết trong 32 dự báo về năm nay mà ông đưa ra hồi cuối năm ngoái, 21 dự báo đúng, 7 sai và 4 chưa thể phân định. Chỉ tính các mục đã rõ thì tỷ lệ đúng là 75%. Nhưng ông tự nhận xét: \"Con số này đánh giá quá cao kết quả thực tế, vì tôi đã đoán sai hoàn toàn những vấn đề quan trọng nhất là giá Bitcoin và thiệt hại do hack.\"",
          "Cuối năm ngoái, Qureshi dự báo Bitcoin sẽ vượt 150.000 USD vào cuối năm nay. Ngày 25/12, giá Bitcoin là 49.875 USD, thấp hơn dự báo khoảng 67%. Dự báo Đạo luật CLARITY về cấu trúc thị trường tài sản số của Mỹ được ban hành trong năm cũng chưa thành hiện thực.",
          "Với stablecoin, ông dự báo nguồn cung tăng khoảng 60% nhưng thực tế giảm khoảng 8%. Dù vậy, khối lượng thanh toán bằng stablecoin tăng khoảng 50%, và giá trị thanh toán thẻ gắn với stablecoin tăng 200–300%, thấp xa mức dự báo 1.000%. Thị phần USDT của Tether được ông dự báo giảm về khoảng 55% nhưng vẫn ở mức 61%.",
          "Các dự báo về DeFi khá chính xác: giao dịch perpetual dựa trên cổ phiếu, gần như chưa có hồi đầu năm, nay chiếm hơn 20% khối lượng perpetual trên DeFi; thị phần sàn DEX cho perpetual tập trung vào vài nền tảng, và thị trường dự đoán như Polymarket, Kalshi tăng mạnh. Với AI, ông vẫn thận trọng: AI chủ yếu dùng trong phát triển phần mềm và bảo mật, còn thanh toán và thương mại giữa các AI agent chưa đạt quy mô đáng kể.",
          "Theo Qureshi, số vụ hack năm nay tăng lên khoảng gấp ba so với năm ngoái. Trung vị thiệt hại mỗi vụ giảm hơn 50%, nhưng tổng thiệt hại vẫn cao hơn năm trước."
        ]
      }
    ],
    "tags": ["Bitcoin", "Dragonfly", "Haseeb Qureshi"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1184096" }
  },
  {
    "slug": "xrp-gan-10-nam-chua-tru-vung-2-usd-schwab-flare-nhu-cau-thuc",
    "image": "/thumbs/xrp-gan-10-nam-chua-tru-vung-2-usd-schwab-flare-nhu-cau-thuc.jpg",
    "locale": "vi",
    "date": "2026-12-28",
    "kind": "news",
    "title": "XRP gần 10 năm chưa trụ vững trên 2 USD… chuyên gia Charles Schwab và CEO Flare: cần nhu cầu sử dụng thực",
    "excerpt": "Từ lần đầu vượt 2 USD năm 2017, XRP chưa lần nào đóng cửa năm trên mốc này; năm nay giảm khoảng 58%, xuống dưới 0,78 USD.",
    "summary": ["Kể từ lần đầu vượt 2 USD năm 2017, XRP chưa từng có giá đóng cửa năm trên mốc này; năm nay giảm khoảng 58%, xuống dưới 0,78 USD.", "Jim Ferraioli của Charles Schwab cho rằng stablecoin đang thách thức mô hình thanh toán truyền thống của XRP và ông sẽ giữ góc nhìn thận trọng cho tới khi có bằng chứng hướng đi mới của Ripple dẫn tới việc tổ chức áp dụng rộng rãi.", "CEO Flare Network Hugo Philion nói nếu không có cơ chế rộng khiến nguồn cung khan hiếm so với nhu cầu, XRP khó đạt kết quả nhà đầu tư kỳ vọng, và DeFi là phương án thực tế nhất và duy nhất."],
    "body": [
      {
        "p": [
          "Dù liên tiếp có tin tốt như việc bất định pháp lý được tháo gỡ, XRP gần 10 năm vẫn chưa trụ vững trên mốc 2 USD, khiến nhiều ý kiến cho rằng đồng tiền này cần có nhu cầu sử dụng thực chất.",
          "Kể từ lần đầu vượt 2 USD năm 2017, XRP chưa từng có giá đóng cửa năm nào cao hơn mức này. Riêng năm nay, XRP giảm khoảng 58% và đang ở dưới 0,78 USD. Diễn biến này trái ngược với xu hướng dài hạn của Bitcoin, Ethereum hay Dogecoin: Bitcoin đã giảm mạnh từ đỉnh lịch sử khoảng 126.000 USD nhưng vẫn cao gấp hơn hai lần đỉnh 20.000 USD năm 2017, trong khi những ai mua XRP quanh 2 USD thời đó vẫn đang lỗ đáng kể.",
          "Một luồng phân tích trên thị trường cho rằng sự trỗi dậy của stablecoin đã làm yếu sức cạnh tranh của XRP với vai trò phương tiện thanh toán. \"Sự xuất hiện của stablecoin đang thách thức mô hình ứng dụng thanh toán truyền thống của XRP\", Jim Ferraioli, phụ trách nghiên cứu và chiến lược tài sản số tại Trung tâm Nghiên cứu Tài chính của Charles Schwab, nói. \"Ripple đang tái định hướng XRP Ledger theo hướng tập trung vào stablecoin và hợp đồng thông minh.\" Ông nói thêm sẽ duy trì quan điểm thận trọng so với các blockchain cạnh tranh cho tới khi có bằng chứng rằng hướng đi mới này dẫn tới việc các tổ chức áp dụng rộng rãi.",
          "Hugo Philion, CEO Flare Network, cũng nhấn mạnh tầm quan trọng của nhu cầu sử dụng thực. \"XRP có thể lên xuống theo thị trường, hoặc đạt lợi suất tương đối cao nhờ các thông báo mới và việc mở rộng ứng dụng từng bước\", ông nói, \"nhưng nếu không có cơ chế rộng khiến nguồn cung trở nên khan hiếm so với nhu cầu thì khó mang lại kết quả mà nhà đầu tư kỳ vọng.\" Theo ông, \"phương án thực tế nhất và duy nhất cho việc này là DeFi\".",
          "Ripple đã khép lại tranh chấp pháp lý với SEC vào tháng 8 năm ngoái và tháng 10 vừa qua được Văn phòng Kiểm soát Tiền tệ Mỹ (OCC) cấp phê duyệt cuối cùng để lập ngân hàng ủy thác chịu giám sát liên bang. Dù vậy, từ năm 2024 đến nay, XRP ba năm liền không tạo được đà tăng bền vững trên 2 USD. Theo phân tích được dẫn lại, xét diễn biến giá lặp lại trong thời gian dài, vùng trên 2 USD đã trở thành vùng kháng cự nơi bên bán áp đảo bên mua, và để vượt qua ổn định, XRP cần nhu cầu sử dụng thực tăng lên chứ không chỉ việc gỡ bỏ bất định pháp lý."
        ]
      }
    ],
    "tags": ["XRP", "Charles Schwab", "Flare"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127470" }
  },
  {
    "slug": "ban-sua-doi-confidentialtransfer-xrpl-22-tren-35-validator-can-29",
    "image": "/thumbs/ban-sua-doi-confidentialtransfer-xrpl-22-tren-35-validator-can-29.jpg",
    "locale": "vi",
    "date": "2026-12-28",
    "kind": "news",
    "title": "Bản sửa đổi ConfidentialTransfer trên XRP Ledger được 22/35 validator ủng hộ, còn thiếu 7 phiếu để đạt ngưỡng 29",
    "excerpt": "Tính năng giữ kín số lượng và số dư khi chuyển token đa năng (MPT); cần duy trì trên ngưỡng 80% trong hai tuần liên tiếp mới được kích hoạt.",
    "summary": ["Theo ảnh chụp số liệu bỏ phiếu do tài khoản Xaif Crypto chia sẻ trên X ngày 26/12, bản sửa đổi ConfidentialTransfer đang được 22 trong 35 validator tin cậy của XRP Ledger ủng hộ.", "Ngưỡng kích hoạt là 80%, tức ít nhất 29 validator, nên cần thêm 7 phiếu; sau đó mức ủng hộ phải giữ trên ngưỡng trong hai tuần liên tiếp.", "Bản sửa đổi bổ sung tính năng riêng tư cho việc chuyển token đa năng (MPT), giữ kín số lượng và số dư nhưng vẫn cho bên được phép xác minh khi cần; nó không áp dụng cho các giao dịch XRP thông thường."],
    "body": [
      {
        "p": [
          "Một quyết định quản trị có thể ảnh hưởng tới sức hút của XRP Ledger với các tổ chức tài chính đang chờ thêm phiếu của validator. Theo ảnh chụp số liệu do tài khoản bình luận XRP Xaif Crypto chia sẻ trên X ngày 26/12, bản sửa đổi ConfidentialTransfer hiện được 22 trong 35 validator tin cậy của mạng ủng hộ.",
          "\"Ngân hàng muốn quyền riêng tư. XRPL xây dựng ConfidentialTransfer cho điều đó. Nhưng validator đang kẹt ở 22/35, cần 29\", Xaif viết. \"Không có quyền riêng tư thì không có tiền thật từ ngân hàng.\"",
          "Bản sửa đổi bổ sung tính năng riêng tư cho việc chuyển các token đa năng (Multi-Purpose Token, MPT), được thiết kế để giữ kín số lượng token và số dư nhưng vẫn cho phép các bên được ủy quyền xác minh thông tin khi cần. Tính năng này liên quan tới MPT được hỗ trợ chứ không áp dụng cho các giao dịch XRP thông thường; giá trị của nó với XRP đến từ hạ tầng token hóa của sổ cái và khả năng thu hút hoạt động của tổ chức.",
          "Ngưỡng kích hoạt là 80%, nghĩa là cần ít nhất 29 validator ủng hộ, tức thêm 7 phiếu trong số 13 validator chưa chấp thuận. Sau khi đạt ngưỡng, mức ủng hộ còn phải duy trì trên 80% trong hai tuần liên tiếp.",
          "Trong phần phản hồi, một thành viên cộng đồng gắn tính năng này với kế hoạch cho vay trên XRPL và cho rằng chuyển khoản bảo mật là điều cần có trước khi được áp dụng ở quy mô lớn. Một người khác lại đặt câu hỏi liệu riêng ConfidentialTransfer có đẩy nhanh việc tổ chức áp dụng XRP và XRPL hay không, khi Ethereum, Solana và Canton đều đã có tổ chức sử dụng."
        ]
      }
    ],
    "tags": ["XRP", "ConfidentialTransfer", "Validator"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/13-validators-are-deciding-xrps-future-right-now-heres-what-happened/" }
  },
  {
    "slug": "validator-vet-escrowburn-khong-ai-ep-duoc-ai-ung-ho-co-the-tach-mang-rieng",
    "image": "/thumbs/validator-vet-escrowburn-khong-ai-ep-duoc-ai-ung-ho-co-the-tach-mang-rieng.jpg",
    "locale": "vi",
    "date": "2026-12-28",
    "kind": "news",
    "title": "Validator XRPL Vet về EscrowBurn: XRP ký quỹ vẫn do Ripple kiểm soát trừ khi chính Ripple yêu cầu thay đổi, ai muốn đốt thì có thể tách ra mạng riêng",
    "excerpt": "Vet cho rằng validator không thể tự đốt XRP của người khác và không ai ép được node, sàn hay Ripple chạy một bản sửa đổi giao thức.",
    "summary": ["Validator XRP Ledger Vet cho rằng số XRP trong ký quỹ vẫn do Ripple kiểm soát trừ khi chính Ripple yêu cầu thay đổi, và ông tin Quỹ XRP Ledger sẽ không áp dụng đề xuất EscrowBurn.", "Theo Vet, không ai có thể ép validator, nhà vận hành node, sàn giao dịch, Ripple hay người dùng áp dụng một thay đổi giao thức; mỗi bên tự chọn phần mềm mình chạy.", "Người ủng hộ đốt ký quỹ có thể sửa mã, tập hợp người cùng chí hướng và lập mạng riêng, nhưng ông cảnh báo tiền lệ đó có thể dẫn tới những lần tách mạng tiếp theo."],
    "body": [
      {
        "p": [
          "Giữa lúc việc đốt XRP ký quỹ của Ripple được quan tâm trở lại sau khi đề xuất mới EscrowBurn trên GitHub muốn đốt vĩnh viễn khoảng 30,8 tỷ XRP trong ký quỹ, validator XRP Ledger Vet (@Vet_X0) đã lên tiếng giải thích cấu trúc phi tập trung của mạng trao cho người tham gia quyền kiểm soát các thay đổi giao thức ra sao.",
          "Vet cho biết số XRP ký quỹ vẫn nằm dưới quyền kiểm soát của Ripple trừ khi chính công ty yêu cầu thay đổi. Ông lưu ý những đề xuất đốt XRP ký quỹ tương tự từng xuất hiện trước đây, và bày tỏ niềm tin rằng Quỹ XRP Ledger sẽ không áp dụng đề xuất mới nhất.",
          "Theo Vet, không ai có thể buộc validator, nhà vận hành node, sàn giao dịch, Ripple hay từng người dùng áp dụng một thay đổi giao thức cụ thể; mỗi bên tự quyết định phần mềm mình chạy. Những người ủng hộ đốt ký quỹ có thể sửa mã XRP Ledger, thu hút người cùng quan điểm và lập một mạng riêng, còn những ai muốn giữ quy tắc hiện tại có thể tiếp tục dùng XRP Ledger gốc, nơi Ripple vẫn giữ số XRP ký quỹ.",
          "Ông cũng giải thích validator không thể tự đốt XRP của người khác. Nhà vận hành node trước hết chọn cài phiên bản phần mềm nào, và lựa chọn đó quyết định họ có ủng hộ bản sửa đổi hay không. Họ cũng chọn danh sách validator tin cậy để phối hợp các chức năng như thứ tự giao dịch, ngày kích hoạt bản sửa đổi, phí và mức dự trữ, và có thể đổi danh sách bất cứ lúc nào. Việc validator bỏ phiếu là để phối hợp kích hoạt đồng loạt; nếu các node kích hoạt bản sửa đổi vào những thời điểm khác nhau, XRP Ledger có thể bị tách nhánh tạm thời.",
          "Vet còn nêu một điểm khác: nhóm lập mạng riêng để đốt ký quỹ của Ripple sẽ tạo ra tiền lệ trong chính cộng đồng mới đó. Ông đặt câu hỏi liệu sau này có người trong nhóm đề xuất đốt tài sản của một thành viên khác hay không, và cho rằng những bất đồng như vậy có thể kéo theo các lần tách mạng tiếp theo. Rốt cuộc, quyết định đi theo mạng nào là của những người tham gia."
        ]
      }
    ],
    "tags": ["XRP", "EscrowBurn", "Vet"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/xrpl-validator-says-xrp-in-ripple-escrow-stays-unless-this-happens/" }
  },
  {
    "slug": "do-kho-dao-bitcoin-giam-5-94-lan-dau-giam-ca-nam-tu-2009",
    "image": "/thumbs/do-kho-dao-bitcoin-giam-5-94-lan-dau-giam-ca-nam-tu-2009.jpg",
    "locale": "vi",
    "date": "2026-12-28",
    "kind": "news",
    "title": "Độ khó đào Bitcoin giảm 5,94%, nhiều khả năng lần đầu giảm cả năm kể từ khi mạng ra đời năm 2009",
    "excerpt": "Năm nay có 14 trong 26 lần điều chỉnh là giảm, nhiều nhất từ trước tới nay; 10 công ty đào lớn ước tính đã bán khoảng 17.021 BTC từ 1 đến 22/12.",
    "summary": ["Theo dữ liệu Mempool, ngày 27/12 độ khó đào Bitcoin được điều chỉnh từ 134,68 nghìn tỷ xuống 126,67 nghìn tỷ ở block 981.792, giảm 5,94% và thấp hơn 14,6% so với mức đầu năm.", "Ngay cả năm 2021, khi lệnh cấm đào của Trung Quốc khiến độ khó có lúc rơi 28%, cả năm vẫn tăng khoảng 30%; năm nay 14 trong 26 lần điều chỉnh là giảm, nhiều nhất từ trước tới nay.", "Gaah, một nhà phân tích dữ liệu chuỗi khối, ước tính 10 công ty đào lớn đã bán khoảng 17.021 BTC từ 1 đến 22/12, mức theo tháng lớn nhất kể từ khi dữ liệu bắt đầu được thu thập năm 2018."],
    "body": [
      {
        "p": [
          "Độ khó đào Bitcoin vừa giảm gần 6%, khiến chỉ số này nhiều khả năng ghi nhận năm giảm đầu tiên kể từ khi mạng lưới ra đời.",
          "Theo nền tảng dữ liệu mạng Bitcoin Mempool, ngày 27/12 độ khó đào được điều chỉnh từ 134,68 nghìn tỷ xuống 126,67 nghìn tỷ tại độ cao block 981.792, tức giảm 5,94%. Mức này thấp hơn 14,6% so với 148,26 nghìn tỷ đầu năm. Lần điều chỉnh tiếp theo dự kiến vào khoảng ngày 10/1 năm sau.",
          "Vì vậy, khả năng độ khó đào giảm tính theo cả năm, lần đầu tiên kể từ khi mạng ra đời năm 2009, đã tăng lên. Năm 2021, khi lệnh cấm đào của Trung Quốc khiến độ khó có lúc lao dốc 28%, cả năm vẫn tăng khoảng 30%. Trong 26 lần điều chỉnh năm nay có 14 lần giảm, nhiều nhất từ trước tới nay. Hashrate bình quân 7 ngày gần nhất là 859 EH/s, giảm khoảng 20% so với cùng kỳ năm trước.",
          "Nguyên nhân được chỉ ra là lợi nhuận của thợ đào xấu đi khi giá Bitcoin giảm khoảng 43% trong một năm qua. Tháng trước, JPMorgan ước tính chi phí sản xuất mỗi Bitcoin vào khoảng 86.000 USD và cho rằng việc các công ty đào kém lãi rút lui có thể kéo hashrate và độ khó đi xuống. Hashprice, chỉ số doanh thu trên mỗi đơn vị sức tính, chạm đáy lịch sử 18,27 USD mỗi PH/s một ngày vào ngày 5/12, sau đó hồi lên khoảng 25 USD nhưng vẫn thấp xa mức trung bình 37,97 USD của tháng 10.",
          "Lực bán từ thợ đào cũng tăng. Nhà phân tích dữ liệu chuỗi khối Gaah ước tính 10 công ty đào lớn gồm MARA Holdings, Riot Platforms và CleanSpark đã bán khoảng 17.021 BTC từ ngày 1 đến 22/12, mức theo tháng lớn nhất kể từ khi dữ liệu bắt đầu được thu thập năm 2018.",
          "Dù vậy, đợt giảm độ khó lần này được dự báo sẽ cải thiện phần nào lợi nhuận cho các thợ đào còn trụ lại: với cùng sức tính, họ có thể thu về nhiều hơn khoảng 6,3% Bitcoin so với trước."
        ]
      }
    ],
    "tags": ["Bitcoin", "Độ khó đào", "Thợ đào"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127448" }
  },
  {
    "slug": "etf-bitcoin-spot-hut-rong-tuan-giang-sinh-dau-tien-7-4-trieu-usd",
    "image": "/thumbs/etf-bitcoin-spot-hut-rong-tuan-giang-sinh-dau-tien-7-4-trieu-usd.jpg",
    "locale": "vi",
    "date": "2026-12-28",
    "kind": "news",
    "title": "ETF Bitcoin spot ở Mỹ hút ròng 7,4 triệu USD tuần qua, lần đầu có dòng tiền vào trong tuần Giáng sinh kể từ khi ra mắt",
    "excerpt": "Riêng ngày 24/12 hút ròng 281,7 triệu USD, nhiều nhất kể từ 8/12; tuy vậy lũy kế năm nay vẫn bị rút ròng khoảng 7,54 tỷ USD.",
    "summary": ["Theo dữ liệu SoSoValue, nhóm ETF Bitcoin spot tại Mỹ hút ròng 7,4 triệu USD tuần qua, sau khi bị rút ròng 902,3 triệu USD tuần trước đó.", "Đây là lần đầu nhóm quỹ này có dòng tiền vào trong một tuần có Giáng sinh kể từ khi ra mắt tháng 1/2024; riêng ngày 24/12 hút ròng 281,7 triệu USD.", "Lũy kế năm nay vẫn bị rút ròng khoảng 7,54 tỷ USD; nếu cuối năm không có dòng tiền lớn quay lại, nhiều khả năng đây sẽ là năm rút ròng đầu tiên kể từ khi ra mắt."],
    "body": [
      {
        "p": [
          "Nhóm quỹ ETF Bitcoin spot niêm yết tại Mỹ đã đảo chiều sang hút ròng trong tuần qua nhờ lượng vốn lớn đổ vào trước kỳ nghỉ Giáng sinh.",
          "Theo dữ liệu SoSoValue, tuần trước nhóm quỹ này hút ròng tổng cộng 7,4 triệu USD, trái ngược với mức rút ròng 902,3 triệu USD của tuần liền trước. Đây là lần đầu tiên các quỹ ghi nhận dòng tiền vào trong một tuần có Giáng sinh kể từ khi sản phẩm ra mắt tháng 1/2024.",
          "Ngày 21 và 22/12, các quỹ lần lượt bị rút ròng 216,7 triệu USD và 77,4 triệu USD, nhưng ngày 23/12 hút ròng 19,8 triệu USD và đảo chiều. Đến 24/12, ngày trước Giáng sinh, dòng tiền vào đạt 281,7 triệu USD, mức một ngày lớn nhất kể từ 8/12.",
          "Theo từng quỹ, IBIT của BlackRock hút ròng 100,6 triệu USD và FBTC của Fidelity 41,1 triệu USD trong tuần. Ngược lại, TBIT của 21Shares bị rút 62,7 triệu USD, GBTC của Grayscale 39,2 triệu USD và BITB của Bitwise 35,5 triệu USD.",
          "Tuy vậy, lũy kế năm nay nhóm quỹ này vẫn bị rút ròng khoảng 7,54 tỷ USD. Sau mức rút kỷ lục 6,2 tỷ USD trong tháng 11, riêng tháng này đã có thêm khoảng 1,7 tỷ USD chảy ra. Nếu không có dòng tiền lớn quay lại trước cuối năm, nhiều khả năng đây sẽ là năm đầu tiên nhóm quỹ bị rút ròng kể từ khi ra mắt.",
          "Ở các nhóm khác, ETF Ethereum spot hút ròng 16,8 triệu USD, tuần thứ hai liên tiếp có dòng tiền vào. ETF Zcash (ZEC) spot hút 20,5 triệu USD, nhiều nhất trong 15 nhóm ETF tài sản số spot mà SoSoValue theo dõi, còn ETF Hyperliquid (HYPE) và XRP lần lượt hút 8,4 triệu USD và 4,4 triệu USD. ETF Solana (SOL) bị rút 2,3 triệu USD. Toàn thị trường ETF tài sản số spot ở Mỹ hút ròng khoảng 54,7 triệu USD trong tuần, sau khi bị rút 846,3 triệu USD tuần trước đó."
        ]
      }
    ],
    "tags": ["Bitcoin", "ETF", "SoSoValue"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127442" }
  },
  {
    "slug": "escrowburn-khao-sat-69-ung-ho-dot-30-8-ty-xrp-bill-morgan-hoai-nghi-garlinghouse-2021",
    "image": "/thumbs/escrowburn-khao-sat-69-ung-ho-dot-30-8-ty-xrp-bill-morgan-hoai-nghi-garlinghouse-2021.jpg",
    "locale": "vi",
    "date": "2026-12-27",
    "kind": "news",
    "title": "69,3% người tham gia khảo sát ủng hộ đốt 30,8 tỷ XRP ký quỹ… luật sư Bill Morgan hoài nghi, phát biểu năm 2021 của Garlinghouse được nhắc lại",
    "excerpt": "\"Đến lúc bỏ phiếu thì trong ký quỹ sẽ không còn 30,8 tỷ XRP nữa\", Bill Morgan viết; năm 2021, CEO Ripple từng nói không loại trừ khả năng nào về việc đốt XRP.",
    "summary": ["Trong cuộc khảo sát của tài khoản cộng đồng RippleXity về đề xuất EscrowBurn, 69,3% người trả lời chọn \"có\" khi được hỏi nếu là validator thì sẽ bỏ phiếu thế nào.", "Luật sư Bill Morgan tỏ ra hoài nghi, cho rằng đến lúc bỏ phiếu trong ký quỹ sẽ không còn 30,8 tỷ XRP. Nguy cơ xâm phạm quyền tài sản của một công ty cụ thể cũng được xem là trở ngại lớn nhất.", "Cuộc phỏng vấn năm 2021, khi CEO Brad Garlinghouse nói \"không loại trừ bất cứ điều gì\" về việc đốt XRP ký quỹ, được nhắc lại, dù khó coi đó là sự ủng hộ với đề xuất đốt cưỡng chế lần này."],
    "body": [
      {
        "p": [
          "Đề xuất đốt cưỡng chế 30,8 tỷ XRP do Ripple quản lý trong ký quỹ đang gây tranh cãi ngày càng lớn trong cộng đồng XRP. Gần 70% người trả lời một cuộc khảo sát cộng đồng ủng hộ, nhưng cũng có phản ứng hoài nghi: cuộc bỏ phiếu thực sự của validator còn lâu mới diễn ra, và việc có thể xâm phạm quyền tài sản của một công ty cụ thể được xem là trở ngại lớn nhất.",
          "Tài khoản cộng đồng RippleXity mở khảo sát trên X ngày 26/12, cho biết lượng XRP bị nhắm tới trị giá khoảng 25 tỷ USD và đề xuất cần hơn 80% validator ủng hộ để được thông qua. Trước câu hỏi \"Nếu bạn là validator, bạn sẽ bỏ phiếu thế nào?\", 69,3% người trả lời chọn \"có\".",
          "Ngày 27/12, luật sư Bill Morgan, người hoạt động trong cộng đồng XRP, phản hồi cuộc khảo sát với thái độ hoài nghi. \"Đến lúc cuộc bỏ phiếu diễn ra, trong ký quỹ sẽ không còn 30,8 tỷ XRP nữa\", ông viết. Ripple mở khóa 1 tỷ XRP từ ký quỹ mỗi tháng và gửi lại phần không dùng tới; trong lúc đề xuất được rà soát kỹ thuật, đưa vào phần mềm và bỏ phiếu, lịch mở khóa hiện có vẫn tiếp tục.",
          "Tranh cãi cũng khiến cuộc phỏng vấn năm 2021 của CEO Ripple Brad Garlinghouse được chú ý trở lại. Khi đó, được hỏi về khả năng đốt số XRP Ripple giữ trong ký quỹ, ông nói: \"Tôi không loại trừ bất cứ điều gì\" (I don't rule anything out). Tuy vậy, khó diễn giải phát biểu này là sự ủng hộ với đề xuất đốt cưỡng chế lần này, bởi việc Ripple tự nguyện đốt XRP theo quyết định kinh doanh hoàn toàn khác với việc validator đốt tài sản bất kể ý muốn của Ripple.",
          "David Schwartz, người từng giữ ghế CTO ở Ripple, từng nói vào tháng 12/2020 rằng nếu validator thông qua bản sửa đổi giao thức để đốt XRP thì Ripple không thể ngăn cản. Nhưng tháng 11 năm nay, trong một cuộc tranh luận về đốt cưỡng chế, ông giải thích rằng dù đa số validator tán thành quy tắc mới, cũng không thể ép mọi node áp dụng. Khả năng bất đồng quanh việc đốt dẫn tới chia tách mạng lưới cũng không thể loại trừ.",
          "Bản sửa đổi EscrowBurn được đăng lên kho GitHub về chuẩn của XRP Ledger ngày 24/12, nhắm vào 30,8 tỷ XRP nằm trong 97 hợp đồng ký quỹ theo dữ liệu sổ cái ngày 1/12, tương đương 30,8% lượng phát hành ban đầu. Người đề xuất, dùng tên XRP-Member, cho biết đã dùng AI để phát triển chương trình, khẳng định không thuộc Ripple hay Quỹ XRP Ledger, và cũng không tuyên bố rằng việc đốt sẽ đẩy giá XRP tăng. Chính người này cũng thừa nhận lập luận phản đối rằng dùng biểu quyết số đông để phá hủy tài sản của một bên cụ thể là tiền lệ mà không người nắm giữ tài sản nào mong muốn."
        ]
      }
    ],
    "tags": ["XRP", "EscrowBurn", "Brad Garlinghouse"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1184011" }
  },
  {
    "slug": "cz-podcast-bitcoin-ngung-nang-cap-se-bi-ai-va-may-tinh-luong-tu-giet",
    "image": "/thumbs/cz-podcast-bitcoin-ngung-nang-cap-se-bi-ai-va-may-tinh-luong-tu-giet.jpg",
    "locale": "vi",
    "date": "2026-12-27",
    "kind": "news",
    "title": "CZ trên podcast: Nếu Bitcoin nói sẽ không thay đổi nữa, AI cùng máy tính lượng tử rốt cuộc sẽ giết nó",
    "excerpt": "Nhà đồng sáng lập Binance ví von: \"Internet không giết hiệu sách. Hiệu sách không dùng internet mới tự giết mình.\"",
    "summary": ["Trên podcast New Era Finance phát hành ngày 22/12, nhà đồng sáng lập Binance Changpeng Zhao (CZ) cảnh báo Bitcoin có thể biến mất trước AI cùng máy tính lượng tử nếu không tiếp tục nâng cấp.", "Ông thừa nhận hai công nghệ này có thể vô hiệu hóa hệ mật mã hiện có, nhưng cho rằng chúng cũng có thể thúc đẩy các hệ mật mã và giao thức bảo mật mạnh hơn.", "Theo CZ, nếu cộng đồng Bitcoin liên tục nâng cấp mạng lưới thông qua đồng thuận, độ an toàn của blockchain còn có thể được củng cố thêm."],
    "body": [
      {
        "p": [
          "Changpeng Zhao (CZ), nhà đồng sáng lập sàn Binance, cảnh báo Bitcoin rốt cuộc có thể biến mất trước mối đe dọa từ trí tuệ nhân tạo (AI) cũng như máy tính lượng tử nếu không tiếp tục nâng cấp theo đà phát triển công nghệ.",
          "\"Nếu Bitcoin nói rằng nó sẽ không thay đổi nữa, thì AI với máy tính lượng tử cuối cùng sẽ giết chết Bitcoin\", CZ nói trên podcast New Era Finance phát hành ngày 22/12.",
          "Ông thừa nhận AI lẫn máy tính lượng tử đều có thể vô hiệu hóa hệ mật mã hiện nay, nhưng cho rằng sự phát triển của hai công nghệ này cũng có thể trở thành động lực nâng mức bảo mật của ngành tài sản số, vì nó có thể dẫn tới việc phát triển những hệ mật mã và giao thức bảo mật mạnh hơn. Theo ông, nếu cộng đồng Bitcoin liên tục nâng cấp mạng lưới thông qua đồng thuận, độ an toàn của blockchain còn có thể được củng cố thêm.",
          "CZ so sánh tình huống này với các hiệu sách truyền thống từng lao đao khi internet xuất hiện. \"Internet không giết các hiệu sách. Chính những hiệu sách không tận dụng internet đã tự giết mình\", ông nói.",
          "Nỗi lo hệ mật mã hiện tại sụp đổ bùng lên trên thị trường từ cuối tháng trước, khi công ty AI Anthropic công bố kết quả nghiên cứu liên quan đến mật mã dựa trên lưới, rồi Nhà Trắng ra báo cáo kêu gọi ngành tài chính chuyển đổi sang chuẩn mật mã chống lượng tử. Khi đó, giá Bitcoin rơi khoảng 20.000 USD chỉ trong vài ngày. Gần đây, các nhà phát triển Bitcoin đã đưa ra bản sửa đổi đề xuất nâng cấp mạng có tên Waystone để đối phó với nguy cơ từ máy tính lượng tử, còn BNB Chain áp dụng hard fork Hooke hỗ trợ xác thực chữ ký số chống tấn công lượng tử trên testnet ngày 21/12 và nhắm tới mainnet vào tháng 1 năm sau."
        ]
      }
    ],
    "tags": ["Bitcoin", "Changpeng Zhao", "Podcast"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1183982" }
  },
  {
    "slug": "vi-duoc-cho-la-cua-metaplanet-nhan-2272-btc-1972-btc-tu-qcp-capital",
    "image": "/thumbs/vi-duoc-cho-la-cua-metaplanet-nhan-2272-btc-1972-btc-tu-qcp-capital.jpg",
    "locale": "vi",
    "date": "2026-12-27",
    "kind": "news",
    "title": "Ví được cho là của Metaplanet nhận 2.272 BTC trị giá khoảng 112 triệu USD, phần lớn chuyển đến từ QCP Capital",
    "excerpt": "Các ví Onchain Lens đang theo dõi hiện giữ khoảng 25.837 BTC, thấp hơn lượng nắm giữ chính thức khoảng 44.000 BTC; công ty đã ngừng công khai địa chỉ ví nên khó xác định lượng nắm giữ thực tế.",
    "summary": ["Theo nền tảng theo dõi blockchain Onchain Lens, ngày 27/12 có 2.272 Bitcoin, trị giá khoảng 112 triệu USD, được chuyển vào ví được cho là của Metaplanet.", "Trong đó 1.972 BTC (khoảng 97,34 triệu USD) đến từ công ty giao dịch tiền mã hóa QCP Capital.", "Metaplanet đã ngừng công khai địa chỉ và số dư từng ví từ đầu tháng này vì lý do bảo mật, nên khó xác định lượng nắm giữ thực tế chỉ dựa vào số dư mà Onchain Lens thấy."],
    "body": [
      {
        "p": [
          "Một lượng Bitcoin trị giá hơn 110 triệu USD đã được chuyển vào ví được cho là của Metaplanet, công ty thường được gọi là \"Strategy của Nhật Bản\".",
          "Theo nền tảng theo dõi blockchain Onchain Lens, ngày 27/12 có 2.272 BTC được chuyển vào ví được cho là thuộc sở hữu của Metaplanet, trị giá khoảng 112 triệu USD. Trong số này, 1.972 BTC (khoảng 97,34 triệu USD) đến từ công ty giao dịch tiền mã hóa QCP Capital.",
          "Các ví Metaplanet mà Onchain Lens đang theo dõi hiện giữ khoảng 25.837 BTC, thấp hơn lượng Bitcoin nắm giữ chính thức của công ty (khoảng 44.000 BTC). Từ đầu tháng này, Metaplanet đã ngừng công khai địa chỉ và số dư của từng ví Bitcoin vì lý do bảo mật, nên khó xác định lượng nắm giữ thực tế chỉ dựa vào số dư Onchain Lens ghi nhận được.",
          "Gần đây Metaplanet cho biết có thể bán khoảng 15% lượng Bitcoin đang nắm giữ để bảo đảm thanh khoản, cùng một số mục đích khác. Việc có bán hay không và thời điểm cụ thể sẽ được quyết định tùy điều kiện thị trường."
        ]
      }
    ],
    "tags": ["Bitcoin", "Metaplanet", "QCP Capital"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127421" }
  },
  {
    "slug": "conor-grogan-coinbase-giai-ma-dau-van-tay-so-sach-trang-bitcoin-khong-thay-ten-satoshi",
    "image": "/thumbs/conor-grogan-coinbase-giai-ma-dau-van-tay-so-sach-trang-bitcoin-khong-thay-ten-satoshi.jpg",
    "locale": "vi",
    "date": "2026-12-27",
    "kind": "news",
    "title": "Lãnh đạo Coinbase giải mã \"dấu vân tay số\" trong 3 bản sách trắng Bitcoin để tìm tên Satoshi: không lộ ra dù chỉ tên tài khoản máy tính",
    "excerpt": "Conor Grogan gọi Satoshi là \"thần bảo mật vận hành\"; phân tích cho thấy cả 3 bản PDF được tạo trong cùng một thư mục tạm D:\\tmp thay vì đường dẫn mặc định của Windows XP.",
    "summary": ["Ngày 26/12, Conor Grogan, một lãnh đạo của Coinbase, cho biết trên X rằng ông đã phân tích mã định danh mật mã của 3 bản PDF sách trắng Bitcoin gốc do Satoshi Nakamoto tạo ra.", "Ông tái tạo được toàn bộ 384 bit giá trị băm trong mã định danh PDF của cả 3 bản, nhưng không tìm thấy tên Satoshi hay cả tên tài khoản người dùng máy tính.", "Grogan tính rằng xác suất thời điểm tạo của 3 bản cùng khớp ngẫu nhiên với chu kỳ đồng hồ 64Hz của một số máy Windows XP thời đó là khoảng 1/3.815, cho thấy chúng nhiều khả năng được tạo trong môi trường máy tính tương tự."],
    "body": [
      {
        "p": [
          "Satoshi Nakamoto, người tạo ra Bitcoin, đã không để lại thông tin cá nhân ngay cả trong tệp PDF của sách trắng Bitcoin. Môi trường máy tính được thiết lập sao cho \"dấu vân tay số\" mà phần mềm soạn thảo tự động sinh ra không chứa thông tin cá nhân.",
          "Conor Grogan, một lãnh đạo của Coinbase, cho biết trên X ngày 26/12 rằng ông đã phân tích mã định danh mật mã của 3 tệp PDF sách trắng Bitcoin gốc do Satoshi viết. Grogan cho rằng nếu khôi phục được thông tin ẩn trong sách trắng thì có khả năng tìm ra tên thật của Satoshi. Kết quả là không thấy tên Satoshi, thậm chí cả tên tài khoản người dùng máy tính. Grogan gọi Satoshi là \"thần bảo mật vận hành\" (OpSec God), ý nói ông che giấu kỹ đến từng chi tiết nhỏ nhất.",
          "Satoshi soạn sách trắng bằng OpenOffice 2.4. Khi chuyển tài liệu sang PDF, phần mềm này sinh ra một mã định danh riêng gồm 32 ký tự thập lục phân, kết hợp thời điểm chuyển đổi tính đến mili giây, đường dẫn tệp tạm trong máy cùng siêu dữ liệu như phần mềm soạn thảo và ngày tạo, rồi đưa qua hàm băm MD5 để tạo mã 128 bit. Manh mối nằm ở cài đặt mặc định của Windows XP: đường dẫn tệp tạm có chứa tên tài khoản người dùng. Nếu người dùng đặt tên thật làm tên tài khoản, tên đó có thể đã được đưa vào quá trình tạo mã định danh PDF.",
          "MD5 là hàm băm một chiều, không thể tính ngược trực tiếp ra dữ liệu gốc. Nhưng nếu biết một phần đầu vào, có thể thử lần lượt các khả năng còn lại để tìm ra giá trị băm trùng khớp. Grogan đã tái hiện cách OpenOffice 2.4 sinh mã băm, thử các mốc thời gian, tên tệp tạm và đường dẫn để so với giá trị ghi trong sách trắng.",
          "Ba bản được phân tích gồm bản nháp đầu tiên ngày 3/10/2008, bản gửi qua email cho luật sư người Anh Nicholas Bohm ngày 11/11/2008, và bản đăng trên trang Bitcoin chính thức được tạo ngày 24/3/2009. Bản tháng 11/2008 từng được nộp làm bằng chứng trong vụ kiện của Liên minh Bằng sáng chế Mở về Tiền mã hóa (COPA) liên quan việc Craig Wright tự nhận là Satoshi. Grogan tái tạo thành công toàn bộ 384 bit giá trị băm của cả 3 bản.",
          "Trong khoảng 6 tháng, cả 3 bản đều dùng cùng một thư mục tạm D:\\tmp, không phải đường dẫn tạm mặc định của Windows XP, nên dấu vân tay số không cho ra manh mối nào về tên. Thời điểm tạo tính theo mili giây của 3 bản lần lượt là 140, 828 và 203 mili giây, đều khớp với chu kỳ 64Hz (cập nhật mỗi 15,625 mili giây) của đồng hồ hệ thống trên một số máy Windows XP thời đó. Grogan tính xác suất trùng hợp ngẫu nhiên là khoảng 1/3.815, và cho biết cũng thấy mẫu thời gian này trong tệp phát hành phiên bản Bitcoin đầu tiên 0.1.0.",
          "Theo Grogan, có hai khả năng giải thích việc Satoshi dùng thư mục tạm riêng: thói quen của một lập trình viên lành nghề, vì một số công cụ phát triển C/C++ thời đó gặp khó với đường dẫn Windows có dấu cách; hoặc một biện pháp bảo mật có chủ đích, dùng phân vùng đĩa riêng hay vùng lưu trữ mã hóa để tránh lộ thông tin cá nhân. Grogan cũng liệt kê các biện pháp bảo vệ danh tính khác mà ông nói đã phát hiện trong các nghiên cứu trước, như chèn tiêu đề email giả dạng Mac vào phần mềm email Windows, đổi múi giờ máy tính, xóa thông tin tác giả trong PDF và đăng ký tên miền qua dịch vụ ẩn danh."
        ]
      }
    ],
    "tags": ["Bitcoin", "Satoshi Nakamoto", "Coinbase"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1183967" }
  },
  {
    "slug": "hashrate-bitcoin-giam-14-xuong-duoi-1-zh-s-tho-dao-tat-may",
    "image": "/thumbs/hashrate-bitcoin-giam-14-xuong-duoi-1-zh-s-tho-dao-tat-may.jpg",
    "locale": "vi",
    "date": "2026-12-27",
    "kind": "news",
    "title": "Hashrate Bitcoin giảm hơn 14% từ đỉnh, rơi xuống dưới 1 ZH/s… một số thợ đào tắt máy, độ khó dự kiến giảm thêm 6,9%",
    "excerpt": "Nhà phân tích Darkfost cho rằng đây là một trong những đợt giảm mạnh nhất lịch sử, nhưng cũng có thể mở cơ hội cho thợ đào nhỏ, giúp mạng phi tập trung hơn.",
    "summary": ["Hashrate của Bitcoin đã giảm hơn 14% so với đỉnh, xuống dưới 1 zettahash mỗi giây; nhà phân tích Darkfost xếp đây cùng đợt giảm hơn 18% hồi tháng 8 vào nhóm sâu nhất lịch sử.", "Theo Mempool.space, độ khó đào dự kiến giảm thêm 6,9% ở lần điều chỉnh tới, còn khoảng 90 block; hashprice tụt từ trung bình 30,08 USD/PH/s mỗi ngày trong tháng 11 xuống 19,44 USD ngày 5/12.", "Ionic Digital, MARA và Riot đã bán Bitcoin để chuyển sang trung tâm dữ liệu và AI."],
    "body": [
      {
        "p": [
          "Hashrate, thước đo sức mạnh tính toán của mạng Bitcoin, đã giảm hơn 14% so với đỉnh và rơi xuống dưới 1 zettahash mỗi giây (ZH/s). Lợi nhuận đào suy giảm, chi phí sản xuất tăng, mối đe dọa từ điện toán lượng tử và việc chuyển sang mảng trí tuệ nhân tạo (AI) được xem là những nguyên nhân chính.",
          "Nhà phân tích on-chain Darkfost nhận định mức giảm lần này, cùng với đợt giảm hơn 18% hồi tháng 8, nằm trong số những đợt giảm mạnh nhất lịch sử Bitcoin. \"Các công ty đào Bitcoin đang trải qua giai đoạn đặc biệt khó khăn\", ông nói, cho biết một số thợ đào đã ngừng vận hành thiết bị.",
          "Độ khó đào Bitcoin giảm 9,13% ngày 14/11, tăng 7,61% ngày 27/11, rồi giảm 7,18% ngày 12/12. Theo Mempool.space, còn khoảng 90 block đến lần điều chỉnh tiếp theo và độ khó dự kiến giảm thêm 6,9%. Hashprice, chỉ số doanh thu đào, cũng lao dốc: doanh thu mỗi ngày trên 1 petahash/giây (PH/s) từ trung bình 30,08 USD trong tháng 11 xuống 19,44 USD ngày 5/12.",
          "Theo CoinShares, cuối quý 2 năm nay, khi Bitcoin ở khoảng 58.400 USD, chi phí tiền mặt bình quân gia quyền để đào một Bitcoin của các công ty đào niêm yết lên tới 75.500 USD. Giá Bitcoin hiện vẫn gấp hơn hai lần đáy thị trường gấu năm 2022, nhưng doanh thu đào trên mỗi đơn vị tính toán thấp hơn thời đó 63%.",
          "Công ty niêm yết Nasdaq Ionic Digital đã bán toàn bộ 2.991 Bitcoin từ 30/9 đến 7/12, thu về khoảng 175 triệu USD, và dự định rút khỏi mảng đào sau khi hoàn tất chuyển các cơ sở còn lại thành trung tâm dữ liệu. MARA Holdings và Riot Platforms tính đến tháng 9 cũng đã bán lần lượt 26.984 BTC (khoảng 1,9 tỷ USD) và 20.264 BTC (khoảng 1,5 tỷ USD) để có vốn phát triển trung tâm dữ liệu. IREN cho biết trong báo cáo kết quả gần nhất rằng doanh thu điện toán đám mây AI đạt 200 triệu USD, vượt xa doanh thu đào 28 triệu USD; lỗ ròng là 263 triệu USD.",
          "Dù có lo ngại hashrate giảm có thể gây trở ngại cho việc xác thực block, Darkfost đánh giá tình hình hiện tại không phải điều bất thường. Ông cho rằng việc các thợ đào lớn tắt máy còn có thể mở rộng cơ hội cho thợ đào nhỏ và các pool tham gia bảo vệ mạng, qua đó tăng tính phi tập trung của Bitcoin."
        ]
      }
    ],
    "tags": ["Bitcoin", "Hashrate", "Thợ đào"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1183944" }
  },
  {
    "slug": "mcglone-bitcoin-nam-sau-kem-vang-gia-tri-hop-ly-duoi-9-ounce",
    "image": "/thumbs/mcglone-bitcoin-nam-sau-kem-vang-gia-tri-hop-ly-duoi-9-ounce.jpg",
    "locale": "vi",
    "date": "2026-12-27",
    "kind": "news",
    "title": "Mike McGlone: Bitcoin năm sau sẽ tiếp tục kém vàng, giá trị hợp lý dưới 9 ounce vàng",
    "excerpt": "Từ khoảng 40 ounce vàng hồi quý 4/2024, một Bitcoin nay đổi được chưa tới 13 ounce và theo Mike McGlone có thể xuống dưới 10 ounce năm sau.",
    "summary": ["Ngày 26/12, McGlone, người phụ trách chiến lược hàng hóa tại Bloomberg Intelligence, viết trên X rằng giá trị một Bitcoin đã giảm từ khoảng 40 ounce vàng hồi quý 4/2024 xuống dưới 13 ounce tính đến 22/12.", "Ông dự báo tỷ lệ này có thể xuống dưới 10 ounce trong năm sau và cho rằng giá trị hợp lý của Bitcoin là dưới 9 ounce vàng; vàng hiện quanh 3.600 USD/ounce.", "McGlone cho rằng ít nhất hai lần tăng lãi suất năm sau và lợi suất trái phiếu Mỹ đi lên sẽ bất lợi cho các tài sản không trả lãi như Bitcoin và vàng."],
    "body": [
      {
        "p": [
          "Bitcoin sẽ còn thua vàng trong năm tới, theo dự báo của Mike McGlone, chuyên gia chiến lược hàng hóa kỳ cựu ở Bloomberg Intelligence.",
          "\"Giá trị của Bitcoin từng đạt khoảng 40 ounce vàng vào quý 4/2024, nhưng tính đến ngày 22 tháng này đã giảm xuống dưới 13 ounce\", McGlone viết trên X ngày 26/12. \"Năm sau, nó có vẻ sẽ xuống dưới cả 10 ounce.\" Giá vàng hiện vào khoảng 3.600 USD mỗi ounce.",
          "Ông đánh giá giá trị hợp lý của Bitcoin là chưa tới 9 ounce vàng, tức khoảng 32.000 USD trở xuống theo giá vàng hiện tại.",
          "\"Ít nhất hai lần tăng lãi suất cơ bản trong năm tới cùng việc lãi suất trái phiếu kho bạc Mỹ tăng sẽ là yếu tố bất lợi cho các tài sản không trả lãi như Bitcoin và vàng\", ông nhận định.",
          "Lúc 22h20 cùng ngày theo giờ Seoul, Bitcoin giao dịch ở 49.283 USD trên CoinMarketCap, giảm 0,39% so với hôm trước."
        ]
      }
    ],
    "tags": ["Bitcoin", "Mike McGlone", "Vàng"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127410" }
  },
  {
    "slug": "certik-xem-xet-tai-lieu-xrplf-khong-ai-dong-bang-duoc-xrp-goc",
    "image": "/thumbs/certik-xem-xet-tai-lieu-xrplf-khong-ai-dong-bang-duoc-xrp-goc.jpg",
    "locale": "vi",
    "date": "2026-12-26",
    "kind": "news",
    "title": "CertiK rà soát tài liệu của XRPL Foundation: không ai có quyền đơn phương đóng băng XRP gốc, kể cả từng validator riêng lẻ",
    "excerpt": "Token phát hành trên XRP Ledger thì khác: bên phát hành có thể đóng băng token của chính mình; sàn và đơn vị lưu ký vẫn có thể hạn chế truy cập số dư khách hàng trên nền tảng của họ.",
    "summary": ["CertiK đã xem xét cách Quỹ XRP Ledger (XRPLF) ghi nhận ai kiểm soát những gì trên XRP Ledger, theo bài đăng của tài khoản BSCN trên X ngày 24/12.", "XRP gốc không có bên phát hành nào có quyền đơn phương đóng băng số dư ở cấp giao thức; cả XRPLF lẫn từng validator đều không thể tự ngăn người nắm giữ chuyển XRP.", "Token phát hành trên sổ cái có thể bị chính bên phát hành đóng băng, và sàn giao dịch, đơn vị lưu ký vẫn có thể hạn chế truy cập số dư khách hàng."],
    "body": [
      {
        "p": [
          "Liệu có cơ quan trung tâm nào đóng băng được XRP hay không vẫn là câu hỏi quan trọng với các tổ chức đang cân nhắc dùng đồng tiền này cho ứng dụng tài chính. Theo bài đăng của tài khoản BSCN trên X ngày 24/12, công ty bảo mật CertiK đã rà soát tài liệu của Quỹ XRP Ledger (XRPLF) về việc quyền kiểm soát được phân bổ ra sao trên mạng lưới, bao gồm vai trò của quỹ và các validator.",
          "Một kết luận trọng tâm liên quan đến khả năng đóng băng tài sản. XRP gốc không có bên phát hành nào có quyền đơn phương đóng băng số dư ở cấp giao thức. Cả XRPLF lẫn bất kỳ validator riêng lẻ nào cũng không thể tự mình ngăn người nắm giữ chuyển XRP gốc thông qua cơ chế như vậy. Sự phân biệt này quan trọng vì XRP Ledger vận hành như một mạng công khai, không cần cấp phép, thay vì một hệ thống do một bên trung tâm kiểm soát; quá trình xác thực dựa vào các bên tham gia độc lập tuân theo quy tắc đồng thuận.",
          "Bản rà soát cũng phân biệt XRP gốc với các tài sản số khác được phát hành trên XRP Ledger. Khác với XRP, token phát hành có thể có chức năng đóng băng do bên phát hành nắm giữ: một bên phát hành có thể đóng băng tài sản của chính mình bằng các công cụ quản lý token sẵn có trên sổ cái, nhưng quyền đó không áp dụng với XRP gốc hay token của bên phát hành khác. Sự khác biệt này đặc biệt đáng lưu ý với các tổ chức muốn phát hành stablecoin và tài sản token hóa trên mạng, vì họ có thể cần chức năng đóng băng để đáp ứng yêu cầu tuân thủ.",
          "Cũng cần tách bạch giữa quyền kiểm soát ở cấp giao thức và lưu ký tập trung: các sàn giao dịch và đơn vị lưu ký tiền mã hóa vẫn có thể hạn chế quyền truy cập vào số dư của khách hàng trên nền tảng của họ, nhưng điều đó không có nghĩa là họ có thể đóng băng XRP trực tiếp trên sổ cái."
        ]
      }
    ],
    "tags": ["XRP", "CertiK", "Đóng băng tài sản"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/can-anyone-freeze-xrp-a-certik-review-says-no-heres-why/" }
  },
  {
    "slug": "quang-cao-xrp-xuat-hien-tren-trang-chu-wall-street-journal",
    "image": "/thumbs/quang-cao-xrp-xuat-hien-tren-trang-chu-wall-street-journal.jpg",
    "locale": "vi",
    "date": "2026-12-26",
    "kind": "news",
    "title": "Quảng cáo XRP \"Crypto that's not cryptic\" xuất hiện ngay dưới tên báo trên trang chủ Wall Street Journal",
    "excerpt": "Quảng cáo lan truyền ngày 23–24/12; theo một người dùng X, đó là đúng 6 năm 2 ngày sau khi SEC kiện Ripple; chưa rõ đơn vị nào đã mua vị trí này.",
    "summary": ["Một quảng cáo XRP với logo và khẩu hiệu \"Crypto that's not cryptic\" (Tiền mã hóa không khó hiểu) xuất hiện ngay dưới tên báo trên trang chủ Wall Street Journal, được chia sẻ rộng ngày 23–24/12.", "Theo người dùng X Diana, thời điểm này đúng 6 năm 2 ngày sau khi SEC kiện Ripple ngày 22/12/2020; chủ tịch NovaDius Wealth Management Nate Geraci cũng chia sẻ ảnh chụp trên X.", "Chưa xác nhận được đơn vị nào mua vị trí quảng cáo; đây là quảng cáo trả phí, không phải nội dung biên tập hay khuyến nghị đầu tư của tờ báo."],
    "body": [
      {
        "p": [
          "Một quảng cáo XRP cỡ lớn đã xuất hiện trên trang chủ Wall Street Journal (WSJ), và người dùng X có tên Diana (@InvestWithD) chỉ ra rằng thời điểm này đúng 6 năm 2 ngày sau khi SEC đâm đơn kiện Ripple. \"Thật là một cú lội ngược dòng\", Diana viết.",
          "Quảng cáo gồm logo XRP cùng khẩu hiệu \"Crypto that's not cryptic\" (Tiền mã hóa không khó hiểu), thiết kế tối giản hai màu đen trắng, đặt ngay bên dưới tên báo, một vị trí nổi bật trên một trong những ấn phẩm tài chính dễ nhận biết nhất. Hình ảnh bắt đầu lan truyền trên mạng trong ngày 23–24/12. Nate Geraci, chủ tịch NovaDius Wealth Management, cũng đăng ảnh chụp lên X và bình luận về ý nghĩa của việc XRP được quảng bá trên một ấn phẩm tài chính chủ lưu, nhất là trong giai đoạn khó khăn của thị trường tiền mã hóa.",
          "Tuy nhiên, đơn vị đã mua vị trí quảng cáo này trên trang chủ WSJ vẫn chưa được xác nhận. Đây là quảng cáo trả phí, không phải sự ủng hộ về mặt biên tập hay khuyến nghị đầu tư của tờ báo.",
          "SEC kiện Ripple ngày 22/12/2020, cáo buộc công ty chào bán chứng khoán chưa đăng ký thông qua việc bán XRP. Vụ kiện từng là trở ngại lớn với Ripple và ảnh hưởng đến vị thế của XRP ở nhiều mảng trong ngành. Quảng cáo trên WSJ xuất hiện giữa lúc có nỗ lực rộng hơn nhằm đưa XRP đến gần công chúng phổ thông, trong đó có việc tài khoản @XRP chính thức và trang XRP.org ra mắt hồi tháng 10."
        ]
      }
    ],
    "tags": ["XRP", "Wall Street Journal", "Quảng cáo"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/xrp-appears-on-wall-street-journal-homepage-heres-why/" }
  },
  {
    "slug": "adam-back-podcast-altcoin-goi-phuc-tap-la-doi-moi-don-gian-se-thang",
    "image": "/thumbs/adam-back-podcast-altcoin-goi-phuc-tap-la-doi-moi-don-gian-se-thang.jpg",
    "locale": "vi",
    "date": "2026-12-26",
    "kind": "news",
    "title": "Adam Back trên podcast: Nhiều altcoin tô vẽ công nghệ phức tạp thành \"đổi mới\", rốt cuộc sự đơn giản sẽ thắng",
    "excerpt": "CEO Blockstream cho rằng độ phức tạp là một trong những mối đe dọa lớn nhất với bảo mật.",
    "summary": ["Xuất hiện trên một podcast ngày 26/12, CEO Blockstream Adam Back chỉ trích nhiều dự án altcoin đưa vào công nghệ mới rủi ro cao rồi quảng bá đó là đổi mới.", "Ông cho rằng làm điều ngược lại mới là đổi mới thực sự, và sự ổn định, bảo mật dài hạn của tiền tệ phải quan trọng hơn độ phức tạp kỹ thuật.", "\"Hệ thống càng phức tạp thì càng dễ bị tấn công. Rốt cuộc sự đơn giản sẽ chiến thắng\", ông nói."],
    "body": [
      {
        "p": [
          "Adam Back, nhà phát triển Bitcoin thời kỳ đầu và là CEO Blockstream, chỉ trích việc nhiều dự án altcoin tô vẽ công nghệ phức tạp thành \"đổi mới\". Lên sóng một podcast ngày 26/12, ông nói: \"Nhiều dự án altcoin đưa vào những công nghệ mới có độ rủi ro cao rồi quảng bá đó là đổi mới. Nghịch lý là làm điều ngược lại mới là đổi mới thực sự.\"",
          "Theo Back, sự ổn định và bảo mật dài hạn của tiền tệ phải là cốt lõi, chứ không phải độ phức tạp kỹ thuật.",
          "\"Sự phức tạp là một trong những yếu tố đe dọa bảo mật lớn nhất\", ông nhấn mạnh. \"Hệ thống càng phức tạp thì càng dễ bị tấn công. Rốt cuộc, sự đơn giản sẽ chiến thắng.\""
        ]
      }
    ],
    "tags": ["Bitcoin", "Adam Back", "Altcoin"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127397" }
  },
  {
    "slug": "de-xuat-escrowburn-dot-30-8-ty-xrp-ky-quy-cua-ripple-bang-bo-phieu-validator",
    "image": "/thumbs/de-xuat-escrowburn-dot-30-8-ty-xrp-ky-quy-cua-ripple-bang-bo-phieu-validator.jpg",
    "locale": "vi",
    "date": "2026-12-26",
    "kind": "news",
    "title": "Đề xuất \"EscrowBurn\" muốn đốt 30,8 tỷ XRP Ripple đang ký quỹ bằng bỏ phiếu của validator, không cần Ripple đồng ý",
    "excerpt": "Người đề xuất tự thừa nhận phản biện mạnh nhất: \"Đây là phá hủy tài sản của một bên bằng đa số phiếu\"; David Schwartz từng nói không có cơ chế ép các node.",
    "summary": ["Một nhà phát triển trong cộng đồng XRP (XRP-Member) đăng lên GitHub bản sửa đổi giao thức \"EscrowBurn\", đề xuất đốt vĩnh viễn 30,8 tỷ XRP Ripple đang ký quỹ, tương đương 30,8% tổng cung, khoảng 25,3 tỷ USD theo giá 0,82 USD.", "Nếu được kích hoạt, lệnh EscrowFinish sẽ đốt XRP thay vì trả về Ripple, bỏ qua điều kiện đáo hạn và không cần chữ ký của Ripple; để có hiệu lực, đề xuất cần hơn 80% số validator đáng tin cậy bỏ phiếu thuận và giữ mức đó suốt 2 tuần.", "Người đề xuất dùng Claude của Anthropic để viết, kiểm thử mã, có mô hình của OpenAI và Google rà soát, nhưng mã chưa được kỹ sư giao thức thẩm định; Ripple được cho là chưa lên tiếng chính thức."],
    "body": [
      {
        "p": [
          "Trong cộng đồng XRP vừa xuất hiện một đề xuất buộc đốt 30,8 tỷ XRP mà Ripple Labs đang nắm giữ, bằng cách để các validator bỏ phiếu thay đổi quy tắc của blockchain mà không cần Ripple đồng ý. Mục tiêu là loại bỏ nguồn cung có thể bị bán ra trong tương lai và giảm sự phụ thuộc vào một công ty, nhưng đề xuất được dự báo sẽ gây tranh cãi về việc có thể nhân danh phi tập trung để xâm phạm quyền tài sản của một doanh nghiệp hay không.",
          "Bản sửa đổi giao thức mang tên \"EscrowBurn\" được nhà phát triển cộng đồng XRP-Member đăng trên GitHub với tiêu đề \"Amendment Proposal: Burn Ripple's escrowed XRP\", kèm phương án kỹ thuật cụ thể. Mục tiêu đốt là 30,8 tỷ XRP Ripple đang ký quỹ (escrow), tương đương 30,8% tổng cung XRP, khoảng 25,3 tỷ USD theo giá hiện tại 0,82 USD.",
          "Tháng 12/2017, Ripple đưa 55 tỷ XRP vào ký quỹ, mỗi tháng mở khóa 1 tỷ và ký quỹ lại phần không dùng tới, nhằm tránh việc XRP bị xả ra cùng lúc và giúp nguồn cung dễ dự đoán. Sau 9 năm, vẫn còn lượng lớn nằm trong ký quỹ; lịch mở khóa hiện kéo dài tới tháng 7/2029 và sẽ còn dài hơn nếu Ripple tiếp tục ký quỹ lại. Năm nay Ripple mở khóa 12 tỷ XRP và ký quỹ lại 8,4 tỷ, tức mở khóa ròng 3,6 tỷ, dù điều đó không có nghĩa toàn bộ đã được bán ra thị trường. Giá XRP đã giảm khoảng 66%, từ đỉnh 2,41 USD hồi tháng 1 xuống 0,82 USD ngày 25/12, và một số nhà đầu tư trên X đã chạy chiến dịch với hashtag #BurnTheEscrow.",
          "Người đề xuất cho rằng chừng nào lượng ký quỹ còn tồn tại, nó vẫn có thể chảy ra thị trường; việc bán, dùng hay ký quỹ lại XRP mở khóa đều do Ripple quyết định, các bên tham gia mạng lưới không can thiệp được. Tuy vậy, người này không khẳng định việc đốt sẽ làm giá tăng.",
          "Khác với các chiến dịch kêu gọi đơn thuần, đề xuất có kèm mã sửa đổi giao thức và kết quả kiểm thử. Mục tiêu là 20 ví ký quỹ Ripple đã công khai, trong đó 8 ví còn tổng cộng 97 hợp đồng ký quỹ. Nếu được kích hoạt, lệnh mở khóa \"EscrowFinish\" sẽ đốt vĩnh viễn số XRP thay vì trả về Ripple khi hợp đồng đáo hạn, đồng thời bỏ qua điều kiện đáo hạn của các hợp đồng hiện có; bất kỳ ai cũng có thể gửi giao dịch đốt mà không cần chữ ký hay sự đồng ý của Ripple. Để áp dụng trên sổ cái thật, mã phải được đưa vào phần mềm chính thức và đi qua quy trình sửa đổi, trong đó tỷ lệ ủng hộ trong danh sách validator đáng tin cậy phải vượt 80% và duy trì 2 tuần liền.",
          "Người đề xuất đã thử chương trình trên một mạng riêng gồm 35 validator, và dùng AI rất nhiều: Claude của Anthropic đảm nhận việc viết mã, kiểm thử và soạn tài liệu, còn mô hình của OpenAI và Google tham gia rà soát mã. Người này cũng cho biết mã chưa được kỹ sư giao thức blockchain thực thụ thẩm định.",
          "Điểm gây tranh cãi lớn nhất là quyền tài sản. Chính người đề xuất thừa nhận đây là lập luận phản đối mạnh nhất: \"Đây là phá hủy tài sản của một bên bằng đa số phiếu. Đó là tiền lệ không người nắm giữ tài sản nào muốn có.\" Đề xuất chỉ nhắm vào lượng ký quỹ, không đụng tới XRP Ripple giữ trong ví thường hay tài sản của người dùng khác, nhưng giới hạn kỹ thuật này không giải quyết được tranh cãi, vì việc Ripple tự nguyện ký quỹ không có nghĩa là từ bỏ quyền sở hữu. Nếu được thông qua, đề xuất có thể tạo tiền lệ để validator bỏ phiếu đốt tài sản của công ty hay cá nhân khác; trách nhiệm pháp lý của các validator ủng hộ cũng là một vấn đề, người đề xuất có nhắc tới khả năng này nhưng không đưa ra đánh giá pháp lý cụ thể.",
          "Ripple được cho là chưa đưa ra lập trường chính thức. Tuy nhiên, hồi tháng 11, CTO danh dự của Ripple David Schwartz đã chỉ ra giới hạn của bỏ phiếu validator khi cộng đồng bàn chuyện đốt cưỡng bức: \"Nếu đa số node muốn điều gì đó, không gì ngăn được họ. Chỉ là họ không thể ép những người không đồng ý đi theo. Điều đó cũng đúng với nhóm node thiểu số. Hoàn toàn không có cơ chế cưỡng chế nào.\" Nghĩa là nếu ý kiến chia rẽ, mạng lưới có thể bị phân tách. Tháng 12/2020, Schwartz cũng từng trả lời rằng nếu validator thông qua bản sửa đổi để đốt, Ripple không thể ngăn cản, và đề xuất lần này dẫn lại phát biểu đó làm một căn cứ.",
          "Tính đến thời điểm viết bài, chưa có validator nào công khai ủng hộ bản sửa đổi, và đề xuất trên GitHub cũng chưa có bình luận nào."
        ]
      }
    ],
    "tags": ["XRP", "Ripple", "Ký quỹ"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1183831" }
  },
  {
    "slug": "matt-cole-strive-schwab-network-co-the-la-co-hoi-mua-bitcoin-tot-nhat-lich-su",
    "image": "/thumbs/matt-cole-strive-schwab-network-co-the-la-co-hoi-mua-bitcoin-tot-nhat-lich-su.jpg",
    "locale": "vi",
    "date": "2026-12-26",
    "kind": "news",
    "title": "CEO Strive Matt Cole trên Schwab Network: Đây có thể là cơ hội mua Bitcoin tốt nhất trong lịch sử",
    "excerpt": "Ông chỉ ra Bitcoin đang thấp hơn đường trung bình động 200 tuần khoảng 40%.",
    "summary": ["Trả lời phỏng vấn Schwab Network ngày 18/12, Matt Cole nói hiện tại \"có khả năng là cơ hội mua Bitcoin tốt nhất trong lịch sử\".", "Theo ông, thanh khoản co lại và nỗi sợ mật mã đường cong elliptic có nguy cơ bị công nghệ lượng tử bẻ gãy đã kéo giá xuống, khiến Bitcoin thấp hơn MA 200 tuần khoảng 40%.", "Cole cho rằng mạng Bitcoin có thể khắc phục điểm yếu mật mã bằng nâng cấp và chu kỳ tăng lãi suất của Fed nhiều khả năng đã gần kết thúc."],
    "body": [
      {
        "p": [
          "Matt Cole, CEO của công ty tích trữ Bitcoin Strive, cho rằng mức giá hiện tại có thể là cơ hội mua tốt nhất từ trước tới nay. \"Bây giờ có khả năng là cơ hội mua tốt nhất trong lịch sử Bitcoin\", ông nói trong cuộc phỏng vấn với Schwab Network ngày 18/12 (giờ Mỹ).",
          "\"Thanh khoản thị trường co lại trong vài tháng gần đây, cộng với lo ngại lan rộng rằng tiến bộ của điện toán lượng tử có khả năng vô hiệu hóa hệ mật mã đường cong elliptic của Bitcoin, đã khiến giá giảm\", Cole giải thích. \"Giá Bitcoin hiện thấp hơn đường trung bình động 200 tuần khoảng 40%.\"",
          "Tuy vậy, ông dự báo: \"Mạng lưới Bitcoin sẽ có thể khắc phục điểm yếu mật mã thông qua các bản nâng cấp trong tương lai\", và \"nhiều khả năng chu kỳ tăng lãi suất của Fed cũng đã bước vào giai đoạn cuối.\"",
          "Theo nhận định của Cole, nếu các yếu tố kỹ thuật và vĩ mô từng kéo giá Bitcoin xuống được giải tỏa, đợt giảm giá hiện tại có thể trở thành cơ hội mua hấp dẫn cho nhà đầu tư dài hạn."
        ]
      }
    ],
    "tags": ["Bitcoin", "Strive", "Matt Cole"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127392" }
  },
  {
    "slug": "tepco-ban-cong-ty-con-dao-bitcoin-agile-energy-x-sau-4-nam",
    "image": "/thumbs/tepco-ban-cong-ty-con-dao-bitcoin-agile-energy-x-sau-4-nam.jpg",
    "locale": "vi",
    "date": "2026-12-26",
    "kind": "news",
    "title": "Điện lực Tokyo (TEPCO) bán toàn bộ công ty con đào Bitcoin Agile Energy X sau 4 năm thành lập",
    "excerpt": "Công ty con giờ tập trung vào đào Bitcoin bằng khí thiên nhiên phun lên cùng nước suối nóng ở Hokkaido, nhưng vẫn ở giai đoạn thử nghiệm nhỏ.",
    "summary": ["TEPCO Power Grid đã chuyển 100% cổ phần Agile Energy X cho XEA Solutions, công ty của CEO Kenji Tateiwa, vào ngày 18/8; thông tin được Agile Energy X công bố ngày 25/12.", "TEPCO lập công ty con năm 2022 với vốn 350 triệu yên để dùng điện mặt trời dư thừa đào Bitcoin.", "Agile Energy X giờ dồn sức vào dự án đào bằng khí thiên nhiên ở Toyotomi (Hokkaido), nhưng vẫn ở mức thử nghiệm nhỏ; chỉ khoảng 30% lượng khí sản xuất được bán ra trong một năm tới tháng 3."],
    "body": [
      {
        "p": [
          "Tokyo Electric Power Company (TEPCO), công ty điện lớn nhất Nhật Bản, đã bán toàn bộ cổ phần của Agile Energy X, công ty con được lập ra để đào Bitcoin bằng điện dư thừa, chỉ 4 năm sau khi thành lập.",
          "Theo thông báo chính thức của Agile Energy X ngày 25/12, TEPCO Power Grid, công ty con phụ trách truyền tải và phân phối điện của TEPCO, đã chuyển 100% cổ phần Agile Energy X cho XEA Solutions, công ty thuộc sở hữu của CEO Agile Energy X Kenji Tateiwa, vào ngày 18/8.",
          "TEPCO lập Agile Energy X năm 2022 với vốn 350 triệu yên. Ý tưởng là khi sản lượng điện mặt trời vượt nhu cầu, phần điện dư sẽ được dùng để đào Bitcoin và tạo ra doanh thu.",
          "Trùng hợp là đúng năm TEPCO bán công ty con, vấn đề điện dư cũng bùng lên ở vùng thủ đô. Tháng 3, TEPCO Power Grid lần đầu tiên phải hạn chế công suất các nhà máy điện mặt trời trong khu vực mình quản lý, đưa cả 10 lưới điện khu vực của Nhật Bản vào tình trạng hạn chế phát điện tái tạo.",
          "Sau khi tách ra, Agile Energy X tập trung vào dự án đào Bitcoin dùng khí thiên nhiên ở Toyotomi, Hokkaido: khí phun lên cùng nước suối nóng được dùng để phát điện đào coin, còn nhiệt thải từ máy đào sẽ phục vụ nuôi trồng thủy sản trên cạn và trồng rau thủy canh. Dự án đặt mục tiêu vận hành chính thức từ tháng 4 năm nay nhưng vẫn dừng ở mức thử nghiệm nhỏ trong khu nhà dành cho khách tắm suối nóng. Trong một năm tính đến tháng 3, chỉ khoảng 30% lượng khí sản xuất ở Toyotomi thực sự được bán ra."
        ]
      }
    ],
    "tags": ["Bitcoin", "TEPCO", "Đào coin"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127389" }
  },
  {
    "slug": "coinbase-bi-khai-thac-lo-hong-rut-khoang-80-trieu-usd-bitcoin-lui-ve-49000",
    "image": "/thumbs/coinbase-bi-khai-thac-lo-hong-rut-khoang-80-trieu-usd-bitcoin-lui-ve-49000.jpg",
    "locale": "vi",
    "date": "2026-12-26",
    "kind": "news",
    "title": "Coinbase bị khai thác lỗ hổng, khoảng 80 triệu USD bị rút; Bitcoin lùi về vùng 49.000 USD sau khi vượt 50.000 USD",
    "excerpt": "Coinbase cho biết đã vá lỗi và tài sản, tài khoản của khách hàng không bị ảnh hưởng; thị trường không bị sốc mạnh.",
    "summary": ["Ngày 25/12, Coinbase cho biết kẻ tấn công đã lợi dụng một lỗi trên nền tảng để rút một phần tiền của công ty; nhà phân tích dữ liệu chuỗi MLM ghi nhận khoảng 80 triệu USD bị rút ra.", "Coinbase nói đã sửa lỗi và tài sản, tài khoản khách hàng không bị thiệt hại.", "Bitcoin lùi từ 50.259 USD về 49.430,90 USD trong khoảng 10 tiếng nhưng vẫn cao hơn 2,24% so với 24 giờ trước; vốn hóa 995,04 tỷ USD, còn cách mốc 1.000 tỷ USD khoảng 5 tỷ USD."],
    "body": [
      {
        "p": [
          "Ngày 25/12, sàn Coinbase cho biết một kẻ tấn công đã lợi dụng lỗi trên nền tảng để rút một phần tiền của công ty. Nhà phân tích dữ liệu chuỗi MLM ước tính khoản bị rút ra vào khoảng 80 triệu USD. Coinbase cho biết đã sửa lỗi và tài sản cũng như tài khoản của khách hàng không bị thiệt hại.",
          "Tin này đến sau khi Bitcoin vượt 50.000 USD. Theo CoinMarketCap, tới khoảng 5h sáng 26/12 theo giờ Seoul, đồng tiền này đứng ở 49.430,90 USD, giảm 828 USD (1,65%) trong khoảng 10 tiếng từ mức 50.259 USD lúc 19h hôm trước. Dù trả lại một phần mức tăng, giá vẫn cao hơn 2,24% so với một ngày trước, với khối lượng giao dịch 27,52 tỷ USD.",
          "Vốn hóa Bitcoin ở mức 995,04 tỷ USD, còn thiếu khoảng 5 tỷ USD để chạm mốc 1.000 tỷ USD, chiếm khoảng 55,6% tổng vốn hóa thị trường tài sản số. Toàn thị trường đạt 1.790 tỷ USD, tăng 1,83%.",
          "Các đồng lớn khác cũng đi lên: Ethereum tăng 2,76% lên 1.575,78 USD, XRP tăng 2,22% lên 0,8145 USD, Solana tăng 1,92% lên 60,95 USD, BNB tăng 1,61%. TRX gần như đi ngang ở 0,2864 USD (-0,01%). Zcash tăng mạnh nhất nhóm 10 đồng vốn hóa lớn nhất, 6,82% lên 801,37 USD.",
          "Thị trường không bị sốc mạnh trước tin Coinbase bị tấn công, và giới đầu tư đang theo dõi liệu đà tăng dịp Giáng sinh có tiếp diễn. Dù vậy, chỉ số Sợ hãi & Tham lam của CoinMarketCap vẫn ở 12/100, trong vùng \"sợ hãi tột độ\"."
        ]
      }
    ],
    "tags": ["Bitcoin", "Coinbase", "Tấn công sàn"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1183796" }
  },
  {
    "slug": "xrp-solana-dan-dau-dong-tien-etf-altcoin-2026-bitcoin-ethereum-bi-rut",
    "image": "/thumbs/xrp-solana-dan-dau-dong-tien-etf-altcoin-2026-bitcoin-ethereum-bi-rut.jpg",
    "locale": "vi",
    "date": "2026-12-26",
    "kind": "news",
    "title": "5 quỹ ETF XRP hút ròng lũy kế 1,76 tỷ USD, cùng Solana dẫn đầu nhóm altcoin trong khi ETF Bitcoin bị rút 6,45 tỷ USD năm nay",
    "excerpt": "James Seyffart của Bloomberg Intelligence nhận xét XRP có tỷ lệ thâm nhập ETF so với vốn hóa thấp nhất trong các tài sản số lớn.",
    "summary": ["Năm nay, nhóm ETF giao ngay theo dõi Bitcoin bị rút ròng 6,45 tỷ USD, trái ngược với mức hút ròng 21,4 tỷ USD năm ngoái; ETF Ethereum cũng mất 1,8 tỷ USD.", "Năm quỹ ETF XRP giao ngay đã hút ròng lũy kế 1,76 tỷ USD, bình quân khoảng 352 triệu USD mỗi quỹ; bảy quỹ Solana thu khoảng 1,4 tỷ USD.", "James Seyffart (Bloomberg Intelligence) cho rằng XRP có tỷ lệ thâm nhập ETF so với vốn hóa thấp nhất trong các tài sản số lớn; ETF Zcash dẫn đầu về tốc độ hút vốn mỗi tháng."],
    "body": [
      {
        "p": [
          "Năm 2026, dòng vốn trên thị trường ETF tiền mã hóa giao ngay tại Mỹ phân hóa rõ: Bitcoin và Ethereum liên tục bị rút tiền, trong khi các quỹ altcoin lớn lại hút vốn, với XRP và Solana dẫn đầu.",
          "Theo số liệu công bố ngày 24/12, sản phẩm ETF giao ngay theo dõi Bitcoin trên sàn Mỹ chứng kiến 6,45 tỷ USD rút ròng trong năm nay, trái ngược hẳn với mức hút ròng 21,4 tỷ USD của năm ngoái. ETF Ethereum giao ngay cũng mất 1,8 tỷ USD.",
          "Ngược lại, khi cơ quan quản lý chứng khoán Mỹ dưới thời Chủ tịch Paul Atkins liên tiếp phê duyệt các ETF altcoin giao ngay, nhu cầu đầu tư lan sang nhiều tài sản số khác. Kể từ khi Canary Capital ra mắt ETF XRP giao ngay vào tháng 11 năm ngoái, Bitwise, Franklin Templeton, Grayscale và 21Shares lần lượt tham gia. Đến nay, 5 quỹ này đã hút ròng lũy kế 1,76 tỷ USD. ETF Solana giao ngay thu về khoảng 1,4 tỷ USD qua 7 quỹ. Tính bình quân mỗi quỹ, XRP đạt khoảng 352 triệu USD, Solana khoảng 200 triệu USD.",
          "\"Quy mô ETF có xu hướng đi theo quy mô thị trường của tài sản cơ sở\", James Seyffart, nhà phân tích ETF của Bloomberg Intelligence, nói, \"nhưng trong các tài sản số lớn, XRP có tỷ lệ thâm nhập ETF so với vốn hóa thấp nhất.\" Ông gọi các ETF memecoin, trong đó có Dogecoin, là \"thất bại hoàn toàn\".",
          "Các ETF mới niêm yết năm nay của Hyperliquid (HYPE) và Zcash (ZEC) cũng tăng trưởng nổi bật. Ba quỹ ETF Hyperliquid giao ngay của 21Shares và Bitwise (từ tháng 5) cùng Grayscale (từ tháng 6) hút ròng tổng cộng 265 triệu USD trong khoảng 6 tháng. Quỹ ETF Zcash giao ngay ZCSH, do riêng Grayscale vận hành, thu hút 200 triệu USD trong khoảng 4 tháng kể từ khi niêm yết ngày 25/8. Tính dòng vốn vào bình quân mỗi quỹ mỗi tháng, Zcash đạt khoảng 51 triệu USD, vượt xa XRP (29 triệu USD), Solana (18 triệu USD) và Hyperliquid (14 triệu USD).",
          "Matt Mena, trưởng chiến lược gia nghiên cứu tài sản số của 21Shares, cho rằng nhu cầu với các đồng coin ẩn danh (privacy coin) sẽ tăng do công nghệ AI phát triển, mối đe dọa an ninh mạng và việc giám sát tài chính ngày càng chặt."
        ]
      }
    ],
    "tags": ["XRP", "ETF", "Dòng tiền"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127369" }
  },
  {
    "slug": "ripple-cong-bo-don-sang-che-cau-noi-xrp-usd-sang-peso-mexico-ai-chia-nho-lenh",
    "image": "/thumbs/ripple-cong-bo-don-sang-che-cau-noi-xrp-usd-sang-peso-mexico-ai-chia-nho-lenh.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "Đơn sáng chế mới của Ripple nêu ví dụ chuyển USD sang peso Mexico qua XRP, kèm hệ thống chia nhỏ lệnh lớn có thể dùng AI",
    "excerpt": "Đây là đơn nối tiếp của bằng sáng chế đã được cấp; tài liệu không chỉ định XRP là tài sản thanh toán duy nhất.",
    "summary": ["Ngày 24/12, Cơ quan Sáng chế và Nhãn hiệu Mỹ (USPTO) công bố đơn US 2026/0414835 A1 của Ripple Labs, tên \"Optimizing Ledger Usage and Liquidation Operations Thereon\".", "Tài liệu nêu ví dụ thanh toán xuyên biên giới USD → XRP → MXN, với XRP làm tài sản cầu nối; Bitcoin và stablecoin cũng được nhắc là tài sản có thể được ưu tiên.", "Hệ thống dùng mô hình thanh khoản thông minh chia lệnh lớn thành các phần nhỏ (\"clip\") và lên lịch thực hiện để giảm rủi ro thất bại; việc triển khai thực tế chưa được xác nhận."],
    "body": [
      {
        "p": [
          "Một đơn xin cấp bằng sáng chế mới của Ripple Labs mô tả hệ thống thanh toán dùng tài sản số để quản lý thanh khoản trong chuyển tiền quốc tế, với ví dụ cụ thể đổi đô la Mỹ sang peso Mexico thông qua XRP. Cơ quan Sáng chế và Nhãn hiệu Mỹ (USPTO) công bố tài liệu này ngày 24/12, và tài liệu này đã được cộng đồng XRP chia sẻ trên X.",
          "Đơn mang số US 2026/0414835 A1, tên \"Optimizing Ledger Usage and Liquidation Operations Thereon\" (Tối ưu hóa việc sử dụng sổ cái và các hoạt động thanh lý trên đó). Người nộp là Ripple Labs Inc., các nhà sáng chế gồm Chuan Sun, Hope Chapman, Pilali Das, Jon Wedrogowski, Laurel Ruhlen và Bradley Chase. Đây là đơn nối tiếp của đơn 18/480,468 nộp ngày 3/10/2023, nay đã thành bằng sáng chế Mỹ số 12,619,960; hồ sơ còn dẫn một đơn tạm thời nộp ngày 3/10/2022.",
          "Đoạn 33 của tài liệu nêu ví dụ một khoản thanh toán xuyên biên giới từ USD sang MXN, trong đó XRP đóng vai trò tài sản cầu nối. Hệ thống trước hết nạp vào ví của bên giao dịch một lượng XRP tương đương, tính theo tỷ giá USD/XRP. XRP sau đó được chuyển tới ví bên nhận, nơi một sàn đổi nó sang peso theo tỷ giá XRP/MXN. Bên nhận nhận peso, còn bên gửi trả bằng USD. Quy trình có tính đến phí dịch vụ, chi phí và biến động thị trường.",
          "Phần tóm tắt mô tả hệ thống theo dõi ví của khách hàng và duy trì mức thanh khoản được phân bổ. Mô hình thanh khoản thông minh chia một giao dịch lớn thành nhiều phần nhỏ gọi là \"clip\" và lên lịch các khoảng thời gian thực hiện để giảm rủi ro giao dịch thất bại; quá trình quyết định quy mô và nhịp thực hiện có thể dùng học máy và AI.",
          "Tài liệu cũng nêu việc xếp hạng ưu tiên tài sản số theo tốc độ và chi phí khi quy đổi sang USD. Ngoài XRP, Bitcoin và stablecoin cũng được nhắc tới như những tài sản có thể được ưu tiên cao, tức XRP không phải tài sản thanh toán độc quyền. Ví dụ USD → XRP → MXN cũng đã có trong bản công bố năm 2024. Đơn sáng chế cho thấy XRP có thể được dùng làm tài sản cầu nối trong công nghệ của Ripple, nhưng việc đưa vào hệ thống thanh toán thực tế hay mở rộng sử dụng XRP vẫn chưa được xác nhận."
        ]
      }
    ],
    "tags": ["XRP", "Ripple", "Sáng chế"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/ripple-just-dropped-a-new-patent-on-using-xrp-for-global-liquidity/" }
  },
  {
    "slug": "bitcoin-vuot-50000-usd-dem-giang-sinh-sau-dao-han-quyen-chon-9-5-ty-usd",
    "image": "/thumbs/bitcoin-vuot-50000-usd-dem-giang-sinh-sau-dao-han-quyen-chon-9-5-ty-usd.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "Bitcoin vượt 50.000 USD đúng dịp Giáng sinh sau khi hơn 9,5 tỷ USD quyền chọn đáo hạn êm",
    "excerpt": "ETF Bitcoin giao ngay hút ròng 68,85 triệu USD ngày 24/12, nhưng 7 ngày gần nhất vẫn rút ròng 449,91 triệu USD.",
    "summary": ["Chiều 25/12, giá Bitcoin chạm 50.036 USD, tăng 4% trong 24 giờ, sau khi rơi về gần 41.000 USD hồi đầu tháng.", "Hơn 9,5 tỷ USD quyền chọn Bitcoin đáo hạn lúc 17h được giải quyết suôn sẻ; giá dầu giảm, cổ phiếu công nghệ AI tăng và nỗi lo lượng tử dịu bớt cùng hỗ trợ.", "ETF giao ngay hút ròng 68,85 triệu USD (1.419 BTC) ngày 24/12, nhưng 7 ngày qua vẫn rút ròng 449,91 triệu USD; Bitcoin vẫn giảm hơn 40% từ đầu năm."],
    "body": [
      {
        "p": [
          "Bitcoin đã vượt mốc 50.000 USD đúng dịp Giáng sinh. Tính đến 18h15 chiều 25/12 theo giờ Seoul, giá đứng ở 50.036 USD, cao hơn 4% so với một ngày trước. Đồng tiền này từng rơi về gần 41.000 USD hồi đầu tháng và nay đang nới rộng đà hồi phục. Hơn 9,5 tỷ USD quyền chọn Bitcoin đáo hạn lúc 17h được giải quyết suôn sẻ, giúp giá có thêm lực đẩy.",
          "Nhịp hồi đến từ nhiều yếu tố cùng lúc: giá dầu quốc tế giảm, cổ phiếu công nghệ liên quan AI đi lên và nỗi lo về điện toán lượng tử dịu bớt. Nghiên cứu về mật mã chống lượng tử do công ty AI Anthropic công bố được cho là đã góp phần cải thiện tâm lý, khi xuất hiện kỳ vọng AI vừa có thể đe dọa hệ thống mật mã của Bitcoin vừa có thể được dùng để phát triển công nghệ phòng vệ.",
          "Cá voi cũng có dấu hiệu gom hàng. Thông tin các nhà đầu tư lớn đã mua thêm hàng chục nghìn BTC trong vài ngày gần đây kích thích tâm lý thị trường, và nhà phân tích Ted cho biết trên X rằng lực mua đang đổ vào thị trường giao ngay trên Binance và Coinbase.",
          "Phía quỹ đầu tư cũng có tín hiệu tích cực: ngày 24/12, nhóm ETF giao ngay theo dõi Bitcoin hút ròng 68,85 triệu USD, tương đương 1.419 BTC. Tuy vậy, lũy kế 7 ngày gần nhất vẫn rút ròng 449,91 triệu USD, nên còn sớm để nói tâm lý nhà đầu tư tổ chức đã thực sự hồi phục.",
          "Về kỹ thuật, nhà phân tích Ali Martinez cho rằng Bitcoin đã bứt lên trên 48.000 USD sau khi hình thành mô hình tam giác cân. Giới phân tích coi 47.500 USD là hỗ trợ chính; nếu giữ được, giá có thể lên tới 56.000 USD. Dù vậy, Bitcoin vẫn giảm hơn 40% từ đầu năm, và thanh khoản mỏng dịp cuối năm có thể khiến biến động lớn hơn."
        ]
      }
    ],
    "tags": ["Bitcoin", "Giáng sinh", "Quyền chọn"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1183718" }
  },
  {
    "slug": "strive-tang-luong-bitcoin-nam-giu-490-phan-tram-len-vi-tri-thu-2",
    "image": "/thumbs/strive-tang-luong-bitcoin-nam-giu-490-phan-tram-len-vi-tri-thu-2.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "Strive tăng lượng Bitcoin nắm giữ 490% trong một năm, vươn lên doanh nghiệp giữ BTC lớn thứ 2 thế giới",
    "excerpt": "Từ 7.525 BTC vào Giáng sinh năm ngoái lên 44.350 BTC hiện nay.",
    "summary": ["Theo dữ liệu ngày 25/12, công ty niêm yết Nasdaq Strive nắm giữ 44.350 BTC, tăng khoảng 490% so với 7.525 BTC vào dịp Giáng sinh năm ngoái.", "Năm ngoái Strive mới ở nhóm khoảng top 20 doanh nghiệp giữ Bitcoin; năm nay công ty đã lên vị trí thứ 2."],
    "body": [
      {
        "p": [
          "Strive, công ty niêm yết trên sàn Nasdaq của Mỹ, đã tăng mạnh lượng Bitcoin nắm giữ trong năm qua và vươn lên vị trí doanh nghiệp tích trữ Bitcoin lớn thứ 2 thế giới.",
          "Theo dữ liệu ngày 25/12, lượng Bitcoin của Strive đã tăng từ 7.525 BTC vào dịp Giáng sinh năm ngoái lên 44.350 BTC hiện nay, tức tăng khoảng 490%.",
          "Năm ngoái, Strive mới có tên trong nhóm khoảng 20 doanh nghiệp giữ nhiều Bitcoin nhất thế giới. Năm nay, công ty đã leo lên vị trí thứ 2."
        ]
      }
    ],
    "tags": ["Bitcoin", "Strive", "Doanh nghiệp"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127347" }
  },
  {
    "slug": "arthur-hayes-podcast-bitcoin-co-the-hoi-70000-90000-usd-quy-1",
    "image": "/thumbs/arthur-hayes-podcast-bitcoin-co-the-hoi-70000-90000-usd-quy-1.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "Arthur Hayes trên podcast: Bitcoin có thể hồi lên 70.000–90.000 USD trong quý 1, nhưng nhiều khả năng chỉ là \"tia lửa cuối\" trước nguy cơ bong bóng AI vỡ",
    "excerpt": "Đồng sáng lập BitMEX cảnh báo khi cơn sốt đầu tư AI qua đỉnh, cú sốc có thể sánh với khủng hoảng tài chính 2008.",
    "summary": ["Trong cuộc phỏng vấn với podcast When Shift Happens ngày 24/12, Arthur Hayes cho rằng nhịp hồi hiện tại giống \"tia lửa cuối\" (Last Gasp) hơn là khởi đầu một chu kỳ tăng mới.", "Ông cho rằng đòn bẩy đã được xả bớt sau đợt giảm mạnh và bong bóng AI chưa vỡ, nên Bitcoin có thể hồi lên 70.000–90.000 USD trong quý 1 năm sau.", "Hayes cảnh báo bong bóng AI vỡ có thể gây cú sốc ngang khủng hoảng 2008, và thị trường tiền mã hóa chỉ vào sóng tăng thực sự khi nhà chức trách bơm thanh khoản quy mô lớn."],
    "body": [
      {
        "p": [
          "Arthur Hayes, đồng sáng lập sàn BitMEX, đã tăng tỷ trọng tiền mã hóa trong danh mục nhưng vẫn cho rằng thị trường cần thêm thời gian mới bước vào một đợt tăng giá thực sự. Xuất hiện trong tập podcast When Shift Happens hôm 24/12, ông nhận định nhịp hồi lần này giống một \"tia lửa cuối\" (Last Gasp) hơn là điểm khởi đầu của chu kỳ tăng mới.",
          "\"Một lượng lớn đòn bẩy đã được xả bớt sau đợt giảm mạnh gần đây, trong khi bong bóng đầu tư trí tuệ nhân tạo (AI) vẫn chưa vỡ, nên quý 1 năm sau có thể xuất hiện thêm một nhịp tăng\", Hayes nói. \"Trong quá trình đó, Bitcoin có khả năng hồi lên vùng 70.000–90.000 USD.\"",
          "Tuy nhiên, ông cảnh báo: \"Sau khi cơn sốt đầu tư AI chạm đỉnh, một cú sốc ngang tầm khủng hoảng tài chính toàn cầu năm 2008 có thể xảy ra. Nếu bong bóng AI vỡ, các tài sản rủi ro như cổ phiếu và tiền mã hóa có thể đồng loạt lao dốc.\"",
          "Việc Hayes gần đây quay sang quan điểm lạc quan bắt nguồn từ chuyện ngân hàng trung ương Mỹ (Fed) nối lại việc mở rộng bảng cân đối. Trong bài đăng trên blog ngày 14/12, ông cũng cho rằng lượng tiền bơm ra thị trường là biến số quan trọng với giá Bitcoin hơn lãi suất, và đánh giá tích cực việc Fed quay lại mua tín phiếu kho bạc ngắn hạn.",
          "\"Chỉ khi nhà chức trách tài chính bơm thanh khoản quy mô lớn sau khi bong bóng AI vỡ, thị trường tiền mã hóa mới có thể bước vào một đợt tăng giá thực sự\", ông nói."
        ]
      }
    ],
    "tags": ["Bitcoin", "Arthur Hayes", "Bong bóng AI"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127331" }
  },
  {
    "slug": "bnb-chain-hard-fork-hooke-thang-1-ho-tro-chu-ky-khang-luong-tu",
    "image": "/thumbs/bnb-chain-hard-fork-hooke-thang-1-ho-tro-chu-ky-khang-luong-tu.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "BNB Chain lên kế hoạch hard fork \"Hooke\" vào giữa – cuối tháng 1, thêm khả năng xác minh chữ ký kháng lượng tử",
    "excerpt": "Tính năng là tùy chọn cho người dùng tài khoản thông minh; người dùng ví hiện tại không phải chuyển tài sản hay đổi khóa riêng.",
    "summary": ["Ngày 24/12, BNB Chain cho biết sẽ tiến hành hard fork \"Hooke\" trên mainnet BNB Smart Chain (BSC) vào khoảng giữa đến cuối tháng 1 năm sau; thời điểm cụ thể và phiên bản client sẽ công bố sau.", "Đề xuất BEP-736 bổ sung hỗ trợ hai thuật toán chữ ký ML-DSA-65 và SLH-DSA-SHA2-128s; người dùng tài khoản thông minh có thể tự chọn bật xác thực kháng lượng tử.", "BNB Chain cũng đưa vào hệ thống quản lý khóa ký của các block builder MEV ngay trên chuỗi, không cần hard fork riêng."],
    "body": [
      {
        "p": [
          "BNB Chain chuẩn bị đưa chuẩn chữ ký hậu lượng tử (PQC) vào mạng lưới nhằm ứng phó mối đe dọa tiềm tàng từ điện toán lượng tử. Hôm 24/12, dự án cho biết sẽ tiến hành hard fork mang tên \"Hooke\" trên mainnet BNB Smart Chain (BSC) vào khoảng giữa đến cuối tháng 1 năm sau. Thời điểm áp dụng cụ thể và phiên bản client mainnet sẽ được công bố sau.",
          "Trọng tâm của lần nâng cấp là bổ sung khả năng xác minh chữ ký điện tử kháng lượng tử. Thông qua đề xuất cải tiến BEP-736, BNB Chain hỗ trợ hai thuật toán chữ ký \"ML-DSA-65\" và \"SLH-DSA-SHA2-128s\".",
          "Chức năng xác thực kháng lượng tử là tùy chọn, người dùng tài khoản thông minh có thể tự bật. Người dùng ví hiện tại không cần chuyển tài sản hay thay đổi khóa riêng.",
          "Cùng với đó, BNB Chain giới thiệu hệ thống quản lý khóa ký của các block builder MEV (giá trị khai thác tối đa) ngay trên blockchain. Hệ thống tự động đồng bộ các địa chỉ ký đã được phê duyệt và có thể áp dụng mà không cần một hard fork riêng."
        ]
      }
    ],
    "tags": ["BNB Chain", "Hard fork", "PQC"],
    "coins": ["BNB"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127329" }
  },
  {
    "slug": "70000-btc-ngu-dong-tren-10-nam-di-chuyen-trong-mot-nam-gan-nua-vao-thang-12",
    "image": "/thumbs/70000-btc-ngu-dong-tren-10-nam-di-chuyen-trong-mot-nam-gan-nua-vao-thang-12.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "Hơn 70.000 BTC nằm im trên 10 năm đã di chuyển trong một năm qua, gần một nửa dồn vào tháng 12",
    "excerpt": "Riêng ngày 3–9/12 có 26.890,80 BTC dịch chuyển, chiếm 38% cả năm; nhiều nhất là các địa chỉ tạo năm 2009 với lô đúng 50 BTC.",
    "summary": ["Trong một năm tính đến 23/12, tổng cộng 70.725,84 BTC từ 1.552 địa chỉ không hoạt động trên 10 năm đã di chuyển, khoảng 3,3 tỷ USD theo giá 46.915 USD ngày 23/12.", "Từ 1 đến 23/12 có 33.757,76 BTC từ 583 địa chỉ di chuyển, chiếm 47,7% cả năm; bình quân mỗi ngày gấp khoảng 13,6 lần mức bình quân của 343 ngày trước đó.", "Các địa chỉ tạo năm 2009 chiếm phần lớn nhất với 13.050,01 BTC, đa số chuyển theo lô đúng 50 BTC, khớp với phần thưởng khai thác thời kỳ đầu."],
    "body": [
      {
        "p": [
          "Hơn 70.000 BTC từng nằm yên trên 10 năm đã dịch chuyển trên chuỗi trong năm qua, và gần một nửa số đó dồn vào riêng tháng 12, theo số liệu tổng hợp được công bố hôm 24/12.",
          "Trong một năm tính đến ngày 23/12, tổng cộng 70.725,84 BTC đã di chuyển từ 1.552 địa chỉ không hoạt động. Theo giá Bitcoin ngày 23/12 là 46.915 USD, lượng coin này trị giá khoảng 3,3 tỷ USD. Thời gian nằm im bình quân là 13,02 năm, có địa chỉ lên tới 17,58 năm. Mỗi lần chuyển trung bình 45,57 BTC, trung vị 29,45 BTC.",
          "Tháng 12 là thời điểm dịch chuyển tập trung nhất. Từ ngày 1 đến 23/12, 33.757,76 BTC từ 583 địa chỉ đã được chuyển đi, chiếm 47,7% cả năm. Lượng di chuyển bình quân mỗi ngày trong tháng 12 là 1.467,7 BTC, gấp khoảng 13,6 lần mức 107,8 BTC của 343 ngày trước đó. Riêng 7 ngày từ 3 đến 9/12 đã có 26.890,80 BTC dịch chuyển, chiếm 38% cả năm.",
          "Xét theo năm tạo địa chỉ, các địa chỉ từ năm 2009, năm đầu tiên Bitcoin ra đời, chiếm phần lớn nhất: 261 địa chỉ chuyển đi tổng cộng 13.050,01 BTC, trong đó 237 địa chỉ được tạo vào tháng 12/2009. Phần lớn các lần chuyển là đúng 50 BTC, khớp với phần thưởng khai thác thời kỳ đầu. Các địa chỉ tạo năm 2010 chuyển thêm 9.790 BTC, nâng tổng giá trị của hai nhóm 2009–2010 lên khoảng 1,072 tỷ USD."
        ]
      }
    ],
    "tags": ["Bitcoin", "Ví cổ", "Ví ngủ đông"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127336" }
  },
  {
    "slug": "volatility-shares-gop-co-phieu-etf-tuong-lai-xrp-xrpi-ty-le-10-1",
    "image": "/thumbs/volatility-shares-gop-co-phieu-etf-tuong-lai-xrp-xrpi-ty-le-10-1.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "Volatility Shares gộp cổ phiếu ETF tương lai XRP (XRPI) theo tỷ lệ 10:1, người giữ từ 9 cổ phiếu trở xuống có thể bị trả hết bằng tiền mặt",
    "excerpt": "Việc gộp áp dụng từ phiên mở cửa ngày 29/12; phần cổ phiếu lẻ được mua lại bằng tiền và chuyển vào tài khoản chứng khoán.",
    "summary": ["Theo bản bổ sung bản cáo bạch nộp ngày 22/12, Volatility Shares Trust sẽ gộp cổ phiếu ETF tương lai XRP niêm yết trên Nasdaq (XRPI) theo tỷ lệ 10 thành 1 từ phiên mở cửa ngày 29/12.", "Nếu công ty chứng khoán áp dụng theo từng tài khoản, người giữ 9 cổ phiếu sẽ còn 0,9 cổ phiếu và được trả toàn bộ bằng tiền, khoảng 36,72 USD theo NAV 4,08 USD ngày 23/12.", "XRPI không giữ XRP giao ngay mà nắm 1.501 hợp đồng tương lai XRP trên CME kỳ hạn tháng 1/2027, giá trị danh nghĩa khoảng 58 triệu USD, tương đương 99,97% tài sản ròng."],
    "body": [
      {
        "p": [
          "Nhà phát hành quỹ Volatility Shares của Mỹ sẽ gộp cổ phiếu quỹ ETF tương lai XRP của mình theo tỷ lệ 10 thành 1. Hệ quả là những nhà đầu tư nhỏ đang giữ từ 9 cổ phiếu trở xuống có thể bị trả lại toàn bộ khoản đầu tư bằng tiền mặt.",
          "Theo bản bổ sung bản cáo bạch nộp ngày 22/12, Volatility Shares Trust công bố kế hoạch gộp cổ phiếu của quỹ ETF tương lai XRP niêm yết trên Nasdaq, mã XRPI. Việc gộp áp dụng từ phiên mở cửa ngày 29/12, cứ 10 cổ phiếu cũ thành 1 cổ phiếu mới. Phần lẻ dưới 1 cổ phiếu phát sinh trong quá trình này sẽ được mua lại bằng tiền và chuyển vào tài khoản chứng khoán của nhà đầu tư.",
          "Nếu công ty chứng khoán áp dụng việc gộp theo từng tài khoản, người đang giữ 9 cổ phiếu sẽ còn 0,9 cổ phiếu sau khi gộp và được thanh toán toàn bộ bằng tiền. Tính theo giá trị tài sản ròng (NAV) mỗi cổ phiếu ngày 23/12 là 4,08 USD, họ nhận khoảng 36,72 USD và khoản đầu tư vào XRP qua XRPI kết thúc. Người giữ 10 cổ phiếu sẽ còn 1 cổ phiếu, giá trị tài sản không đổi; người giữ 15 cổ phiếu còn 1 cổ phiếu và nhận lại tiền cho phần 0,5 cổ phiếu dư.",
          "XRPI không trực tiếp nắm XRP giao ngay mà bám theo biến động giá thông qua hợp đồng tương lai. Tính đến ngày 24/12, quỹ nắm 1.501 hợp đồng tương lai XRP trên Sàn Giao dịch Hàng hóa Chicago (CME) đáo hạn tháng 1/2027, giá trị danh nghĩa khoảng 58 triệu USD, tương đương 99,97% tài sản ròng của quỹ. Mỗi hợp đồng tương lai XRP tiêu chuẩn trên CME tương ứng 50.000 XRP, nên tổng quy mô danh nghĩa là 75,05 triệu XRP. Các hợp đồng được thanh toán bằng USD khi đáo hạn, không có giao nhận XRP thật.",
          "Volatility Shares lưu ý việc thanh toán tiền mặt cho phần cổ phiếu lẻ có thể phát sinh nghĩa vụ thuế với một số nhà đầu tư. Sau khi gộp, mã XRPI vẫn giữ nguyên nhưng mã định danh chứng khoán CUSIP sẽ thay đổi."
        ]
      }
    ],
    "tags": ["XRP", "Volatility Shares", "XRPI"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127314" }
  },
  {
    "slug": "jurrien-timmer-fidelity-bitcoin-co-the-tang-cung-chung-khoan-nam-sau",
    "image": "/thumbs/jurrien-timmer-fidelity-bitcoin-co-the-tang-cung-chung-khoan-nam-sau.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "Jurrien Timmer của Fidelity: Đoán sai đáy 58.000 USD, nhưng Bitcoin có thể đi lên cùng chứng khoán năm sau",
    "excerpt": "Ông cho rằng Bitcoin hiện ở mức giá đáng tích lũy như một công cụ phòng hộ rủi ro cực đoan, giống vàng.",
    "summary": ["Ngày 24/12, giám đốc vĩ mô toàn cầu của Fidelity Jurrien Timmer viết trên X rằng Bitcoin \"vẫn thấp hơn nhiều so với 58.000 USD\" và ông đã đoán sai khi kỳ vọng thị trường giá xuống kết thúc quanh mức này.", "Theo ông, nếu Bitcoin chịu ảnh hưởng của thanh khoản toàn cầu và khẩu vị rủi ro đầu cơ, thì hiện nó không được hưởng lợi từ bên nào.", "Timmer dự báo nếu định giá chứng khoán phục hồi năm sau, Bitcoin nhiều khả năng tăng theo, và cho rằng giá hiện tại đáng để tích lũy như công cụ phòng hộ, giống vàng."],
    "body": [
      {
        "p": [
          "Jurrien Timmer, giám đốc mảng vĩ mô toàn cầu của Fidelity, cho rằng Bitcoin có thể bật lên cùng đà phục hồi của thị trường chứng khoán năm sau, dù ông thừa nhận đã đoán sai điểm đáy năm nay.",
          "\"Bitcoin vẫn đang ở thấp hơn nhiều so với 58.000 USD\", Timmer viết trên X ngày 24/12 (giờ Mỹ). \"Ban đầu tôi kỳ vọng thị trường giá xuống của chu kỳ 4 năm sẽ kết thúc quanh vùng giá này trong năm nay, nhưng nhận định đó đã sai.\"",
          "Ông phân tích: \"Nếu Bitcoin là tài sản chịu ảnh hưởng của thanh khoản toàn cầu và khẩu vị rủi ro đầu cơ, thì hiện nó chẳng được hưởng lợi từ bên nào.\"",
          "Dù vậy, Timmer dự báo nếu định giá thị trường chứng khoán phục hồi trong năm tới, Bitcoin nhiều khả năng cũng sẽ tăng theo. \"Cũng như vàng, Bitcoin đang giao dịch ở mức giá đáng để tích lũy như một công cụ phòng hộ trước rủi ro thị trường cực đoan\", ông viết."
        ]
      }
    ],
    "tags": ["Bitcoin", "Fidelity", "Jurrien Timmer"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127326" }
  },
  {
    "slug": "irs-ket-thuc-uu-dai-chon-lo-bitcoin-tinh-gia-von-tu-1-1",
    "image": "/thumbs/irs-ket-thuc-uu-dai-chon-lo-bitcoin-tinh-gia-von-tu-1-1.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "Ưu đãi tạm thời của IRS về chọn lô tính giá vốn tiền mã hóa hết hạn 31/12: từ năm sau muốn chọn lô khi bán Bitcoin phải chỉ định trên sàn",
    "excerpt": "Không có chỉ định, sàn sẽ áp dụng FIFO, coi lô mua sớm nhất là lô được bán trước; trong một ví dụ, cùng một lệnh bán, lãi lỗ chịu thuế có thể chênh tới 40.000 USD.",
    "summary": ["Ưu đãi tạm thời của Sở Thuế vụ Mỹ (IRS) cho phép nhà đầu tư tự chỉ định lô tiền mã hóa bị bán bằng sổ sách riêng sẽ kết thúc ngày 31/12.", "Từ 1/1, chỉ thị bán đã đăng ký trên sàn sẽ là căn cứ tính lãi lỗ chịu thuế; không có chỉ thị thì áp dụng nhập trước xuất trước (FIFO).", "Ví dụ bán 1 BTC giá 50.000 USD: tính theo lô mua 30.000 USD là lãi 20.000 USD, theo lô mua 70.000 USD là lỗ 20.000 USD, chênh 40.000 USD."],
    "body": [
      {
        "p": [
          "Nhà đầu tư tiền mã hóa ở Mỹ có thể chịu gánh nặng thuế rất khác nhau khi bán Bitcoin từ năm sau, tùy vào cách xác định giá vốn. Ưu đãi tạm thời của Sở Thuế vụ Mỹ (IRS) về việc chỉ định lô tài sản bị bán sẽ kết thúc vào ngày 31/12.",
          "Từ ngày 1/1, chỉ thị bán đã đăng ký trên sàn giao dịch sẽ trở thành căn cứ để tính lãi lỗ chịu thuế. Với Bitcoin, dù bán ở cùng một mức giá, lãi lỗ chịu thuế có thể chênh lệch lớn tùy việc số coin bán ra được coi là mua vào lúc nào. Chẳng hạn, khi bán 1 BTC giá 50.000 USD, nếu tính theo lô mua ở 30.000 USD thì phát sinh lãi 20.000 USD; nếu tính theo lô mua ở 70.000 USD thì lại là khoản lỗ 20.000 USD. Cùng một giao dịch, phần lãi lỗ chịu thuế chênh tới 40.000 USD.",
          "Hiện tại, theo ưu đãi tạm thời, nhà đầu tư có thể tự chỉ định từng lô mua vào (tax lot) làm căn cứ tính thuế bằng sổ sách giao dịch của riêng mình cho tới thời điểm bán. Nhưng từ năm sau, họ phải chỉ định trực tiếp lô đó trên sàn chậm nhất vào lúc bán hoặc cài đặt trước thứ tự bán. Nếu không có chỉ thị riêng, phương pháp nhập trước xuất trước (FIFO) sẽ được áp dụng, tức lô mua sớm nhất được coi là bán trước.",
          "Tuy nhiên, chức năng chỉ định lô khác nhau giữa các sàn. Coinbase hỗ trợ chọn từng lô khi bán theo giá thị trường trong giao dịch nhanh trên ứng dụng di động, nhưng không có chức năng này với lệnh giới hạn và trên bản web. Robinhood cũng cho chọn lô khi bán theo số lượng coin, nhưng hạn chế khi đặt lệnh theo số tiền USD.",
          "Lời khuyên được đưa ra là đợi đến mùa khai thuế mới chọn lô thì đã quá muộn; nhà đầu tư nên chỉ định rõ lô bán ngay lúc giao dịch hoặc cài sẵn quy tắc bán trên sàn từ trước."
        ]
      }
    ],
    "tags": ["Bitcoin", "IRS", "Thuế"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127320" }
  },
  {
    "slug": "ripple-vao-nhom-nganh-tai-san-so-cua-ireland-cung-blackrock-bny-barclays",
    "image": "/thumbs/ripple-vao-nhom-nganh-tai-san-so-cua-ireland-cung-blackrock-bny-barclays.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "Ripple được chọn vào Nhóm ngành Tài sản số mới của Ireland, ngồi cùng BlackRock, BNY, Barclays và Kraken",
    "excerpt": "Matt Osborne, giám đốc chính sách châu Âu của Ripple, là một trong 15 chuyên gia được Bộ Tài chính Ireland bổ nhiệm.",
    "summary": ["Ngày 23/12, Bộ Tài chính Ireland công bố danh sách 15 chuyên gia của Nhóm ngành Tài sản số (DAIG) do Quốc vụ khanh phụ trách dịch vụ tài chính Robert Troy lựa chọn.", "Đại diện Ripple là Matt Osborne, giám đốc chính sách khu vực châu Âu; nhóm còn có đại diện BlackRock Ireland, BNY, Barclays, Payward (công ty mẹ Kraken), Invesco, Consensys, PwC Ireland, EY Ireland và U.S. Bank Europe.", "Lãnh đạo ngành dịch vụ tài chính Alan Duffy được bổ nhiệm làm chủ tịch; nhóm là kênh để giới chuyên môn góp ý vào cách Ireland tiếp cận tài sản số."],
    "body": [
      {
        "p": [
          "Ireland vừa tiến thêm một bước trong việc đưa tài sản số vào ngành dịch vụ tài chính, và Ripple có mặt trong bước đi này. Ngày 23/12, Bộ Tài chính Ireland công bố thành viên Nhóm ngành Tài sản số (Digital Assets Industry Group, DAIG) mới thành lập, trong đó Ripple ngồi cùng đại diện của BlackRock, BNY, Barclays và Kraken.",
          "Quốc vụ khanh phụ trách dịch vụ tài chính Robert Troy đã chọn 15 chuyên gia sau một vòng mời bày tỏ quan tâm, đồng thời bổ nhiệm Alan Duffy, một lãnh đạo trong ngành dịch vụ tài chính, làm chủ tịch nhóm.",
          "Đại diện cho Ripple là Matt Osborne, giám đốc chính sách khu vực châu Âu. Phía BlackRock Ireland là giám đốc vận hành Tom McGrath; BNY cử Adrian White, trưởng bộ phận đại lý chuyển nhượng tài sản số toàn cầu; Barclays cử Gulru Atak Gundem, trưởng mảng ngân hàng giao dịch châu Âu. Payward, công ty mẹ của Kraken, tham gia qua Andrew Mulvenny, CEO sàn giao dịch kiêm trưởng mảng giao dịch giao ngay.",
          "Nhóm còn có đại diện của Invesco, Consensys, PwC Ireland, EY Ireland và U.S. Bank Europe, trải rộng từ quản lý tài sản, ngân hàng, token hóa, giao dịch đến công nghệ blockchain. DAIG là kênh để giới chuyên môn đóng góp ý kiến vào cách Ireland tiếp cận tài sản số, đồng thời tạo cơ hội đối thoại giữa định chế tài chính truyền thống và các công ty blockchain.",
          "Với Ripple, đây là cơ hội mang kinh nghiệm về hạ tầng blockchain và thanh toán xuyên biên giới vào các cuộc thảo luận chính sách. Các khuyến nghị và hoạt động tiếp theo của nhóm sẽ là điều đáng theo dõi."
        ]
      }
    ],
    "tags": ["XRP", "Ripple", "Ireland"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/ripple-xrp-selected-beside-blackrock-in-ireland-heres-what-happening/" }
  },
  {
    "slug": "zerps-cho-doi-xrp-lay-47-co-phieu-token-hoa-apple-nvidia-tesla-tren-xrpl",
    "image": "/thumbs/zerps-cho-doi-xrp-lay-47-co-phieu-token-hoa-apple-nvidia-tesla-tren-xrpl.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "Zerps ra mắt tính năng đổi XRP lấy 47 cổ phiếu và quỹ token hóa như Apple, Nvidia, Tesla ngay trên XRP Ledger",
    "excerpt": "Token do SODAX phát hành trên XRPL, mỗi token được bảo chứng bằng token cổ phiếu Robinhood phát hành trên Robinhood Chain.",
    "summary": ["Ngày 23/12, Zerps ra mắt tính năng hoán đổi cho phép người dùng đổi XRP lấy bản token hóa của Apple, Nvidia, Tesla và 44 cổ phiếu, quỹ khác.", "SODAX cung cấp hạ tầng khớp lệnh và phát hành token trên XRP Ledger; mỗi token được bảo chứng bằng token cổ phiếu do Robinhood phát hành trên Robinhood Chain.", "Các token này chỉ mang lại khả năng tiếp xúc với biến động giá, không mang quyền sở hữu công ty, quyền biểu quyết hay quyền đòi tài sản của cổ đông."],
    "body": [
      {
        "p": [
          "Người nắm XRP giờ có thể đổi trực tiếp sang bản token hóa của Apple, Nvidia, Tesla và 44 cổ phiếu, quỹ khác ngay trên XRP Ledger. Zerps đã ra mắt tính năng hoán đổi cổ phiếu ngày 23/12, theo thông tin được tài khoản BSCN (@BSCNews) đăng trên X.",
          "Danh sách 47 tài sản gồm cả Microsoft, Amazon, Netflix, Coinbase, cùng quỹ SPY theo chỉ số S&P 500 và quỹ GLD theo giá vàng. Người dùng chọn tài sản, thanh toán bằng XRP, và token sẽ về ví XRPL của họ, không cần đổi sang tiền pháp định.",
          "SODAX cung cấp hạ tầng khớp lệnh và phát hành các token này trên sổ cái. Mỗi token được bảo chứng bằng một token cổ phiếu do Robinhood phát hành trên Robinhood Chain. SODAX đã tích hợp XRP Ledger vào ngày 8/12, giúp cả 47 tài sản sẵn sàng để hoán đổi; Zerps giờ đưa chức năng đó vào giao diện giao dịch của mình.",
          "Cần lưu ý, các token này chỉ mang lại khả năng tiếp xúc với biến động giá chứ không phải quyền sở hữu công ty. Người nắm token không có quyền biểu quyết của cổ đông hay quyền đòi tài sản đối với các công ty đó. Một thành viên cộng đồng nhấn mạnh tầm quan trọng của cơ chế quy đổi rõ ràng và biện pháp bảo vệ trước rủi ro đối tác, trong khi một người khác lưu ý số XRP nhận về khi đổi ngược có thể thay đổi theo giá thị trường.",
          "Tác động tới nhu cầu XRP, nếu có, sẽ phụ thuộc vào mức độ sử dụng và khối lượng giao dịch thực tế."
        ]
      }
    ],
    "tags": ["XRP", "Zerps", "Cổ phiếu token hóa"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/xrp-holders-can-now-buy-tokenized-apple-nvidia-and-tesla-heres-how/" }
  },
  {
    "slug": "sberbank-mo-giao-dich-bitcoin-ethereum-cho-toan-bo-khach-hang",
    "image": "/thumbs/sberbank-mo-giao-dich-bitcoin-ethereum-cho-toan-bo-khach-hang.jpg",
    "locale": "vi",
    "date": "2026-12-25",
    "kind": "news",
    "title": "Ngân hàng lớn nhất Nga Sberbank mở giao dịch Bitcoin, Ethereum cho mọi khách hàng, hơn 40.000 đơn mở ví",
    "excerpt": "Việc ngân hàng thương mại lớn nhất Nga cung cấp dịch vụ cho khách hàng phổ thông được kỳ vọng mở rộng kênh tiếp cận tiền mã hóa qua ngân hàng.",
    "summary": ["Theo tin đưa hôm 24/12, Sberbank đã bắt đầu cho toàn bộ khách hàng giao dịch Bitcoin và Ethereum.", "Số đơn đăng ký mở ví tài sản số gửi tới Sberbank đã vượt 40.000.", "Động thái được kỳ vọng mở rộng khả năng tiếp cận đầu tư tiền mã hóa qua hệ thống ngân hàng truyền thống ở Nga."],
    "body": [
      {
        "p": [
          "Sberbank, ngân hàng lớn nhất nước Nga, đã ra mắt dịch vụ giao dịch Bitcoin và Ethereum dành cho toàn bộ khách hàng. Theo thông tin ngày 24/12 (giờ địa phương), ngân hàng này bắt đầu hỗ trợ mọi khách hàng mua bán Bitcoin và Ethereum.",
          "Số đơn đăng ký mở ví tài sản số gửi tới Sberbank đã vượt mốc 40.000.",
          "Khi ngân hàng thương mại lớn nhất Nga cung cấp dịch vụ giao dịch tiền mã hóa cho khách hàng phổ thông, khả năng tiếp cận đầu tư tài sản số thông qua hệ thống tài chính truyền thống được dự báo sẽ mở rộng."
        ]
      }
    ],
    "tags": ["Nga", "Sberbank", "Ngân hàng"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127310" }
  },
  {
    "slug": "validator-vet-xrp-se-khang-luong-tu-truoc-cac-dinh-che-tai-chinh",
    "image": "/thumbs/validator-vet-xrp-se-khang-luong-tu-truoc-cac-dinh-che-tai-chinh.jpg",
    "locale": "vi",
    "date": "2026-12-24",
    "kind": "news",
    "title": "Validator XRPL Vet: \"XRP sẽ kháng lượng tử trước các định chế tài chính\", gợi ý ngân hàng dùng XRP Ledger thay vì tự nâng cấp",
    "excerpt": "Bình luận được đưa ra sau khi lãnh đạo hai ủy ban Hạ viện Mỹ gửi thư giục giới tài chính sớm thay mật mã cũ bằng chuẩn hậu lượng tử.",
    "summary": ["Ngày 23/12, validator XRPL Vet viết trên X rằng \"XRP sẽ đạt kháng lượng tử trước khi các định chế tài chính làm được\".", "Theo ông, cách dễ nhất để các tổ chức tài chính chuyển sang hậu lượng tử là dùng XRP Ledger, có hạ tầng thanh toán 24/7, token hóa và trao đổi, thay vì tự nâng cấp hệ thống cũ.", "Ông phản hồi tin các nghị sĩ French Hill, Maxine Waters, Rick Crawford và Jim Himes gửi thư kêu gọi giới tài chính bắt đầu chuyển đổi, trong đó các nghị sĩ gọi đây là \"nhiệm vụ không được phép thất bại\"."],
    "body": [
      {
        "p": [
          "Validator XRP Ledger có tên Vet cho rằng các định chế tài chính có thể tránh được những đợt nâng cấp hạ tầng tốn kém nếu dùng XRP Ledger, trong lúc ngành tài chính chuẩn bị bước vào giai đoạn mật mã hậu lượng tử. \"Các định chế tài chính đang được kêu gọi chuyển sang hậu lượng tử. Chúng ta cũng biết XRP sẽ đạt kháng lượng tử trước khi họ làm được\", ông viết trên X ngày 23/12.",
          "\"Cách dễ nhất để các tổ chức chuyển sang hậu lượng tử là áp dụng XRP Ledger, có được hạ tầng tài chính hoạt động 24/7 cùng khả năng token hóa và trao đổi\", Vet viết tiếp. Theo ông, cách này có thể giúp tổ chức tránh được quy trình thay thế hoặc cập nhật hạ tầng tài chính lỗi thời vốn tốn kém và phức tạp, bằng cách dùng chung một mạng blockchain thay vì mỗi nơi tự hiện đại hóa hệ thống của mình.",
          "Bình luận của Vet là phản hồi cho bài đăng của cựu nhà báo Fox Business Eleanor Terrett. Theo Terrett, lãnh đạo lưỡng đảng của Ủy ban Dịch vụ Tài chính và Ủy ban Tình báo Hạ viện Mỹ, gồm các nghị sĩ French Hill, Maxine Waters, Rick Crawford và Jim Himes, đã gửi thư kêu gọi các định chế tài chính bắt tay ngay vào quá trình đổi hệ mật mã sang chuẩn chống được máy lượng tử.",
          "Bức thư dẫn những bước tiến nhanh của trí tuệ nhân tạo như một phần mối lo, và coi việc chuyển đổi là ưu tiên quốc gia: \"Đây là nhiệm vụ không được phép thất bại đối với cả nền kinh tế lẫn an ninh quốc gia của chúng ta.\" Thư được gửi đồng thời tới 48 tổ chức trong ngành, gồm Hiệp hội Ngân hàng Mỹ, Viện Chính sách Ngân hàng và bốn tổ chức vận động cho tiền mã hóa là Blockchain Association, Crypto Council for Innovation, Global Blockchain Business Council và Digital Chamber.",
          "Trước đó, Ripple và Quỹ XRPL đã đặt mục tiêu chuyển XRP Ledger sang hệ bảo mật kháng lượng tử trong năm 2027, với cuộc bỏ phiếu của validator dự kiến bắt đầu trước cuối quý 1/2027."
        ]
      }
    ],
    "tags": ["XRP", "Vet", "Ngân hàng"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/xrpl-validator-vet-xrp-will-go-quantum-before-financial-institutions-heres-why/" }
  },
  {
    "slug": "vu-hack-butter-network-lan-sang-tron-thiet-hai-len-3-17-trieu-usd",
    "image": "/thumbs/vu-hack-butter-network-lan-sang-tron-thiet-hai-len-3-17-trieu-usd.jpg",
    "locale": "vi",
    "date": "2026-12-24",
    "kind": "news",
    "title": "Vụ hack Butter Network lan sang mạng Tron, tổng thiệt hại lên khoảng 3,17 triệu USD",
    "excerpt": "Kẻ tấn công rút thêm 372.000 USD, chủ yếu là USDT, trên Tron sau khi đã đánh vào bốn blockchain khác qua lỗ hổng Router V3.",
    "summary": ["Công ty bảo mật Blockaid cho biết trên X rằng vụ hack Butter Network đã lan sang Tron; kẻ tấn công rút 372.000 USD qua ba lần, phần lớn là USDT.", "Trước đó, các cuộc tấn công đã diễn ra trên Ethereum, BSC, Arbitrum và Base với khoảng 179 ví bị ảnh hưởng và 2,8 triệu USD thiệt hại; cộng phần trên Tron là 3,172 triệu USD.", "Kẻ tấn công khai thác lỗ hổng của hợp đồng thông minh Router V3; Blockaid khuyên người dùng thu hồi ngay quyền dùng token đã cấp cho router này trên mọi blockchain."],
    "body": [
      {
        "p": [
          "Vụ hack nhắm vào Butter Network, nền tảng tổng hợp cầu nối chuỗi chéo, đã lan từ Ethereum và nhiều mạng khác sang Tron. \"Vụ hack Butter Network đã lan sang Tron\", công ty bảo mật blockchain Blockaid cho biết trên X.",
          "Trên mạng Tron, kẻ tấn công đã rút tổng cộng 372.000 USD tiền mã hóa qua ba lần. Phần lớn tài sản bị lấy là stablecoin Tether (USDT).",
          "Trước đó cùng ngày, Blockaid thông báo các cuộc tấn công nhắm vào Butter Network đã xảy ra trên bốn blockchain là Ethereum, BNB Smart Chain (BSC), Arbitrum và Base. Theo thống kê ban đầu của Blockaid, khoảng 179 ví bị ảnh hưởng với thiệt hại 2,8 triệu USD. Cộng thêm phần thiệt hại mới trên Tron, tổng số lên tới 3,172 triệu USD.",
          "Butter Network là giao thức hỗ trợ trao đổi tiền mã hóa giữa các blockchain khác nhau. Kẻ tấn công đã khai thác lỗ hổng trong \"Router V3\", hợp đồng thông minh thiết lập lộ trình trao đổi token của Butter Network.",
          "Blockaid cảnh báo thiệt hại có thể tiếp tục phát sinh trên các blockchain khác như Optimism. Công ty khuyến nghị người dùng lập tức thu hồi quyền sử dụng token đã cấp cho router này trên mọi blockchain từng dùng Butter Network."
        ]
      }
    ],
    "tags": ["TRON", "Butter Network", "Hack"],
    "coins": ["TRX"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127291" }
  },
  {
    "slug": "citigroup-phat-hanh-trai-phieu-cau-truc-gan-ibit-lai-39-7-nam",
    "image": "/thumbs/citigroup-phat-hanh-trai-phieu-cau-truc-gan-ibit-lai-39-7-nam.jpg",
    "locale": "vi",
    "date": "2026-12-24",
    "kind": "news",
    "title": "Citigroup chuẩn bị phát hành trái phiếu cấu trúc gắn với ETF Bitcoin IBIT, lãi quy năm khoảng 39,7% kèm \"coupon ghi nhớ\"",
    "excerpt": "Nếu IBIT giảm quá 20% lúc đáo hạn, nhà đầu tư chịu lỗ gấp 1,25 lần phần giảm vượt ngưỡng; giá lên thì được mua lại sớm.",
    "summary": ["Theo bản cáo bạch sơ bộ nộp SEC ngày 24/12, Citigroup Global Markets Holdings bắt đầu thủ tục phát hành trái phiếu cấu trúc dựa trên quỹ IBIT do BlackRock quản lý.", "Trái phiếu phát hành ngày 29/12, đáo hạn 29/12/2027, mệnh giá 1.000 USD; mỗi tháng trả lãi quy năm khoảng 39,7% nếu IBIT không đóng cửa dưới 80% giá tham chiếu ban đầu.", "Phần giảm đến 20% được bảo vệ, nhưng phần vượt 20% chịu lỗ gấp 1,25 lần; IBIT giảm 40% lúc đáo hạn thì nhà đầu tư mất 25% vốn gốc."],
    "body": [
      {
        "p": [
          "Ngân hàng lớn Citigroup của Mỹ sắp tung ra một loại trái phiếu lãi suất cao gắn với quỹ ETF Bitcoin giao ngay của BlackRock. Với mức lãi quy năm gần 40%, sản phẩm đang thu hút sự chú ý của giới đầu tư Phố Wall muốn tiếp xúc Bitcoin mà không phải mua trực tiếp.",
          "Theo bản cáo bạch sơ bộ Citigroup nộp lên SEC ngày 24/12 (giờ Mỹ), công ty con Citigroup Global Markets Holdings đã bắt đầu thủ tục phát hành trái phiếu cấu trúc có tài sản cơ sở là quỹ ETF Bitcoin mã IBIT của BlackRock. Trái phiếu sẽ được phát hành ngày 29/12 và đáo hạn ngày 29/12/2027, mệnh giá 1.000 USD mỗi đơn vị.",
          "Cấu trúc khá giống sản phẩm chứng khoán liên kết cổ phiếu (ELS) phổ biến ở Hàn Quốc. Vào mỗi ngày định giá hằng tháng, chỉ cần giá đóng cửa của IBIT không rơi xuống dưới 80% giá tham chiếu ban đầu, nhà đầu tư được nhận lãi quy năm khoảng 39,7% cho tháng đó.",
          "Điểm đáng để ý là cơ chế \"coupon ghi nhớ\": nếu có tháng giá giảm khiến nhà đầu tư không được nhận lãi, chỉ cần ở kỳ định giá sau IBIT quay lại trên ngưỡng 80%, toàn bộ phần lãi bị lỡ trước đó sẽ được trả bù một lần. Sản phẩm còn có điều khoản mua lại sớm tự động: vào ngày định giá hằng tháng, nếu giá IBIT bằng hoặc cao hơn giá tham chiếu ban đầu, trái phiếu đáo hạn ngay và nhà đầu tư nhận lại vốn gốc cùng phần lãi tích lũy.",
          "Ngược lại, lợi suất cao đi kèm rủi ro lớn. Sản phẩm bảo vệ vốn gốc trước mức giảm tới 20% so với giá tham chiếu ban đầu, nhưng phần giảm vượt 20% bị tính lỗ gấp 1,25 lần. Chẳng hạn, nếu lúc đáo hạn IBIT giảm 40%, phần 20% vượt ngưỡng bảo vệ nhân với 1,25 khiến nhà đầu tư mất 25% vốn gốc. Trong trường hợp xấu nhất, nếu IBIT mất toàn bộ giá trị, nhà đầu tư có thể mất trắng vốn gốc.",
          "Giới chuyên gia xem động thái của Citigroup là tín hiệu cho thấy ngân hàng truyền thống đang mở rộng mạnh danh mục sản phẩm phái sinh và cấu trúc dựa trên tài sản số."
        ]
      }
    ],
    "tags": ["Bitcoin", "Citigroup", "IBIT"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1183302" }
  },
  {
    "slug": "dong-sang-lap-blockworks-bitcoin-se-len-85000-usd-cuoi-nam-sau",
    "image": "/thumbs/dong-sang-lap-blockworks-bitcoin-se-len-85000-usd-cuoi-nam-sau.jpg",
    "locale": "vi",
    "date": "2026-12-24",
    "kind": "news",
    "title": "Đồng sáng lập Blockworks Jason Yanowitz dự báo Bitcoin lên 85.000 USD vào cuối năm 2027 và sẽ đẩy nhanh fork kháng lượng tử",
    "excerpt": "Trong bộ dự báo thị trường tiền mã hóa 2027, ông còn cho rằng khối lượng giao dịch hợp đồng perpetual toàn cầu sẽ vượt 100.000 tỷ USD.",
    "summary": ["Ngày 23/12, Jason Yanowitz đăng trên X bộ dự báo thị trường tiền mã hóa 2027, trong đó có dự báo Bitcoin chạm 85.000 USD vào cuối năm 2027.", "Ông cho rằng Bitcoin sẽ đẩy nhanh fork để kháng lượng tử, khối lượng giao dịch hợp đồng perpetual toàn cầu vượt 100.000 tỷ USD và OI của hợp đồng perpetual theo chỉ số S&P 500 có thể vượt Bitcoin.", "Yanowitz cũng dự báo tín dụng tư nhân token hóa vượt 20 tỷ USD và một công ty trong nhóm Magnificent 7 sẽ token hóa cổ phiếu của mình."],
    "body": [
      {
        "p": [
          "Jason Yanowitz, đồng sáng lập Blockworks, dự báo giá Bitcoin sẽ chạm 85.000 USD vào cuối năm sau. Ông đưa ra con số này trong bộ \"dự báo thị trường tiền mã hóa năm 2027\" đăng trên X ngày 23/12 (giờ Mỹ).",
          "Theo Yanowitz, trong năm tới Bitcoin sẽ đẩy nhanh việc fork để có khả năng kháng lượng tử. Ông cũng chú ý tới đà tăng của thị trường hợp đồng perpetual (không kỳ hạn), cho rằng khối lượng giao dịch loại hợp đồng này trên toàn cầu sẽ vượt 100.000 tỷ USD trong năm tới. Ông còn nêu khả năng khối lượng hợp đồng mở (OI) của hợp đồng perpetual dựa trên chỉ số S&P 500 vượt qua Bitcoin.",
          "Thị trường tài sản thực (RWA) cũng được Yanowitz dự báo sẽ tăng nhanh. Cụ thể, ông cho rằng năm tới sẽ có tháng khối lượng giao dịch giao ngay RWA trên các sàn phi tập trung (DEX) vượt tiền mã hóa, còn quy mô thị trường tín dụng tư nhân token hóa sẽ vượt 20 tỷ USD.",
          "Ngoài ra, ông dự đoán một trong bảy tập đoàn công nghệ lớn đại diện cho chứng khoán Mỹ, nhóm \"Magnificent 7\", sẽ token hóa cổ phiếu của chính mình."
        ]
      }
    ],
    "tags": ["Bitcoin", "Blockworks", "Dự báo 2027"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127289" }
  },
  {
    "slug": "binance-bnb-chain-ky-mou-voi-kgi-dai-loan-ve-token-hoa-rwa-va-stablecoin",
    "image": "/thumbs/binance-bnb-chain-ky-mou-voi-kgi-dai-loan-ve-token-hoa-rwa-va-stablecoin.jpg",
    "locale": "vi",
    "date": "2026-12-24",
    "kind": "news",
    "title": "Binance và BNB Chain ký MOU với tập đoàn tài chính KGI của Đài Loan, cùng xem xét token hóa RWA và stablecoin",
    "excerpt": "Thỏa thuận mới ở bước xác định lĩnh vực có thể hợp tác; chưa có lịch ra mắt sản phẩm hay dịch vụ cụ thể.",
    "summary": ["Theo thông tin công bố hôm 23/12, Binance, tập đoàn tài chính KGI của Đài Loan và BNB Chain đã ký biên bản ghi nhớ (MOU) hợp tác trong lĩnh vực tài sản số.", "Các mảng được xem xét gồm token hóa tài sản thực (RWA), dịch vụ tài chính tài sản số, hạ tầng stablecoin, quản lý vốn và dịch vụ tài chính xuyên biên giới.", "Thỏa thuận mới xác định các lĩnh vực có thể hợp tác; lịch ra mắt sản phẩm hay dịch vụ cụ thể chưa được công bố."],
    "body": [
      {
        "p": [
          "Sàn giao dịch Binance đang xúc tiến hợp tác với tập đoàn tài chính KGI của Đài Loan và BNB Chain trong mảng token hóa tài sản thực (RWA) và stablecoin. Ý tưởng là kết hợp sản phẩm và tệp khách hàng của một định chế tài chính truyền thống với hạ tầng sàn giao dịch và blockchain.",
          "Tin đưa hôm 23/12 cho biết Binance, KGI và BNB Chain đã ký biên bản ghi nhớ (MOU) về hợp tác trong lĩnh vực tài sản số. Những mảng được đưa vào xem xét gồm token hóa RWA, dịch vụ tài chính tài sản số, hạ tầng stablecoin, quản lý vốn và dịch vụ tài chính xuyên biên giới.",
          "Trong mối hợp tác này, KGI góp kinh nghiệm dịch vụ tài chính và mạng lưới kinh doanh tích lũy từ các mảng ngân hàng, chứng khoán, bảo hiểm nhân thọ và quản lý tài sản. Binance tham gia với hệ sinh thái tài sản số toàn cầu và hạ tầng thị trường, còn BNB Chain đóng góp công nghệ blockchain.",
          "Ba công ty dự định tìm cách dùng blockchain để cải thiện hạ tầng tài chính hiện có và mở rộng khả năng tiếp cận tài sản tài chính. Họ sẽ xem xét các cơ hội kinh doanh nối tài chính truyền thống với tài sản số, từ khâu token hóa sản phẩm tài chính đến giao dịch và thanh toán.",
          "Dù vậy, thỏa thuận lần này mới ở bước xác định các lĩnh vực có thể hợp tác. Lịch ra mắt sản phẩm hay dịch vụ cụ thể chưa được công bố."
        ]
      }
    ],
    "tags": ["BNB", "Binance", "KGI"],
    "coins": ["BNB"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127247" }
  },
  {
    "slug": "ripple-va-quy-xrpl-dat-muc-tieu-chuyen-han-sang-bao-mat-khang-luong-tu-trong-2027",
    "image": "/thumbs/ripple-va-quy-xrpl-dat-muc-tieu-chuyen-han-sang-bao-mat-khang-luong-tu-trong-2027.jpg",
    "locale": "vi",
    "date": "2026-12-24",
    "kind": "news",
    "title": "Ripple và Quỹ XRPL đặt mục tiêu chuyển toàn bộ XRP Ledger sang bảo mật kháng lượng tử trong năm 2027",
    "excerpt": "Hai bên đã thử thành công chữ ký số kháng lượng tử; cuộc bỏ phiếu của validator dự kiến bắt đầu trước cuối quý 1/2027.",
    "summary": ["Ripple và Quỹ XRPL đã thử nghiệm thành công chữ ký số kháng lượng tử và đặt mục tiêu hoàn tất chuyển đổi hệ bảo mật của mạng trong năm tới.", "Cuộc bỏ phiếu của các validator để đưa hệ bảo mật kháng lượng tử vào XRP Ledger dự kiến bắt đầu trước cuối quý 1/2027.", "Mục đích là tăng an toàn cho mạng lưới và tài sản người dùng trước khả năng máy tính lượng tử phát triển đe dọa hệ mã hóa hiện tại."],
    "body": [
      {
        "p": [
          "Ripple và Quỹ XRPL đang hướng tới việc chuyển toàn bộ XRP Ledger sang hệ bảo mật kháng lượng tử đến năm 2027. Theo thông tin công bố ngày 23/12 (giờ địa phương), hai bên đã hoàn tất thành công các bài thử nghiệm chữ ký số kháng lượng tử và đặt mục tiêu chuyển đổi xong hệ thống bảo mật của mạng trong năm tới.",
          "Đợt nâng cấp này nhằm tăng độ an toàn cho mạng lưới và tài sản của người dùng, phòng trường hợp sự phát triển của máy tính lượng tử về sau đe dọa các hệ mã hóa đang dùng.",
          "Để đưa hệ bảo mật mới vào mạng, các validator của XRP Ledger sẽ phải bỏ phiếu. Cuộc bỏ phiếu này dự kiến bắt đầu trước cuối quý 1/2027.",
          "Trước đó, Quỹ XRPL từng công bố khoảng 1,53 triệu tài khoản trên XRP Ledger đã lộ khóa công khai, đồng thời đưa ra ba cách để chủ tài khoản chuyển sang khóa kháng lượng tử."
        ]
      }
    ],
    "tags": ["XRP", "XRP Ledger", "Kháng lượng tử"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127224" }
  },
  {
    "slug": "trung-quoc-du-thao-mo-rong-lenh-cam-dao-bitcoin-sang-san-xuat-ban-sua-may-dao",
    "image": "/thumbs/trung-quoc-du-thao-mo-rong-lenh-cam-dao-bitcoin-sang-san-xuat-ban-sua-may-dao.jpg",
    "locale": "vi",
    "date": "2026-12-24",
    "kind": "news",
    "title": "Trung Quốc dự thảo mở rộng lệnh cấm đào Bitcoin, đưa cả sản xuất, bán và sửa chữa máy đào vào diện quản lý",
    "excerpt": "Ủy ban Cải cách và Phát triển Quốc gia công bố dự thảo định nghĩa lại \"hoạt động đào tiền mã hóa\", lấy ý kiến đến 21/1.",
    "summary": ["Ngày 22/12, Ủy ban Cải cách và Phát triển Quốc gia Trung Quốc (NDRC) cùng các bộ ngành công bố dự thảo làm rõ định nghĩa hoạt động đào tiền mã hóa.", "Dự thảo coi việc nhập khẩu, chuyển nhượng, sản xuất, bán, dùng, cất giữ, sửa chữa và cải tạo máy đào, cùng việc vận hành mining pool, đều là hoạt động đào.", "Nếu được thông qua, cả nhà sản xuất, phân phối và thợ sửa máy đào không trực tiếp đào cũng chịu quản lý; NDRC lấy ý kiến công chúng đến 21/1."],
    "body": [
      {
        "p": [
          "Trung Quốc đang chuẩn bị nới rộng đáng kể phạm vi lệnh cấm đào Bitcoin và các loại tiền mã hóa khác. Không chỉ hoạt động đào, toàn bộ chuỗi liên quan từ sản xuất, phân phối đến bảo trì thiết bị cũng sẽ bị đưa vào diện quản lý.",
          "Ngày 22/12, Ủy ban Cải cách và Phát triển Quốc gia Trung Quốc (NDRC) cùng các bộ ngành liên quan công bố dự thảo quy định làm rõ định nghĩa \"hoạt động đào tiền mã hóa\". Theo đó, việc nhập khẩu, chuyển nhượng, sản xuất, bán, sử dụng, cất giữ, sửa chữa và cải tạo máy đào đều được xem là hoạt động đào. Việc chạy phần mềm đào và xây dựng, vận hành, bảo trì mining pool, nền tảng nơi nhiều thợ đào gộp sức mạnh tính toán rồi chia phần thưởng theo đóng góp, cũng nằm trong diện điều chỉnh.",
          "Dự thảo cụ thể hóa phạm vi của hoạt động đào tiền mã hóa vốn đã bị xếp vào nhóm cần loại bỏ trong \"Danh mục hướng dẫn điều chỉnh cơ cấu ngành (bản 2024)\". Nếu được chốt, cả những doanh nghiệp không trực tiếp đào như nhà sản xuất, đơn vị phân phối và cơ sở sửa chữa máy đào cũng sẽ chịu quản lý.",
          "Năm 2021, Bắc Kinh đã cấm các dự án đào mới và lên kế hoạch loại bỏ dần các mỏ đang hoạt động, với lý do tiêu thụ năng lượng quá mức, phát thải carbon và rủi ro tài chính. NDRC cho biết dự thảo lần này nhằm phòng ngừa và ứng phó thêm các rủi ro liên quan đến tiền mã hóa, và sẽ lấy ý kiến công chúng đến ngày 21/1 năm sau."
        ]
      }
    ],
    "tags": ["Bitcoin", "Trung Quốc", "Đào coin"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127219" }
  },
  {
    "slug": "zelensky-ky-luat-tien-ma-hoa-ukraine-chi-nam-giu-khong-phai-khai-thue",
    "image": "/thumbs/zelensky-ky-luat-tien-ma-hoa-ukraine-chi-nam-giu-khong-phai-khai-thue.jpg",
    "locale": "vi",
    "date": "2026-12-24",
    "kind": "news",
    "title": "Zelensky ký luật tiền mã hóa: Người Ukraine chỉ nắm giữ thì không phải khai thuế, lãi giao dịch chịu thuế 23%",
    "excerpt": "Tài sản mua trước khi luật có hiệu lực, nếu bán từ 1/7/2027 đến hết 2028, được chọn mức thuế ưu đãi 10%.",
    "summary": ["Tổng thống Volodymyr Zelensky đã ký luật quy định việc nắm giữ, giao dịch và đánh thuế tiền mã hóa; chỉ khi có thu nhập từ giao dịch người dân mới phải khai báo.", "Lãi giao dịch của nhà đầu tư cá nhân chịu tổng thuế 23% (thuế thu nhập 18% cộng thuế quân sự 5%), tính trên lợi nhuận ròng hằng năm.", "Tài sản mua trước khi luật có hiệu lực, nếu bán từ 1/7/2027 đến 31/12/2028, được chọn mức thuế 10%; các quy định chính dự kiến có hiệu lực từ 1/7/2027."],
    "body": [
      {
        "p": [
          "Tổng thống Ukraine Volodymyr Zelensky đã ký đạo luật đặt ra quy tắc cho việc nắm giữ, giao dịch và đánh thuế Bitcoin cùng các tài sản số khác. Theo luật mới, người dân Ukraine chỉ nắm giữ tiền mã hóa sẽ không phải khai thuế riêng; nghĩa vụ khai báo chỉ phát sinh khi có thu nhập từ giao dịch.",
          "Với cơ chế thuế mới, lãi giao dịch tiền mã hóa của nhà đầu tư cá nhân chịu mức thuế tổng cộng 23%, gồm 18% thuế thu nhập và 5% thuế quân sự. Cơ sở tính thuế là lợi nhuận ròng, tức tổng số tiền bán tài sản số trong năm trừ đi chi phí mua vào.",
          "Luật cũng có ưu đãi tạm thời cho những người đang nắm giữ. Nếu bán số tài sản mua trước khi luật có hiệu lực trong khoảng từ 1/7/2027 đến 31/12/2028, họ được chọn mức thuế đặc biệt 10%, gồm 5% thuế thu nhập và 5% thuế quân sự.",
          "Đạo luật còn đặt ra điều kiện hoạt động cho sàn giao dịch và các đơn vị đổi tiền mã hóa, cùng khung chống rửa tiền và giám sát giao dịch tài chính. Quốc hội Ukraine đã thông qua dự luật hôm 25/11 với 271 phiếu thuận. Các quy định chính dự kiến có hiệu lực từ ngày 1/7/2027."
        ]
      }
    ],
    "tags": ["Ukraine", "Thuế", "Quản lý"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127225" }
  },
  {
    "slug": "charles-hoskinson-midnight-cong-xrpl-se-la-ke-huy-diet-canton",
    "image": "/thumbs/charles-hoskinson-midnight-cong-xrpl-se-la-ke-huy-diet-canton.jpg",
    "locale": "vi",
    "date": "2026-12-23",
    "kind": "news",
    "title": "Nhà sáng lập Cardano Charles Hoskinson trên livestream: \"Midnight cộng XRPL là kẻ hủy diệt Canton\"",
    "excerpt": "Hoskinson thừa nhận từng không hiểu XRP trong thời gian dài, giờ gọi XRP là \"đối tác hoàn hảo\" để bước vào tài chính tổ chức.",
    "summary": ["Trong buổi livestream Memes and Markets do Ben Leavitt và Keith D dẫn, Charles Hoskinson nói \"tôi đã không hiểu XRP trong một thời gian dài\" và gọi XRP là \"lựa chọn Web 2.5 tốt nhất và đầu tiên\".", "Ông cho rằng XRP sống ở hai thế giới, ngân hàng và tài chính số, và phục vụ cả hai tốt hơn Canton; theo ông, XRP \"chơi một trò chơi khác\", vai trò của nó không phụ thuộc vào việc cạnh tranh với Bitcoin hay Ethereum.", "Hoskinson tuyên bố \"Midnight cộng XRPL là kẻ hủy diệt Canton\"; đoạn video được tài khoản Xaif Crypto chia sẻ trên X ngày 23/12."],
    "body": [
      {
        "p": [
          "Nhà sáng lập Cardano Charles Hoskinson vừa dành lời khen cho XRP. Xuất hiện trong buổi livestream Memes and Markets do Ben Leavitt và Keith D dẫn, ông thừa nhận từng hiểu sai về XRP vì nhìn nó như một đồng tiền mã hóa thông thường. \"Tôi đã không hiểu XRP trong một thời gian dài\", Hoskinson nói. Đoạn video được tài khoản bình luận tiền mã hóa Xaif Crypto (@Xaif_Crypto) chia sẻ lại trên X ngày 23/12.",
          "Giờ đây, Hoskinson nhìn mạng lưới này theo cách khác và mô tả XRP là \"lựa chọn Web 2.5 tốt nhất và đầu tiên\". Theo ông, XRP vận hành ở hai thế giới cùng lúc: một bên là ngân hàng và các tổ chức tập trung, bên kia là tài chính số. Ông khen khả năng phục vụ cả hai môi trường đó của XRP, và cho rằng nó làm điều này tốt hơn Canton.",
          "Hoskinson cũng nói vai trò của XRP không phụ thuộc vào chuyện cạnh tranh với Bitcoin hay Ethereum. XRP đang \"chơi một trò chơi khác\" và nằm ở một tầng khác trong cấu trúc công nghệ, ông giải thích.",
          "Nhà sáng lập Cardano còn nhắc tới khả năng kết hợp giữa Midnight của Cardano với XRP Ledger. Ông gọi XRP là \"đối tác hoàn hảo\" để bước vào tài chính tổ chức, tài sản thực và token hóa, rồi tuyên bố: \"Midnight cộng XRPL là kẻ hủy diệt Canton.\" Theo đó, Midnight tập trung vào bảo vệ dữ liệu và quyền riêng tư, còn XRPL cung cấp hạ tầng cho thanh toán và tài sản số.",
          "Ông còn nói tích cực về David Schwartz và cộng đồng XRP. Ông cho rằng thật đáng tiếc khi hai cộng đồng đã mất nhiều năm qua lại với nhau, nhưng phần lớn căng thẳng giờ đã qua và họ đang hướng tới tương lai. Hoskinson từng nhiều năm đối đầu với cộng đồng XRP trước khi làm hòa vào cuối năm 2024."
        ]
      }
    ],
    "tags": ["XRP", "Charles Hoskinson", "Midnight"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/cardano-creator-drops-xrp-truth-bomb/" }
  },
  {
    "slug": "ceo-strive-co-the-ban-mot-phan-bitcoin-neu-gia-o-35000-usd-cuoi-nam-sau",
    "image": "/thumbs/ceo-strive-co-the-ban-mot-phan-bitcoin-neu-gia-o-35000-usd-cuoi-nam-sau.jpg",
    "locale": "vi",
    "date": "2026-12-23",
    "kind": "news",
    "title": "CEO Strive: Nếu Bitcoin còn quanh 35.000 USD vào cuối năm sau, khả năng cao phải bán một phần",
    "excerpt": "Matt Cole nói theo mô phỏng nội bộ, xác suất Strive phải bán dù chỉ 1 BTC để vượt thị trường giá xuống chỉ khoảng 0–5%.",
    "summary": ["CEO Strive Matt Cole nói gần đây rằng nếu cuối năm sau Bitcoin ở quanh 35.000 USD, công ty \"nhiều khả năng sẽ phải bán một phần Bitcoin\".", "Ông cho biết theo mô phỏng nội bộ, xác suất phải bán dù chỉ 1 BTC để vượt qua thị trường giá xuống chỉ khoảng 0–5%.", "Strive nắm khoảng 44.350 BTC, đứng thứ hai trong các công ty niêm yết, sau Strategy; Bitcoin giao dịch quanh 47.000 USD ngày 23/12."],
    "body": [
      {
        "p": [
          "Strive, công ty kho bạc tài sản số (DAT) xây dựng quanh Bitcoin, vừa hé lộ khả năng bán một phần số BTC đang nắm giữ. CEO Matt Cole nói gần đây rằng \"nếu cuối năm sau giá Bitcoin ở quanh mức 35.000 USD, nhiều khả năng chúng tôi sẽ phải bán một phần Bitcoin\". Ngày 23/12 (giờ địa phương), Bitcoin giao dịch quanh 47.000 USD.",
          "Dù vậy, Cole lưu ý theo kết quả mô phỏng của chính công ty, xác suất Strive phải bán dù chỉ 1 BTC để trụ qua thị trường giá xuống chỉ ở khoảng 0–5%.",
          "\"Nếu rơi vào tình huống phải bán hơn 25% lượng Bitcoin đang nắm giữ, luận điểm đầu tư hiện tại của Strive sẽ sụp đổ\", ông nói.",
          "Tính đến 23/12, Strive nắm khoảng 44.350 BTC, lớn thứ hai trong các công ty niêm yết trên thế giới, chỉ sau Strategy."
        ]
      }
    ],
    "tags": ["Bitcoin", "Strive", "Matt Cole"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127204" }
  },
  {
    "slug": "validator-xrpl-so-cai-xrp-hien-nay-co-the-ra-doi-dem-giang-sinh-2012",
    "image": "/thumbs/validator-xrpl-so-cai-xrp-hien-nay-co-the-ra-doi-dem-giang-sinh-2012.jpg",
    "locale": "vi",
    "date": "2026-12-23",
    "kind": "news",
    "title": "Validator XRPL dựng lại lịch sử: Sổ cái XRP đang dùng có lẽ ra đời quanh đêm Giáng sinh 2012, không phải 22/12",
    "excerpt": "Từ commit trên GitHub và mảnh sổ cái thất lạc, validator Vet cho rằng nhà phát triển đã reset thêm một lần sau đợt của Jed McCaleb.",
    "summary": ["Validator XRPL Vet viết trên X ngày 21/12 rằng XRP Ledger hiện nay có lẽ bắt đầu quanh 24/12/2012, chứ không phải 22/12 như thường gắn với đợt reset của Jed McCaleb.", "Ngày 23/12/2012, Arthur Britto thêm cảnh báo không được đổi các mã kết quả giao dịch, nhưng hôm sau chính ông lại sửa chúng, điều mà theo Vet là hợp lý nếu nhà phát triển định bỏ lịch sử cũ.", "Vet cho biết 53 trong 65 tài khoản tìm thấy trên chuỗi ngày 22/12 vẫn có đúng số dư XRP như hiện nay; thời điểm chuyển giao chính xác vẫn chưa rõ."],
    "body": [
      {
        "p": [
          "XRP Ledger đang chạy ngày nay có thể không ra đời vào ngày 22/12/2012 như nhiều người vẫn nghĩ. Validator XRPL có tên Vet viết trên X ngày 21/12 rằng chuỗi hiện tại \"nhiều khả năng ra đời quanh đêm Giáng sinh 2012\", ngay quanh thời điểm Arthur Britto ghi \"chuẩn bị xóa sổ cái\" trong mã nguồn. Ngày 22/12 thường được gắn với một đợt reset sổ cái trước đó của Jed McCaleb.",
          "Vet dựng lại một dòng thời gian khả dĩ bằng cách xem các commit cũ trên GitHub, dữ liệu giao dịch và những mảnh còn sót của các sổ cái từng bị thất lạc. Theo ông, McCaleb reset sổ cái ngày 22/12/2012 và thông báo trên diễn đàn Ripple rằng đây sẽ là sổ cái cuối cùng. Thế nhưng các thay đổi mã sau đó gợi ý rằng nhà phát triển vẫn chuẩn bị cho một đợt reset nữa.",
          "Ngày 23/12, Arthur Britto thêm vào mã một dòng cảnh báo: \"KHÔNG ĐƯỢC ĐỔI CÁC SỐ NÀY: Chúng xuất hiện trong metadata của sổ cái.\" Đây là các mã kết quả giao dịch lưu trong metadata, nên thay đổi chúng có thể ảnh hưởng tới cách đọc dữ liệu lịch sử. Vậy mà ngay hôm sau, đêm Giáng sinh, chính Britto lại sửa những con số đó: bỏ mã 101 và 103, chuyển 102 thành 101. Vet giải thích thay đổi này sẽ khiến các bản ghi cũ hiện sai kết quả giao dịch, điều này hợp lý nếu nhà phát triển định bỏ phần lịch sử trước đó.",
          "Vet cho rằng nhà phát triển đã khởi động một chuỗi mới nhưng giữ lại số dư XRP của những người thử nghiệm. Theo ông, nhiều khả năng một đoạn script đã chuyển số dư cũ của từng tài khoản vào các sổ cái đầu tiên của chuỗi mới, để người dùng không phải xin XRP lại từ đầu.",
          "Ông cũng xem các cơ sở dữ liệu lịch sử mà Ripple công bố từ máy chủ của mình năm 2014. Một ví dụ là tài khoản ghi trong Ledger 16 với 20.300 XRP: trên chuỗi ngày 22/12 của Jed, tài khoản này đã ký bốn giao dịch, nhưng trên chuỗi hiện nay lại không có giao dịch đã ký nào, dù số dư giữ nguyên. Số dư 20.300 XRP còn bao gồm một khoản thanh toán không thể xảy ra trước ngày 24/12. Theo Vet, 53 trong 65 tài khoản tìm thấy trên chuỗi của Jed vẫn có đúng số dư XRP như hôm nay.",
          "Vet nói thêm các nhà phát triển chưa chắc đã xem đợt reset đêm Giáng sinh là lần cuối. Ông dẫn các commit của David Schwartz sau Giáng sinh 2012, trong đó Schwartz chú thích những chỗ cần lưu ý nếu phải reset thêm lần nữa, điều mà Vet cho là khớp với lời kể của Schwartz về các sổ cái thất lạc. Dù các sổ cái từ 1 đến 32.569 vẫn mất, Vet tin bằng chứng hiện có đặt điểm khởi đầu của XRP Ledger ngày nay quanh đêm Giáng sinh 2012, dù thời điểm chuyển giao chính xác vẫn chưa rõ."
        ]
      }
    ],
    "tags": ["XRP", "XRP Ledger", "Lịch sử"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/xrp-validator-xrpl-we-use-today-wasnt-born-on-22-dec-2012-heres-the-fact/" }
  },
  {
    "slug": "coinbase-wallet-them-tinh-nang-chuyen-bitcoin-khoi-dia-chi-lo-khoa-cong-khai",
    "image": "/thumbs/coinbase-wallet-them-tinh-nang-chuyen-bitcoin-khoi-dia-chi-lo-khoa-cong-khai.jpg",
    "locale": "vi",
    "date": "2026-12-23",
    "kind": "news",
    "title": "Coinbase Wallet thêm tính năng tự phát hiện địa chỉ Bitcoin lộ khóa công khai, hướng dẫn chuyển sang địa chỉ mới",
    "excerpt": "Ví sẽ gợi ý người dùng dời BTC từ những địa chỉ từng gửi tiền đi sang địa chỉ Native SegWit mới. Người dùng tự kiểm tra và duyệt lệnh chuyển trong ứng dụng.",
    "summary": ["Ngày 22/12 (giờ Mỹ), Coinbase thông báo trên blog chính thức rằng Coinbase Wallet đã có tính năng tự nhận diện địa chỉ Bitcoin bị lộ khóa công khai.", "Ví khuyến nghị chuyển tài sản sang địa chỉ Native SegWit mới; khóa công khai của địa chỉ mới chỉ lộ trên blockchain khi người dùng gửi BTC ra khỏi địa chỉ đó lần đầu.", "Coinbase nói tới nay không thấy dấu hiệu công khai nào cho thấy lớp mã hóa đang bảo vệ ví đã bị phá, và bước này không thay thế việc nâng cấp kháng lượng tử của chính mạng Bitcoin."],
    "body": [
      {
        "p": [
          "Coinbase vừa nâng cấp bảo mật Bitcoin trên Coinbase Wallet để chuẩn bị trước rủi ro từ điện toán lượng tử. Theo bài đăng trên blog chính thức của công ty ngày 22/12 (giờ Mỹ), ví giờ có thể tự phát hiện những địa chỉ Bitcoin đã lộ khóa công khai và hướng dẫn người dùng dời tài sản sang địa chỉ mới.",
          "Theo đó, ví nhận diện các địa chỉ từng có lịch sử gửi Bitcoin đi, rồi khuyến nghị chuyển số BTC đó sang một địa chỉ Native SegWit mới. Với địa chỉ mới, khóa công khai sẽ không xuất hiện trên blockchain cho đến khi người dùng gửi Bitcoin ra khỏi địa chỉ đó lần đầu tiên.",
          "Trong suốt quá trình chuyển, người dùng vẫn giữ quyền kiểm soát tài sản. Họ có thể tự kiểm tra địa chỉ nhận và phí mạng ngay trong ứng dụng Coinbase Wallet trước khi bấm duyệt lệnh.",
          "Coinbase cho biết cũng đang đưa công nghệ mật mã kháng lượng tử vào hệ thống nội bộ của ví, gồm liên lạc với máy chủ và mã hóa bản sao lưu. Công ty dự định phối hợp với Ethereum Foundation, Solana Foundation và các tổ chức khác để theo kịp những đợt nâng cấp kháng lượng tử của từng blockchain về sau.",
          "Dù vậy, Coinbase nhấn mạnh tới giờ chưa ai công bố bằng chứng rằng lớp mã hóa đang bảo vệ ví đã bị vô hiệu hóa, và bước đi này không thay thế được việc chính mạng Bitcoin chuyển đổi để kháng lượng tử. Công ty cũng lưu ý thủ tục dời địa chỉ chỉ diễn ra trong ứng dụng ví chính thức, đồng thời cảnh báo người dùng cẩn thận với các chiêu phishing và lừa đảo mạo danh bản cập nhật này."
        ]
      }
    ],
    "tags": ["Bitcoin", "Coinbase Wallet", "Bảo mật ví"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127167" }
  },
  {
    "slug": "chainalysis-tin-tac-lien-quan-trieu-tien-chiem-86-gia-tri-bi-hack-nam-nay",
    "image": "/thumbs/chainalysis-tin-tac-lien-quan-trieu-tien-chiem-86-gia-tri-bi-hack-nam-nay.jpg",
    "locale": "vi",
    "date": "2026-12-23",
    "kind": "news",
    "title": "Chainalysis: Tin tặc liên quan Triều Tiên chiếm 86% thiệt hại từ các vụ hack dịch vụ tiền mã hóa năm nay",
    "excerpt": "Các tin tặc này được ước tính đã lấy đi khoảng 8 tỷ USD qua 41 vụ tấn công; tỷ trọng 86% cao hơn 71 điểm phần trăm so với năm 2021.",
    "summary": ["Chainalysis cho biết trên X rằng tính đến đầu tháng 12, tin tặc liên quan Triều Tiên chiếm 86% giá trị bị đánh cắp từ các dịch vụ tiền mã hóa trong năm nay, so với 15% vào năm 2021.", "Theo báo cáo thường niên công bố ngày 17/12, nhóm này được ước tính đã lấy khoảng 8 tỷ USD qua 41 vụ tấn công; tổng thiệt hại toàn ngành, tính cả ví cá nhân, vượt 10 tỷ USD.", "Riêng vụ hack Binance gây thiệt hại 6,4 tỷ USD, khoảng 65% tổng số; FBI quy trách nhiệm cho nhóm TraderTraitor, còn Triều Tiên phủ nhận."],
    "body": [
      {
        "p": [
          "86% giá trị bị đánh cắp từ các vụ hack dịch vụ tiền mã hóa năm nay được cho là do tin tặc có liên hệ với Triều Tiên thực hiện. Công ty phân tích blockchain Chainalysis cho biết trên X rằng tính đến đầu tháng 12, nhóm hacker này chiếm tỷ trọng đó trong tổng thiệt hại, tăng 71 điểm phần trăm so với mức 15% của năm 2021.",
          "Theo báo cáo thường niên Chainalysis công bố ngày 17/12, tin tặc liên quan Triều Tiên ước tính đã chiếm đoạt khoảng 8 tỷ USD tiền mã hóa qua tổng cộng 41 vụ tấn công trong năm. Nếu tính cả thiệt hại ở ví cá nhân, tổng giá trị bị đánh cắp trên toàn ngành đã vượt 10 tỷ USD. Trong đó, riêng vụ hack Binance gây thiệt hại 6,4 tỷ USD, tương đương khoảng 65% tổng số.",
          "Ngoài khai thác lỗ hổng kỹ thuật, nhóm hacker này còn tích cực dùng thủ đoạn tấn công phi kỹ thuật, lợi dụng lòng tin của chính nhân viên bên trong doanh nghiệp. Chainalysis nêu vụ Binance và vụ hack sàn phi tập trung Drift Protocol là những ví dụ tiêu biểu. Cục Điều tra Liên bang Mỹ (FBI) đã chỉ đích danh nhóm TraderTraitor của Triều Tiên đứng sau vụ tấn công Binance hồi tháng 10, nhưng Triều Tiên phủ nhận liên quan.",
          "Công ty bảo mật blockchain CertiK cũng ước tính khoảng 73% trong 9,62 tỷ USD thiệt hại từ các sự cố bảo mật tiền mã hóa tính đến 14/12 là do tin tặc liên quan Triều Tiên. Số liệu của CertiK gộp cả thiệt hại từ hack lẫn lừa đảo.",
          "FBI gần đây khuyến nghị các doanh nghiệp tiền mã hóa siết khâu xác minh danh tính khi tuyển dụng và mở rộng quản lý bảo mật với những thiết bị có thể truy cập mạng nội bộ. Chainalysis đánh giá việc đánh cắp tiền mã hóa đang là một kênh huy động tiền bất hợp pháp chủ yếu của chính quyền Triều Tiên."
        ]
      }
    ],
    "tags": ["Tin tặc", "Triều Tiên", "Chainalysis"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127181" }
  },
  {
    "slug": "anthropic-cong-bo-nghien-cuu-mat-ma-bitcoin-tang-vot-len-49000-usd",
    "image": "/thumbs/anthropic-cong-bo-nghien-cuu-mat-ma-bitcoin-tang-vot-len-49000-usd.jpg",
    "locale": "vi",
    "date": "2026-12-23",
    "kind": "news",
    "title": "Anthropic công bố nghiên cứu ứng phó rủi ro lượng tử, Bitcoin bật mạnh hơn 7% lên trên 49.000 USD",
    "excerpt": "Công ty AI đưa lên GitHub các nghiên cứu ban đầu về bảo vệ ví tài sản số trước rủi ro lượng tử. Chỉ riêng trên Bitcoin, khoảng 253 triệu USD vị thế bán khống bị đóng cưỡng bức trong một ngày.",
    "summary": ["Ngày 22/12 (giờ Mỹ), Anthropic đăng lên GitHub tài liệu nghiên cứu mật mã ở giai đoạn đầu, gồm cả phương án bảo vệ ví tài sản số trước tấn công lượng tử.", "Bitcoin tăng hơn 7%, vượt 49.000 USD lần đầu sau khoảng 2 tuần; trên Binance, giá đạt 48.532,51 USD lúc 8 giờ 4 phút sáng 23/12 (giờ Hàn Quốc), tăng 7,78% trong 24 giờ.", "Chưa có phương án cải tổ bảo mật cụ thể nào được chốt, và việc đạt đồng thuận trong mạng lưới phi tập trung của Bitcoin vẫn có thể mất nhiều thời gian."],
    "body": [
      {
        "p": [
          "Bitcoin tăng vọt hơn 7% sau khi công ty trí tuệ nhân tạo Anthropic công bố tài liệu nghiên cứu nhằm đối phó rủi ro từ điện toán lượng tử. Tâm lý nhà đầu tư, vốn bị đè nặng bởi lo ngại hệ mật mã sụp đổ, đã cải thiện và đưa Bitcoin trở lại trên 49.000 USD lần đầu sau khoảng 2 tuần.",
          "Lúc 8 giờ 4 phút sáng 23/12 (giờ Hàn Quốc), Bitcoin trên Binance ở mức 48.532,51 USD, cao hơn 7,78% so với cùng giờ hôm trước. Lúc đó, Ethereum tăng 5,25% lên 1.558 USD, XRP tăng 4,32% lên 0,78 USD. Theo CoinGlass, trong 24 giờ có khoảng 302,46 triệu USD vị thế Bitcoin bị thanh lý, trong đó 83,8%, tức 253,33 triệu USD, là vị thế bán khống. Toàn thị trường tài sản số ghi nhận khoảng 609 triệu USD bị thanh lý.",
          "Theo tin được đưa ngày 22/12 (giờ Mỹ), Anthropic đã đăng lên nền tảng GitHub các tài liệu nghiên cứu mật mã ở giai đoạn đầu, trong đó có phương án bảo vệ ví tài sản số trước các cuộc tấn công lượng tử về sau. Tài liệu còn có phần mô hình AI của Anthropic đánh giá các phương án mà giới phát triển Bitcoin vừa đề xuất để đối phó mối đe dọa từ AI và lượng tử.",
          "\"Nhà đầu tư hiểu rằng một tổ chức nghiên cứu AI hàng đầu đã bắt đầu coi việc giúp mạng blockchain kháng lượng tử là một nhiệm vụ phát triển kỹ thuật thực sự\", Shiliang Tang, đối tác điều hành của Monarq Asset Management, nhận định. Mert Mumtaz, đồng sáng lập kiêm CEO công ty hạ tầng blockchain Helius, thì cho rằng \"Anthropic có vẻ muốn hỗ trợ chuẩn bị biện pháp bảo vệ trước những cuộc tấn công có thể xảy ra trong tương lai\" và \"AI có thể dùng cho cả tấn công lẫn phòng thủ\".",
          "Đầu tháng này, các cơ quan tình báo Mỹ và nhiều tập đoàn công nghệ lớn đã kêu gọi sớm thay hệ mật mã hiện tại bằng chuẩn hậu lượng tử (PQC) sau một loạt phát hiện mới trong nghiên cứu mật mã có dùng AI. Nỗi lo hệ mật mã đang dùng không còn an toàn lan rộng khiến Bitcoin rơi xuống dưới 41.000 USD, lần đầu sau khoảng 3 năm. Sau đó, giới chức Mỹ cho biết tiến bộ AI gần đây chưa tạo ra mối đe dọa tức thời với toàn bộ hệ mật mã hiện có.",
          "Việc lệnh bán khống bị thanh lý hàng loạt trong lúc khối lượng giao dịch giảm dịp cuối năm cũng được cho là góp phần khuếch đại đà tăng. Theo CoinGlass, trong 4 giờ giá bật lên, toàn thị trường có khoảng 340 triệu USD vị thế bán khống bị đóng cưỡng bức. \"Trong lúc giao dịch cuối năm thưa thớt, những nhà đầu tư đang tìm cớ để mua đã bắt đầu tăng lại tỷ trọng tài sản rủi ro mà trước đó họ cắt giảm vì lo hệ mật mã sụp đổ\", Joshua Lim, đồng trưởng bộ phận thị trường của FalconX, giải thích.",
          "Dù vậy, bất định quanh việc Bitcoin ứng phó mối đe dọa lượng tử vẫn còn. Chưa có phương án cải tổ bảo mật cụ thể nào được chốt, và với cơ chế ra quyết định phi tập trung, việc đạt đồng thuận rồi triển khai hệ mật mã mới trên mạng thực có thể mất khá nhiều thời gian."
        ]
      }
    ],
    "tags": ["Bitcoin", "Anthropic", "Thanh lý"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1182595" }
  },
  {
    "slug": "mark-dow-bitcoin-cung-chi-la-tieng-on-va-dau-co-phan-bac-brian-armstrong",
    "image": "/thumbs/mark-dow-bitcoin-cung-chi-la-tieng-on-va-dau-co-phan-bac-brian-armstrong.jpg",
    "locale": "vi",
    "date": "2026-12-23",
    "kind": "news",
    "title": "Mark Dow, người bán khống Bitcoin đúng đỉnh 2017, đáp trả Brian Armstrong: Bitcoin \"rốt cuộc cũng chỉ là tiếng ồn và đầu cơ\"",
    "excerpt": "Cựu kinh tế gia IMF cho rằng việc CEO Coinbase loại Bitcoin ra khỏi nhóm \"tiếng ồn\" gắn với mô hình kinh doanh của sàn.",
    "summary": ["Mark Dow, cựu kinh tế gia IMF, viết trên mạng xã hội ngày 22/12 rằng Bitcoin chưa thực hiện được lời hứa nào và \"rốt cuộc chỉ là tiếng ồn và đầu cơ\".", "Ông nhắm vào phát biểu của Brian Armstrong rằng phần lớn token là tiếng ồn và đầu cơ nhưng Bitcoin là ngoại lệ, cho rằng ngoại lệ này không tách rời mô hình kinh doanh của Coinbase.", "Dow nổi tiếng vì bán khống Bitcoin tháng 12/2017 khi giá sắp vượt 20.000 USD và đóng hết vị thế tháng 12/2018 khi giá đã giảm hơn 80% từ đỉnh."],
    "body": [
      {
        "p": [
          "Mark Dow, từng là kinh tế gia ở IMF, người kiếm bộn tiền nhờ đặt cược giá giảm ngay đỉnh thị trường Bitcoin năm 2017, vừa chỉ trích thẳng CEO Coinbase Brian Armstrong. Ông dùng chính câu \"tiếng ồn và đầu cơ\" mà Armstrong nói về phần lớn tài sản số để áp ngược lại cho Bitcoin.",
          "\"Sự thật còn khó chấp nhận hơn là Bitcoin cũng chưa làm được bất kỳ điều gì nó từng hứa\", Dow viết trên mạng xã hội ngày 22/12 (giờ địa phương). \"Nó chưa giải quyết được dù chỉ một vấn đề của người bình thường, và rốt cuộc cũng chỉ là tiếng ồn và đầu cơ.\"",
          "Trước đó, Armstrong thừa nhận đa số token từng được phát hành chỉ là \"tiếng ồn và đầu cơ\" nhưng xếp Bitcoin vào ngoại lệ, cùng với stablecoin, cổ phiếu token hóa, cho vay phi tập trung và quản lý tài sản bằng AI, như những thứ đã chứng minh được giá trị sử dụng thực tế.",
          "Dow cho rằng việc chỉ để Bitcoin làm ngoại lệ không tách rời cấu trúc kinh doanh của Coinbase. \"Để Armstrong thừa nhận cả điều này, có lẽ phải đợi tới khi Bitcoin lụi tàn và không còn mô hình kinh doanh nào nữa\", ông viết.",
          "Dù vậy, vài năm gần đây Coinbase đã giảm phụ thuộc vào phí giao dịch và đa dạng hóa nguồn thu. Trong quý 3 năm nay, doanh thu giao dịch của sàn là 590,2 triệu USD, còn mảng thuê bao và dịch vụ đạt 570,2 triệu USD, chỉ kém 20 triệu USD. Riêng doanh thu liên quan đến stablecoin khoảng 307 triệu USD.",
          "Từng làm việc ở Bộ Tài chính Mỹ và IMF trước khi chuyển sang quản lý quỹ phòng hộ, Dow là một trong những ví dụ bán khống Bitcoin thành công tiêu biểu. Tháng 12/2017, khi Bitcoin sắp lần đầu vượt 20.000 USD, ông đăng trên blog bài viết có tựa \"Muốn bán khống Bitcoin? Đây là lộ trình\" rồi đặt cược giá giảm. Ông chốt lời hai lần trong thị trường giá xuống năm 2018 và đóng toàn bộ vị thế bán khống còn lại vào tháng 12 năm đó, khi Bitcoin đã giảm hơn 80% từ đỉnh. Nhưng kể cả khi giá chỉ còn khoảng một phần năm, Dow vẫn từ chối mua vào: \"Tôi hoàn toàn không có ý định đặt cược vào chiều tăng\", ông nói lúc đó."
        ]
      }
    ],
    "tags": ["Bitcoin", "Coinbase", "Mark Dow"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1182546" }
  },
  {
    "slug": "bitwise-dua-etp-xrp-gxrp-len-san-borsa-italiana-11-1",
    "image": "/thumbs/bitwise-dua-etp-xrp-gxrp-len-san-borsa-italiana-11-1.jpg",
    "locale": "vi",
    "date": "2026-12-23",
    "kind": "news",
    "title": "Bitwise chuẩn bị niêm yết ETP bảo chứng XRP thật GXRP trên Borsa Italiana, dự kiến giao dịch từ 11/1/2027",
    "excerpt": "Nếu được Borsa Italiana chấp thuận, nhà đầu tư cá nhân Ý sẽ mua được sản phẩm qua tài khoản chứng khoán thông thường, không cần ví hay tự quản lý khóa riêng. Phí quản lý năm 1,95%.",
    "summary": ["Bitwise chuẩn bị niêm yết Bitwise Physical XRP ETP (mã GXRP) trên Borsa Italiana, sàn chứng khoán lớn nhất nước Ý.", "Giao dịch dự kiến bắt đầu ngày 11/1/2027, với điều kiện Borsa Italiana chấp thuận cho giao dịch; GXRP vốn đã có mặt ở các sàn châu Âu khác.", "Cùng đợt, Bitwise đưa thêm 9 sản phẩm tài sản số khác như Bitcoin, Ethereum, Solana; GXRP có phí quản lý năm 1,95%."],
    "body": [
      {
        "p": [
          "Bitwise đang chuẩn bị niêm yết sản phẩm Bitwise Physical XRP ETP lên Borsa Italiana, sàn chứng khoán lớn nhất nước Ý. Thông tin được tài khoản tin tức tài sản số BSCN đăng trên X ngày 20/12.",
          "Theo thông báo, GXRP dự kiến bắt đầu giao dịch ngày 11/1/2027, với điều kiện được Borsa Italiana chấp thuận đưa vào giao dịch. Khi đó, nhà đầu tư cá nhân Ý có thể tiếp cận biến động giá XRP qua tài khoản môi giới chứng khoán quen thuộc.",
          "GXRP là sản phẩm giao dịch trên sàn được bảo chứng bằng XRP thật. Người mua sở hữu vị thế XRP mà không cần mở tài khoản trên sàn tiền mã hóa, không phải tự quản lý khóa riêng hay ví cá nhân. Sản phẩm này hiện đã được giao dịch trên một số sàn châu Âu khác, và việc lên sàn Ý giúp mở rộng kênh phân phối sang thêm một thị trường.",
          "Cùng với GXRP, Bitwise cũng đưa thêm 9 sản phẩm đầu tư tài sản số khác, gồm các tài sản như Bitcoin, Ethereum và Solana. Theo thông tin công bố, sản phẩm XRP có mức phí quản lý 1,95% mỗi năm.",
          "Sau khi niêm yết, giới quan sát sẽ theo dõi khối lượng giao dịch, dòng tiền ròng và tài sản quản lý của sản phẩm để đánh giá kênh phân phối mới này có hút được vốn hay không."
        ]
      }
    ],
    "tags": ["XRP", "Bitwise", "ETP"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/bitwise-is-putting-xrp-in-front-of-millions-of-italians-heres-what-happened/" }
  },
  {
    "slug": "ceo-fireblocks-bitcoin-co-the-tach-chuoi-vi-tranh-cai-dong-bang-dia-chi-luong-tu",
    "image": "/thumbs/ceo-fireblocks-bitcoin-co-the-tach-chuoi-vi-tranh-cai-dong-bang-dia-chi-luong-tu.jpg",
    "locale": "vi",
    "date": "2026-12-23",
    "kind": "news",
    "title": "CEO Fireblocks Michael Shaulov: \"Rốt cuộc sẽ có fork\"… tranh cãi đóng băng địa chỉ có nguy cơ trước điện toán lượng tử có thể khiến Bitcoin chia tách",
    "excerpt": "Shaulov so sánh với vụ Ethereum tách thành Ethereum Classic năm 2016 và cho rằng nếu chia tách xảy ra, nhà đầu tư sẽ chọn chuỗi đóng băng coin dễ tổn thương. Ông gọi việc vội nâng cấp chống lượng tử là \"gần nhất với phẫu thuật não\".",
    "summary": ["Đồng sáng lập kiêm CEO Fireblocks Michael Shaulov cho rằng tranh cãi về việc đóng băng địa chỉ Bitcoin lộ khóa công khai rốt cuộc sẽ dẫn đến một dạng fork.", "Theo Galaxy Research, khoảng 6,88 triệu BTC nằm ở địa chỉ đã lộ khóa công khai, trong đó Satoshi Nakamoto ước tính nắm khoảng 1,1 triệu BTC.", "Shaulov dự đoán nếu chia tách xảy ra, nhà đầu tư sẽ chọn chuỗi đóng băng coin dễ tổn thương vì động cơ kinh tế; Michael Saylor phản đối việc ép chuyển coin khi chưa ai chứng minh được mã hóa đường cong elliptic đã bị bẻ."],
    "body": [
      {
        "p": [
          "Mâu thuẫn trong cộng đồng xoay quanh việc có nên đóng băng các địa chỉ Bitcoin có nguy cơ trước điện toán lượng tử hay không có thể dẫn tới chia tách blockchain, theo đồng sáng lập kiêm CEO hãng hạ tầng tài sản số Fireblocks, Michael Shaulov.",
          "\"Rốt cuộc sẽ có fork dưới một hình thức nào đó\", Shaulov nói, được truyền thông chuyên ngành dẫn ngày 22/12. Ông lấy ví dụ năm 2016, khi Ethereum tách thành hai chuỗi Ethereum và Ethereum Classic.",
          "Điểm mấu chốt của tranh cãi là có cưỡng chế đóng băng các địa chỉ BTC đã lộ khóa công khai hay không. Theo Galaxy Research, lượng Bitcoin đang nằm trong các địa chỉ này khoảng 6,88 triệu BTC, trong số này có chừng 1,1 triệu BTC mà theo ước đoán là của Satoshi Nakamoto. Phe ủng hộ đóng băng lo rằng một khi xuất hiện cỗ máy lượng tử đủ sức phá khóa, số coin này có thể bị đánh cắp rồi xả ồ ạt ra thị trường. Phe phản đối cho rằng đóng băng làm tổn hại khả năng chống kiểm duyệt, nguyên tắc cốt lõi của Bitcoin.",
          "Giới phát triển cũng đã đưa ra phương án cụ thể. Đề xuất cải tiến Bitcoin BIP 361 do đồng sáng lập Casa Jameson Lopp cùng một số người khác soạn, đề xuất hạn chế rút tiền từ địa chỉ dễ tổn thương sau 5 năm kể từ khi kích hoạt. Một đề xuất riêng mang tên Hourglass thì giới hạn mỗi ngày chỉ được rút tối đa 144 BTC từ các địa chỉ này.",
          "Shaulov dự đoán nếu chia tách xảy ra, nhà đầu tư sẽ chọn chuỗi đóng băng coin dễ tổn thương. \"Chọn chuỗi đóng băng thì coin mình đang giữ có giá trị cao hơn, nên động cơ kinh tế sẽ nghiêng về phía đó\", ông giải thích.",
          "Không ít người phản bác. Chủ tịch Strategy Michael Saylor cho rằng \"khi không có bằng chứng nào cho thấy mã hóa đường cong elliptic đã bị bẻ, không có căn cứ để loại bỏ nó hay ép chuyển coin\", và chủ trương chỉ đưa chữ ký chống lượng tử vào như một lựa chọn.",
          "Shaulov còn cảnh báo bản thân việc vội vàng nâng cấp chống lượng tử cũng tiềm ẩn rủi ro. \"Một sai sót nhỏ hay một lỗi duy nhất có thể vô hiệu hóa toàn bộ lớp mật mã và mở toang cả ví\", ông nói, gọi đây là \"công việc gần nhất với phẫu thuật não\". Đầu tháng này, Fireblocks đã công bố định dạng giao dịch Bitcoin chống lượng tử dùng được mà không cần đổi quy tắc mạng, và dự kiến thay toàn bộ hạ tầng mật mã theo từng giai đoạn đến cuối năm 2027."
        ]
      }
    ],
    "tags": ["Bitcoin", "Fireblocks", "Fork"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127126" }
  },
  {
    "slug": "peter-schiff-strategy-nen-ban-bitcoin-chuyen-thanh-etf-de-tranh-pha-san",
    "image": "/thumbs/peter-schiff-strategy-nen-ban-bitcoin-chuyen-thanh-etf-de-tranh-pha-san.jpg",
    "locale": "vi",
    "date": "2026-12-23",
    "kind": "news",
    "title": "Peter Schiff: Strategy nên bán bớt Bitcoin khi giá còn cao, trả hết cổ phiếu ưu đãi và trái phiếu chuyển đổi rồi chuyển thành dạng ETF Bitcoin",
    "excerpt": "Người hoài nghi Bitcoin Peter Schiff cho rằng mô hình kinh doanh của Strategy đã thất bại và nghi ngờ lập luận của Saylor về khả năng trả cổ tức STRC lâu dài.",
    "summary": ["Ngày 22/12, Peter Schiff viết trên X rằng cách tốt nhất để Strategy tránh phá sản là thừa nhận mô hình kinh doanh thất bại và bán đủ Bitcoin khi giá còn cao.", "Ông đề xuất dùng tiền bán để trả hết cổ phiếu ưu đãi và trái phiếu chuyển đổi, tách hoặc bán mảng phần mềm, rồi biến công ty thành một dạng ETF Bitcoin.", "Schiff cho rằng lập luận của Michael Saylor, Bitcoin tăng 2% mỗi năm là đủ trả cổ tức STRC lâu dài, khó bền vì rốt cuộc phải liên tục bán Bitcoin."],
    "body": [
      {
        "p": [
          "Peter Schiff, một trong những người hoài nghi Bitcoin nổi tiếng nhất, cho rằng chiến lược ngân quỹ lấy Bitcoin làm trung tâm của Strategy đã thất bại và công ty nên bán một phần Bitcoin đang nắm giữ để giảm gánh nặng tài chính về sau.",
          "\"Cách tốt nhất để Strategy tránh phá sản trong tương lai là thừa nhận mô hình kinh doanh đã thất bại và bán đủ lượng Bitcoin ngay bây giờ, khi giá vẫn còn cao\", Schiff viết trên X ngày 22/12.",
          "Theo ông, Strategy nên dùng tiền bán để hoàn trả toàn bộ cổ phiếu ưu đãi và trái phiếu chuyển đổi đã phát hành, sau đó tách hoặc bán mảng phần mềm, rồi chuyển công ty về thực chất thành một quỹ ETF Bitcoin.",
          "Schiff cũng đặt dấu hỏi với chiến lược tài chính dài hạn mà Chủ tịch Michael Saylor đưa ra. Ông chỉ ra rằng nếu giá Bitcoin giảm kéo dài, Strategy sẽ phải liên tục bán Bitcoin để trả cổ tức và trả các khoản trái phiếu chuyển đổi đến hạn, khiến lượng nắm giữ có thể giảm mạnh.",
          "Với lập luận của Saylor rằng chỉ cần Bitcoin tăng 2% mỗi năm là có thể trả cổ tức STRC trong thời gian dài, Schiff phản bác: \"Để làm được điều đó, rốt cuộc vẫn phải liên tục bán Bitcoin đang nắm giữ\", và cho rằng tính bền vững của phương án này thấp."
        ]
      }
    ],
    "tags": ["Bitcoin", "Peter Schiff", "STRC"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127121" }
  },
  {
    "slug": "wintermute-bitcoin-cuoi-nam-di-ngang-42500-48000-usd",
    "image": "/thumbs/wintermute-bitcoin-cuoi-nam-di-ngang-42500-48000-usd.jpg",
    "locale": "vi",
    "date": "2026-12-22",
    "kind": "news",
    "title": "Wintermute: Bitcoin có thể đi ngang trong vùng 42.500–48.000 USD đến cuối năm, dòng tiền ETF là gánh nặng",
    "excerpt": "Nhà tạo lập thị trường giữ quan điểm thận trọng: tuần đóng cửa dưới 45.000 USD có thể làm tăng khả năng thủng 40.000 USD, còn nếu ETF hút ròng trở lại và tuần đóng trên 51.600 USD, triển vọng có thể tích cực hơn.",
    "summary": ["Wintermute cho rằng Bitcoin có thể dao động giữa đáy 42.500 USD và vùng kháng cự 47.000–48.000 USD trong thời gian tới.", "Nhịp hồi lên 47.400 USD đi kèm khoảng 400 triệu USD vị thế bán khống bị thanh lý, Wintermute đánh giá là do tất toán phái sinh hơn là lực mua mới.", "ETF Bitcoin spot tại Mỹ bị rút ròng 902 triệu USD tuần trước; lũy kế rút ròng tháng 12 lên 1,7 tỷ USD. Lợi suất trái phiếu Mỹ 10 năm vượt 5% có thể gây thêm áp lực."],
    "body": [
      {
        "p": [
          "Bitcoin có thể dao động trong biên độ 42.500–48.000 USD cho đến cuối năm, theo nhận định của nhà tạo lập thị trường tài sản số Wintermute. Dòng tiền rời nhóm ETF Bitcoin giao dịch ở Phố Wall và lợi suất trái phiếu chính phủ Mỹ ở mức cao được xem là hai sức ép chính.",
          "Trong bản cập nhật thị trường ngày 21/12, Wintermute cho biết Bitcoin tuần trước rơi từ 48.000 USD xuống 42.500 USD vào ngày 17/12, dù vẫn tạo được đáy cao hơn mức 40.800 USD ghi nhận hôm 5/12. Sau đó giá bật lên 47.400 USD cùng lúc khoảng 400 triệu USD vị thế bán khống bị thanh lý, nhưng Wintermute cho rằng nhịp hồi này đến từ việc đóng vị thế phái sinh hơn là dòng mua mới.",
          "Dòng tiền vào quỹ cũng xấu đi trở lại. Tuần trước, nhóm ETF Bitcoin spot tại Mỹ bị rút ròng 902 triệu USD, xóa sạch 571 triệu USD hút ròng của tuần liền trước. Tính từ đầu tháng 12, lượng rút ròng đã lên 1,7 tỷ USD.",
          "\"Bitcoin đã quay lại dưới vùng tích lũy 48.000 USD và dòng tiền ETF cũng đảo chiều\", Wintermute viết. \"Chúng tôi giữ quan điểm thận trọng khi cuối năm đến gần.\" Công ty dự báo trong thời gian tới giá \"có khả năng dao động giữa đáy 42.500 USD và vùng kháng cự 47.000–48.000 USD\", đồng thời lưu ý khối lượng giao dịch giảm trong dịp nghỉ lễ có thể khiến biến động tăng theo cả hai chiều.",
          "Theo Wintermute, nếu giá đóng cửa tuần dưới 45.000 USD, khả năng Bitcoin rơi xuống dưới 40.000 USD có thể lớn trở lại. Ngược lại, nếu các quỹ ETF quay về hút ròng và giá đóng tuần trên 51.600 USD, Wintermute có thể nhìn nhận triển vọng thị trường tích cực hơn.",
          "Lợi suất trái phiếu Mỹ cũng là biến số quan trọng. Wintermute phân tích rằng nếu lợi suất kỳ hạn 10 năm vượt 5%, cả cổ phiếu lẫn Bitcoin có thể chịu thêm sức ép, còn nếu xuống dưới 4,90%, gánh nặng chính của thị trường có thể được nới bớt."
        ]
      }
    ],
    "tags": ["Bitcoin", "Wintermute", "Phân tích thị trường"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127108" }
  },
  {
    "slug": "michael-saylor-bitcoin-xuong-8-usd-strategy-cung-khong-bi-thanh-ly",
    "image": "/thumbs/michael-saylor-bitcoin-xuong-8-usd-strategy-cung-khong-bi-thanh-ly.jpg",
    "locale": "vi",
    "date": "2026-12-22",
    "kind": "news",
    "title": "Michael Saylor: Bitcoin có rơi xuống 8 USD thì Strategy cũng không bị thanh lý bắt buộc",
    "excerpt": "Saylor nói Strategy không có khoản vay thế chấp nào có thể bị gọi ký quỹ, cũng không có mức giá thanh lý; dù Bitcoin không tăng năm nào, công ty vẫn còn khoảng 40 năm để tìm lối khác.",
    "summary": ["Michael Saylor khẳng định số Bitcoin của Strategy sẽ không bị thanh lý bắt buộc, kể cả khi giá rơi xuống 8 USD ngay ngày mai.", "Ông cho biết công ty không có khoản vay thế chấp có thể phát sinh lệnh gọi ký quỹ và cũng không tồn tại mức giá thanh lý.", "Theo Saylor, dù Bitcoin tăng 0% mỗi năm, Strategy vẫn có khoảng 40 năm để tìm phương án khác."],
    "body": [
      {
        "p": [
          "Michael Saylor, nhà sáng lập kiêm chủ tịch Strategy, nhấn mạnh lượng Bitcoin công ty nắm giữ không có nguy cơ bị thanh lý bắt buộc, kể cả khi giá lao dốc.",
          "Theo thông tin một nền tảng chuyên theo dõi các công ty nắm giữ Bitcoin đăng ngày 22/12 (giờ địa phương), Saylor nói rằng nếu ngày mai giá Bitcoin rơi xuống 8 USD thì Strategy cũng không phải chịu cảnh thanh lý bắt buộc.",
          "\"Chúng tôi không có khoản vay thế chấp nào có thể dẫn tới lệnh gọi ký quỹ, và cũng không có giá thanh lý\", Saylor giải thích.",
          "Ông nói thêm: \"Ngay cả khi tỷ suất tăng giá hằng năm của Bitcoin chỉ là 0%, chúng tôi vẫn có khoảng 40 năm để tìm những phương án khác.\""
        ]
      }
    ],
    "tags": ["Bitcoin", "Strategy", "Thanh lý"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127092" }
  },
  {
    "slug": "bitmax-ban-toan-bo-551-btc-doi-sang-usdt-co-phieu-tang-tran",
    "image": "/thumbs/bitmax-ban-toan-bo-551-btc-doi-sang-usdt-co-phieu-tang-tran.jpg",
    "locale": "vi",
    "date": "2026-12-22",
    "kind": "news",
    "title": "Công ty Hàn Quốc Bitmax quyết định bán toàn bộ 551,5 BTC đổi sang USDT, cổ phiếu tăng kịch trần",
    "excerpt": "Khoản bán khoảng 34,96 tỷ won, bằng 32,62% tổng tài sản; công ty đồng thời gọi vốn 46 tỷ won, gấp khoảng 3,5 lần vốn hóa, phần lớn dành cho mảng năng lượng tái tạo.",
    "summary": ["Bitmax, công ty Hàn Quốc tích trữ Bitcoin, công bố bán toàn bộ 551,5 BTC trong tháng này và giữ tiền bán dưới dạng USDT.", "Công ty viện dẫn rủi ro với hệ mật mã khi trí tuệ nhân tạo và điện toán lượng tử phát triển, cùng chính sách thắt chặt của Fed làm nền cho đà giảm của Bitcoin.", "Sáng 22/12, cổ phiếu Bitmax tăng 29,98% lên 1.214 won, chạm biên độ trần; công ty còn gọi vốn 46 tỷ won, trong đó 31,7 tỷ won để mua 75,02% cổ phần doanh nghiệp năng lượng tái tạo Apton."],
    "body": [
      {
        "p": [
          "Cổ phiếu Bitmax, doanh nghiệp Hàn Quốc chuyên tích trữ Bitcoin, đã tăng kịch trần sau tin công ty sẽ bán toàn bộ Bitcoin đang nắm giữ và huy động một khoản vốn lớn.",
          "Theo Sở Giao dịch Hàn Quốc, lúc 9 giờ 33 sáng 22/12, cổ phiếu Bitmax giao dịch ở 1.214 won, tăng 29,98% so với phiên trước. Mở cửa ở 1.000 won, mã này nới rộng đà tăng ngay sau giờ mở cửa và chạm biên độ trần vào khoảng 9 giờ 2 phút.",
          "Một ngày trước đó, Bitmax công bố sẽ bán toàn bộ 551,5 BTC đang nắm giữ. Khoản bán trị giá khoảng 34,96 tỷ won, tương đương 32,62% tổng tài sản hợp nhất tính đến cuối năm ngoái. Công ty dự kiến hoàn tất trong tháng này và giữ tiền bán dưới dạng USDT, stablecoin neo theo đô la, nhằm giảm gánh nặng tài chính do giá Bitcoin biến động.",
          "Bitmax chỉ ra mối đe dọa với hệ mật mã do trí tuệ nhân tạo cùng điện toán lượng tử phát triển, cộng thêm lập trường thắt chặt của Fed, là những yếu tố đứng sau đà giảm của Bitcoin. \"Khó dự đoán một nhịp hồi ngắn hạn của Bitcoin trong thời gian tới\", công ty viết. \"Để bảo đảm ổn định tài chính, chúng tôi kỳ vọng việc chuyển Bitcoin đang giữ sang Tether có thể giảm rủi ro phát sinh thêm lỗ đánh giá lại.\"",
          "Song song, Bitmax gọi vốn để bước vào mảng kinh doanh mới. Công ty sẽ phát hành cổ phiếu mới cho quỹ đầu tư Taurus số 1 để huy động 46 tỷ won, gấp khoảng 3,5 lần mức vốn hóa 13,3 tỷ won tính theo giá đóng cửa phiên trước. Phần lớn số tiền dành cho năng lượng tái tạo: 31,7 tỷ won để mua 75,02% cổ phần doanh nghiệp Apton, 14,3 tỷ won còn lại dùng làm vốn lưu động và trả nợ cũ.",
          "Việc vừa giảm gánh nặng lỗ đánh giá lại khi Bitcoin đi xuống, vừa có nguồn vốn cho mảng mới được cho là đã tác động tích cực lên giá cổ phiếu."
        ]
      }
    ],
    "tags": ["Bitcoin", "Bitmax", "Hàn Quốc"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127076" }
  },
  {
    "slug": "casa-ro-ri-email-khach-hang-canh-bao-lua-dao-nham-muc-tieu",
    "image": "/thumbs/casa-ro-ri-email-khach-hang-canh-bao-lua-dao-nham-muc-tieu.jpg",
    "locale": "vi",
    "date": "2026-12-22",
    "kind": "news",
    "title": "Ví tự lưu ký Casa bị lộ email khách hàng, cảnh báo lừa đảo nhắm mục tiêu",
    "excerpt": "Kẻ gian truy cập trái phép hệ thống quản lý gói thuê bao ngày 13/12; theo công ty, khóa riêng, số dư ví và lịch sử giao dịch không bị lộ.",
    "summary": ["Đồng sáng lập kiêm CEO Casa Nick Neuman cho biết ngày 13/12 có người ngoài truy cập trái phép hệ thống quản lý thuê bao và lấy một phần thông tin khách hàng.", "Dữ liệu bị lộ gồm email, hạng thuê bao, ngày tạo tài khoản, ngày hết hạn và tên một số người dùng tự cung cấp; khóa riêng, số dư, lịch sử giao dịch, địa chỉ, số điện thoại không bị lộ.", "Casa cảnh báo kẻ gian có thể liên hệ khách hàng để dụ họ trao quyền truy cập ví hoặc chuyển Bitcoin."],
    "body": [
      {
        "p": [
          "Casa, nhà cung cấp dịch vụ tự lưu ký Bitcoin, cảnh báo khách hàng về nguy cơ bị lừa đảo sau một sự cố rò rỉ dữ liệu.",
          "Trên blog chính thức, đồng sáng lập kiêm CEO Casa Nick Neuman cho biết ngày 13/12, một người bên ngoài đã truy cập trái phép vào hệ thống quản lý gói thuê bao và lấy đi một phần thông tin khách hàng.",
          "Dữ liệu bị lộ gồm địa chỉ email, hạng thuê bao, ngày tạo tài khoản, ngày hết hạn thuê bao và tên mà một số người dùng tự nguyện cung cấp. Theo công ty, số dư ví, khóa riêng, lịch sử giao dịch, cũng như tên pháp lý, địa chỉ nhà và số điện thoại không bị lộ.",
          "\"Trong sự cố này, kẻ tấn công không truy cập được khóa riêng hay thông tin ví của khách hàng\", Neuman viết. Tuy vậy, ông cảnh báo kẻ gian \"có thể tiếp cận khách hàng để dụ họ giao quyền truy cập ví hoặc chuyển Bitcoin\".",
          "Thời gian gần đây, các vụ lộ dữ liệu khách hàng liên tiếp xảy ra trong ngành tài sản số. Tuần trước, nhà sản xuất ví cứng Trezor cũng cho biết thông tin cá nhân của hơn 114.000 khách hàng bị lộ do sự cố bảo mật tại một đối tác giao hàng."
        ]
      }
    ],
    "tags": ["Casa", "Rò rỉ dữ liệu", "Lừa đảo"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127074" }
  },
  {
    "slug": "anchorage-digital-thu-nghiem-giao-dich-khang-luong-tu-tren-mainnet-bitcoin",
    "image": "/thumbs/anchorage-digital-thu-nghiem-giao-dich-khang-luong-tu-tren-mainnet-bitcoin.jpg",
    "locale": "vi",
    "date": "2026-12-22",
    "kind": "news",
    "title": "Anchorage Digital chạy thử giao dịch kháng lượng tử trên mainnet Bitcoin, không cần soft fork… dự kiến đưa vào lưu ký năm sau",
    "excerpt": "Các giao dịch dùng PQB và PQSB, hai kỹ thuật chữ ký kháng lượng tử nền hash, được thực hiện ngày 4, 7 và 13/12. Đơn vị lưu ký cũng công bố thế hệ HSM mới xử lý 29.663 phép tính mỗi giây.",
    "summary": ["Anchorage Digital cho biết đã xử lý giao dịch trên mainnet Bitcoin bằng PQB và PQSB, hai kỹ thuật kháng lượng tử thuộc họ chữ ký hash vào các ngày 4, 7 và 13/12.", "Cả hai tương thích với quy tắc đồng thuận hiện tại nên không cần nâng cấp mạng hay soft fork; công ty dự kiến đưa chữ ký kháng lượng tử vào hạ tầng lưu ký thực tế năm sau.", "Anchorage chưa áp dụng kỹ thuật này cho tài sản khách hàng và cho rằng tiến bộ mật mã học gần đây chưa tạo ra mối đe dọa tức thời, trên diện rộng."],
    "body": [
      {
        "p": [
          "Đơn vị lưu ký tài sản số Anchorage Digital đã thử nghiệm thành công giao dịch áp dụng công nghệ mật mã kháng lượng tử ngay trên mainnet Bitcoin.",
          "Trong sách trắng công bố gần đây, Anchorage cho biết sau khoảng 18 tháng nghiên cứu và phát triển, công ty dự kiến đưa công nghệ chữ ký kháng lượng tử vào hạ tầng lưu ký thực tế trong năm sau.",
          "Các ngày 4, 7 và 13/12, Anchorage đã xử lý giao dịch trên mainnet Bitcoin bằng PQB và PQSB, hai phương án chữ ký lấy hàm hash làm nền. Cả hai đều tương thích với quy tắc đồng thuận hiện hành của Bitcoin, nên việc chạy thử không đòi hỏi nâng cấp mạng hay soft fork nào. Ngoài Bitcoin, công ty cũng thực hiện giao dịch kháng lượng tử trên mainnet NEAR Protocol và Quantus, đồng thời kiểm chứng công nghệ trên testnet của Solana, Ethereum, Algorand, Sui và Aptos.",
          "Anchorage còn giới thiệu thế hệ mô-đun bảo mật phần cứng (HSM) mới hỗ trợ các phép tính mật mã kháng lượng tử. Dựa trên ML-DSA-44, chuẩn chữ ký số kháng lượng tử do NIST của Mỹ ban hành, thiết bị xử lý 29.663 phép tính mật mã mỗi giây. Theo công ty, một máy thế hệ mới có thể đảm nhận khối lượng tính toán kháng lượng tử tương đương khoảng 100 máy đang vận hành. Tuy vậy, hiệu năng chênh lệch đáng kể tùy thuật toán được dùng.",
          "Anchorage nhận định việc từng blockchain có chọn chuẩn mật mã kháng lượng tử hay không sẽ ảnh hưởng tới quá trình chuyển đổi của hàng triệu địa chỉ tài sản số sau này. Gần đây, cả ngành tài sản số đều tăng tốc thay hệ chữ ký cũ bằng phương án chống lượng tử. Giới phát triển Bitcoin dự kiến hoàn thành bản nháp đề xuất nâng cấp kháng lượng tử trước cuối tháng 1 năm sau, còn Solana đặt mục tiêu áp dụng công nghệ này vào cơ chế bảo vệ tài sản trước cuối tháng 3 năm sau.",
          "Anchorage cho biết hiện chưa áp dụng chữ ký kháng lượng tử cho tài sản của khách hàng, và những tiến bộ gần đây của mật mã học chưa đến mức đe dọa tức thời và trên diện rộng tới các hệ mật mã hiện có."
        ]
      }
    ],
    "tags": ["Bitcoin", "Anchorage Digital", "Mật mã"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127061" }
  },
  {
    "slug": "imf-tra-ca-phe-bang-bitcoin-giong-trao-doi-hang-lay-hang",
    "image": "/thumbs/imf-tra-ca-phe-bang-bitcoin-giong-trao-doi-hang-lay-hang.jpg",
    "locale": "vi",
    "date": "2026-12-22",
    "kind": "news",
    "title": "Quan chức thống kê IMF trong video: trả tiền cà phê bằng Bitcoin giống đổi hàng lấy hàng",
    "excerpt": "Hai quan chức Vụ Thống kê IMF giải thích vì sao Bitcoin chưa được xếp là tiền trong số liệu kinh tế vĩ mô. Người ủng hộ Bitcoin phản bác rằng nó đang được dùng thanh toán thật.",
    "summary": ["Trong một video gần đây của IMF, Phó Vụ trưởng Vụ Thống kê James Tebrake và Phó trưởng ban Padma Hurree Gobin giải thích cách xếp loại Bitcoin trong thống kê.", "Theo bà Gobin, dùng Bitcoin trả tiền cà phê là đổi một tài sản lấy cà phê; dùng được ở một cửa hàng không có nghĩa Bitcoin làm trung gian trao đổi như tiền.", "Phe ủng hộ phản bác: hơn 200 triệu người nắm giữ, hàng chục nghìn cửa hàng nhận thanh toán, Lightning xử lý hàng triệu giao dịch mỗi ngày."],
    "body": [
      {
        "p": [
          "Các quan chức thống kê của Quỹ Tiền tệ Quốc tế (IMF) ví việc mua cà phê bằng Bitcoin với hình thức đổi hàng lấy hàng. Theo họ, Bitcoin có thể dùng để thanh toán từng giao dịch riêng lẻ, nhưng chưa có chức năng trung gian trao đổi cần thiết để được xếp vào nhóm tiền trong thống kê kinh tế vĩ mô.",
          "Một bản tin ngày 21/12 (giờ địa phương) cho biết James Tebrake, Phó Vụ trưởng Vụ Thống kê IMF, và Padma Hurree Gobin, Phó trưởng ban tại IMF, đã giải thích cách phân loại Bitcoin trong số liệu thống kê qua một video gần đây của IMF.",
          "Bà Gobin lấy ví dụ ly cà phê. Nếu cửa hàng nhận Bitcoin, khách có thể trả tiền cà phê bằng Bitcoin. Nhưng bà xem giao dịch đó là đổi tài sản Bitcoin lấy cà phê. Việc dùng được ở một cửa hàng cụ thể là một chuyện, còn đánh giá nó có làm trung gian cho việc trao đổi nhiều loại hàng hóa, dịch vụ như tiền hay không là chuyện khác.",
          "Ông Tebrake giải thích Bitcoin là tài sản của người nắm giữ nhưng không được ghi là khoản nợ của bất kỳ ai. Tiền gửi ngân hàng vừa là tài sản của người gửi vừa là khoản nợ ngân hàng phải trả. Bản thân Bitcoin không có bên đối ứng nào mang nghĩa vụ chi trả như vậy.",
          "Bà Gobin cho biết hoạt động xác thực giao dịch của thợ đào được thống kê như sản xuất dịch vụ. Dù thợ đào nhận phần thưởng bằng Bitcoin, bản thân Bitcoin vẫn được xếp vào \"tài sản phi tài chính không do sản xuất\".",
          "Những người ủng hộ Bitcoin phản bác. Nhà phân tích năng lượng Bitcoin Daniel Batten viết trên mạng xã hội rằng hơn 200 triệu người trên thế giới nắm giữ Bitcoin và hàng chục nghìn cửa hàng nhận thanh toán bằng nó, đồng thời dẫn việc mạng Lightning xử lý hàng triệu khoản thanh toán mỗi ngày. Carol Souza, đồng sáng lập Area Bitcoin, cho rằng vàng cũng không phải khoản nợ của ai mà vẫn được dùng làm tiền suốt thời gian dài, và việc không có bên hứa chi trả chính là ưu điểm của Bitcoin."
        ]
      }
    ],
    "tags": ["Bitcoin", "IMF", "Thống kê"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1181943" }
  },
  {
    "slug": "matthew-osborne-ripple-cho-lan-song-ap-dung-so-cai-lai-xrpl",
    "image": "/thumbs/matthew-osborne-ripple-cho-lan-song-ap-dung-so-cai-lai-xrpl.jpg",
    "locale": "vi",
    "date": "2026-12-22",
    "kind": "news",
    "title": "Matthew Osborne (Ripple), cựu cán bộ quản lý Ngân hàng Anh: muốn thấy thêm tổ chức dùng sổ cái công khai, gọi chuẩn Basel hiện hành là \"cực kỳ khắt khe\"",
    "excerpt": "Trong một buổi thảo luận, phụ trách chính sách châu Âu và Anh của Ripple mô tả mô hình sổ cái lai: mạng công khai kết hợp vùng cấp phép do đơn vị được quản lý vận hành.",
    "summary": ["Matthew Osborne, phụ trách chính sách châu Âu và Anh của Ripple, từng là cán bộ quản lý tại Ngân hàng Anh, nói ông muốn thấy nhiều tổ chức dùng sổ cái công khai và vùng cấp phép hơn trong năm tới.", "Ông gọi chuẩn hiện hành của Ủy ban Basel về rủi ro tài sản token hóa của ngân hàng là \"cực kỳ khắt khe\" và kêu gọi sửa theo hướng tương xứng.", "Đoạn phát biểu được tài khoản Crypto Eri chia sẻ ngày 20/12, gắn với bản sửa đổi Confidential Transfers của XRPL đang mở bỏ phiếu."],
    "body": [
      {
        "p": [
          "Matthew Osborne, phụ trách chính sách châu Âu và Anh của Ripple, từng là cán bộ quản lý tại Ngân hàng Anh (BoE), đã giải thích trong một buổi thảo luận cách các tổ chức tài chính có thể đưa hoạt động lên sổ cái công khai. Đoạn phát biểu được tài khoản Crypto Eri (@sentosumosaba) chia sẻ trên X ngày 20/12, kèm nhận xét ông đang \"chờ vụ nổ lớn của việc áp dụng\".",
          "Theo Osborne, các ngân hàng lâu nay chuộng blockchain riêng, có cấp phép, vì kiểm soát được ai tham gia và giữ kín hoạt động trên sổ cái. Nhưng các mạng tách rời trở thành những hệ thống biệt lập, hạn chế sự kết nối giữa các thị trường tài chính.",
          "Ông mô tả một cấu trúc lai: sổ cái công khai, không cần cấp phép, kết hợp với các vùng cấp phép (permissioned domain) do đơn vị chịu quản lý vận hành. Một sàn giao dịch, một tổ chức lưu ký chứng khoán trung ương hay một đơn vị phát hành token có thể tự đặt điều kiện tham gia trong vùng của mình mà vẫn dùng chung hạ tầng công khai. Osborne cho rằng mô hình này đang được chấp nhận rộng hơn vì giữ được quyền kiểm soát cho tổ chức trong khi vẫn chia sẻ hạ tầng.",
          "Ông nói muốn thấy nhiều tổ chức hơn dùng sổ cái công khai và vùng cấp phép trong năm tới, đồng thời coi việc stablecoin được chấp nhận rộng hơn là điều quan trọng. Bàn về cách Ủy ban Basel xử lý khoản phơi nhiễm của ngân hàng với tài sản token hóa, Osborne gọi chuẩn hiện hành là \"cực kỳ khắt khe\" và kêu gọi sửa đổi theo cách tiếp cận tương xứng để hỗ trợ đổi mới.",
          "Crypto Eri nối quan điểm này với bản sửa đổi Confidential Transfers của XRP Ledger, hiện đang mở cho các validator bỏ phiếu. Tính năng áp dụng cho Multi-Purpose Token, dùng mã hóa và bằng chứng không kiến thức (zero-knowledge proof) để che số dư và số tiền chuyển khỏi tầm nhìn công khai, trong khi đơn vị phát hành và kiểm toán viên được ủy quyền vẫn kiểm tra được thông tin cần cho tuân thủ. Số dư công khai và số dư bảo mật có thể cùng tồn tại cho một token."
        ]
      }
    ],
    "tags": ["XRP", "Ripple", "XRP Ledger"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/former-bank-of-england-regulator-is-waiting-for-big-bang-xrp-adoption/" }
  },
  {
    "slug": "coinbase-92-phan-tram-bitcoin-luu-ky-da-khang-luong-tu",
    "image": "/thumbs/coinbase-92-phan-tram-bitcoin-luu-ky-da-khang-luong-tu.jpg",
    "locale": "vi",
    "date": "2026-12-22",
    "kind": "news",
    "title": "Coinbase: 92% Bitcoin lưu ký đã kháng tấn công lượng tử, đặt mục tiêu 100% trước 19/1",
    "excerpt": "Tính trên toàn bộ tài sản trên nền tảng, tỷ lệ là 76%. Coinbase muốn nâng lên 85% vào cuối tháng 2 và 100% vào cuối năm sau.",
    "summary": ["CISO Coinbase Jeff Lunglhofer cho biết 92% lượng Bitcoin và 76% tổng tài sản lưu ký trên sàn đã kháng được các kiểu tấn công phá mã đã biết, kể cả máy tính lượng tử.", "Từ ngày 4/12, Coinbase chuyển từ tái sử dụng địa chỉ ví Bitcoin sang địa chỉ dùng một lần để hạn chế lộ khóa công khai.", "Mục tiêu: toàn bộ Bitcoin lưu ký trước 19/1, 85% tổng tài sản vào cuối tháng 2, và 100% vào cuối năm sau."],
    "body": [
      {
        "p": [
          "Sàn Coinbase cho biết 92% lượng Bitcoin đang lưu ký trên nền tảng đã được bảo vệ trước nguy cơ phá mã lượng tử.",
          "Một bản tin ngày 21/12 (giờ Mỹ) dẫn lời Jeff Lunglhofer, giám đốc an ninh thông tin (CISO) của Coinbase, giải thích 92% số Bitcoin và 76% tổng tài sản lưu ký trên nền tảng đã kháng được các kiểu tấn công phá mã được biết tới cho đến nay, trong đó có máy tính lượng tử.",
          "Coinbase đang đẩy nhanh việc gia cố hệ thống lưu ký khi NSA cùng một số cơ quan Mỹ khác gần đây thúc giục chuyển sang hệ mật mã kháng lượng tử. Từ ngày 4/12, sàn bắt đầu chuyển từ cách tái sử dụng địa chỉ ví Bitcoin sang dùng địa chỉ một lần, nhằm giảm tối đa việc khóa công khai bị lộ và hạ rủi ro bị máy tính lượng tử khai thác trong tương lai.",
          "Theo kế hoạch, Coinbase muốn toàn bộ Bitcoin lưu ký kháng được tấn công lượng tử trước ngày 19/1 năm sau, và nâng tỷ lệ bảo vệ trên tổng tài sản lên 85% vào cuối tháng 2. Về dài hạn, sàn hợp tác với đội ngũ phát triển các blockchain lớn để đưa tỷ lệ này lên 100% cho mọi tài sản trên nền tảng trước cuối năm sau.",
          "Coinbase hiện lưu ký khoảng 12% tổng lượng Bitcoin đã phát hành trên thế giới. Tính đến cuối quý 3 năm nay, tổng tài sản trên nền tảng đạt 377 tỷ USD."
        ]
      }
    ],
    "tags": ["Bitcoin", "Coinbase", "Lưu ký"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127041" }
  },
  {
    "slug": "rlusd-vuot-3-ty-usd-nhung-polymarket-chi-cho-xrp-15-phan-tram-ve-2-usd",
    "image": "/thumbs/rlusd-vuot-3-ty-usd-nhung-polymarket-chi-cho-xrp-15-phan-tram-ve-2-usd.jpg",
    "locale": "vi",
    "date": "2026-12-21",
    "kind": "news",
    "title": "RLUSD vượt 3 tỷ USD vốn hóa, nhưng Polymarket chỉ cho XRP 15% khả năng chạm 2 USD trước cuối 2027",
    "excerpt": "Stablecoin của Ripple tiếp tục lớn lên, còn kỳ vọng với giá XRP vẫn thấp. 75% lượng RLUSD nằm trên Ethereum, và token này phát hành mà không cần thế chấp bằng XRP.",
    "summary": ["Chiều 21/12, Polymarket định giá xác suất XRP đạt 2 USD trước ngày 31/12/2027 ở mức 15%, nhích 1 điểm phần trăm so với hôm trước.", "Vốn hóa RLUSD đạt 3,067 tỷ USD (số liệu ngày 20/12), nhưng 75,18% lượng lưu hành nằm trên Ethereum, chỉ 24,19% phát hành trên XRPL.", "Từ 2/11 đến 18/12, tiền rút khỏi các quỹ ETF XRP spot ở Mỹ vượt tiền nạp vào 57,65 triệu USD."],
    "body": [
      {
        "p": [
          "Mảng kinh doanh của Ripple mở rộng, nhưng triển vọng giá XRP chưa sáng hơn. Stablecoin đô la RLUSD đã vượt 3,067 tỷ USD vốn hóa, trong khi thị trường vẫn đặt kỳ vọng thấp vào việc XRP quay lại mốc 2 USD.",
          "Trên sàn dự đoán Polymarket, chiều 21/12 xác suất XRP đạt 2 USD trước ngày 31/12/2027 chỉ ở mức 15%, tăng 1 điểm phần trăm so với 14% hôm trước. Khả năng chạm 2 USD ngay trong năm nay được tính là 1%, trước cuối tháng 3/2027 là 6%, trước cuối tháng 6/2027 là 12%. Tổng giá trị giao dịch tích lũy của thị trường dự đoán này là 132.409 USD.",
          "Cùng thời điểm, XRP giao dịch quanh 0,78 USD, nghĩa là cần tăng khoảng 156% mới về lại 2 USD. Xác suất trên Polymarket là xác suất hàm ý suy ra từ giá giao dịch của hợp đồng, không phải con số bảo đảm giá sẽ tăng.",
          "Dòng tiền ETF cũng chưa ủng hộ. Theo SoSoValue, từ 2/11 đến 18/12, dòng tiền ròng của nhóm ETF XRP spot niêm yết ở Mỹ âm 57,65 triệu USD: 21,53 triệu USD trong tháng 11 và 36,12 triệu USD trong 18 ngày đầu tháng 12, vượt mức rút ròng theo tháng lớn nhất trước đó là 31,16 triệu USD hồi tháng 3. Trước đó, từ tháng 4 đến tháng 10 năm nay, các quỹ này hút ròng 7 tháng liền, cộng dồn 599,69 triệu USD.",
          "Ngược lại, mảng stablecoin của Ripple vẫn tăng trưởng. Theo DefiLlama, tính đến 20/12 vốn hóa RLUSD là 3,067 tỷ USD. Tuy nhiên 75,18% lượng lưu hành, tương đương 2,229 tỷ USD, tập trung trên mạng Ethereum, còn phần phát hành trên XRP Ledger chỉ chiếm 24,19%. Đây là lý do đà tăng của RLUSD không phản ánh thẳng vào giá XRP.",
          "Việc phát hành hay hoàn đổi RLUSD không đòi hỏi phải ký quỹ bằng XRP, và khi giao dịch trên Ethereum thì phí cũng trả bằng ETH. Nói cách khác, việc Ripple mở rộng kinh doanh và nhu cầu đối với chính token XRP có thể đi theo hai hướng riêng.",
          "Ripple hiện dồn sức xây hạ tầng để tiến vào thị trường tài chính tổ chức. Khi công bố mở rộng hợp tác với BNY hồi tháng 10, chủ tịch Ripple Monica Long nói: \"Đã qua giai đoạn đầu của việc phát hành tài sản on-chain, giờ điều quan trọng là để tài sản token hóa có thể dùng cho thanh toán và làm tài sản thế chấp trên toàn thị trường tài chính.\""
        ]
      }
    ],
    "tags": ["XRP", "RLUSD", "Polymarket"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1181850" }
  },
  {
    "slug": "kucoin-cat-thuong-cuoi-nam-giam-30-luong-lanh-dao-sau-lenh-trung-phat-eu",
    "image": "/thumbs/kucoin-cat-thuong-cuoi-nam-giam-30-luong-lanh-dao-sau-lenh-trung-phat-eu.jpg",
    "locale": "vi",
    "date": "2026-12-21",
    "kind": "news",
    "title": "KuCoin bỏ thưởng cuối năm toàn bộ nhân viên, giảm 30% lương lãnh đạo ngay sau khi lọt danh sách trừng phạt của EU",
    "excerpt": "Sàn cũng hủy chương trình khen thưởng năm nay, dừng công tác không thiết yếu và tạm hoãn các khoản phúc lợi; thông báo nội bộ không nhắc tới cắt giảm nhân sự.",
    "summary": ["Theo thông báo nội bộ được truyền thông dẫn lại ngày 21/12, KuCoin bỏ thưởng cuối năm của toàn bộ nhân viên và cắt 30% lương lãnh đạo cấp cao.", "Biện pháp đến sau khi EU ngày 17/12 thông qua gói trừng phạt Nga thứ 22, đưa KuCoin vào danh sách; lệnh có hiệu lực từ 18/12.", "KuCoin cho rằng đây là lệnh cấm giao dịch chứ không phải phong tỏa tài sản, và pháp nhân châu Âu có giấy phép tại Áo không thuộc diện bị trừng phạt."],
    "body": [
      {
        "p": [
          "Sàn giao dịch tài sản số KuCoin vừa siết chi tiêu mạnh tay ngay sau khi bị Liên minh châu Âu (EU) đưa vào danh sách trừng phạt liên quan đến Nga.",
          "Theo thông tin được truyền thông chuyên ngành dẫn lại ngày 21/12, KuCoin đã ra thông báo nội bộ về gói thắt lưng buộc bụng: bỏ thưởng cuối năm của toàn bộ nhân viên, cắt 30% lương lãnh đạo cấp cao và hủy chương trình khen thưởng nhân viên năm nay. Các chuyến công tác trong và ngoài nước không thiết yếu bị dừng, sự kiện gắn kết nội bộ và hỗ trợ phúc lợi cũng tạm hoãn.",
          "KuCoin giải thích công ty \"đang gặp khó khăn tạm thời do môi trường kinh doanh thay đổi\". Thông báo lần này không đề cập kế hoạch cắt giảm nhân sự.",
          "Trước đó, ngày 17/12, EU thông qua gói trừng phạt Nga thứ 22, đưa KuCoin cùng ngành tài sản số Kyrgyzstan nói chung vào diện trừng phạt. Lệnh có hiệu lực từ ngày 18/12, theo đó doanh nghiệp và cá nhân trong EU bị cấm giao dịch và chuyển nhận tiền với KuCoin. Binance cũng bắt đầu hạn chế chuyển tiền với 16 đơn vị, trong đó có KuCoin, theo quy định trừng phạt mới.",
          "Phía KuCoin cho biết lệnh trừng phạt là lệnh cấm giao dịch chứ không phải phong tỏa tài sản, và pháp nhân châu Âu hoạt động với giấy phép riêng tại Áo không nằm trong diện bị trừng phạt.",
          "Tháng 1 năm ngoái, KuCoin từng nhận tội vận hành dịch vụ chuyển tiền không phép tại Mỹ, nộp khoảng 297 triệu USD tiền phạt và tịch thu, đồng thời đồng ý rút khỏi thị trường Mỹ trong 2 năm."
        ]
      }
    ],
    "tags": ["KuCoin", "EU", "Trừng phạt"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127028" }
  },
  {
    "slug": "brian-armstrong-phan-lon-token-chi-la-dau-co-thu-hieu-qua-la-bitcoin-va-ai",
    "image": "/thumbs/brian-armstrong-phan-lon-token-chi-la-dau-co-thu-hieu-qua-la-bitcoin-va-ai.jpg",
    "locale": "vi",
    "date": "2026-12-21",
    "kind": "news",
    "title": "CEO Coinbase Brian Armstrong: \"Phần lớn token chỉ là tiếng ồn và đầu cơ… giai đoạn đó đã qua\"",
    "excerpt": "Theo Armstrong, thứ thực sự hoạt động là Bitcoin, đồng đô la số, cổ phiếu token hóa giao dịch 24/7, cho vay DeFi tức thì và AI quản lý tiền. Phát biểu được đưa ra khi Coinbase chuyển hướng sang \"tài chính agentic\".",
    "summary": ["Ngày 20/12, Brian Armstrong viết trên X rằng phần lớn token crypto chỉ là tiếng ồn và đầu cơ, và giai đoạn đó đã kết thúc.", "Ông liệt kê những gì thực sự hoạt động: Bitcoin, đô la số, cổ phiếu token hóa giao dịch 24/7, cho vay DeFi tức thì và AI quản lý tiền.", "Phát biểu có thể gây tranh cãi vì Coinbase vẫn niêm yết nhiều altcoin; khối lượng giao dịch giao ngay của nhà đầu tư cá nhân trên Coinbase quý 3 giảm 59% so với cùng kỳ."],
    "body": [
      {
        "p": [
          "Brian Armstrong, CEO sàn Coinbase, nhận định thời của những tài sản số sống nhờ nhu cầu đầu cơ mà không có công dụng thực đã hết.",
          "\"Sự thật khó nghe nhưng cần thừa nhận: phần lớn token crypto chỉ là tiếng ồn và đầu cơ. Giai đoạn đó đã qua\", Armstrong viết trên X ngày 20/12. \"Thứ thực sự hoạt động là Bitcoin, đô la số, cổ phiếu token hóa giao dịch 24/7, cho vay DeFi tức thì và AI quản lý tiền cho bạn. Đó là hệ thống tài chính chúng tôi đang xây dựng.\"",
          "Nhà đầu tư Bitcoin Anthony Pompliano lên tiếng đồng tình. Hôm 5/5, ông từng cho rằng \"phần lớn ngành tài sản số đã chết và sẽ không quay lại\", và rồi mọi người cũng sẽ nhận ra điều đó.",
          "Phát biểu khớp với hướng đi mới của Coinbase. Hôm 17/12 (giờ Mỹ), Armstrong tuyên bố Coinbase không còn đơn thuần là công ty tài sản số mà là công ty \"tài chính agentic\" (Agentic Finance), nhắm đưa không chỉ cá nhân, tổ chức mà cả các tác tử AI tự ra quyết định trở thành khách hàng. Trên chặng đường đó, Coinbase ra mắt AgentKit cho tác tử AI có ví tài sản số năm 2024, năm ngoái là giao thức thanh toán x402 cho phép AI tự động trả phí dữ liệu, tài nguyên điện toán bằng stablecoin, rồi \"Coinbase for Agents\" vào tháng 6 năm nay. Tháng 9, dịch vụ này mở rộng sang cổ phiếu và ETF Mỹ.",
          "Mảng token hóa tài sản thực cũng được đẩy mạnh. Ngày 16/12, Coinbase phát hành token dựa trên 11 quỹ ETF iShares của BlackRock. Tổng giá trị giao dịch trên sàn phi tập trung của các cổ phiếu token hóa phát hành trên Base, mạng layer 2 Ethereum của Coinbase, đã vượt 11 tỷ USD.",
          "Dù vậy, phát biểu cũng có thể gây tranh cãi. Coinbase vẫn niêm yết nhiều altcoin và kiếm tiền từ phí giao dịch, còn năm ngoái chính Armstrong từng kêu gọi nhìn memecoin bằng con mắt cởi mở. Khối lượng giao dịch tài sản số giao ngay của nhà đầu tư cá nhân trên Coinbase trong quý 3 năm nay cũng giảm 59% so với cùng kỳ, khiến có ý kiến đặt câu hỏi liệu đây là thay đổi nhận thức thật hay lời biện minh cho việc chuyển hướng khi nguồn thu cũ co lại."
        ]
      }
    ],
    "tags": ["Bitcoin", "Coinbase", "Brian Armstrong"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1181788" }
  },
  {
    "slug": "goldman-sachs-phat-hanh-trai-phieu-gan-ibit-lai-toi-23-nam",
    "image": "/thumbs/goldman-sachs-phat-hanh-trai-phieu-gan-ibit-lai-toi-23-nam.jpg",
    "locale": "vi",
    "date": "2026-12-21",
    "kind": "news",
    "title": "Goldman Sachs phát hành trái phiếu gắn với ETF Bitcoin IBIT… lãi tối đa khoảng 23%/năm, có thể mất toàn bộ vốn",
    "excerpt": "Đợt phát hành 500.000 USD trả 19,167 USD mỗi tháng trên mỗi 1.000 USD mệnh giá khi IBIT giữ từ 50% giá tham chiếu 26,30 USD trở lên; đáo hạn ngày 19/12/2029.",
    "summary": ["Theo hồ sơ nộp SEC, GS Finance, công ty con của Goldman Sachs, đã phát hành 500.000 USD trái phiếu gắn với ETF loại tự động mua lại sớm, liên kết với IBIT của BlackRock.", "Mỗi tháng IBIT giữ từ 50% giá tham chiếu (26,30 USD) trở lên, nhà đầu tư nhận 19,167 USD trên mỗi 1.000 USD mệnh giá, tương đương tối đa khoảng 23%/năm.", "Nếu không bị mua lại sớm và IBIT kết thúc dưới 50% giá tham chiếu khi đáo hạn, nhà đầu tư có thể lỗ vốn tương ứng mức giảm của IBIT, trường hợp xấu nhất mất toàn bộ."],
    "body": [
      {
        "p": [
          "Goldman Sachs vừa tung ra một sản phẩm cấu trúc gắn với giá iShares Bitcoin Trust (IBIT), quỹ ETF Bitcoin giao ngay do BlackRock quản lý. Theo hồ sơ nộp lên SEC công bố ngày 21/12, GS Finance, công ty con của Goldman Sachs, cho biết hôm 17/12 đã phát hành tổng cộng 500.000 USD trái phiếu liên kết ETF loại tự động gọi lại sớm (autocallable). Tập đoàn Goldman Sachs bảo lãnh thanh toán, ngày đáo hạn là 19/12/2029.",
          "Giá tham chiếu được đặt ở 26,30 USD, giá đóng cửa của IBIT ngày 14/12. Vào mỗi ngày quan sát hằng tháng, nếu IBIT còn giữ từ 50% giá tham chiếu trở lên, nhà đầu tư nhận 19,167 USD tiền lãi trên mỗi 1.000 USD mệnh giá, tức 1,9167% mỗi tháng, quy ra năm tối đa khoảng 23%. Tháng nào IBIT rơi xuống dưới một nửa giá tham chiếu thì tháng đó không có lãi.",
          "Từ tháng 3/2027, vào ngày quan sát mỗi quý, nếu IBIT bằng hoặc cao hơn giá tham chiếu ban đầu, trái phiếu sẽ tự động được mua lại sớm, nhà đầu tư nhận lại vốn gốc cùng tiền lãi của kỳ đó.",
          "Nếu không bị gọi lại sớm, khi đáo hạn nhà đầu tư nhận đủ gốc nếu giá cuối của IBIT còn từ 50% giá tham chiếu trở lên. Ngược lại, dưới mốc 50%, vốn gốc có thể bị lỗ theo tỷ lệ giảm của IBIT, và trong trường hợp xấu nhất có thể mất toàn bộ khoản đầu tư.",
          "Trong hồ sơ, Goldman Sachs lưu ý Bitcoin từ trước tới nay biến động giá mạnh hơn các tài sản truyền thống, và vì sản phẩm gắn với một ETF bám theo giá Bitcoin nên rủi ro đầu tư là đáng kể."
        ]
      }
    ],
    "tags": ["Bitcoin", "Goldman Sachs", "IBIT"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/127011" }
  },
  {
    "slug": "sandy-kaul-franklin-templeton-50000-giao-dich-blockchain-113-usd-stellar",
    "image": "/thumbs/sandy-kaul-franklin-templeton-50000-giao-dich-blockchain-113-usd-stellar.jpg",
    "locale": "vi",
    "date": "2026-12-21",
    "kind": "news",
    "title": "Sandy Kaul (Franklin Templeton): 50.000 giao dịch tốn 75.000 USD trên hạ tầng cũ, chạy bằng blockchain chỉ hết 1,13 USD",
    "excerpt": "Trên kênh YouTube Vincent Private Markets, trưởng bộ phận đổi mới của Franklin Templeton kể lại thử nghiệm song song làm cho SEC; thông tin đi kèm cho biết thử nghiệm có liên quan tới Stellar.",
    "summary": ["Sandy Kaul cho biết Franklin Templeton làm thử nghiệm song song cho SEC: xử lý 50.000 giao dịch bằng hạ tầng truyền thống và bằng blockchain.", "Hạ tầng truyền thống tốn 1,50 USD mỗi giao dịch, tổng cộng 75.000 USD; trên blockchain, cùng 50.000 giao dịch chỉ tốn tổng cộng 1,13 USD.", "Phần tiết kiệm được đưa vào tỷ lệ chi phí của quỹ để chuyển lợi ích cho nhà đầu tư; Stellar, mạng mà quỹ FOBXX sử dụng, được nhắc tới là mạng tham gia thử nghiệm."],
    "body": [
      {
        "p": [
          "Sandy Kaul, trưởng bộ phận đổi mới của tập đoàn quản lý quỹ Franklin Templeton, đã công bố một con số so sánh chi phí đáng nhớ khi xuất hiện trên kênh YouTube Vincent Private Markets. Đoạn video được tài khoản Crypto Vice đăng lại trên X hôm 18/12 với lời nhắn gửi người giữ XRP và XLM.",
          "Theo Kaul, Franklin Templeton đã làm một thử nghiệm song song cho cơ quan quản lý chứng khoán Mỹ SEC, xử lý 50.000 giao dịch qua hai đường: hạ tầng truyền thống và công nghệ blockchain. Hệ thống truyền thống tốn 1,50 USD cho mỗi giao dịch, đưa tổng chi phí lên 75.000 USD. Cũng 50.000 giao dịch đó, chạy trên blockchain chỉ tốn tổng cộng 1,13 USD.",
          "Kaul giải thích phần tiết kiệm này được phản ánh vào tỷ lệ chi phí của quỹ, nhờ đó Franklin Templeton có thể chuyển lợi ích sang nhà đầu tư.",
          "Theo bản tin gốc, thử nghiệm có sự tham gia của Stellar, mạng mà Franklin Templeton chọn cho quỹ thị trường tiền tệ chính phủ Mỹ on-chain (FOBXX). Ra mắt tháng 4/2021, FOBXX là quỹ tương hỗ đăng ký tại Mỹ đầu tiên dùng blockchain công khai làm hệ thống chính thức ghi nhận giao dịch và quyền sở hữu chứng chỉ quỹ. Token BENJI đại diện cho phần sở hữu trong quỹ, vốn đầu tư vào chứng khoán chính phủ Mỹ và các công cụ ngắn hạn đủ điều kiện khác. XLM, tài sản gốc của mạng Stellar, được dùng để trả phí giao dịch và các hoạt động khác trên mạng.",
          "Quan hệ của Franklin Templeton với crypto không dừng ở Stellar. Quỹ Franklin Crypto Index ETF (EZPZ) có cả XRP và XLM bên cạnh Bitcoin, Ethereum, Solana, Dogecoin, Cardano và Chainlink. Công ty cũng ra mắt Franklin XRP ETF (XRPZ) vào tháng 11/2025. Hồ sơ pháp lý của hạ tầng quỹ tiền tệ token hóa của hãng còn liệt kê XRP Ledger là một blockchain khả dụng cho tài khoản quỹ đủ điều kiện, cùng với Stellar và Ethereum."
        ]
      }
    ],
    "tags": ["Stellar", "Franklin Templeton", "Token hóa"],
    "coins": ["XLM", "XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/pundit-xrp-and-xlm-holders-this-is-for-you-listen-closely/" }
  },
  {
    "slug": "saylor-satoshis-armor-khong-nen-ep-nang-cap-chong-luong-tu-bitcoin",
    "image": "/thumbs/saylor-satoshis-armor-khong-nen-ep-nang-cap-chong-luong-tu-bitcoin.jpg",
    "locale": "vi",
    "date": "2026-12-21",
    "kind": "news",
    "title": "Michael Saylor: không nên ép Bitcoin nâng cấp chống lượng tử… \"rủi ro thật nằm ở sự vội vàng\"",
    "excerpt": "Trong bài viết \"Satoshi's Armor and the Elliptic Horizon\", nhà sáng lập Strategy cho rằng chữ ký chống lượng tử nên là lựa chọn của người dùng, không phải bắt buộc.",
    "summary": ["Saylor lập luận chưa có bằng chứng mật mã hiện tại của Bitcoin bị phá, nên phản đối việc ép chuyển sang công nghệ chống lượng tử.", "Ông dẫn khoảng 1,1 triệu BTC ước tính của Satoshi, trị giá khoảng 50 tỷ USD, nằm trên 21.954 khóa công khai: gần 18 năm chưa khóa nào bị xác nhận là bị giải mã.", "Ông thừa nhận máy tính lượng tử đủ lớn về lý thuyết có thể phá chữ ký Bitcoin, nhưng cho rằng nâng cấp vì sợ hãi có thể mở thêm đường tấn công mới."],
    "body": [
      {
        "p": [
          "Michael Saylor, nhà sáng lập Strategy, cảnh báo việc vội vã đưa mật mã chống lượng tử vào Bitcoin có thể tự tạo ra rủi ro bảo mật mới. Trong bài viết đăng trên X với tựa \"Satoshi's Armor and the Elliptic Horizon\" (Áo giáp của Satoshi và chân trời đường cong elliptic), ông nói chưa có bằng chứng nào cho thấy hệ mật mã hiện tại của Bitcoin đã bị vô hiệu hóa, và phản đối việc ép chuyển đổi.",
          "Ví dụ ông đưa ra là kho coin ước tính thuộc về Satoshi Nakamoto: khoảng 1,1 triệu BTC, trị giá chừng 50 tỷ USD, nằm rải trên 21.954 khóa công khai. \"Gần 18 năm qua, chúng phơi ra trước tin tặc, viện nghiên cứu, chính phủ và siêu máy tính khắp thế giới, nhưng chưa một khóa nào được xác nhận là đã bị giải mã\", ông viết.",
          "Ông cũng nêu giới hạn kinh tế và vật lý của việc dùng máy tính thông thường để phá khóa riêng. Theo tính toán của chính Saylor, kể cả dồn toàn bộ sản lượng năng lượng của thế giới để giải một khóa riêng cũng mất khoảng 20 tỷ năm.",
          "Dù vậy, ông thừa nhận khả năng lý thuyết. \"Một máy tính lượng tử đủ lớn và ổn định có thể giải được bài toán toán học làm nền cho chữ ký điện tử của Bitcoin\", Saylor viết. \"Nhưng hiện chưa có cỗ máy như vậy, và cũng chưa có trường hợp công khai nào dùng máy tính lượng tử để giải mã khóa riêng Bitcoin thật.\"",
          "Vì thế, ông đề xuất chữ ký chống lượng tử nên được đưa vào như một lựa chọn để người dùng tự quyết khi cần, thay vì bắt buộc. Khi chưa có bằng chứng mật mã đường cong elliptic hiện tại bị tổn hại, theo ông không có lý do để loại bỏ nó hay buộc người nắm giữ phải chuyển tài sản.",
          "\"Rủi ro thật sự nằm ở phản ứng vội vàng\", Saylor kết luận. \"Những bản nâng cấp sinh ra từ nỗi sợ có thể đưa đường tấn công mới, độ phức tạp và rủi ro bảo mật vào một mạng Bitcoin đang vận hành đúng như thiết kế.\""
        ]
      }
    ],
    "tags": ["Bitcoin", "Michael Saylor", "Satoshi"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126979" }
  },
  {
    "slug": "arizona-tai-de-xuat-sb-1050-cho-dung-toi-10-quy-cong-mua-bitcoin",
    "image": "/thumbs/arizona-tai-de-xuat-sb-1050-cho-dung-toi-10-quy-cong-mua-bitcoin.jpg",
    "locale": "vi",
    "date": "2026-12-21",
    "kind": "news",
    "title": "Arizona lần thứ ba đưa dự luật cho dùng tối đa 10% quỹ công đầu tư Bitcoin",
    "excerpt": "Thượng nghị sĩ bang Wendy Rogers nộp trước dự luật SB 1050; hai lần trước, một lần bị thống đốc phủ quyết, một lần thua ở Hạ viện bang với 27 phiếu thuận, 30 phiếu chống.",
    "summary": ["Thượng nghị sĩ bang Arizona Wendy Rogers đã nộp trước dự luật SB 1050 cho phép đầu tư quỹ công vào tài sản số, lần thứ ba bà theo đuổi nội dung này.", "Dự luật cho phép tối đa 10% số tiền do thủ quỹ bang và cơ quan quản lý quỹ hưu trí công nắm giữ được đầu tư vào Bitcoin và stablecoin đạt chuẩn.", "Nếu Bộ Tài chính Mỹ lập quỹ dự trữ Bitcoin chiến lược, Bitcoin của Arizona có thể được giữ trong một tài khoản riêng thuộc quỹ đó."],
    "body": [
      {
        "p": [
          "Bang Arizona của Mỹ lại thử mở cửa cho quỹ công đầu tư vào Bitcoin. Thượng nghị sĩ bang Wendy Rogers đã nộp trước (pre-file) dự luật SB 1050 cho phép dùng tiền công đầu tư vào tài sản số. Đây là lần thứ ba bà theo đuổi một dự luật như vậy.",
          "Theo nội dung chính, thủ quỹ bang và các cơ quan quản lý quỹ hưu trí công được phép đưa tối đa 10% số tiền họ quản lý vào tài sản số như Bitcoin và stablecoin đáp ứng yêu cầu pháp lý. Dự luật còn có điều khoản: nếu Bộ Tài chính Mỹ lập quỹ dự trữ Bitcoin chiến lược, lượng Bitcoin của Arizona có thể được lưu giữ trong một tài khoản riêng bên trong quỹ đó.",
          "Hai lần trước đều không thành. Tháng 5 năm ngoái, Thống đốc Katie Hobbs phủ quyết dự luật đầu tiên. Phiên bản đưa lại sau đó tiếp tục bị Hạ viện bang bác vào tháng 6 năm nay, với 27 phiếu thuận và 30 phiếu chống."
        ]
      }
    ],
    "tags": ["Bitcoin", "Arizona", "Quỹ công"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126986" }
  },
  {
    "slug": "blackrock-mitchnick-dang-danh-gia-san-pham-xrp-solana-tieu-chuan-cao",
    "image": "/thumbs/blackrock-mitchnick-dang-danh-gia-san-pham-xrp-solana-tieu-chuan-cao.jpg",
    "locale": "vi",
    "date": "2026-12-21",
    "kind": "news",
    "title": "BlackRock đang đánh giá sản phẩm gắn với XRP và Solana… nhưng vẫn giữ \"tiêu chuẩn cao\" cho ETF crypto mới",
    "excerpt": "Trên podcast Thinking Crypto ngày 16/12, người đứng đầu mảng tài sản số của BlackRock xác nhận công ty đang xem xét các sản phẩm liên quan tới XRP và Solana, nhưng mới ở giai đoạn đánh giá.",
    "summary": ["Robert Mitchnick, người đứng đầu mảng tài sản số của BlackRock, cho biết nhà đầu tư thường hỏi liệu công ty có mở rộng ra ngoài Bitcoin, Ethereum sang XRP, Solana hay Avalanche.", "Ông xác nhận BlackRock đang đánh giá các sản phẩm tiềm năng gắn với XRP và Solana, nhưng giữ \"tiêu chuẩn cao\": nhu cầu khách hàng, độ trưởng thành, thanh khoản và lý do đầu tư.", "Theo Mitchnick, BlackRock lẽ ra đã có thể tung thêm nhiều ETF crypto sau ETF Bitcoin, nhưng chọn cách chọn lọc; chưa có thông báo chính thức nào về ETF XRP."],
    "body": [
      {
        "p": [
          "BlackRock, công ty quản lý khối tài sản lớn trên toàn cầu, đang xem xét mở rộng danh mục ETF crypto sang XRP và Solana. Robert Mitchnick, người đứng đầu mảng tài sản số của công ty, nói điều này trong tập podcast Thinking Crypto phát ngày 16/12.",
          "Theo Mitchnick, nhà đầu tư thường xuyên hỏi BlackRock có định đi xa hơn Bitcoin và Ethereum, sang các đồng crypto lớn khác như XRP, Solana và Avalanche hay không. Ông xác nhận công ty đang đánh giá các sản phẩm tiềm năng gắn với XRP và Solana.",
          "Dù vậy, BlackRock vẫn giữ \"tiêu chuẩn cao\" khi đưa thêm ETF crypto. Công ty cân nhắc nhu cầu của khách hàng, độ trưởng thành của thị trường, thanh khoản và lý do đầu tư đằng sau từng sản phẩm. Mitchnick cũng cho biết sau ETF Bitcoin, BlackRock hoàn toàn có thể ra mắt thêm nhiều ETF crypto, nhưng đã chọn cách chọn lọc.",
          "Cùng tập podcast này, Mitchnick từng cho biết nhu cầu của giới tổ chức với ETF Bitcoin và Ethereum giao ngay mạnh hơn nhiều so với dự kiến.",
          "Wendy O, một streamer crypto, nhận xét trong bài đăng kèm video ngày 19/12 rằng BlackRock vẫn đang \"làm cao\": khi cánh cửa bị giới hạn, giá trị cảm nhận của thứ bên trong lại tăng lên. Theo cô, việc BlackRock cân nhắc XRP là hợp lý vì đồng coin này có lượng người theo dõi đông đảo.",
          "Nếu thành hiện thực, một ETF XRP của BlackRock sẽ cho nhà đầu tư truyền thống thêm một cách tiếp cận XRP qua tài khoản đầu tư thông thường, không cần tự nắm giữ tài sản số. Tuy nhiên, quá trình hiện vẫn ở giai đoạn đánh giá và BlackRock chưa đưa ra thông báo chính thức nào."
        ]
      }
    ],
    "tags": ["XRP", "BlackRock", "ETF"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/blackrock-is-evaluating-an-xrp-etf-heres-the-latest/" }
  },
  {
    "slug": "salim-ismail-podcast-moonshots-bitcoin-200000-usd-cuoi-2027",
    "image": "/thumbs/salim-ismail-podcast-moonshots-bitcoin-200000-usd-cuoi-2027.jpg",
    "locale": "vi",
    "date": "2026-12-21",
    "kind": "news",
    "title": "Nhà sáng lập OpenExO Salim Ismail trên podcast Moonshots: Bitcoin đạt 200.000 USD vào cuối 2027… cảnh báo \"làn sóng rút tiền ngân hàng trên toàn cầu\"",
    "excerpt": "Ông dựa vào cung tiền toàn cầu tăng, lạm phát và xu hướng phi đô la hóa, nhưng không đưa ra lộ trình giá hay lịch trình nâng cấp bảo mật cho Bitcoin.",
    "summary": ["Trên podcast Moonshots phát ngày 17/12, Salim Ismail dự báo Bitcoin đạt 200.000 USD vào cuối năm 2027, khoảng 4,3 lần mức 46.000 USD ngày 20/12.", "Động lực ông nêu: cung tiền toàn cầu mở rộng, lạm phát, niềm tin vào USD suy yếu và dòng vốn tổ chức, thay cho chu kỳ halving.", "Ông cũng nói năm 2027 sẽ có cú sốc lớn với hệ thống tài chính và làn sóng rút tiền ngân hàng trên toàn cầu."],
    "body": [
      {
        "p": [
          "Salim Ismail, nhà sáng lập OpenExO, dự báo Bitcoin có thể lên 200.000 USD vào cuối năm 2027, tức khoảng 4,3 lần mức giá 46.000 USD ngày 20/12. Ông đưa ra nhận định khi tham gia podcast công nghệ tương lai \"Moonshots\" lên sóng hôm 17/12 theo giờ nơi phát hành, chương trình do Peter Diamandis, nhà sáng lập XPRIZE, dẫn dắt.",
          "Lý do đầu tiên ông nêu là cung tiền toàn cầu mở rộng, lạm phát và xu hướng phi đô la hóa khi niềm tin vào đồng USD giảm. Theo Ismail, nếu các chính phủ tiếp tục bơm tiền, sức mua của tiền tệ sẽ giảm và áp lực lạm phát có thể kéo dài. Khi người ta tìm nơi lưu giữ giá trị thay thế, dòng tiền có thể chảy vào Bitcoin, nhất là lúc bất định quanh hệ thống tài chính truyền thống tăng lên.",
          "Ông cũng cho rằng thay vì chu kỳ giá xoay quanh các lần halving như trước, thanh khoản toàn cầu và dòng vốn tổ chức có thể trở thành động lực tăng mới.",
          "Bảo mật là biến số khác. Ismail nhận định tấn công mạng đang xảy ra ở nhiều lĩnh vực và Bitcoin sẽ chuyển đổi hệ thống bảo mật để ứng phó. Khi Diamandis hỏi liệu dự báo có dựa trên tiền đề giao thức Bitcoin chuyển sang cơ chế bảo mật đủ sức chống lại cả AI lẫn điện toán lượng tử hay không, Ismail cho rằng lớp bảo mật của Bitcoin sẽ thay đổi theo môi trường công nghệ mới, nhưng không nói cụ thể cách nâng cấp hay thời điểm.",
          "Trong cùng chương trình, ông đưa ra một cảnh báo khác: \"Tôi cho rằng năm 2027 sẽ có cú sốc lớn với hệ thống tài chính và một làn sóng rút tiền ngân hàng trên toàn cầu.\"",
          "Ismail không phải người đầu tiên nhắc tới mốc 200.000 USD. Trong báo cáo ngày 27/8, công ty nghiên cứu Bernstein dự báo Bitcoin đạt 150.000 USD vào giữa năm 2027, và có thể lên 200.000 USD trong kịch bản tích cực khi tổ chức tăng tỷ trọng Bitcoin và lo ngại mất giá tiền tệ lớn dần. Các dự báo trên chỉ là nhận định, không phải điều được bảo đảm."
        ]
      }
    ],
    "tags": ["Bitcoin", "Salim Ismail", "Dự báo"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1181603" }
  },
  {
    "slug": "coach-jv-video-bitcoin-xrp-hon-ngan-hang-luong-tu-lam-phat",
    "image": "/thumbs/coach-jv-video-bitcoin-xrp-hon-ngan-hang-luong-tu-lam-phat.jpg",
    "locale": "vi",
    "date": "2026-12-20",
    "kind": "news",
    "title": "Video của Coach JV: Bitcoin và XRP \"hơn ngân hàng\"? 100.000 USD để tiền mặt từ 2020 chỉ còn sức mua khoảng 76.000 USD",
    "excerpt": "Nhà sáng tạo nội dung về XRP so sánh tiến độ chuẩn bị chống lượng tử của giới crypto với ngân hàng, rồi đặt Bitcoin, XRP, vàng, bạc cạnh tiền mặt bị lạm phát bào mòn.",
    "summary": ["Trong video đăng trên X ngày 18/12, Coach JV dẫn thông tin JPMorgan dự kiến bắt đầu triển khai mã hóa hậu lượng tử từ 1/7/2027, trong khi giới phát triển Bitcoin được cho là nhắm hoàn tất bản dự thảo vào cuối tháng 1.", "Theo số liệu ông đưa ra, 100.000 USD bỏ vào tháng 1/2020 sau khoảng 7 năm sẽ thành khoảng 482.833 USD nếu là Bitcoin, 294.000 USD nếu là XRP, 184.000 USD với vàng và 180.000 USD với bạc.", "Coach JV nói XRP là khoản nắm giữ crypto lớn nhất của ông, Bitcoin đứng thứ hai, và nhấn mạnh hiệu suất quá khứ không bảo đảm lợi nhuận tương lai."],
    "body": [
      {
        "p": [
          "Coach JV, nhà phân tích và sáng tạo nội dung chuyên về XRP, vừa đăng một video lý giải vì sao theo ông Bitcoin và XRP có thể có lợi thế so với hệ thống ngân hàng truyền thống. Trong video chia sẻ trên X ngày 18/12 kèm dòng chia sẻ \"Bitcoin & XRP Better than the BANKS?\", ông xoáy vào hai điểm: tiến độ chuẩn bị trước rủi ro máy tính lượng tử và tác động của lạm phát lên đồng USD.",
          "Về bảo mật hậu lượng tử, Coach JV lấy JPMorgan làm ví dụ cho giới ngân hàng: theo thông tin ông dẫn, ngân hàng này đặt mục tiêu bắt đầu triển khai mã hóa hậu lượng tử từ ngày 1/7/2027. Ông cho rằng giới phát triển Bitcoin phản ứng nhanh hơn, với các bản dự thảo được cho là nhắm hoàn tất vào cuối tháng 1. Ông cũng nhắc tới việc Quỹ XRP Ledger đã thử thành công bốn hướng bảo vệ mạng trước tấn công lượng tử trên mạng thử nghiệm, phát biểu của CEO Ripple Brad Garlinghouse rằng công ty đang đẩy nhanh việc chuẩn bị thay vì chờ tới năm 2027, cùng một lá thư chung của hơn 80 tổ chức ủng hộ chuẩn bị an ninh hậu lượng tử.",
          "Ông cũng nhắc tới các vụ tấn công mạng nhắm vào cơ quan chính phủ và doanh nghiệp. Dẫn một số liệu được chia sẻ trên mạng, ông nói các sự cố lớn được báo cáo liên quan tới 68 công ty và 10 chính phủ nước ngoài, trong khi bản thân Bitcoin không ghi nhận vụ bị hack nào trong cùng giai đoạn.",
          "Phần còn lại của video dành cho lạm phát. Coach JV giả định một khoản 100.000 USD đầu tư từ tháng 1/2020 và xem sau khoảng 7 năm nó còn bao nhiêu. Theo số liệu của ông, nếu để nguyên tiền mặt, sức mua chỉ còn tương đương khoảng 76.000 USD: số dư tài khoản vẫn hiện 100.000 USD, nhưng lạm phát đã lấy đi gần 30% giá trị.",
          "Bitcoin cho kết quả tốt nhất trong phép so sánh, với khoảng 482.833 USD. XRP xếp sau với khoảng 294.000 USD, còn vàng và bạc lần lượt khoảng 184.000 USD và 180.000 USD. Ông nói rõ đây là hiệu suất trong quá khứ và không bảo đảm lợi nhuận tương tự trong tương lai.",
          "Coach JV cho biết XRP là khoản nắm giữ crypto lớn nhất của ông, Bitcoin đứng thứ hai. Ông bắt đầu mua XRP từ năm 2020 ở giá khoảng 0,17 USD và tích lũy Bitcoin từ năm 2023, theo chiến lược dài hạn gồm mua đều đặn, chốt lời và phân bổ lại vốn khi thị trường thay đổi. Ông cũng nhấn mạnh việc duy trì dòng tiền, giữ cổ phiếu trả cổ tức và quản lý nợ cá nhân, đồng thời khuyên nhà đầu tư cân nhắc hoàn cảnh tài chính của mình thay vì coi crypto là cơ hội chắc thắng."
        ]
      }
    ],
    "tags": ["XRP", "Bitcoin", "Lạm phát"],
    "coins": ["XRP", "BTC"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/bitcoin-and-xrp-better-than-the-banks-finance-coach-explains/" }
  },
  {
    "slug": "uphold-ra-mat-xrp-defi-earn-loi-suat-khoang-3-qua-flare-sentora",
    "image": "/thumbs/uphold-ra-mat-xrp-defi-earn-loi-suat-khoang-3-qua-flare-sentora.jpg",
    "locale": "vi",
    "date": "2026-12-20",
    "kind": "news",
    "title": "Uphold ra mắt XRP DeFi Earn: người giữ XRP tại Mỹ nhận lợi suất khoảng 3%/năm qua chiến lược DeFi tự động",
    "excerpt": "XRP được chuyển thành FXRP trên Flare, đưa sang Ethereum rồi vào vault của Upshift để thế chấp vay stablecoin; Sentora tuyển chọn chiến lược. Uphold không lưu ký tài sản và không bảo đảm lợi nhuận.",
    "summary": ["Ngày 18/12, Uphold thông báo XRP DeFi Earn đã hoạt động cho khách hàng đủ điều kiện tại Mỹ, với lợi suất khoảng 3%/năm (APY), không cần tự quản lý ví hay khóa riêng.", "Quy trình: XRP được chuyển thành FXRP trên mạng Flare, bắc cầu sang Ethereum, rồi vào vault của Upshift để thế chấp vay stablecoin và triển khai vào cho vay, cung cấp thanh khoản.", "CEO Simon McLoughlin gọi lợi suất cho XRP là tính năng được khách hàng yêu cầu nhiều nhất; Uphold cảnh báo việc rút tiền có thể bị chậm hoặc tạm ngừng."],
    "body": [
      {
        "p": [
          "Sàn giao dịch Uphold vừa ra mắt dịch vụ cho phép khách hàng đủ điều kiện tại Mỹ kiếm lợi suất trên lượng XRP nắm giữ thông qua các chiến lược tài chính phi tập trung (DeFi). \"XRP DeFi Earn đã hoạt động cho khách hàng đủ điều kiện tại Mỹ. Kiếm lợi suất qua các chiến lược DeFi tự động, truy cập qua ứng dụng Uphold, không cần quản lý ví riêng hay khóa riêng\", Uphold thông báo trên X ngày 18/12.",
          "Đây là điểm mới với người giữ XRP, vì XRP không có cơ chế staking gốc. Theo Uphold, dịch vụ mang lại lợi suất khoảng 3%/năm (APY), truy cập các giao thức DeFi bên thứ ba thông qua hạ tầng do Sentora, một nền tảng DeFi cấp tổ chức, tuyển chọn. Dịch vụ không yêu cầu kỳ hạn cố định, dù có thể áp dụng một số hạn chế khi rút.",
          "Dòng đi của tài sản khá dài. XRP được chuyển khỏi nền tảng Uphold, đổi thành FXRP, dạng đại diện của XRP trên mạng Flare, rồi bắc cầu sang mạng Ethereum. Sau đó tài sản được đưa vào hạ tầng vault DeFi do Upshift cung cấp. Vault dùng FXRP làm tài sản thế chấp để vay stablecoin, rồi đưa số tiền vay vào các chiến lược tự động gồm cho vay DeFi, cung cấp thanh khoản và nhận ưu đãi từ giao thức.",
          "CEO Uphold Simon McLoughlin cho biết tạo lợi suất cho XRP là tính năng khách hàng yêu cầu nhiều nhất, và hợp tác với Sentora giúp người dùng phổ thông tiếp cận DeFi dễ hơn. Theo ông, chiến lược và khung quản trị rủi ro của Sentora đang chi phối hơn 2,7 tỷ USD vốn đã triển khai, với các đối tác như Fireblocks và PayPal.",
          "Uphold cũng nhấn mạnh rủi ro. Công ty chỉ tạo điểm truy cập, không lưu ký tài sản đã chuyển đi, không quản lý chiến lược bên dưới và không bảo đảm lợi nhuận. Khách hàng có thể yêu cầu rút, nhưng việc hoàn trả có thể bị chậm hoặc tạm ngừng. Theo McLoughlin, khách hàng phải tự ủy quyền chuyển XRP vào các giao thức DeFi bên ngoài, vốn hoạt động độc lập với sự kiểm soát của Uphold.",
          "Hiện XRP DeFi Earn có trên ứng dụng di động Uphold cho khách hàng ở các bang đủ điều kiện tại Mỹ. Trước đó, Uphold đã mở dịch vụ vay RLUSD thế chấp bằng XRP, cũng chạy trên hạ tầng Flare."
        ]
      }
    ],
    "tags": ["XRP", "Uphold", "Lợi suất"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/uphold-to-xrp-holders-unlock-defi-yield-for-your-xrp-heres-how/" }
  },
  {
    "slug": "matt-corallo-che-hashstone-de-xuat-chong-luong-tu-bitcoin-nhieu-lo-hong",
    "image": "/thumbs/matt-corallo-che-hashstone-de-xuat-chong-luong-tu-bitcoin-nhieu-lo-hong.jpg",
    "locale": "vi",
    "date": "2026-12-20",
    "kind": "news",
    "title": "Matt Corallo chê đề xuất chống lượng tử \"Hashstone\": \"Dựa trên giả định có lỗ hổng\"… giới phát triển Bitcoin chia phe",
    "excerpt": "Hashstone của James O'Beirne cho phép dùng riêng secp256k1 và chỉ giữ một thuật toán khác làm dự phòng, trái với Waystone vốn buộc phải kết hợp.",
    "summary": ["Ngày 19/12 (giờ Mỹ), nhà phát triển Bitcoin Core James O'Beirne công bố Hashstone, phương án thay thế cho đề xuất Waystone của Pieter Wuille và cộng sự đưa ra ngày 17/12.", "Khác biệt chính: Waystone bắt buộc địa chỉ mới dùng secp256k1 phải đi kèm một thuật toán khác, còn Hashstone cho dùng riêng secp256k1, chỉ cần chuẩn bị thuật toán khác để dự phòng.", "Matt Corallo cho rằng Hashstone dựa trên giả định phi thực tế là khóa công khai không bị lộ, trong khi nhiều ví hiện vẫn dùng lại địa chỉ và chia sẻ khóa công khai."],
    "body": [
      {
        "p": [
          "Giới phát triển Bitcoin đang bất đồng về hướng cải tổ hệ mật mã để đối phó mối đe dọa từ máy tính lượng tử. Ngày 20/12, nhà phát triển cốt lõi Matt Corallo viết trên X: \"Hashstone rốt cuộc dựa trên tiền đề rằng chỉ cần khóa công khai không bị lộ là an toàn. Thật đáng thất vọng khi vẫn bám vào một cách bảo mật có khiếm khuyết như vậy.\"",
          "Hashstone là đề xuất cải tổ mật mã do nhà phát triển Bitcoin Core James O'Beirne công bố ngày 19/12 (giờ Mỹ). Nó ra đời như một phương án thay thế cho \"Waystone\", đề xuất mà Pieter Wuille cùng một số nhà phát triển Bitcoin đưa ra hôm 17/12.",
          "Điểm khác biệt lớn nhất giữa hai đề xuất là có cho phép dùng riêng công nghệ mật mã hiện tại hay không. Với Waystone, nếu địa chỉ Bitcoin mới muốn dùng secp256k1, thuật toán mật mã đang dùng hiện nay, thì bắt buộc phải kết hợp thêm một thuật toán khác. Hashstone thì cho phép dùng riêng secp256k1, chỉ yêu cầu chuẩn bị sẵn một thuật toán khác làm phương án dự phòng.",
          "\"Mật mã hiện tại vẫn còn giá trị sử dụng ngay cả khi độ an toàn của nó suy giảm\", O'Beirne lập luận. Theo ông, Hashstone giúp chuẩn bị cho khả năng hệ mật mã hiện tại bị vô hiệu hóa mà vẫn dùng không gian khối hiệu quả.",
          "Corallo phản bác rằng Hashstone dựa trên một giả định phi thực tế: khóa công khai của người dùng không được lộ ra ngoài. Với công nghệ hiện nay, biết khóa công khai cũng gần như không thể suy ngược ra khóa riêng cần để chuyển Bitcoin. Nhưng nếu máy tính lượng tử đủ phát triển, chỉ khóa công khai thôi cũng có thể bị dùng để lấy khóa riêng và chiếm đoạt coin của người khác.",
          "\"Hiện nhiều ví cho phép, thậm chí khuyến khích dùng lại cùng một địa chỉ\", Corallo giải thích. \"Ngay cả ví cứng cũng thường chia sẻ khóa công khai với máy tính, điện thoại hoặc máy chủ của nhà cung cấp ví.\" Ông nói thêm rằng muốn giữ an toàn bằng cách giấu khóa công khai thì phải thiết kế lại phần lớn chức năng cốt lõi của các ví hiện có và thay đổi cả thói quen giao dịch của người dùng: \"Quá trình chuyển đổi sẽ mất rất nhiều thời gian, và còn chưa rõ có hoàn tất được hay không.\"",
          "Ngược lại, Corallo bày tỏ đồng tình với Waystone. \"Mục đích của Waystone là giúp Bitcoin chuyển sang một hệ mật mã an toàn hơn đúng lúc\", ông nhấn mạnh."
        ]
      }
    ],
    "tags": ["Bitcoin", "Hashstone", "Matt Corallo"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126957" }
  },
  {
    "slug": "etf-xrp-my-rut-rong-3612-trieu-usd-thang-12-ky-luc-gia-van-len-080-usd",
    "image": "/thumbs/etf-xrp-my-rut-rong-3612-trieu-usd-thang-12-ky-luc-gia-van-len-080-usd.jpg",
    "locale": "vi",
    "date": "2026-12-20",
    "kind": "news",
    "title": "ETF XRP tại Mỹ bị rút ròng 36,12 triệu USD trong tháng 12, kỷ lục từ khi ra mắt… vậy mà giá XRP vẫn lên 0,80 USD",
    "excerpt": "Dòng tiền rút tập trung vào ba phiên 7, 8 và 14/12, các phiên còn lại hầu như không có tạo mới hay mua lại chứng chỉ quỹ. Đà hồi của XRP đi cùng sự phục hồi chung của thị trường.",
    "summary": ["Theo SoSoValue, từ đầu tháng 12, các ETF XRP giao ngay niêm yết ở Mỹ mất ròng 36,12 triệu USD, vượt kỷ lục cũ 31 triệu USD hồi tháng 3.", "Riêng ngày 7/12 rút 14,07 triệu USD, ngày 8/12 rút 17,62 triệu USD và ngày 14/12 rút thêm 5 triệu USD; tài sản ròng của các quỹ khoảng 827 triệu USD.", "XRP vẫn lên 0,80 USD ngày 19/12, tăng khoảng 2,5% trong 24 giờ; Ripple đang giữ 30,8 tỷ XRP trong ký quỹ, đợt mở khóa định kỳ tiếp theo vào 1/1/2027."],
    "body": [
      {
        "p": [
          "Giá XRP đi ngược chiều dòng tiền đang rời các quỹ ETF giao ngay. Theo số liệu tổng hợp của SoSoValue ngày 20/12, trong tháng 12 tính đến nay, tổng tiền rút ròng khỏi các ETF XRP giao ngay niêm yết ở Mỹ là 36,12 triệu USD, vượt kỷ lục cũ 31 triệu USD của tháng 3.",
          "Tiền rút ra tập trung vào vài phiên. Ngày 7/12 có 14,07 triệu USD rời quỹ, ngày 8/12 thêm 17,62 triệu USD và ngày 14/12 thêm 5 triệu USD. Phần lớn các phiên còn lại là \"zero flow\", tức không có tiền vào ròng cũng không có tiền ra ròng. Nói cách khác, nhà đầu tư vẫn mua bán chứng chỉ quỹ với nhau, nhưng các ETF không mua thêm XRP mới cũng không bán bớt lượng đang giữ.",
          "Tài sản ròng của các ETF XRP hiện vào khoảng 827 triệu USD. Kể từ khi ra mắt vào cuối năm 2025, các quỹ này đã hút ròng tổng cộng 1,75 tỷ USD.",
          "Trái với dòng tiền ETF, giá XRP lại hồi phục. Ngày 19/12, XRP lên tới 0,80 USD, tăng khoảng 2,5% trong 24 giờ, sau khi từng bị đẩy xuống vùng 0,64–0,74 USD. Theo phân tích được dẫn lại, đà hồi này gắn với đà hồi chung của cả thị trường crypto, trong đó có Bitcoin, hơn là với tiền vào ETF. Khi chưa thấy dòng tiền mới chảy vào ETF, chưa đủ cơ sở để kết luận nhu cầu của tổ chức đã quay lại chỉ vì giá bật lên.",
          "Một biến số khác là lượng XRP Ripple giữ trong ký quỹ. Dữ liệu on-chain cho thấy tính đến ngày 19/12, Ripple đang khóa 30,8 tỷ XRP trong ký quỹ, và đợt mở khóa định kỳ tiếp theo rơi vào ngày 1/1/2027. Các địa chỉ được xác định là ví sàn giao dịch đang giữ khoảng 21,38 tỷ XRP.",
          "Câu hỏi then chốt lúc này, theo cùng nhận định đó, là liệu đà hồi của XRP có kéo dài được trong khi dòng tiền ETF vẫn èo uột."
        ]
      }
    ],
    "tags": ["XRP", "ETF", "Dòng tiền"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1181582" }
  },
  {
    "slug": "ki-young-ju-bitcoin-phai-cho-vi-mo-tao-day-mua-dan-den-thang-2",
    "image": "/thumbs/ki-young-ju-bitcoin-phai-cho-vi-mo-tao-day-mua-dan-den-thang-2.jpg",
    "locale": "vi",
    "date": "2026-12-20",
    "kind": "news",
    "title": "Ki Young Ju: \"Bitcoin có thể phải đợi kinh tế vĩ mô tạo đáy… tôi sẽ mua dần tới tháng 2\"",
    "excerpt": "CEO CryptoQuant dẫn thống kê: 55% số phiên S&P 500 trong 6 tháng qua đóng cửa giảm; 15 lần tương tự từ năm 1950 đều kéo theo đà giảm tiếp, trung vị 10 tuần mới chạm đáy.",
    "summary": ["Ngày 20/12, CEO CryptoQuant Ki Young Ju viết trên X rằng Bitcoin có thể phải chờ kinh tế vĩ mô tạo đáy.", "Ông dẫn số liệu: 55% số phiên S&P 500 trong 6 tháng qua đóng cửa giảm; từ năm 1950 có 15 trường hợp tương tự và lần nào chỉ số cũng giảm tiếp, trung vị 10 tuần mới chạm đáy.", "\"Không cần vội\", ông nói, và cho biết sẽ mua Bitcoin theo từng phần đến tháng 2 năm sau với mục đích đầu tư dài hạn."],
    "body": [
      {
        "p": [
          "Bitcoin có thể còn cần thêm thời gian trước khi bước vào đợt hồi phục thực sự, theo Ki Young Ju, CEO nền tảng phân tích on-chain CryptoQuant. \"Bitcoin có thể phải chờ đến khi kinh tế vĩ mô tạo đáy\", ông viết trên X ngày 20/12.",
          "Ông lấy các đợt giảm trong quá khứ của chứng khoán Mỹ làm căn cứ. \"Trong 6 tháng gần đây, tỷ lệ số phiên chỉ số S&P 500 đóng cửa giảm lên tới 55%\", Ki Young Ju viết. \"Từ năm 1950 đã có 15 trường hợp tương tự, và tất cả đều kéo theo đà giảm tiếp của giá cổ phiếu.\"",
          "\"Khi đó, thời gian trung vị để thị trường chứng khoán chạm đáy là 10 tuần\", ông nói tiếp. \"Không cần phải vội. Tôi sẽ mua Bitcoin theo từng phần đến tháng 2 năm sau, với mục đích đầu tư dài hạn.\"",
          "Khoảng 9h40 sáng 20/12 (giờ Hàn Quốc), Bitcoin ở quanh 46.982 USD, tăng 1,78% so với một ngày trước."
        ]
      }
    ],
    "tags": ["Bitcoin", "Ki Young Ju", "S&P 500"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126955" }
  },
  {
    "slug": "mcglone-podcast-bitcoin-2027-10000-60000-usd-strategy-ve-gan-0",
    "image": "/thumbs/mcglone-podcast-bitcoin-2027-10000-60000-usd-strategy-ve-gan-0.jpg",
    "locale": "vi",
    "date": "2026-12-20",
    "kind": "news",
    "title": "Mike McGlone lên podcast: Bitcoin năm sau dao động 10.000–60.000 USD… cổ phiếu Strategy có thể về gần 0",
    "excerpt": "Mốc 10.000 USD ứng với kịch bản S&P 500 giảm khoảng 20% rồi nằm ở vùng thấp một thời gian; muốn vượt và đứng trên 60.000 USD, tài sản rủi ro phải hồi phục mạnh.",
    "summary": ["Chiến lược gia hàng hóa cấp cao của Bloomberg Intelligence Mike McGlone đưa ra biên độ 10.000–60.000 USD cho Bitcoin trong năm tới.", "Theo ông, nếu Fed tiếp tục tăng lãi suất và trái phiếu dài hạn trả lãi đều, sức hút của tài sản không trả lãi như Bitcoin sẽ giảm.", "McGlone cho rằng cổ phiếu Strategy về dài hạn có thể tiến gần 0; mốc 16.000 USD ông nhắc tới chỉ là con số nghe kể lại và ông không chắc chắn."],
    "body": [
      {
        "p": [
          "Mike McGlone, chiến lược gia hàng hóa cấp cao của Bloomberg Intelligence, vừa đưa ra biên độ giá Bitcoin cho năm tới là 10.000–60.000 USD trong một podcast gần đây. Mức đáy 10.000 USD là kịch bản xấu nhất, khi chỉ số S&P 500 của Mỹ giảm khoảng 20% rồi nằm ở vùng thấp trong một thời gian.",
          "Trong podcast, McGlone đánh giá Bitcoin phản ứng nhạy với diễn biến của các tài sản rủi ro như cổ phiếu công nghệ và cổ phiếu liên quan tới trí tuệ nhân tạo (AI). Theo ông, muốn vượt 60.000 USD và trụ được phía trên, tài sản rủi ro, trước hết là thị trường cổ phiếu, phải hồi phục mạnh. Khi thông tin được đưa ra hôm 19/12 (giờ Mỹ), Bitcoin ở quanh 46.986 USD.",
          "Biến số lớn là lãi suất. Thị trường đang dự đoán ngân hàng trung ương Mỹ còn nâng lãi suất nhiều lần trong năm tới để kìm lạm phát cao, và với kỳ vọng đó, McGlone cho rằng tài sản rủi ro khó bật lên mạnh. Nếu trái phiếu dài hạn của Mỹ mang lại tiền lãi đều đặn, các tài sản không trả lãi như Bitcoin sẽ kém hấp dẫn hơn.",
          "Ông giải thích để Bitcoin xuống tới 10.000 USD, S&P 500 cần giảm khoảng 20%, nằm ở vùng thấp một thời gian, và cơn sốt đầu cơ trên thị trường phải nguội đi. Hồi tháng 11 năm ngoái, khi Bitcoin còn trên 85.000 USD, McGlone từng dự báo 50.000 USD sẽ là mốc đầu tiên giá chạm tới trong đợt giảm năm nay.",
          "McGlone cũng bi quan với Strategy, công ty nắm giữ lượng lớn Bitcoin. Ông cho rằng về dài hạn, giá cổ phiếu Strategy có thể tiến gần về 0, và thời điểm công ty này chịu đòn nặng có thể là dấu mốc để đo đáy của thị trường tài sản số. Ông có nhắc tới mức Bitcoin 16.000 USD trong phần này, nhưng nói chính mình cũng chỉ nghe kể lại con số đó và không chắc chắn. Thông tin gốc không đưa ra căn cứ nào cho thấy đây là ngưỡng bán chính thức hay giá thanh lý bắt buộc của Strategy.",
          "Đây là quan điểm cá nhân của McGlone, không phải dự báo có bảo đảm."
        ]
      }
    ],
    "tags": ["Bitcoin", "Mike McGlone", "Strategy"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1181556" }
  },
  {
    "slug": "tranh-cai-dong-bang-1-1-trieu-btc-cua-satoshi-cobra-noi-satoshi-nen-tu-chuyen",
    "image": "/thumbs/tranh-cai-dong-bang-1-1-trieu-btc-cua-satoshi-cobra-noi-satoshi-nen-tu-chuyen.jpg",
    "locale": "vi",
    "date": "2026-12-20",
    "kind": "news",
    "title": "Tranh cãi đóng băng khoảng 1,1 triệu BTC được cho là của Satoshi bùng lại… Cobra: \"Nếu còn truy cập được, Satoshi nên tự chuyển đi\"",
    "excerpt": "Một bên muốn đóng băng để tránh bị đánh cắp rồi xả ồ ạt, bên kia cho rằng đồng thuận khóa một khoản nắm giữ cụ thể là xâm phạm quyền sở hữu.",
    "summary": ["Cobra, người vận hành bitcoin.org, cho rằng nếu Satoshi còn sống và truy cập được ví, tự chuyển số coin đi sớm là kết cục tốt nhất.", "Một số người đề xuất đóng băng lượng BTC ước tính của Satoshi trước nguy cơ bảo mật tương lai; phe phản đối nói đó là xâm phạm quyền sở hữu.", "Ý tưởng đưa coin ngủ đông lâu năm trở lại lưu thông qua khai thác cũng được nhắc tới; doanh nghiệp và tổ chức được ước tính đang nắm hoặc lưu ký hơn 3,8 triệu BTC."],
    "body": [
      {
        "p": [
          "Cuộc tranh luận về số phận của khoảng 1,1 triệu BTC được cho là thuộc về Satoshi Nakamoto, người sáng lập Bitcoin, lại bùng lên. Giữa lúc lo ngại về độ an toàn dài hạn của hệ mật mã hiện tại ngày càng lớn, Cobra, người vận hành trang bitcoin.org, cho rằng nếu Satoshi còn truy cập được ví thì tự chuyển số coin đi là phương án tốt nhất.",
          "Ngày 19/12 (giờ Mỹ), Cobra đặt câu hỏi trên X cho người theo dõi: số Bitcoin của Satoshi, được cho là nằm rải rác trong hàng nghìn ví, rồi sẽ ra sao? Theo ông, nếu Satoshi còn sống và có quyền truy cập, việc tự mình di chuyển số coin trong thời gian tới là kết cục tốt nhất.",
          "Nếu lượng coin này dịch chuyển, thị trường có thể đặt câu hỏi liệu đó là Satoshi tự chuyển hay một bên thứ ba đã vào được ví, và giá có thể phản ánh khả năng bán ra hoặc phân bổ lại quy mô lớn. Tại thời điểm thông tin được đưa ra, Bitcoin giao dịch quanh 47.250 USD.",
          "Một số người dùng đề xuất đóng băng lượng nắm giữ ước tính của Satoshi để đề phòng các mối đe dọa bảo mật trong tương lai. Cobra cho rằng sẽ có nhiều người muốn đóng băng vì coi việc số coin này bị đánh cắp rồi xả ra thị trường cùng lúc là bất công. Phe phản đối lập luận rằng dùng đồng thuận để khóa một khoản nắm giữ cụ thể là xâm phạm quyền sở hữu. Việc đóng băng, nếu xảy ra, cũng có thể ảnh hưởng tới lượng cung có thể giao dịch trên thị trường.",
          "Có người còn lo ngại về khả năng một nhà nước tìm cách chiếm đoạt số coin này. Cobra nhận định nếu tài sản của người sáng lập bị đánh cắp, niềm tin vào Bitcoin có thể bị tổn hại nặng.",
          "Một phương án khác được nêu ra là đưa những đồng coin nằm im quá lâu, bị coi như đã mất, trở lại lưu thông thông qua khai thác, nhưng ý kiến về đề xuất này còn chia rẽ. Từ chuyện bảo mật của kho coin Satoshi, cuộc tranh luận đã lan sang câu hỏi ai sẽ xử lý lượng coin ngủ đông lâu năm và theo tiêu chuẩn nào. Doanh nghiệp và tổ chức, gồm cả Strategy và BlackRock, được ước tính đang nắm giữ hoặc lưu ký hơn 3,8 triệu BTC, và nhóm này cũng có thể tác động tới các thảo luận sắp tới."
        ]
      }
    ],
    "tags": ["Bitcoin", "Satoshi Nakamoto", "Coin ngủ đông"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1181564" }
  },
  {
    "slug": "tether-du-tru-vuot-muc-con-tren-6-ty-usd-khi-btc-va-vang-giam",
    "image": "/thumbs/tether-du-tru-vuot-muc-con-tren-6-ty-usd-khi-btc-va-vang-giam.jpg",
    "locale": "vi",
    "date": "2026-12-20",
    "kind": "news",
    "title": "Tether: dự trữ vượt mức vẫn trên 6 tỷ USD dù Bitcoin và vàng giảm… sẵn sàng bơm vốn từ danh mục đầu tư riêng khoảng 20 tỷ USD",
    "excerpt": "Tỷ trọng tài sản tương đương tiền mặt trong dự trữ USDT giảm từ 85% cuối năm 2023 xuống 73% trong quý 3 năm nay, trong khi vàng và Bitcoin chiếm 19,1 tỷ USD và 8,4 tỷ USD.",
    "summary": ["Báo cáo dự trữ cuối tháng 9 do BDO Italia xác nhận cho thấy Tether có 191,5 tỷ USD tài sản và 183,5 tỷ USD nợ phải trả, dự trữ vượt mức khoảng 8 tỷ USD.", "Nếu giữ nguyên lượng nắm giữ, chỉ riêng việc Bitcoin giảm khoảng 45% và vàng giảm hơn 12% từ cuối tháng 9 đến 18/12 có thể đã làm khoản dư này hụt hơn 6 tỷ USD.", "Tether khẳng định hiện vẫn dư trên 6 tỷ USD và có thể bơm vốn từ danh mục đầu tư riêng khoảng 20 tỷ USD; USDT vẫn giao dịch quanh 1 USD."],
    "body": [
      {
        "p": [
          "Bitcoin và vàng cùng giảm giá khiến giới đầu tư chú ý tới khả năng chịu lỗ thêm của quỹ dự trữ đứng sau stablecoin USDT. Tether, đơn vị phát hành, cho biết phần dự trữ vượt mức, tức tài sản dự trữ trừ đi nợ phải trả, hiện vẫn trên 6 tỷ USD, và nếu cần, công ty có thể bơm vốn từ một danh mục đầu tư riêng quy mô khoảng 20 tỷ USD.",
          "Theo báo cáo dự trữ cuối tháng 9 do công ty kiểm toán BDO Italia xác nhận, Tether có 191,5 tỷ USD tài sản và 183,5 tỷ USD nợ phải trả, tương ứng dự trữ vượt mức khoảng 8 tỷ USD vào thời điểm đó. Tỷ trọng tài sản tương đương tiền mặt như tín phiếu Kho bạc Mỹ trong dự trữ đã giảm từ 85% cuối năm 2023 xuống 73% trong quý 3 năm nay. Cùng kỳ, nhóm tài sản không phải tiền mặt như vàng, Bitcoin, khoản cho vay có thế chấp và cổ phiếu tăng từ 15 tỷ USD lên khoảng 52 tỷ USD. Cuối tháng 9, vàng chiếm 19,1 tỷ USD và Bitcoin 8,4 tỷ USD.",
          "Từ cuối tháng 9 đến ngày 18/12, Bitcoin giảm khoảng 45% còn vàng giảm hơn 12%. Một ước tính cho rằng nếu lượng nắm giữ hai tài sản này và các điều kiện khác không đổi, chỉ riêng đà giảm giá cũng đủ làm dự trữ vượt mức tính tại cuối tháng 9 hụt đi hơn 6 tỷ USD.",
          "Tether khẳng định đang có đủ dự trữ để bảo chứng toàn bộ lượng USDT phát hành. Công ty giải thích phần lớn lợi nhuận được tích lũy trong danh mục đầu tư riêng và có thể dùng để tăng vốn cho đơn vị phát hành khi cần. Tuy nhiên, Tether chưa công bố liệu từ tháng 9 đến nay đã thực sự bơm vốn hay thay đổi cơ cấu dự trữ hay chưa.",
          "Luca Prosperi, đồng sáng lập kiêm CEO của công ty hạ tầng stablecoin M0, cho rằng công ty mẹ của Tether nên chủ động bơm trước 10 tỷ USD cho đơn vị phát hành. Amey Dandawate, trưởng bộ phận xếp hạng tín nhiệm của tổ chức đánh giá stablecoin Bluechip, chỉ ra rằng việc chuyển vốn trong nội bộ tập đoàn phụ thuộc vào quyết định của ban lãnh đạo.",
          "Vốn hóa USDT đã giảm từ đỉnh 190 tỷ USD hồi tháng 5 xuống dưới 172 tỷ USD. Từ tháng 10 đến nay, Tether đã xử lý khoảng 12 tỷ USD yêu cầu hoàn đổi mà không gặp trục trặc đáng kể, và USDT vẫn giao dịch quanh 1 USD. Cơ cấu dự trữ cuối năm sẽ rõ hơn trong báo cáo xác nhận mà Tether thường công bố vào cuối tháng 1."
        ]
      }
    ],
    "tags": ["Tether", "USDT", "Stablecoin"],
    "coins": [],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1181550" }
  },
  {
    "slug": "ceo-zand-bank-uae-ripple-thanh-toan-24-7-thanh-khoan-usd",
    "image": "/thumbs/ceo-zand-bank-uae-ripple-thanh-toan-24-7-thanh-khoan-usd.jpg",
    "locale": "vi",
    "date": "2026-12-20",
    "kind": "news",
    "title": "CEO ngân hàng UAE Zand: doanh nghiệp có thể chờ quyết toán hàng tuần khi thiếu thanh khoản USD… Ripple lo khâu cuối thanh toán quốc tế",
    "excerpt": "Trong một video được cộng đồng XRP chia sẻ lại, CEO Michael Chan giải thích vì sao ngân hàng hoạt động 24/7 của ông dùng Ripple Payments và nhắc tới XRP, stablecoin khi nói về hạ tầng này.",
    "summary": ["Zand Bank, ngân hàng được cấp phép đầy đủ tại UAE, đang dùng Ripple Payments cho giao dịch xuyên biên giới; stablecoin RLUSD cũng nằm trong hợp tác.", "CEO Michael Chan cho biết khi tổ chức tài chính không tiếp cận được thanh khoản USD, việc thanh toán của doanh nghiệp có thể chậm hàng ngày, thậm chí hàng tuần.", "Ripple Payments có thể dùng nhiều tài sản thanh toán, gồm RLUSD và XRP, nên không phải mọi giao dịch đều kéo theo lệnh mua XRP."],
    "body": [
      {
        "p": [
          "CEO ngân hàng Zand của Các Tiểu vương quốc Ả Rập Thống nhất (UAE) Michael Chan đã giải thích trong một video vì sao hạ tầng ngân hàng truyền thống khó đáp ứng các doanh nghiệp cần thanh toán quốc tế không gián đoạn, và vì sao Zand chọn Ripple. Video được nhà bình luận crypto Xaif chia sẻ lại trên X ngày 18/12, kèm nhận xét rằng Zand đã đưa Ripple Payments và RLUSD vào vận hành với khả năng quyết toán 24/7/365.",
          "Zand là ngân hàng được cấp phép đầy đủ tại UAE và đang dùng Ripple Payments cho giao dịch xuyên biên giới. Theo ông Chan, Zand hoạt động suốt ngày đêm, phục vụ khách hàng doanh nghiệp, cơ quan chính phủ và công ty fintech, trên hạ tầng điện toán đám mây hỗ trợ cả dịch vụ tiền pháp định truyền thống lẫn chức năng on-chain.",
          "Vấn đề lớn nhất ông nêu ra là khả năng tiếp cận đồng USD trên phạm vi quốc tế. Khi tổ chức tài chính không có đủ thanh khoản USD cần thiết, doanh nghiệp có thể phải chờ quyết toán nhiều ngày, thậm chí nhiều tuần. Zand dựa vào các đối tác như Ripple để xử lý những công đoạn cuối của khoản thanh toán quốc tế.",
          "Ông Chan cũng nhấn mạnh tính minh bạch. Với chuyển tiền truyền thống, nhất là vào cuối tuần, doanh nghiệp thường không biết tiền của mình đang nằm ở đâu; giao dịch trên blockchain cho phép các bên theo dõi từng bước. Khi nói về hạ tầng này, ông nhắc cụ thể tới XRP và stablecoin.",
          "Hợp tác còn bao gồm RLUSD, stablecoin neo USD của Ripple, giúp ngân hàng có thêm kênh tiếp cận và quản lý tài sản số mệnh giá USD. Dù vậy, Ripple Payments có thể dùng nhiều tài sản để quyết toán, gồm cả RLUSD và XRP, nên mạng lưới thanh toán của Ripple mở rộng không có nghĩa mọi giao dịch đều tự động tạo nhu cầu mua XRP.",
          "Những điểm cần theo dõi tiếp theo là khối lượng thanh toán qua Zand, mức độ phân phối RLUSD và khả năng mở rộng AEDZ sang XRP Ledger."
        ]
      }
    ],
    "tags": ["XRP", "Ripple", "UAE"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/major-uae-bank-just-went-real-time-with-ripple-xrp/" }
  },
  {
    "slug": "quy-xrpl-1-53-trieu-tai-khoan-lo-khoa-cong-khai-giu-60-xrp",
    "image": "/thumbs/quy-xrpl-1-53-trieu-tai-khoan-lo-khoa-cong-khai-giu-60-xrp.jpg",
    "locale": "vi",
    "date": "2026-12-20",
    "kind": "news",
    "title": "Quỹ XRPL: 1,53 triệu tài khoản đã lộ khóa công khai, nắm khoảng 60% lượng XRP được khảo sát… ba cách chuyển sang khóa chống lượng tử",
    "excerpt": "CTO Denis Angell cho biết cả bốn thuật toán chữ ký chống lượng tử đã chạy trên AlphaNet và phác thảo ba lối đi cho chủ tài khoản muốn đổi khóa, kể cả giữ nguyên địa chỉ cũ.",
    "summary": ["Theo thống kê của Quỹ XRP Ledger, 1.534.737 tài khoản từng gửi giao dịch, tức khóa công khai đã hiện trên sổ cái; nhóm này giữ khoảng 60,4% lượng XRP trong các tài khoản được khảo sát.", "Ước tính thống kê cho thấy khoảng 6,43 triệu tài khoản, tương đương 76,3% tổng số, đã từng gửi giao dịch.", "Chủ tài khoản có ba lựa chọn: thêm khóa chống lượng tử qua cơ chế regular key, thêm người ký qua signer list, hoặc tạo tài khoản mới rồi chuyển tài sản sang."],
    "body": [
      {
        "p": [
          "Quỹ XRP Ledger tiếp tục chuẩn bị cho mạng trước mối đe dọa từ máy tính lượng tử trong tương lai. Trong một chuỗi bài đăng trên X ngày 17/12, giám đốc công nghệ (CTO) của Quỹ Denis Angell cập nhật các thử nghiệm và kế hoạch diễn tập chuyển đổi sắp tới. Ông nói rõ đây là công việc trên AlphaNet, một mạng thử nghiệm: \"Chưa có gì được chọn, và mọi thứ đều có thể thay đổi.\"",
          "Theo Angell, cả bốn thuật toán chữ ký ML-DSA-44, UOV, Falcon-512 và SHRINCS hiện đều chạy trên AlphaNet, cho cả validator lẫn tài khoản. Quỹ đã công bố báo cáo cho từng thuật toán và đang khảo sát hiệu năng ban đầu, gồm kích thước giao dịch, tốc độ xử lý và yêu cầu lưu trữ.",
          "Lần cập nhật này cũng đưa ra số liệu về các tài khoản hiện có. Khi một tài khoản gửi giao dịch đầu tiên, khóa công khai của nó hiện ra trên sổ cái, và về lý thuyết, một cỗ máy lượng tử đủ năng lực có thể dùng thông tin đó để suy ra khóa bí mật. Đợt thống kê của Quỹ xác định 1.534.737 tài khoản đã từng gửi giao dịch, nắm khoảng 60,4% lượng XRP trong số các tài khoản được khảo sát. Một ước tính thống kê khác cho thấy khoảng 6,43 triệu tài khoản, tức 76,3% tổng số tài khoản, đã gửi giao dịch ít nhất một lần.",
          "Angell phác thảo ba cách chuyển đổi. Ai muốn giữ địa chỉ cũ có thể gắn khóa chống lượng tử thông qua cơ chế regular key, hoặc thêm người ký chống lượng tử qua signer list. Cách thứ ba là tạo cặp khóa an toàn lượng tử mới, mở tài khoản mới và chuyển tài sản sang. Validator đi theo quy trình riêng: từng nút đổi khóa lần lượt để mạng vẫn chạy trong lúc chuyển.",
          "Các bài diễn tập tiếp theo sẽ thử khôi phục tài khoản sau khi chữ ký kiểu cũ bị vô hiệu hóa; chủ tài khoản khi đó phải chứng minh mình biết seed bí mật ban đầu mà không để lộ nó. Kênh thanh toán (payment channel) hiện có và số dư token riêng tư được mã hóa cũng nằm trong danh sách thử. Trước đó, CEO Ripple Brad Garlinghouse đã kéo mục tiêu sẵn sàng trước rủi ro lượng tử từ năm 2028 lên năm 2027."
        ]
      }
    ],
    "tags": ["XRP Ledger", "Lượng tử", "AlphaNet"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/quantum-update-for-xrp-ledger-a-quick-catch-up/" }
  },
  {
    "slug": "hugo-philion-flare-huong-loi-lon-nhat-neu-xrp-tang-manh",
    "image": "/thumbs/hugo-philion-flare-huong-loi-lon-nhat-neu-xrp-tang-manh.jpg",
    "locale": "vi",
    "date": "2026-12-20",
    "kind": "news",
    "title": "Hugo Philion đáp chỉ trích: \"Flare sẽ là một trong những bên hưởng lợi lớn nhất nếu XRP tăng mạnh\"",
    "excerpt": "CEO Flare dùng mốc giả định 10.000 USD/XRP để minh họa: TVL bằng XRP trên Flare sẽ lên 1.500 tỷ USD mà hệ sinh thái không cần lớn thêm. Đây là ví dụ, không phải dự báo giá.",
    "summary": ["Ngày 17/12, CEO Flare Hugo Philion viết trên X rằng nhiều người hiểu sai ý ông về việc đưa XRP vào DeFi.", "Với giả định XRP ở 10.000 USD, ông ước tính TVL bằng XRP của Flare đạt 1.500 tỷ USD, tương ứng khoảng 150 triệu XRP, lớn hơn nhiều toàn bộ DeFi (khoảng 58,5 tỷ USD theo DefiLlama).", "Philion thừa nhận chiến lược sinh lời có rủi ro và người giữ XRP không bắt buộc phải dùng Flare."],
    "body": [
      {
        "p": [
          "CEO Flare Hugo Philion lên tiếng làm rõ quan điểm về giá XRP sau khi bị chỉ trích vì những phát biểu trước đó về việc đưa XRP vào tài chính phi tập trung (DeFi).",
          "\"Có quá nhiều người hiểu sai ý định của tôi. Flare sẽ là một trong những bên hưởng lợi lớn nhất nếu XRP tăng giá mạnh\", Philion viết trên X ngày 17/12.",
          "Để minh họa, ông lấy mốc 10.000 USD cho mỗi XRP, con số mà ông gọi là thường được nhắc tới. Theo ông, ở mức giá đó và ngay cả khi hệ sinh thái hiện tại không lớn thêm chút nào, tổng giá trị khóa (TVL) bằng XRP trên Flare sẽ đạt 1.500 tỷ USD, đủ để Flare trở thành chuỗi DeFi lớn nhất thế giới. Phép tính này tương ứng khoảng 150 triệu XRP. Philion không đưa chi tiết các tài sản đằng sau ước tính, và 10.000 USD chỉ là mốc minh họa, không phải dự báo giá kèm thời hạn.",
          "Phần tăng đến hoàn toàn từ giá XRP giả định chứ không từ tiền gửi mới: cùng lượng XRP đó sẽ có giá trị USD cao hơn. Vì thế con số 1.500 tỷ USD không có nghĩa dòng vốn mới đổ vào Flare hay mạng thu được doanh thu tương ứng. Để so sánh, số liệu DefiLlama ngày 17/12 cho thấy tổng TVL DeFi được theo dõi khoảng 58,5 tỷ USD, còn Flare khoảng 95,9 triệu USD.",
          "Philion cho rằng sử dụng thực tế là cốt lõi đối với giá trị tiện ích và giá tương lai của XRP. Ông thừa nhận các chiến lược sinh lời có rủi ro và nói người giữ XRP không bắt buộc phải tìm lợi suất hay dùng Flare. Dù vậy, theo ông, Flare có động lực rất lớn để muốn XRP tăng giá vì mạng sẽ hưởng lợi trực tiếp.",
          "Trên Flare, XRP được biểu diễn dưới dạng FXRP qua hệ thống FAssets, một token được bảo chứng bằng XRP để dùng trong hợp đồng thông minh như cho vay và thế chấp, có cơ chế hoàn đổi về XRP gốc. Một ví dụ là dịch vụ vay RLUSD bằng XRP trên Uphold, nơi người dùng đủ điều kiện có thể chuyển XRP thành tài sản thế chấp FXRP để vay. Các hoạt động này đi kèm chi phí vay, rủi ro thanh lý và rủi ro hợp đồng thông minh."
        ]
      }
    ],
    "tags": ["XRP", "Flare", "DeFi"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/flare-hugo-philion-says-we-want-xrp-to-rally-massively-heres-why/" }
  },
  {
    "slug": "giao-su-cheon-jung-hee-ai-chua-pha-duoc-ma-bitcoin-nhung-can-chuan-bi-la-chan",
    "image": "/thumbs/giao-su-cheon-jung-hee-ai-chua-pha-duoc-ma-bitcoin-nhung-can-chuan-bi-la-chan.jpg",
    "locale": "vi",
    "date": "2026-12-19",
    "kind": "news",
    "title": "Giáo sư mật mã Cheon Jung Hee: chưa có đòn AI phá mã nào được xác nhận… nhưng Bitcoin phải dựng lá chắn dự phòng",
    "excerpt": "Nhà mật mã học hàng đầu Hàn Quốc cho rằng các tuyên bố AI bẻ khóa mật mã chưa được kiểm chứng, song một thuật toán tấn công hiệu quả hơn nhiều không phải điều bất khả thi về mặt toán học.",
    "summary": ["GS Cheon Jung Hee (ĐH Quốc gia Seoul) nói trong phỏng vấn ngày 18/12 rằng chưa có cuộc tấn công nào bằng AI vào mật mã được xác nhận là thành công.", "Ông ước tính chi phí phá mật mã của Bitcoin ở mức vài nghìn tỷ won, nhưng con số có thể thay đổi mạnh tùy kết quả kiểm chứng các bài báo gần đây.", "Theo ông, tài sản số phụ thuộc vào mật mã nhiều hơn hệ thống truyền thống nên cần một lớp bảo mật dự phòng; giới ngân hàng cũng phải chuẩn bị chống chiếm quyền."],
    "body": [
      {
        "p": [
          "Lo ngại AI có thể làm sụp đổ hệ thống mật mã hiện đại đang lan rộng, và nền tảng mật mã của Bitcoin cũng bị đặt lên bàn cân. Trong một cuộc phỏng vấn ngày 18/12, giáo sư Cheon Jung Hee, khoa Khoa học Toán học Đại học Quốc gia Seoul và là một trong những nhà mật mã học tiêu biểu của Hàn Quốc, nhận định đến nay chưa có cuộc tấn công nào được xác nhận là thành công. Dù vậy, ông cho rằng việc xuất hiện một thuật toán tấn công hiệu quả hơn nhiều so với hiện nay không phải chuyện bất khả thi về mặt toán học.",
          "Về các nghiên cứu phá mã gần đây của một số công ty AI Mỹ, ông Cheon tỏ ra thận trọng vì các công ty này chưa công bố cụ thể họ đã thử cách tấn công nào. Với bài báo do sinh viên Đại học Thanh Hoa (Trung Quốc) công bố, ông cho biết tại thời điểm phỏng vấn, ông chưa gặp học giả nào đã kiểm chứng kết quả; bản thân ông cũng mới xem sơ bộ và đang trong giai đoạn đọc kỹ. Theo ông, phần tóm tắt nêu thành quả khá rõ ràng, nhưng kết quả có chính xác hay không, có biến số nào không lộ ra trong quá trình tính toán hay không, vẫn cần kiểm chứng thêm. Giới học thuật có thể có thảo luận rõ ràng hơn sớm nhất vào tuần tới.",
          "Tuy vậy, ông không coi nhẹ các thành quả này. Trong nghiên cứu toán học, khi mục tiêu được xác định cụ thể thì việc giải quyết bài toán có thể dễ hơn nhiều, và các công ty AI đang trực tiếp nhắm vào bài toán mật mã đường cong elliptic (ECC), loại mật mã mà Bitcoin và Ethereum dùng cho chữ ký điện tử xác nhận giao dịch.",
          "Ông Cheon so sánh lịch sử của RSA và ECC. RSA dựa vào độ khó của việc phân tích số lớn ra thừa số nguyên tố, và từ khi ra đời, giới toán học liên tục tìm cách giảm khối lượng tính toán, mỗi lần có thuật toán mới thì độ an toàn lại phải đánh giá lại. ECC đi con đường khác: một số kỹ thuật tấn công có nhanh hơn, vài đường cong yếu bị loại khỏi sử dụng, nhưng hiệu quả của thuật toán tấn công cơ bản gần như không đổi so với thời kỳ đầu. Ông cũng nhấn mạnh cần phân biệt phần cứng mạnh lên, giúp làm cùng một phép tính nhanh hơn, với thuật toán tiến bộ, làm thay đổi chính lượng tính toán cần thiết. Nếu một thuật toán tấn công hiệu quả hơn hẳn xuất hiện, giới toán học sẽ không xem đó là chuyện không thể tin nổi, mà là điều tất yếu theo tiến trình lịch sử của mật mã học.",
          "Với thị trường tài sản số, mối đe dọa gắn liền với bài toán kinh tế. Khi chi phí tấn công giảm đủ thấp, những khoản tài sản lớn sẽ thành mục tiêu, vì giá trị chiếm được vượt chi phí bỏ ra. Giả định các nghiên cứu gần đây là đúng, ông Cheon ước tính thời gian và chi phí để phá mật mã của Bitcoin ở quy mô vài nghìn tỷ won, nhưng nói thêm rằng con số này có thể thay đổi lớn tùy kết quả kiểm chứng.",
          "Ông cho rằng dù quy mô thật của mối đe dọa còn mơ hồ, vẫn phải chuẩn bị phòng thủ. Ngoài đời thực, sự cố bảo mật vẫn có cách khắc phục sau đó; còn tài sản số chứng minh quyền sở hữu và tính hợp lệ của giao dịch bằng mật mã, nên khi mật mã gặp sự cố, thiệt hại có thể lớn hơn nhiều. Vì thế cần một hệ thống bảo mật dự phòng để vẫn bảo vệ được tài sản nếu một lớp bị phá. Ông cũng đề nghị các ngân hàng và giới tài chính truyền thống hành động để chống việc bị chiếm quyền truy cập.",
          "Theo ông Cheon, ngành tài sản số từng có cơ hội chuẩn bị từ sớm, điển hình là việc áp dụng PQC, loại mật mã được thiết kế để chịu được tấn công bằng máy tính lượng tử. Khoảng năm 2018, ông nhận đặt hàng nghiên cứu từ Mỹ và đã phát triển một blockchain dựa trên PQC, nhưng dự án sau đó dừng lại. Ông có ấn tượng rằng từ những năm 2020, mối quan tâm tới bảo mật và công nghệ trong mảng blockchain mà ông tiếp xúc đã giảm, khi sự chú ý dồn vào thương mại hóa. Ông còn phân biệt: mật mã tạo thêm giá trị, còn bảo mật là giữ gìn cái đang có, và vấn đề phát sinh ở mật mã thì không thể chỉ vá bằng bảo mật.",
          "Ông kỳ vọng tranh cãi lần này, nghịch lý thay, sẽ nhắc cộng đồng blockchain nhớ lại tầm quan trọng của bảo mật. Trên thực tế, nhóm nhà phát triển Bitcoin Core và Ethereum Foundation đang tăng tốc nâng cấp lên chuẩn chống lượng tử; ông đánh giá Ethereum Foundation có thái độ rất nghiêm túc trong việc tăng cường mật mã.",
          "Ở phần cuối, ông giới thiệu mã hóa đồng cấu (homomorphic encryption), lĩnh vực nghiên cứu chính của mình, như lá chắn mới cho thời AI: dữ liệu được tính toán ngay khi còn ở dạng mã hóa, nên nhà cung cấp dịch vụ AI có thể trả lời câu hỏi mà không đọc được nội dung câu hỏi. Ông cho biết công nghệ này đã bước vào giai đoạn thương mại hóa và nhóm của ông có thể xử lý theo thời gian thực các mô hình AI ở một quy mô nhất định trong trạng thái mã hóa. Thông điệp của ông: tranh cãi về khả năng AI phá mã chưa ngã ngũ, nhưng phải dựng hệ thống phòng thủ mới trước khi những công cụ tấn công mạnh hơn xuất hiện."
        ]
      }
    ],
    "tags": ["Bitcoin", "Phỏng vấn", "Mật mã"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1181501" }
  },
  {
    "slug": "ca-voi-bitcoin-moi-lo-229-cao-hon-dao-gau-2022",
    "image": "/thumbs/ca-voi-bitcoin-moi-lo-229-cao-hon-dao-gau-2022.jpg",
    "locale": "vi",
    "date": "2026-12-19",
    "kind": "news",
    "title": "Cá voi Bitcoin mới đang lỗ trung bình 22,9%… nặng hơn cả thị trường gấu 2022 tới 10,5 điểm phần trăm",
    "excerpt": "Giá vốn trung bình của nhóm cá voi mới là 58.041 USD, trong khi toàn thị trường chỉ lỗ khoảng 3,8% với giá vốn 46.550 USD.",
    "summary": ["Tính đến ngày 17/12, nhóm cá voi mới (nắm giữ dưới 155 ngày) có giá vốn trung bình 58.041 USD và đang lỗ 22,9%.", "Mức lỗ này cao hơn 10,5 điểm phần trăm so với nhóm tương tự trong thị trường gấu năm 2022.", "Ngược lại, tính chung mọi nhà đầu tư thì mức lỗ chỉ 3,8%, giá mua bình quân 46.550 USD, thấp hơn nhiều so với mức lỗ 33,4% hồi tháng 6/2022."],
    "body": [
      {
        "p": [
          "Những nhà đầu tư lớn mới vào Bitcoin đang gánh mức lỗ nặng hơn cả thời thị trường gấu năm 2022, theo báo cáo ngày 19/12 của Amr Taha, cộng tác viên nền tảng phân tích CryptoQuant.",
          "\"Tính đến ngày 17/12, giá mua trung bình của các cá voi Bitcoin mới là 58.041 USD, hiện đang lỗ 22,9%\", Taha viết. \"Mức này cao hơn 10,5 điểm phần trăm so với thời thị trường gấu năm 2022.\" Cá voi mới ở đây là nhóm nhà đầu tư quy mô lớn có thời gian nắm giữ Bitcoin dưới 155 ngày.",
          "Nhìn rộng ra cả thị trường thì khác hẳn. Cùng thời điểm, mọi nhà đầu tư cộng lại có giá mua bình quân 46.550 USD, tương ứng mức lỗ chỉ 3,8%. Vào tháng 6/2022, con số này từng lên tới 33,4%.",
          "Theo Taha, các chỉ số định giá của Bitcoin đã giảm về vùng tương tự thị trường gấu 2022, nhưng gánh nặng thua lỗ phân bổ giữa các nhóm nhà đầu tư thì rất khác so với khi đó.",
          "Chiều tối 19/12, giá Bitcoin đã nhích lên quanh 47.000 USD, cao hơn 5,91% so với 24 giờ trước đó."
        ]
      }
    ],
    "tags": ["Bitcoin", "Cá voi", "Giá vốn"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126943" }
  },
  {
    "slug": "bob-dong-chuoi-rieng-ngay-20-3-chuyen-token-dao-sang-ethereum",
    "image": "/thumbs/bob-dong-chuoi-rieng-ngay-20-3-chuyen-token-dao-sang-ethereum.jpg",
    "locale": "vi",
    "date": "2026-12-19",
    "kind": "news",
    "title": "Layer 2 Bitcoin BOB đóng chuỗi riêng vào 20/3, chuyển token và DAO sang Ethereum để dồn sức cho sàn DEX",
    "excerpt": "Khối lượng giao dịch của BOB Gateway tăng 30 lần từ tháng 8 và vượt 100 triệu USD lũy kế; token ở ví cá nhân sẽ được chuyển tự động, token đang staking thì không.",
    "summary": ["Đồng sáng lập Alexei Zamyatin cho biết BOB sẽ chuyển token và DAO sang Ethereum rồi dừng vận hành BOB chain vào ngày 20/3 năm sau.", "Quyết định đến từ thành công của sàn phi tập trung BOB Gateway, nơi phần lớn giao dịch đã diễn ra trên Ethereum.", "Token BOB trong ví cá nhân được chuyển 1:1 sang Ethereum, tổng cung giữ ở 10 tỷ; token đang staking phải tự hủy staking hoặc nhận lại trên Ethereum."],
    "body": [
      {
        "p": [
          "Dự án layer 2 của Bitcoin BOB sẽ dừng vận hành blockchain riêng và tập trung vào mảng sàn giao dịch phi tập trung (DEX) cho Bitcoin.",
          "Trong bài đăng blog chính thức ngày 19/12, đồng sáng lập Alexei Zamyatin cho biết dự án dự kiến chuyển token và tổ chức tự trị phi tập trung (DAO) sang Ethereum, sau đó dừng vận hành BOB chain vào ngày 20/3 năm sau.",
          "Động lực của quyết định là kết quả tốt của BOB Gateway, sàn DEX của dự án. Khối lượng giao dịch trên BOB Gateway đã tăng gấp 30 lần so với tháng 8 và giá trị giao dịch lũy kế vượt 100 triệu USD.",
          "\"Ban đầu chúng tôi nghĩ hệ sinh thái DeFi của Bitcoin cần một blockchain riêng, nhưng người dùng lại muốn giao dịch Bitcoin trên chính những mạng họ đang dùng\", Zamyatin giải thích. Ông nói thêm phần lớn giao dịch trên BOB Gateway hiện đã đi qua Ethereum, nên khi token và DAO cũng chuyển sang thì không còn lý do để duy trì BOB chain.",
          "Với người nắm giữ, token BOB nằm trong ví cá nhân thông thường trên BOB chain sẽ được chuyển tự động sang Ethereum với số lượng tương đương, và tổng cung vẫn giữ ở 10 tỷ token. Riêng token đang staking không thuộc diện chuyển tự động: người dùng cần hủy staking trước ngày chuyển, hoặc tự nhận token trên Ethereum sau khi chuỗi ngừng hoạt động."
        ]
      }
    ],
    "tags": ["Layer 2", "DEX", "Ethereum"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126947" }
  },
  {
    "slug": "galaxy-124-trieu-btc-chuyen-noi-bo-thoi-phong-lo-thuc-hien",
    "image": "/thumbs/galaxy-124-trieu-btc-chuyen-noi-bo-thoi-phong-lo-thuc-hien.jpg",
    "locale": "vi",
    "date": "2026-12-19",
    "kind": "news",
    "title": "Galaxy: khoảng 1,24 triệu BTC chỉ chuyển ví nội bộ, làm chỉ số on-chain thổi phồng lượng bán và lỗ thực hiện",
    "excerpt": "Sau khi loại ảnh hưởng của các lần chuyển ví cùng chủ, lỗ thực hiện ngày 16/12 giảm từ 7,69 tỷ USD xuống 1,93 tỷ USD, lỗ cộng dồn từ đầu tháng giảm khoảng 22%.",
    "summary": ["Galaxy Research ước tính khoảng 1,24 triệu BTC, khoảng 6,1% lượng lưu hành, đã chuyển sang địa chỉ mới của cùng chủ qua 6 đợt lớn từ cuối tháng 10.", "Sau điều chỉnh, lỗ thực hiện ngày 16/12 còn 1,93 tỷ USD thay vì 7,69 tỷ USD; lỗ cộng dồn 1–16/12 còn 50,3 tỷ USD thay vì 64,7 tỷ USD.", "Lượng BTC của nhóm nắm giữ dài hạn giảm khoảng 680.000 BTC kể từ 30/11, thay vì 1,33 triệu BTC như chỉ số gốc."],
    "body": [
      {
        "p": [
          "Một phần đáng kể lượng bán và lỗ thực hiện mà các chỉ số on-chain ghi nhận gần đây có thể không phải bán thật, theo phân tích mới của Galaxy Research.",
          "Galaxy theo dõi 6 đợt chuyển ví lớn từ cuối tháng 10 và ước tính khoảng 1,24 triệu BTC đã được chuyển sang địa chỉ mới của chính chủ sở hữu cũ, tương đương khoảng 6,1% lượng Bitcoin lưu hành lúc đó. Theo bảng số liệu được chia sẻ, Binance chuyển 526.428 BTC, Coinbase Custody 429.684 BTC và Upbit 200.940 BTC. Danh sách còn có River, Boerse Stuttgart Digital và một ví được cho là của thợ đào thời kỳ đầu.",
          "Vấn đề nằm ở cách tính. Một số chỉ số on-chain ước lượng thời gian nắm giữ và giá vốn dựa trên lần di chuyển gần nhất của đồng coin. Vì vậy, chỉ cần một chủ sở hữu đổi địa chỉ để tăng bảo mật, thời gian nắm giữ có thể bị đặt lại về 0 và giá vốn ước tính có thể bị tính lại theo giá lúc chuyển. Kết quả là dữ liệu có thể ghi nhận như thể người nắm giữ dài hạn đã bán hoặc chốt lỗ.",
          "Khi Galaxy loại ảnh hưởng của các lần chuyển nội bộ, lỗ thực hiện on-chain ngày 16/12 giảm từ 7,69 tỷ USD xuống 1,93 tỷ USD. Lỗ cộng dồn từ ngày 1 đến 16/12 cũng giảm từ 64,7 tỷ USD xuống 50,3 tỷ USD, tức khoảng 22%. Galaxy cho rằng dù sau điều chỉnh mức lỗ vẫn lớn, việc đổi địa chỉ đã thổi phồng đáng kể con số.",
          "Mức giảm lượng BTC của nhóm nắm giữ dài hạn cũng khác hẳn. Theo chỉ số gốc, lượng này giảm khoảng 1,33 triệu BTC kể từ ngày 30/11, nhưng sau điều chỉnh chỉ còn khoảng 680.000 BTC. Nguyên nhân là các đồng coin nằm yên lâu năm, khi chuyển sang địa chỉ mới, bị xếp lại vào nhóm nắm giữ ngắn hạn.",
          "Galaxy điều chỉnh bằng cách giữ nguyên thời gian nắm giữ và giá vốn ước tính cho coin chuyển sang địa chỉ mới của cùng chủ, và chỉ tính lãi lỗ theo giá vốn gốc khi có giao dịch tiếp theo được xác định là bán. Thông điệp của Galaxy là khi đọc các dòng tiền on-chain lớn, cần tách bạch giữa chuyển quyền sở hữu thật và chuyển nội bộ để quản lý ví."
        ]
      }
    ],
    "tags": ["Bitcoin", "Galaxy", "Ví nội bộ"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126920" }
  },
  {
    "slug": "texas-puct-bieu-phi-truyen-tai-moi-tho-dao-bitcoin-trung-tam-du-lieu-ai",
    "image": "/thumbs/texas-puct-bieu-phi-truyen-tai-moi-tho-dao-bitcoin-trung-tam-du-lieu-ai.jpg",
    "locale": "vi",
    "date": "2026-12-19",
    "kind": "news",
    "title": "Texas chốt biểu phí truyền tải điện mới cho thợ đào Bitcoin và trung tâm dữ liệu AI…đấu nối từ 75MW phải trả phí tối thiểu 15 năm",
    "excerpt": "Ủy ban Tiện ích Công cộng Texas (PUCT) đổi cách tính phí truyền tải sang mốc nhu cầu đỉnh của từng tháng trong năm và bác đề nghị của American Bitcoin.",
    "summary": ["Ngày 18/12, PUCT duyệt quy định mới áp cho thợ đào Bitcoin và trung tâm dữ liệu AI nối vào lưới ERCOT.", "Phí truyền tải sẽ tính theo thời điểm nhu cầu đỉnh của từng tháng trong năm thay vì 4 thời điểm đỉnh mùa hè; đề nghị dùng 8 mốc theo mùa của American Bitcoin bị bác.", "Doanh nghiệp xin đấu nối mới hoặc mở rộng từ 75MW trở lên phải trả phí tối thiểu hằng tháng trong 15 năm, tính trên ít nhất 85% nhu cầu đỉnh theo hợp đồng."],
    "body": [
      {
        "p": [
          "Cơ quan quản lý bang Texas đã chốt biểu phí truyền tải điện mới nhắm vào các công ty đào Bitcoin và trung tâm dữ liệu AI.",
          "Ngày 18/12 (giờ địa phương), Ủy ban Tiện ích Công cộng Texas (PUCT) thông qua quy định thay đổi cách tính phí truyền tải và áp phí tối thiểu hằng tháng cho các hộ dùng điện lớn. Đối tượng là thợ đào Bitcoin và trung tâm dữ liệu AI kết nối vào lưới điện do ERCOT vận hành.",
          "Trước đây, phí truyền tải được tính dựa trên 4 thời điểm nhu cầu đỉnh trong mùa hè. Theo quy định mới, mốc tính là thời điểm nhu cầu đỉnh của từng tháng trong cả năm. American Bitcoin đã đề nghị áp dụng 8 mốc theo mùa thay vì 12 mốc mỗi năm, nhưng ủy ban không chấp nhận.",
          "\"Kể cả những doanh nghiệp có thể tạm giảm dùng điện cũng phải chia sẻ chi phí xây dựng hạ tầng cung cấp điện\", ủy ban nêu quan điểm.",
          "Theo quy định mới, doanh nghiệp xin đấu nối mới hoặc mở rộng từ 75 megawatt (MW) trở lên sẽ phải trả phí tối thiểu hằng tháng trong 15 năm. Mức phí tính trên ít nhất 85% nhu cầu đỉnh ghi trong hợp đồng, và vẫn áp dụng như vậy kể cả khi lượng điện dùng thực tế thấp hơn."
        ]
      }
    ],
    "tags": ["Bitcoin", "Thợ đào", "Texas"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126923" }
  },
  {
    "slug": "minimax-atum-li-chi-phi-hack-bitcoin-qua-lon-thi-truong-bi-quan-qua-muc",
    "image": "/thumbs/minimax-atum-li-chi-phi-hack-bitcoin-qua-lon-thi-truong-bi-quan-qua-muc.jpg",
    "locale": "vi",
    "date": "2026-12-19",
    "kind": "news",
    "title": "Trưởng bộ phận bảo mật MiniMax: cần tính chi phí phá mã, mối đe dọa AI với Bitcoin có thể đang bị thổi phồng",
    "excerpt": "Trả lời phỏng vấn Tencent Technology, Atum Li cho rằng khi đánh giá nguy cơ với Bitcoin cần tính cả chi phí phá mã: nếu chi phí lớn hơn giá trị số BTC có thể đánh cắp, động lực tấn công của tin tặc sẽ giảm.",
    "summary": ["Atum Li, trưởng bộ phận bảo mật của công ty AI Trung Quốc MiniMax, nói thị trường chưa tính đủ chi phí để hack Bitcoin.", "Ví dụ của ông: nếu một lần phá mã tốn 10 tỷ USD thì dù về lý thuyết làm được, kẻ tấn công cũng có thể khó thu hồi vốn.", "Theo Li, vì các thông tin then chốt như chi phí phá mã chưa được công bố, thị trường có thể đang định giá cả kịch bản bi quan có cách phá mã rẻ hơn."],
    "body": [
      {
        "p": [
          "Nỗi lo AI đe dọa bảo mật Bitcoin có thể đang bị thị trường thổi phồng, theo trưởng bộ phận bảo mật của một công ty AI Trung Quốc.",
          "Trong cuộc phỏng vấn với Tencent Technology, Atum Li, trưởng bộ phận bảo mật của công ty AI MiniMax, cho rằng thị trường chưa cân nhắc đủ chi phí cần bỏ ra để hack Bitcoin. \"Khi đánh giá mối đe dọa bảo mật với Bitcoin, cần tính đến chi phí phá mã\", ông nói.",
          "Lập luận của Li khá đơn giản: nếu chi phí để tìm ra khóa riêng Bitcoin lớn hơn giá trị số BTC có thể đánh cắp, động lực tấn công của tin tặc sẽ giảm. \"Giả sử mỗi lần phá mã tốn 10 tỷ USD, thì dù về lý thuyết có thể hack được, kẻ tấn công vẫn có thể khó thu hồi chi phí\", ông nói. \"Nếu chi phí tấn công lớn hơn lợi nhuận kỳ vọng, hệ thống đó trước mắt có thể coi là an toàn\".",
          "Li cũng cho rằng sự bất an hiện nay có thể bắt nguồn từ việc thiếu thông tin về năng lực phá mã của AI. \"Hiện các thông tin then chốt như chi phí phá mã chưa được công bố, nên thị trường có thể đang phản ánh vào giá kịch bản bi quan rằng sẽ xuất hiện cách phá mã rẻ hơn và hiệu quả hơn\", ông nhận định."
        ]
      }
    ],
    "tags": ["Bitcoin", "MiniMax", "Phỏng vấn"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126893" }
  },
  {
    "slug": "bitcoin-lo-thuc-hien-rong-30-ngay-149-trieu-btc-lon-nhat-tu-2011",
    "image": "/thumbs/bitcoin-lo-thuc-hien-rong-30-ngay-149-trieu-btc-lon-nhat-tu-2011.jpg",
    "locale": "vi",
    "date": "2026-12-19",
    "kind": "news",
    "title": "Lỗ thực hiện ròng 30 ngày của Bitcoin lên khoảng 1,49 triệu BTC, lớn nhất kể từ năm 2011 tính theo đơn vị BTC",
    "excerpt": "Tính theo đơn vị BTC, mức lỗ ròng đã vượt các mức của tháng 12/2018 và tháng 7/2022, chỉ còn thấp hơn đỉnh 2,12 triệu BTC hồi tháng 11/2011.",
    "summary": ["Theo CryptoQuant, tính đến 17/12, lỗ thực hiện ròng cộng dồn 30 ngày của Bitcoin tương đương khoảng 1,49 triệu BTC.", "Con số này vượt mức 1,31 triệu BTC (12/2018) và 1,19 triệu BTC (7/2022), nhưng vẫn dưới 2,12 triệu BTC của tháng 11/2011.", "Chỉ số có thể bị ảnh hưởng bởi việc chuyển coin giữa các ví của cùng một chủ, khi giá vốn được tính lại theo giá lúc chuyển."],
    "body": [
      {
        "p": [
          "Khoản lỗ mà người nắm Bitcoin thực sự chốt trong một tháng qua đã lên mức lớn nhất kể từ năm 2011, nếu tính bằng đơn vị BTC.",
          "Theo dữ liệu CryptoQuant, tính đến ngày 17/12, lỗ thực hiện ròng cộng dồn 30 ngày của Bitcoin tương đương khoảng 1,49 triệu BTC. Trên biểu đồ được công bố, con số này vượt cả mức 1,31 triệu BTC hồi tháng 12/2018 và 1,19 triệu BTC hồi tháng 7/2022. Tuy vậy, con số này vẫn chưa bằng mức khoảng 2,12 triệu BTC của tháng 11/2011.",
          "Lãi lỗ thực hiện ròng được tính bằng cách so giá của mỗi đồng coin lúc nó di chuyển trên chuỗi lần này với giá lúc nó di chuyển lần trước, rồi lấy lãi trừ lỗ. Con số 1,49 triệu BTC là phần lỗ vượt lãi, quy ra đơn vị Bitcoin.",
          "Tuy vậy, dữ liệu on-chain có thể bao gồm cả các lần chuyển coin giữa những ví của cùng một chủ. CryptoQuant giải thích trong trường hợp này, giá vốn được tính lại theo giá tại thời điểm chuyển, nên chỉ số vẫn có thể ghi nhận lãi hoặc lỗ dù quyền sở hữu không hề thay đổi."
        ]
      }
    ],
    "tags": ["Bitcoin", "On-chain", "CryptoQuant"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126911" }
  },
  {
    "slug": "clo-ripple-alderoty-paul-barron-giu-o-cung-crypto-thay-tien-mat",
    "image": "/thumbs/clo-ripple-alderoty-paul-barron-giu-o-cung-crypto-thay-tien-mat.jpg",
    "locale": "vi",
    "date": "2026-12-18",
    "kind": "news",
    "title": "CLO Ripple Stuart Alderoty trên kênh Paul Barron: \"Sao không giữ một ổ cứng chứa ít crypto?\"",
    "excerpt": "Trong cuộc phỏng vấn, Alderoty bàn về nguy cơ AI với hệ thống tài chính, cho biết an toàn trước máy tính lượng tử là ưu tiên lớn của Ripple năm 2027 và tin XRP Ledger có thể là một trong những mạng dẫn đầu trong vấn đề này.",
    "summary": ["Phản ứng trước một đoạn clip giới chức tài chính khuyên dân giữ tiền mặt dự phòng ở nhà, Alderoty đặt câu hỏi: sao không giữ một ổ cứng chứa crypto?", "Ông nói rủi ro từ AI không chỉ riêng crypto vì tài chính truyền thống cũng dựa vào mật mã; cơ quan Mỹ chưa thấy mối đe dọa tức thời nhưng khuyên các bên chuẩn bị.", "An toàn trước máy tính lượng tử là ưu tiên lớn của Ripple năm 2027; Alderoty tin XRP Ledger có thể là một trong những mạng dẫn đầu."],
    "body": [
      {
        "p": [
          "Giám đốc pháp lý (CLO) của Ripple Stuart Alderoty vừa có cuộc phỏng vấn trên kênh Paul Barron Network, bàn về nguy cơ từ AI, an ninh tài chính và tương lai của việc ứng dụng crypto.",
          "Điểm gây chú ý nhất đến khi Paul Barron phát một đoạn clip, trong đó giới chức tài chính khuyên người dân giữ sẵn tiền mặt ở nhà để phòng sự cố công nghệ. Được hỏi về nỗi lo các mối đe dọa liên quan đến AI có thể ảnh hưởng tới tổ chức tài chính, Alderoty đặt câu hỏi ngược lại: \"Nghe một bộ trưởng tài chính nói rằng chúng ta cần giữ những túi tiền mặt dưới nệm, vậy sao không giữ một ổ cứng chứa ít crypto?\". Ông cho rằng cách này có thể an toàn hơn, nhưng không so sánh chi tiết rủi ro của hai cách cất giữ.",
          "Trước đó, Alderoty nói mối đe dọa khi AI ngày càng mạnh không chỉ nhắm vào ngành crypto, vì các tổ chức tài chính truyền thống cũng dựa vào hệ mật mã có thể gặp thách thức tương tự. Theo ông, các cơ quan Mỹ chưa xác định mối đe dọa tức thời hay trên diện rộng, nhưng đã khuyến khích cả tài chính truyền thống lẫn tài chính phi tập trung chuẩn bị.",
          "Ông nhấn mạnh Ripple cam kết phát triển giải pháp chống lượng tử và coi an toàn lượng tử là ưu tiên lớn của công ty trong năm 2027. Alderoty tự tin XRP Ledger có thể trở thành một trong những mạng dẫn đầu trong việc xử lý mối lo này, nhờ một số đặc điểm trong công nghệ nền tảng.",
          "Về giao dịch 24/7, ông cho rằng stablecoin sẽ đóng vai trò thiết yếu vì đây là tiền dưới dạng số nhưng không biến động giá như các crypto khác. Ông cũng nói blockchain giúp các công ty tài chính chuyển tài sản thế chấp hiệu quả hơn và tiếp cận thanh khoản ngoài giờ ngân hàng. Theo Alderoty, khách hàng ngày càng muốn tiếp cận tài sản số qua các tổ chức tài chính quen thuộc, nên ngân hàng sẽ ngày càng cân nhắc cung cấp dịch vụ crypto."
        ]
      }
    ],
    "tags": ["XRP", "Ripple", "Phỏng vấn"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/ripple-clo-sat-with-paul-barron-in-an-interview-heres-what-he-said/" }
  },
  {
    "slug": "citi-muc-tieu-bitcoin-72597-usd-etf-2027-khong-co-dong-tien-vao",
    "image": "/thumbs/citi-muc-tieu-bitcoin-72597-usd-etf-2027-khong-co-dong-tien-vao.jpg",
    "locale": "vi",
    "date": "2026-12-18",
    "kind": "news",
    "title": "Citi đặt mục tiêu Bitcoin 12 tháng ở 72.597 USD, giả định ETF tài sản số không có dòng tiền ròng nào năm 2027",
    "excerpt": "Citigroup cho rằng mối đe dọa bảo mật từ máy tính lượng tử cùng AI khiến ETF tài sản số khó hút tiền trong năm tới, đồng thời dự báo môi trường quản lý ở Mỹ kém thuận lợi.",
    "summary": ["Citi giả định dòng tiền ròng vào ETF tài sản số năm tới bằng 0 USD; mục tiêu 12 tháng: Bitcoin 72.597 USD, Ethereum 2.453 USD.", "Theo Citi, kể cả khi không xảy ra sự cố bảo mật lớn trong ngắn hạn, niềm tin của một số nhà đầu tư tổ chức dường như đã lung lay; dòng tiền sẽ hồi dần khi các công ty tư vấn và môi giới đưa tài sản số vào.", "Citi cho rằng nguy cơ lượng tử có thể làm chậm việc áp dụng stablecoin và token hóa tới nửa đầu năm sau, và môi trường quản lý ở Mỹ sẽ không dễ dàng khi Đảng Dân chủ kiểm soát cả hai viện."],
    "body": [
      {
        "p": [
          "Ngân hàng đầu tư Citigroup dự báo các quỹ ETF tài sản số sẽ khó hút được dòng tiền đáng kể trong năm tới, do mối đe dọa bảo mật từ máy tính lượng tử và trí tuệ nhân tạo.",
          "Trong báo cáo công bố ngày 17/12, Citi giả định dòng tiền ròng vào ETF tài sản số năm tới bằng 0 USD. Trên cơ sở đó, ngân hàng đưa ra giá mục tiêu 12 tháng cho Bitcoin là 72.597 USD và cho Ethereum là 2.453 USD.",
          "\"Ngay cả khi không có sự cố bảo mật lớn nào trong ngắn hạn, niềm tin của một số nhà đầu tư tổ chức dường như đã bị lung lay\", Citi viết. Ngân hàng dự báo dòng tiền sẽ hồi phục từ từ khi các công ty tư vấn đầu tư và công ty chứng khoán dần áp dụng tài sản số.",
          "Citi cũng cho rằng stablecoin và token hóa vẫn là những ứng dụng chính của blockchain và tài sản số, nhưng \"mối đe dọa từ điện toán lượng tử có thể làm chậm tốc độ áp dụng chúng cho tới nửa đầu năm sau\".",
          "Về môi trường quản lý tại Mỹ, Citi cũng đưa ra nhận định tiêu cực. Ngân hàng cho rằng khi Đảng Dân chủ nắm cả Thượng viện lẫn Hạ viện, ngành tài sản số sẽ phải đối mặt với môi trường quản lý không dễ thở."
        ]
      }
    ],
    "tags": ["Bitcoin", "Citi", "Dự báo"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126883" }
  },
  {
    "slug": "justin-sun-podcast-bitcoin-1-trieu-usd-vang-tuong-lai",
    "image": "/thumbs/justin-sun-podcast-bitcoin-1-trieu-usd-vang-tuong-lai.jpg",
    "locale": "vi",
    "date": "2026-12-18",
    "kind": "news",
    "title": "Justin Sun trên podcast When Shift Happens: Bitcoin sẽ lên 1 triệu USD trong 10 năm, thành \"vàng của tương lai\"",
    "excerpt": "Nhà sáng lập Tron cho rằng khi AI tham gia thị trường tài chính nhiều hơn, nhu cầu với Bitcoin sẽ tăng; theo ông, AI chỉ cần đọc whitepaper và mã nguồn mở là hiểu ngay giá trị của Bitcoin.",
    "summary": ["Trên podcast When Shift Happens ngày 17/12, Justin Sun cho biết ông tin giá Bitcoin sẽ đạt 1 triệu USD trong 10 năm tới.", "Ông cho rằng Bitcoin đang dần được công nhận là tài sản dự trữ nhưng chưa được xem ngang hàng với vàng; AI tham gia tài chính sẽ kéo nhu cầu lên.", "Theo Sun, crypto là hạ tầng tài chính mở hứng tấn công từ AI sớm nhất; vượt qua được thì sẽ thành hạ tầng tài chính công mạnh nhất."],
    "body": [
      {
        "p": [
          "Nhà sáng lập Tron (TRX) Justin Sun dự đoán Bitcoin sẽ chạm mốc 1 triệu USD.",
          "Xuất hiện trên podcast \"When Shift Happens\" ngày 17/12 (giờ Mỹ), Sun nói: \"Bitcoin sẽ là vàng của tương lai\" và \"Tôi tin giá Bitcoin sẽ đạt 1 triệu USD trong 10 năm tới\".",
          "Theo Sun, Bitcoin đang dần được thừa nhận là tài sản dự trữ, nhưng chưa được đánh giá ngang hàng với vàng. Ông cho rằng khi AI tham gia thị trường tài chính nhiều hơn, nhu cầu với Bitcoin sẽ còn tăng thêm.",
          "\"AI có thể khó hiểu vì sao con người đầu tư vào vàng, nhưng chỉ cần đọc whitepaper và mã nguồn mở của Bitcoin là nó hiểu ngay giá trị của Bitcoin\", Sun nói. Ông thêm rằng khi máy móc nắm nhiều quyền ra quyết định tài chính hơn, chúng sẽ tin tài sản số hơn hẳn ngân hàng truyền thống.",
          "Cuối cùng, Sun nhấn mạnh tài sản số là hạ tầng tài chính mở, nơi đầu tiên hứng các đợt tấn công từ AI. \"Nếu ngành crypto chịu được những đợt tấn công đó, nó có thể trở thành hạ tầng tài chính công mạnh nhất\", ông nói."
        ]
      }
    ],
    "tags": ["Bitcoin", "Justin Sun", "Podcast"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126860" }
  },
  {
    "slug": "cz-usd1-2-ty-usd-doi-sang-bitcoin-phan-bac-tin-ban",
    "image": "/thumbs/cz-usd1-2-ty-usd-doi-sang-bitcoin-phan-bac-tin-ban.jpg",
    "locale": "vi",
    "date": "2026-12-18",
    "kind": "news",
    "title": "CZ thừa nhận đã đổi 2 tỷ USD stablecoin USD1 sang Bitcoin và tài sản khác…nhưng gọi tin \"vừa bán\" là tin giả",
    "excerpt": "Người phát ngôn của CZ cho biết số USD1 nhận từ quỹ MGX đã được đổi sang Bitcoin và tài sản khác. CZ nói việc đổi diễn ra từ lâu, không phải giao dịch mới.",
    "summary": ["Theo người phát ngôn, CZ đã đổi khoản USD1 trị giá 2 tỷ USD nhận từ MGX (Abu Dhabi) sang Bitcoin và tài sản khác, trước khi lượng USD1 lưu hành giảm.", "CZ nói ông không giữ stablecoin hay tiền pháp định lâu dài, đã đổi từ lâu và gọi cách đưa tin là \"tin giả\".", "Lượng USD1 lưu hành giảm từ khoảng 5,4 tỷ USD hồi tháng 2 xuống khoảng 2 tỷ USD giữa tháng 12."],
    "body": [
      {
        "p": [
          "Quanh tin đồn nhà sáng lập Binance Changpeng Zhao (CZ) bán 2 tỷ USD stablecoin USD1 đang có hai cách nói trái ngược. CZ thừa nhận đã đổi tài sản, nhưng phản bác cách diễn giải đây là một vụ bán gần đây.",
          "Ngày 17/12 (giờ Mỹ), có thông tin dẫn lời người phát ngôn của CZ cho biết ông đã đổi số USD1 trị giá 2 tỷ USD nhận từ công ty đầu tư MGX của Abu Dhabi sang Bitcoin và các tài sản khác. Việc chuyển đổi được cho là diễn ra trước khi lượng USD1 lưu hành giảm gần đây. Thời điểm cụ thể và quy mô mua Bitcoin không được công bố.",
          "CZ lập tức lên tiếng trên X. Ông nói mình không giữ stablecoin hay tiền pháp định trong thời gian dài, và đã đổi số USD1 nhận được sang tài sản khác từ lâu, nên đây không phải tin mới. \"Bài báo đó là tin giả, kiểu đóng gói câu chuyện điển hình\", CZ viết, và cho rằng nói \"bán\" stablecoin theo nghĩa truyền thống là không phù hợp vì đó \"chỉ là phương tiện thanh toán dùng khi cần\".",
          "USD1 do World Liberty Financial (WLF), dự án gắn với gia đình Tổng thống Trump, phát hành. Năm 2025, MGX đầu tư 2 tỷ USD vào Binance và thanh toán bằng USD1. Các thông tin về việc Binance tham gia phát triển và quảng bá USD1, cùng việc CZ, người từng nhận tội vi phạm nghĩa vụ chống rửa tiền, được Tổng thống Trump ân xá vào tháng 10/2025, khiến câu chuyện xung đột lợi ích càng bị chú ý.",
          "Tranh cãi lần này nổ ra đúng lúc lượng USD1 lưu hành giảm mạnh, từ khoảng 5,4 tỷ USD hồi tháng 2 xuống khoảng 2 tỷ USD vào giữa tháng 12. Riêng trong một tháng gần đây, hơn 1 tỷ USD đã được hoàn trả (redeem)."
        ]
      }
    ],
    "tags": ["CZ", "USD1", "Stablecoin"],
    "coins": [],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1180922" }
  },
  {
    "slug": "pieter-wuille-cong-bo-waystone-bitcoin-chong-luong-tu-bo-tripwire",
    "image": "/thumbs/pieter-wuille-cong-bo-waystone-bitcoin-chong-luong-tu-bo-tripwire.jpg",
    "locale": "vi",
    "date": "2026-12-18",
    "kind": "news",
    "title": "Nhà phát triển Bitcoin Core Pieter Wuille công bố đề xuất \"Waystone\" chống lượng tử…bỏ cơ chế Tripwire gây tranh cãi",
    "excerpt": "Waystone đưa vào loại địa chỉ Bitcoin mới hỗ trợ nhiều kiểu chữ ký, gồm P-521 và chữ ký dựa trên hàm băm SHRINCS, đồng thời bỏ cơ chế vô hiệu hóa chữ ký từng gây tranh cãi.",
    "summary": ["Ngày 17/12, Pieter Wuille công bố đề xuất Waystone trên diễn đàn Delving Bitcoin, là bản sửa từ đề xuất chung của 10 nhà phát triển hôm 7/12.", "Địa chỉ mới cho phép dùng riêng hoặc kết hợp P-521 và SHRINCS; secp256k1 hiện tại chỉ được dùng khi kết hợp với thuật toán khác.", "Cơ chế Tripwire bị loại bỏ; việc có chuẩn bị chữ ký chống lượng tử làm phương án dự phòng hay không do người dùng tự chọn."],
    "body": [
      {
        "p": [
          "Các nhà phát triển Bitcoin vừa đưa ra một phương án nâng cấp mạng mới để đối phó với nguy cơ trí tuệ nhân tạo và máy tính lượng tử làm suy yếu hệ mật mã hiện tại.",
          "Hôm 17/12, Pieter Wuille, nhà phát triển Bitcoin Core, công bố đề xuất cải tổ mật mã mang tên \"Waystone\" trên diễn đàn dành cho nhà phát triển Delving Bitcoin. Đây là bản sửa đổi từ đề xuất chung mà 10 nhà phát triển đưa ra hôm 7/12, sau khi tiếp thu ý kiến cộng đồng.",
          "Điểm chính của Waystone là một loại địa chỉ Bitcoin mới hỗ trợ nhiều kiểu chữ ký điện tử. Người dùng có thể dùng riêng hoặc kết hợp P-521, một chuẩn mật mã đường cong elliptic có mức bảo mật cao hơn, và SHRINCS, chữ ký dựa trên hàm băm được thiết kế để chịu được tấn công lượng tử. Đường cong secp256k1 mà Bitcoin đang dùng vẫn có thể đi kèm các thuật toán khác, nhưng địa chỉ mới không cho phép chỉ dùng riêng mật mã cũ.",
          "Các nhà phát triển cũng thiết kế để lượng BTC chuyển sang địa chỉ mới có thể được nhận diện trên blockchain.",
          "Thay đổi lớn nhất so với bản trước là cơ chế \"Tripwire\" đã bị bỏ. Tripwire là công cụ sẽ vô hiệu hóa các kiểu chữ ký chỉ dựa vào P-521 nếu sau này xuất hiện bằng chứng chuẩn này bị phá, và từng là điểm gây tranh cãi nhất. Thay vào đó, người dùng tự chọn có chuẩn bị chữ ký chống lượng tử làm phương án dự phòng hay không.",
          "\"Không thể thúc đẩy việc chuyển đổi hệ mật mã nếu thiếu sự đồng thuận của cộng đồng và việc áp dụng trên thực tế\", Wuille giải thích. Theo ông, bản sửa này ưu tiên giảm gánh nặng áp dụng trước mắt, dù việc chuyển sang công nghệ mật mã mạnh hơn sau này có thể phức tạp hơn."
        ]
      }
    ],
    "tags": ["Bitcoin", "Bitcoin Core", "Waystone"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126849" }
  },
  {
    "slug": "jpmorgan-vi-the-bitcoin-bi-quan-cuc-do-lo-ngai-luong-tu",
    "image": "/thumbs/jpmorgan-vi-the-bitcoin-bi-quan-cuc-do-lo-ngai-luong-tu.jpg",
    "locale": "vi",
    "date": "2026-12-18",
    "kind": "news",
    "title": "JPMorgan: vị thế đầu tư Bitcoin bi quan tới mức cực độ…vị thế bán khống IBIT lên cao kỷ lục",
    "excerpt": "Nhóm phân tích của Nikolaos Panigirtzoglou cho rằng lo ngại về máy tính lượng tử đang đè lên Bitcoin, thể hiện qua vị thế bán khống ETF, hợp đồng tương lai CME và chỉ báo động lượng.",
    "summary": ["Vị thế bán khống quỹ ETF Bitcoin giao ngay IBIT của BlackRock lên mức cao kỷ lục; tỷ lệ OI quyền chọn bán trên quyền chọn mua của IBIT đạt đỉnh hồi đầu tháng.", "Chỉ báo động lượng Bitcoin của JPMorgan xuống dưới −2, thấp nhất từ trước đến giờ, khi CTA và nhà đầu tư theo xu hướng tăng vị thế bán.", "JPMorgan đánh giá tích cực việc các nhà phát triển ưu tiên chữ ký chống lượng tử, cho rằng đồng thuận rộng có thể hình thành sau cuối tháng 1/2027."],
    "body": [
      {
        "p": [
          "Ngân hàng đầu tư JPMorgan cho rằng vị thế và dòng tiền đầu tư vào Bitcoin đang bi quan tới mức cực độ, khi nỗi lo về máy tính lượng tử ngày càng lớn.",
          "Trong báo cáo ngày 16/12, nhóm phân tích do Nikolaos Panigirtzoglou dẫn dắt cho biết lượng bán khống quỹ ETF Bitcoin giao ngay IBIT của BlackRock đã lên mức cao kỷ lục. Tỷ lệ hợp đồng mở quyền chọn bán so với quyền chọn mua của IBIT cũng chạm đỉnh hồi đầu tháng. Nhóm nghiên cứu coi đây là tín hiệu nỗi lo giá Bitcoin giảm đã lên mức cực đoan hiếm thấy trong lịch sử.",
          "Trên thị trường tương lai, vị thế giảm giá cũng mở rộng. Theo JPMorgan, mức giảm của chỉ báo định vị hợp đồng tương lai Bitcoin trên sàn CME kể từ đầu tháng có vẻ là lớn nhất từ trước tới nay. Các nhà tư vấn giao dịch hàng hóa (CTA) và nhà đầu tư theo xu hướng tiếp tục tăng vị thế bán, kéo chỉ báo động lượng Bitcoin của ngân hàng xuống dưới −2, mức thấp nhất từng ghi nhận.",
          "Dòng tiền cũng rời các quỹ ETF giao ngay. Tại Mỹ, nhóm ETF Bitcoin giao ngay bị rút ròng 5 phiên liên tiếp từ 10/12 đến 16/12, tổng cộng khoảng 1,064 tỷ USD, riêng ngày 16/12 khoảng 281,6 triệu USD.",
          "JPMorgan chỉ ra rằng việc Bitcoin không có tổ chức (foundation) trung tâm hay cơ quan ra quyết định duy nhất đang làm nỗi lo lượng tử lớn thêm. Muốn áp dụng công nghệ chống lượng tử thì cần sự đồng thuận của những người tham gia mạng, nên thị trường lo Bitcoin có thể phản ứng chậm hơn các tài sản số khác.",
          "Dù vậy, ngân hàng đánh giá tích cực việc các nhà phát triển coi chữ ký chống lượng tử là việc cần làm trước. Hồi đầu tháng, 9 nhà phát triển Bitcoin, trong đó có Pieter Wuille và Matt Corallo, cam kết soạn bản đề xuất sơ bộ trước cuối tháng 1/2027. JPMorgan dự báo đồng thuận rộng về bản nâng cấp có thể hình thành sau mốc này."
        ]
      }
    ],
    "tags": ["Bitcoin", "JPMorgan", "IBIT"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126844" }
  },
  {
    "slug": "block-cua-jack-dorsey-dong-y-964-trieu-usd-vi-pham-chong-rua-tien",
    "image": "/thumbs/block-cua-jack-dorsey-dong-y-964-trieu-usd-vi-pham-chong-rua-tien.jpg",
    "locale": "vi",
    "date": "2026-12-18",
    "kind": "news",
    "title": "Block của Jack Dorsey chấp nhận trả 964 triệu USD vì lỏng lẻo chống rửa tiền…53% tài khoản Bitcoin lấy mẫu trên Cash App dùng danh tính giả hoặc không xác minh được",
    "excerpt": "Văn phòng Công tố liên bang khu vực Nam New York cáo buộc Block vi phạm Đạo luật Bảo mật Ngân hàng. Công ty nhận trách nhiệm, trả tổng 964,43 triệu USD và chịu thỏa thuận hoãn truy tố 3 năm.",
    "summary": ["Block nhận trách nhiệm, chịu phạt 200 triệu USD và tịch thu 764,43 triệu USD, tổng 964,43 triệu USD; trừ khoản 200 triệu USD đã nộp năm ngoái, phần phải trả thêm là 764,43 triệu USD.", "Theo công tố, từ 11/2019 đến 3/2023 Block cắt giảm mạnh các chức năng chống tội phạm tài chính của Cash App.", "Đợt lấy mẫu ngẫu nhiên của Cash App vào tháng 1/2021 cho thấy khoảng 53% tài khoản giao dịch Bitcoin được lấy mẫu dùng danh tính giả hoặc không xác minh được."],
    "body": [
      {
        "p": [
          "Block, công ty fintech do đồng sáng lập Twitter Jack Dorsey điều hành, đã đồng ý dàn xếp 964 triệu USD với giới chức tư pháp Mỹ vì vi phạm nghĩa vụ chống rửa tiền (AML).",
          "Hôm 17/12, Văn phòng Công tố liên bang khu vực Nam New York công bố cáo buộc Block vi phạm Đạo luật Bảo mật Ngân hàng (BSA) do không xây dựng và duy trì hệ thống chống rửa tiền hiệu quả. Block nhận trách nhiệm, chịu phạt 200 triệu USD và tịch thu 764,43 triệu USD, tổng cộng 964,43 triệu USD. Nếu trừ khoản 200 triệu USD đã nộp năm ngoái cho vụ việc tương tự, số tiền phải trả thêm là 764,43 triệu USD.",
          "Hai bên ký thỏa thuận hoãn truy tố (DPA) kéo dài 3 năm. Trong thời gian này, Block phải cải thiện hệ thống chống rửa tiền và báo cáo tiến độ cho Bộ Tư pháp mỗi năm. Nếu đáp ứng đủ điều kiện, công tố sẽ rút cáo buộc.",
          "Theo công tố, từ tháng 11/2019 đến tháng 3/2023, Block đã cắt giảm mạnh các chức năng chống tội phạm tài chính trên ứng dụng thanh toán Cash App. Công ty bỏ tính năng ngăn các tài khoản bị nghi giao dịch bất hợp pháp đăng ký lại, và không giới hạn số tài khoản một người được mở. Riêng năm 2020, 269.431 tài khoản được mở bằng 2.305 số an sinh xã hội (SSN). Đến cuối quý 2/2021, hơn 250.000 cảnh báo giao dịch bất thường chưa được xem xét.",
          "Mảng Bitcoin cũng bị quản lý lỏng lẻo. Khi Cash App lấy mẫu ngẫu nhiên các tài khoản giao dịch Bitcoin vào tháng 1/2021, khoảng 53% được mở bằng thông tin danh tính giả hoặc không xác minh được. Từ tháng 1/2022 đến tháng 2/2023, 424 triệu USD, tương đương khoảng 47% giá trị giao dịch Bitcoin giữa người dùng với nhau, liên quan tới khách hàng có tài khoản từng bị đình chỉ hoặc đóng.",
          "\"Block đã đặt lợi nhuận lên trên nghĩa vụ bảo vệ người dân khỏi tội phạm nghiêm trọng\", Tyson Duva, Trợ lý Tổng chưởng lý phụ trách Vụ Hình sự của Bộ Tư pháp Mỹ, nói."
        ]
      }
    ],
    "tags": ["Block", "Cash App", "Pháp lý"],
    "coins": [],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126848" }
  },
  {
    "slug": "quan-dao-marshall-tra-thu-nhap-co-ban-qua-stellar-usdm1",
    "image": "/thumbs/quan-dao-marshall-tra-thu-nhap-co-ban-qua-stellar-usdm1.jpg",
    "locale": "vi",
    "date": "2026-12-18",
    "kind": "news",
    "title": "Tại tọa đàm IMF: Quần đảo Marshall chi thu nhập cơ bản qua mạng Stellar bằng trái phiếu số USDM1",
    "excerpt": "Chính phủ Quần đảo Marshall phát hành trái phiếu chủ quyền số USDM1 và dùng nền tảng giải ngân mã nguồn mở của Stellar để chuyển tiền tới ví Lomalo của người dân trong vài phút.",
    "summary": ["Trong một tọa đàm của IMF, Bộ trưởng Tài chính David Paul và Candace Kelly của Stellar Development Foundation trình bày chương trình thu nhập cơ bản phổ quát của Quần đảo Marshall.", "Chính phủ phát hành USDM1, trái phiếu chủ quyền dạng số, và gửi tiền qua Stellar Disbursement Platform tới ví Lomalo chỉ trong vài phút sau khi xác thực.", "Tiền chi trả là USDM1 chứ không phải XLM; theo Bộ Tài chính, hai giai đoạn đầu trong năm tài khóa 2026 đã đạt mục tiêu vận hành."],
    "body": [
      {
        "p": [
          "Quần đảo Marshall đang dùng mạng Stellar để chi trả thu nhập cơ bản phổ quát cho người dân. Câu chuyện được kể lại tại một tọa đàm của Quỹ Tiền tệ Quốc tế (IMF), và đoạn video được nhà nghiên cứu SMQKE chia sẻ trên X ngày 16/12.",
          "Bộ trưởng Tài chính David Paul giải thích rằng địa lý là bài toán lớn nhất. Dân cư rải rác trên nhiều đảo và rạn san hô xa xôi, có nơi doanh nghiệp vẫn phụ thuộc vào tiền mặt được chở tới bằng tàu và máy bay. Ông gọi cách làm đó là kém hiệu quả, và chính phủ tìm tới công nghệ để đưa dịch vụ tài chính đến những vùng hẻo lánh.",
          "Candace Kelly, Giám đốc pháp lý và chính sách của Stellar Development Foundation, mô tả cách hệ thống vận hành. Chính phủ phát hành USDM1, một loại trái phiếu chủ quyền dạng số, rồi dùng Stellar Disbursement Platform, nền tảng giải ngân mã nguồn mở của Stellar, để gửi tiền. Cán bộ chỉ cần tải lên số điện thoại hoặc email của người đủ điều kiện, và sau khi xác thực, tiền về ví Lomalo của họ trong vài phút.",
          "Kelly cũng nói rõ Stellar Development Foundation hỗ trợ mạng lưới nhưng không sở hữu hay kiểm soát nó. Chương trình thu nhập cơ bản vẫn giữ các kênh khác như séc và chuyển khoản ngân hàng. Theo Bộ Tài chính Quần đảo Marshall, hai giai đoạn triển khai đầu tiên trong năm tài khóa 2026 đã đạt mục tiêu vận hành.",
          "Cần lưu ý, khoản tiền người dân nhận là USDM1 chứ không phải XLM. Chính phủ quyết định ai được nhận và phát hành USDM1, còn Stellar đóng vai trò đường truyền thanh toán. Bước tiếp theo là mở rộng triển khai, đồng thời kiểm tra độ tin cậy, khả năng tiếp cận và các cơ chế bảo vệ."
        ]
      }
    ],
    "tags": ["Stellar", "XLM", "Thanh toán công"],
    "coins": ["XLM"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/imf-panel-marshall-islands-pays-universal-basic-income-using-stellar-xlm/" }
  },
  {
    "slug": "cleanspark-ban-7442-btc-lay-von-trung-tam-du-lieu-texas",
    "image": "/thumbs/cleanspark-ban-7442-btc-lay-von-trung-tam-du-lieu-texas.jpg",
    "locale": "vi",
    "date": "2026-12-18",
    "kind": "news",
    "title": "CleanSpark bán khoảng 7.442 BTC thu 372 triệu USD để xây trung tâm dữ liệu…tiến thêm một bước giành 585MW điện ở Texas",
    "excerpt": "Công ty đào Bitcoin CleanSpark đã bán một lượng lớn BTC nắm giữ kể từ cuối tháng 9 để lấy vốn cho mảng trung tâm dữ liệu, trong khi hai khu đất ở Texas vừa nhận phê duyệt quan trọng về điện.",
    "summary": ["Từ 30/9, CleanSpark bán khoảng 7.442 BTC, thu về 372 triệu USD; tính đến 15/12 còn giữ khoảng 7.543 BTC.", "Phần lớn số BTC còn lại được bảo vệ bằng quyền chọn bán quanh mức 45.000 USD mỗi BTC.", "ERCOT duyệt phân loại phụ tải nền cho tổng 585MW tại hai khu Sealy và Brazoria, dự kiến cấp điện từ giữa và cuối năm 2027."],
    "body": [
      {
        "p": [
          "Công ty đào Bitcoin CleanSpark đã bán đi phần đáng kể số BTC đang nắm giữ để lấy tiền xây trung tâm dữ liệu.",
          "Công ty cho biết từ ngày 30/9 đến nay đã bán khoảng 7.442 BTC, thu về tổng cộng 372 triệu USD. Tính đến ngày 15/12, CleanSpark còn khoảng 7.543 BTC. Phần lớn số này được phòng hộ bằng quyền chọn bán (put option) ở mức khoảng 45.000 USD mỗi BTC để phòng khi giá giảm.",
          "\"Chúng tôi đã bán một phần lớn lượng Bitcoin nắm giữ một cách có chiến lược để đáp ứng khoản đầu tư lớn mà việc phát triển trung tâm dữ liệu đòi hỏi\", Chủ tịch kiêm CEO Matt Schultz nói. Ông cho biết công ty sẽ tập trung vào năng lực triển khai, sử dụng vốn hiệu quả và giá trị dài hạn cho cổ đông.",
          "Song song đó, đơn vị vận hành lưới điện Texas ERCOT đã phê duyệt cuối cùng việc phân loại phụ tải nền (Base Load) cho hai khu trung tâm dữ liệu Sealy (285MW) và Brazoria (300MW), tổng cộng 585MW. CleanSpark nói phê duyệt này giúp giảm bất định về lịch cấp điện. Công ty dự kiến Sealy có điện từ giữa năm 2027, Brazoria vào cuối năm đó.",
          "CleanSpark đang chuyển hướng mạnh sang AI và trung tâm dữ liệu. Hồi tháng 10, công ty thông báo ngừng công bố số liệu vận hành hằng tháng và chuyển sang báo cáo theo quý. Năm tài khóa 2026, công ty lỗ ròng khoảng 987,1 triệu USD, trong khi năm trước còn lãi khoảng 364,5 triệu USD.",
          "Cổ phiếu CleanSpark được giao dịch ở mức 5,06 USD, tăng hơn 14% so với phiên trước, nhưng vẫn thấp hơn khoảng 55% so với đầu năm."
        ]
      }
    ],
    "tags": ["Bitcoin", "Thợ đào", "CleanSpark"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126832" }
  },
  {
    "slug": "xrpl-alphanet-doi-khoa-6-lan-9-ngay-khong-reset-mang",
    "image": "/thumbs/xrpl-alphanet-doi-khoa-6-lan-9-ngay-khong-reset-mang.jpg",
    "locale": "vi",
    "date": "2026-12-17",
    "kind": "news",
    "title": "XRP Ledger đổi khóa 6 lần trong 9 ngày trên AlphaNet, mạng không phải thiết lập lại…101/102 bài kiểm tra chữ ký đạt",
    "excerpt": "Quỹ XRP Ledger công bố kết quả thử nghiệm chuyển đổi khóa chống lượng tử: 242.640 sổ cái được xử lý, 4 thuật toán chữ ký được thử, ví Xaman đã ký được giao dịch thanh toán, ứng dụng XRP cho ví Ledger cũng được thử trên trình giả lập.",
    "summary": ["Trong 9 ngày, khóa của validator và bên phát hành danh sách validator trên AlphaNet được thay 6 lần mà không cần thiết lập lại mạng.", "4 thuật toán chữ ký chống lượng tử được thử: ML-DSA-44, UOV, Falcon-512 và SHRINCS; 101 trên 102 hạng mục kiểm tra chữ ký tài khoản đạt.", "Muốn lên mạng chính, thay đổi vẫn phải qua quy trình sửa đổi giao thức (Amendment) với hơn 80% validator tin cậy ủng hộ trong 2 tuần liên tục."],
    "body": [
      {
        "p": [
          "Quỹ XRP Ledger vừa khép lại đợt thử nghiệm chuyển đổi khóa mã hóa để chuẩn bị cho kịch bản máy tính lượng tử tấn công blockchain.",
          "Theo bản cập nhật kỹ thuật công bố ngày 17/12 (giờ địa phương), thử nghiệm diễn ra trên mạng thử AlphaNet. Khóa chính (master key) và khóa ký của các validator cùng bên phát hành danh sách validator được thay lần lượt, tổng cộng 6 lần trong 9 ngày. Suốt thời gian đó mạng xử lý 242.640 sổ cái mà không lần nào phải thiết lập lại.",
          "Bốn thuật toán chữ ký chống lượng tử được đưa vào thử là ML-DSA-44 (Dilithium), UOV, Falcon-512 và SHRINCS. Chúng dựa trên các nền tảng toán học khác nhau, gồm mạng tinh thể (lattice), đa biến và hàm băm, để kiểm tra khả năng chống chịu trước tấn công lượng tử.",
          "Quỹ cũng kiểm tra chữ ký ở cấp tài khoản, gồm khóa chính, khóa thường, đa chữ ký và kênh thanh toán. Kết quả 101 trên 102 hạng mục đạt; hạng mục còn lại không qua là do quy tắc giao thức không cho dùng khóa UOV với kênh thanh toán.",
          "Về phía ví, ngày 16/12 Xaman đã ký giao dịch thanh toán bằng 6 loại khóa trên trình mô phỏng iOS và AlphaNet xác nhận bình thường. Ứng dụng XRP cho ví cứng Ledger cũng được thử với 5 loại khóa trên trình giả lập. Quỹ đang đo thêm tốc độ xử lý, dung lượng lưu trữ và tải mạng của từng thuật toán.",
          "Đây mới là mạng thử. Để đưa cách mã hóa mới lên mạng chính, XRPL phải qua quy trình sửa đổi giao thức, cần hơn 80% validator tin cậy ủng hộ liên tục 2 tuần. Việc chuyển toàn bộ hệ mã hóa của mạng, từ khóa ký tài khoản người dùng đến khóa liên lạc giữa các máy chủ, vẫn còn ở phía trước."
        ]
      }
    ],
    "tags": ["XRP", "XRPL", "Lượng tử"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1180491" }
  },
  {
    "slug": "hop-dong-mo-bitcoin-ky-luc-80-van-btc-du-gia-giam",
    "image": "/thumbs/hop-dong-mo-bitcoin-ky-luc-80-van-btc-du-gia-giam.jpg",
    "locale": "vi",
    "date": "2026-12-17",
    "kind": "news",
    "title": "Giá Bitcoin giảm gần 45% trong quý 4 nhưng hợp đồng mở lại lập kỷ lục khoảng 800.000 BTC",
    "excerpt": "Tổng hợp đồng mở của hợp đồng tương lai Bitcoin lên khoảng 800.000 BTC, tương đương 36 tỷ USD. Giới phân tích cảnh báo đòn bẩy vẫn ở mức đáng kể dù giá đang đi xuống.",
    "summary": ["Hợp đồng mở của Bitcoin (vĩnh cửu và tương lai thường cộng lại) đạt khoảng 800.000 BTC, trị giá 36 tỷ USD, mức chưa từng thấy.", "Markus Thielen (10x Research) cảnh báo nếu giá không hồi, chi phí funding tích tụ có thể dẫn tới thanh lý bắt buộc.", "Griffin Ardern (Primal Fund) cho rằng thị trường chưa vào giai đoạn giảm đòn bẩy, bối cảnh giống giai đoạn đầu và giữa đợt giảm năm 2022."],
    "body": [
      {
        "p": [
          "Giá Bitcoin đã mất gần 45% kể từ đầu quý 4, nhưng lượng vị thế mở trên thị trường phái sinh lại phình lên mức kỷ lục.",
          "Theo số liệu CoinGlass, tính đến ngày 17/12 (giờ địa phương), tổng hợp đồng mở (OI) của hợp đồng vĩnh cửu và hợp đồng tương lai thường trên Bitcoin vào khoảng 800.000 BTC. Quy ra tiền là khoảng 36 tỷ USD, cũng ở mức kỷ lục.",
          "Markus Thielen, nhà sáng lập 10x Research, nhận định thị trường ngày càng dễ bị cuốn vào biến động mạnh theo cả hai chiều. Theo ông, vấn đề là đòn bẩy vẫn được giữ ở mức đáng kể dù giá đang xấu đi. \"Đòn bẩy chỉ trụ được khi có đà giá đỡ phía sau\", ông nói, và nếu giá không hồi phục thì chi phí funding sẽ cộng dồn và cuối cùng có thể dẫn tới thanh lý bắt buộc.",
          "Griffin Ardern, đồng sáng lập kiêm quản lý danh mục tại Primal Fund, chỉ ra hai lý do khiến OI vẫn cao. Một là nhà đầu tư nắm Bitcoin giao ngay dùng hợp đồng tương lai để phòng hộ rủi ro giảm giá. Hai là dòng vốn đầu cơ đang mở vị thế ngược chiều sau đợt giảm vừa rồi.",
          "\"Không thể nói thị trường đã bước vào giai đoạn giảm đòn bẩy toàn diện\", Ardern nói. Theo ông, rủi ro đang được phân phối lại: một bên trả phí để giảm mức phơi nhiễm, bên kia nhận rủi ro đó để chờ lợi nhuận.",
          "Ông so sánh tình hình hiện tại với giai đoạn đầu và giữa thị trường giá xuống năm 2022. \"OI giữ ở mức cao trong lúc Bitcoin giảm thường xuất hiện ở đầu và giữa chu kỳ giảm, hơn là ở đáy\", Ardern nói."
        ]
      }
    ],
    "tags": ["Bitcoin", "Phái sinh", "Hợp đồng mở"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126805" }
  },
  {
    "slug": "bitcoin-thang-12-giam-26-ca-nam-gan-50",
    "image": "/thumbs/bitcoin-thang-12-giam-26-ca-nam-gan-50.jpg",
    "locale": "vi",
    "date": "2026-12-17",
    "kind": "news",
    "title": "Bitcoin giảm hơn 26% trong tháng 12, từ đầu năm mất gần 50%…tháng 12 tệ thứ hai từ năm 2010",
    "excerpt": "Bảng lợi nhuận theo tháng do Bitfinex chia sẻ cho thấy Bitcoin đã giảm 26,23% trong tháng 12 và 49,8% từ đầu năm. Chỉ tháng 12/2013 giảm sâu hơn.",
    "summary": ["Tính đến sáng 16/12, Bitcoin giảm 26,23% trong tháng 12 và 49,8% từ đầu năm; số liệu chưa chốt vì tháng và năm chưa kết thúc.", "So với 16 lần tháng 12 giai đoạn 2010–2025, đây là mức giảm sâu thứ hai, chỉ sau mức −33,24% của tháng 12/2013.", "Trong 16 lần tháng 12, Bitcoin tăng 8 lần; trung vị lợi nhuận tháng 12 chỉ 2,10%."],
    "body": [
      {
        "p": [
          "Hy vọng về một đợt hồi cuối năm của Bitcoin đang nhạt dần. Sau khi giảm hơn 23% trong tháng 11, đồng tiền này tiếp tục mất hơn 26% trong tháng 12, kéo lợi nhuận từ đầu năm về gần âm 50%.",
          "Theo bảng lợi nhuận theo tháng mà sàn Bitfinex chia sẻ trên X ngày 17/12, tính đến sáng 16/12 (giờ địa phương), Bitcoin đã giảm 26,23% trong tháng 12 và 49,8% từ đầu năm. Đây là số liệu tạm tính, chưa phản ánh giá đóng cửa cuối tháng và cuối năm.",
          "Nhìn lại cả năm, Bitcoin mở đầu bằng hai tháng giảm 10,16% và 14,79%, rồi hồi 1,85% trong tháng 3 và 11,83% trong tháng 4. Tháng 6 lại rơi 20,41%. Tháng 7, 8 và 9 tăng lần lượt 7,27%, 25,05% và 6,37%, nhưng từ tháng 10 chiều giảm quay lại: −7,32%, rồi −23,12% trong tháng 11 và −26,23% trong tháng 12.",
          "So với lịch sử, mức giảm tháng này rất nổi bật. Trong 16 lần tháng 12 từ 2010 đến 2025, tháng giảm mạnh nhất là tháng 12/2013 với −33,24%. Con số hiện tại đứng ngay sau, dù vẫn có thể thay đổi vì tháng chưa kết thúc.",
          "Tháng 12 vốn không phải tháng tăng chắc chắn của Bitcoin. Trong 16 lần, có 8 lần đóng cửa tăng, tức xác suất đúng 50%, và trung vị lợi nhuận chỉ 2,10%. Để so sánh, trung vị của tháng 2 là 11,86%, tháng 10 là 10,92%, tháng 4 là 9,70% và tháng 11 là 8,78%, còn tháng 8 và tháng 9 âm 6,50% và 3,08%."
        ]
      }
    ],
    "tags": ["Bitcoin", "Dữ liệu", "Lợi nhuận theo tháng"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1180391" }
  },
  {
    "slug": "evernorth-vuot-500-trieu-xrp-bat-dau-sinh-loi-cung-ripple-coinbase",
    "image": "/thumbs/evernorth-vuot-500-trieu-xrp-bat-dau-sinh-loi-cung-ripple-coinbase.jpg",
    "locale": "vi",
    "date": "2026-12-17",
    "kind": "news",
    "title": "Evernorth vượt 500 triệu XRP, bắt đầu đem kho XRP đi sinh lời cùng Ripple, Coinbase, Kraken và BitGo",
    "excerpt": "Công ty dự trữ XRP niêm yết trên Nasdaq muốn kiếm thu nhập bằng USD từ một phần tài sản, để giảm áp lực phải bán XRP lấy vốn hoạt động. Bước tiếp theo là cho vay trên XRP Ledger nếu đề xuất XLS-66 được thông qua.",
    "summary": ["Theo công bố ngày 15/12, tính đến 30/11 kho XRP của Evernorth vượt 501 triệu XRP, mua thêm khoảng 25 triệu XRP sau khi lên Nasdaq.", "Đối tác vận hành đầu tiên gồm Ripple, Coinbase, Kraken và BitGo; công ty cũng xem xét chiến lược phái sinh.", "Evernorth muốn dùng kho XRP để cho vay trên XRP Ledger khi đề xuất XLS-66 được validator thông qua; đến 14/12 đề xuất này chưa được duyệt."],
    "body": [
      {
        "p": [
          "Evernorth Holdings, công ty dự trữ XRP niêm yết trên Nasdaq, đã nâng kho XRP lên hơn 500 triệu XRP và chuyển sang giai đoạn mới: cho tài sản \"làm việc\". Trong công bố ngày 15/12, công ty cho biết tính đến 30/11, lượng XRP trong kho đã vượt 501 triệu, trong đó khoảng 25 triệu XRP được mua thêm sau khi lên sàn Nasdaq.",
          "Số XRP này do công ty con Pathfinder Digital Assets quản lý. Evernorth sở hữu 71,8% Pathfinder, nên phần XRP thực sự thuộc về Evernorth vào khoảng 360 triệu.",
          "Ý tưởng là đem một phần kho XRP đi tạo thu nhập bằng USD, để giảm áp lực phải bán XRP lấy tiền vận hành. Các đối tác vận hành đầu tiên được chọn là Ripple, Coinbase, Kraken và BitGo. Phần XRP nắm giữ cốt lõi vẫn nằm trong hệ thống lưu ký tổ chức, chỉ một phần được đưa đi sinh lời. Evernorth cũng đang xem xét chiến lược dùng phái sinh, nhằm thu phần bù biến động trong khi vẫn giữ mức tiếp xúc với giá XRP. Công ty thừa nhận một số hợp đồng có thể giới hạn phần lãi khi giá tăng hoặc gây lỗ.",
          "\"Hồi tháng 10, chúng tôi đã nói sẽ mở rộng lượng XRP nắm giữ và bắt đầu vận hành ngân quỹ ngay trong quý này. Công việc đang tiến triển suôn sẻ\", Hugo Jean-Devaux, giám đốc đầu tư của Evernorth, cho biết.",
          "Bước tiếp theo là cho vay trên XRP Ledger. Evernorth dự định đưa tài sản ngân quỹ vào hoạt động cho vay khi đề xuất nâng cấp giao thức cho vay XLS-66 được các validator chấp thuận. Tuy nhiên, tính đến ngày 14/12, đề xuất này vẫn chưa được thông qua, nên việc có triển khai hay không và khi nào vẫn chưa chắc chắn."
        ]
      }
    ],
    "tags": ["XRP", "Evernorth", "Ripple", "XRP Ledger"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "블루밍비트", "url": "https://bloomingbit.io/feed/news/126784" }
  },
  {
    "slug": "vi-nghi-cua-strategy-chuyen-26967-btc-co-phieu-mstr-thap-nhat-52-tuan",
    "image": "/thumbs/vi-nghi-cua-strategy-chuyen-26967-btc-co-phieu-mstr-thap-nhat-52-tuan.jpg",
    "locale": "vi",
    "date": "2026-12-17",
    "kind": "news",
    "title": "Ví được cho là của Strategy chuyển 26.967 BTC, cổ phiếu MSTR rơi xuống đáy 52 tuần",
    "excerpt": "Khoảng 1,18 tỷ USD Bitcoin rời một ví được gắn nhãn Strategy, nhưng coin đi sang ví mới chứ không lên sàn. Một giả thuyết là Coinbase đang sắp xếp lại ví lưu ký.",
    "summary": ["Ngày 16/12, 26.967 BTC (khoảng 1,18 tỷ USD) rời một ví được Arkham gắn nhãn Strategy, tương đương khoảng 3,2% lượng BTC công ty nắm.", "Coin chuyển sang địa chỉ mới, chưa có dấu hiệu bán; có giả thuyết liên quan tới việc Coinbase Prime sắp xếp lại ví lưu ký.", "MSTR đóng cửa giảm 5,51% còn 53,63 USD, có lúc xuống 51,65 USD, đáy 52 tuần; giá BTC lúc chuyển thấp hơn giá vốn bình quân 75.392 USD khoảng 42%."],
    "body": [
      {
        "p": [
          "Một lượng Bitcoin lớn vừa rời khỏi ví được cho là của Strategy, và chỉ riêng nghi vấn đó đã đủ kéo cổ phiếu công ty xuống. Theo Lookonchain, ngày 16/12, 26.967 BTC, khoảng 1,18 tỷ USD theo giá lúc đó, đã được chuyển ra từ một ví mà Arkham Intelligence xếp vào nhóm thuộc Strategy. Con số này bằng khoảng 3,2% trong 853.500 BTC công ty nắm giữ tính đến 13/12.",
          "Dù vậy, chưa có dấu hiệu nào cho thấy số BTC này bị bán. Coin được chuyển sang một địa chỉ mới chứ không nạp thẳng lên sàn, và cũng chưa xác nhận được chủ thực sự của ví là Strategy. CoinNess nêu khả năng giao dịch liên quan tới việc Coinbase Prime sắp xếp lại các ví lưu ký. Thực tế, cùng ngày 16/12, Coinbase cho biết đã bắt đầu chuyển tài sản giữa các ví Bitcoin của chính mình như một phần trong lộ trình ứng phó rủi ro máy tính lượng tử.",
          "Thị trường vẫn phản ứng mạnh. Cổ phiếu Strategy (MSTR) đóng cửa giảm 5,51% còn 53,63 USD trên Nasdaq, có lúc xuống 51,65 USD, thấp nhất 52 tuần, và là phiên giảm thứ ba liên tiếp từ 14/12. Cùng ngày, S&P 500 và Nasdaq Composite lại tăng lần lượt 1,15% và 1,48%.",
          "Đợt giảm này cũng khiến khoảng cách giữa giá thị trường và giá vốn Bitcoin của Strategy nới rộng thêm. Theo hồ sơ gửi SEC ngày 14/12, tính đến 13/12, công ty đã chi tổng cộng 64,35 tỷ USD mua Bitcoin với giá bình quân 75.392 USD; giá BTC lúc ví chuyển coin thấp hơn mức này khoảng 42%. Từ 7 đến 13/12, Strategy mua thêm 500 BTC với giá bình quân 47.590 USD. Cũng trong kỳ đó, công ty bán 5.548.373 cổ phiếu phổ thông, thu 364,9 triệu USD, trong đó 307,2 triệu USD dùng để mua vào STRC, loại cổ phiếu ưu đãi do chính công ty phát hành, và 23,8 triệu USD dùng để mua Bitcoin.",
          "Strategy và chủ tịch Michael Saylor chưa đưa ra giải thích chính thức về đợt chuyển coin này."
        ]
      }
    ],
    "tags": ["Bitcoin", "Strategy", "MSTR", "Michael Saylor"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블록미디어", "url": "https://www.blockmedia.co.kr/archives/1180345" }
  },
  {
    "slug": "kalshi-xac-suat-bitcoin-ve-25000-usd-truoc-100000-usd-len-46",
    "image": "/thumbs/kalshi-xac-suat-bitcoin-ve-25000-usd-truoc-100000-usd-len-46.jpg",
    "locale": "vi",
    "date": "2026-12-17",
    "kind": "news",
    "title": "Về 25.000 USD hay lấy lại 100.000 USD trước? Trên Kalshi, cửa Bitcoin rơi tiếp đã lên 46–48%",
    "excerpt": "Chỉ trong năm ngày, xác suất Bitcoin chạm 25.000 USD trước 100.000 USD trên thị trường dự đoán Kalshi tăng khoảng 7 điểm phần trăm. Một hợp đồng khác cho thấy 57–68% khả năng BTC xuống dưới 40.000 USD trước cuối năm.",
    "summary": ["Ngày 16/12, Kalshi định giá 46–48% khả năng BTC chạm 25.000 USD trước khi chạm 100.000 USD; đến 11/12 con số này còn ở 35–41%.", "Từ khoảng 43.000 USD, BTC cần giảm thêm khoảng 42% để về 25.000 USD, nhưng phải tăng khoảng 133% để lấy lại 100.000 USD.", "Một hợp đồng khác trên Kalshi định giá 57–68% khả năng BTC xuống dưới 40.000 USD trước cuối năm nay."],
    "body": [
      {
        "p": [
          "Người chơi trên thị trường dự đoán đang chia gần như đôi về tương lai của Bitcoin. Theo CNBC, ngày 16/12 trên Kalshi, xác suất Bitcoin rơi xuống 25.000 USD trước khi lấy lại 100.000 USD được định giá ở mức 46–48%.",
          "Đây là hợp đồng sự kiện cược xem BTC sẽ chạm mức nào trước, 25.000 USD hay 100.000 USD, có thời hạn tới năm 2027 và tổng khối lượng giao dịch tích lũy đã vượt 230.000 USD. Trên Kalshi, giá của mỗi hợp đồng phản ánh xác suất mà người tham gia kỳ vọng sự kiện xảy ra.",
          "Tâm lý xoay chiều khá nhanh. Đến ngày 11/12, khả năng chạm 25.000 USD trước chỉ dao động quanh 35–41%. Nhưng khi giá tiếp tục trượt, chỉ sau năm ngày con số này đã tiến sát 50%. Hôm đó BTC giao dịch trong vùng 43.000–44.000 USD: từ mốc 43.000 USD, giá cần giảm thêm khoảng 42% để về 25.000 USD, trong khi phải tăng khoảng 133% mới lấy lại được 100.000 USD.",
          "Kỳ vọng ngắn hạn cũng nghiêng về phía bi quan. Ở một hợp đồng khác trên Kalshi, khả năng Bitcoin xuống dưới 40.000 USD trước cuối năm nay được định giá 57–68%.",
          "Việc vốn liên tục rời các ETF Bitcoin spot cũng đang làm áp lực giảm nặng thêm. Những quỹ từng được kỳ vọng mang lại nguồn cầu ổn định từ giới tổ chức nay lại góp phần tăng áp lực bán. CNBC cho rằng hai biến số cần theo dõi là dòng tiền của ETF giao ngay và việc BTC có giữ được mốc hỗ trợ 40.000 USD hay không. Theo CNBC, nếu mốc này thủng, nhu cầu đặt cược vào kịch bản 25.000 USD trên thị trường dự đoán có thể còn tăng thêm."
        ]
      }
    ],
    "tags": ["Bitcoin", "Kalshi", "Thị trường dự đoán", "CNBC"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블록미디어", "url": "https://www.blockmedia.co.kr/archives/1180237" }
  },
  {
    "slug": "charles-schwab-tho-dao-co-the-quay-lai-bitcoin-sau-2028",
    "image": "/thumbs/charles-schwab-tho-dao-co-the-quay-lai-bitcoin-sau-2028.jpg",
    "locale": "vi",
    "date": "2026-12-17",
    "kind": "news",
    "title": "Charles Schwab: cuộc đua AI có thể đẩy thợ đào quay lại với Bitcoin sau năm 2028",
    "excerpt": "Chiến lược gia Jim Ferraioli cho rằng chip AI ngày càng hiệu quả và cạnh tranh gay gắt có thể làm mảng hạ tầng AI bớt hấp dẫn, khiến các công ty đào coin cân nhắc lại tỷ trọng.",
    "summary": ["Jim Ferraioli (Charles Schwab) cho rằng sau năm 2028, kinh doanh điện toán AI có thể kém hấp dẫn hơn hiện nay.", "Quý 3, Core Scientific thu 215,4 triệu USD từ cho thuê hạ tầng AI, so với 17,4 triệu USD từ đào Bitcoin.", "Các hợp đồng AI nhiều năm của thợ đào khoảng 150 tỷ USD, là biến số khi muốn điều chỉnh tỷ trọng kinh doanh."],
    "body": [
      {
        "p": [
          "Thời gian qua, nhiều công ty đào Bitcoin đã chuyển hướng sang cho thuê hạ tầng AI. Nhưng theo Jim Ferraioli, giám đốc chiến lược nghiên cứu tiền số và giao dịch của Charles Schwab, xu hướng này có thể đảo chiều sau năm 2028. \"Hiệu suất chip AI cải thiện và cạnh tranh giữa các công ty AI ngày càng gắt có thể khiến mảng điện toán AI sau năm 2028 kém hấp dẫn hơn bây giờ\", ông nói.",
          "Ông cho rằng việc chip AI ngày càng tiết kiệm điện cũng sẽ tác động tới chiến lược kinh doanh của các công ty đào coin. Báo cáo AI Index 2026 của Đại học Stanford cho thấy chip AI mới nhất xử lý lượng phép tính gấp khoảng 10 lần so với 10 năm trước với cùng mức điện. Khi nguồn cung năng lực tính toán mở rộng, biên lợi nhuận của kinh doanh hạ tầng AI có thể bị ép.",
          "Thợ đào lấn sân sang AI vì bài toán lợi nhuận sau halving. Đợt halving tháng 4/2024 đã cắt phần thưởng mỗi khối từ 6,25 BTC xuống 3,125 BTC, và lần halving dự kiến năm 2028 sẽ giảm tiếp còn 1,5625 BTC. Chênh lệch doanh thu cho thấy rõ lựa chọn của họ: quý 3 năm nay, Core Scientific thu 215,4 triệu USD từ dịch vụ lưu trữ thiết bị AI, trong khi doanh thu đào Bitcoin chỉ 17,4 triệu USD.",
          "Ferraioli cho rằng thợ đào có thể vận hành song song, dùng phần điện dư vào khung giờ nhu cầu AI thấp để đào coin. Có điều, AI và đào Bitcoin dùng hai loại chip khác nhau, nên dù chung hạ tầng điện vẫn phải đầu tư thiết bị riêng. Các hợp đồng dài hạn đã ký cũng là biến số: theo Bernstein Research, tính đến tháng 7, tổng giá trị hợp đồng AI nhiều năm của các công ty đào khoảng 150 tỷ USD, với công suất điện trên 7,5 GW. Tháng trước, Riot Platforms còn ký hợp đồng cho Anthropic thuê toàn bộ khu Corsicana (Texas) trong 15 năm, doanh thu dự kiến khoảng 28 tỷ USD.",
          "Ông cũng nêu khả năng khi cơn sốt đầu tư AI hạ nhiệt, sự chú ý của thị trường sẽ chuyển sang tài sản số. \"Nếu làn sóng giao dịch AI không còn độc chiếm sự chú ý của thị trường, crypto có thể được hưởng lợi gián tiếp\", ông nói."
        ]
      }
    ],
    "tags": ["Bitcoin", "Charles Schwab", "Thợ đào", "AI"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블루밍비트", "url": "https://bloomingbit.io/feed/news/126761" }
  },
  {
    "slug": "blackrock-robert-mitchnick-nhu-cau-etf-bitcoin-manh-hon-du-kien",
    "image": "/thumbs/blackrock-robert-mitchnick-nhu-cau-etf-bitcoin-manh-hon-du-kien.jpg",
    "locale": "vi",
    "date": "2026-12-17",
    "kind": "news",
    "title": "Người đứng đầu mảng tài sản số BlackRock: nhu cầu ETF Bitcoin mạnh hơn dự kiến, có người đổi cả BTC sang cổ phần IBIT",
    "excerpt": "Robert Mitchnick cho biết dù Bitcoin chuyển từ thị trường bò sang gấu, lượng tiền rút khỏi ETF vẫn nhỏ so với quy mô quỹ, vì nhà đầu tư ETF có xu hướng nắm giữ dài hạn.",
    "summary": ["Robert Mitchnick (BlackRock) nói nhu cầu của tổ chức và cố vấn tài sản với ETF Bitcoin, Ethereum giao ngay mạnh hơn nhiều so với dự kiến.", "Theo ông, khi thị trường chuyển sang giảm, tỷ lệ tiền rút ra vẫn nhỏ so với quy mô quỹ.", "Một số nhà đầu tư đổi một phần hoặc toàn bộ BTC đang giữ sang cổ phần IBIT vì lý do lưu ký, bảo mật và dễ dùng làm tài sản thế chấp."],
    "body": [
      {
        "p": [
          "Robert Mitchnick, giám đốc toàn cầu mảng tài sản số của BlackRock, cho biết nhu cầu đầu tư của giới tổ chức vào ETF Bitcoin giao ngay đã vượt kỳ vọng. Ông chia sẻ điều này khi tham gia một podcast ngày 16/12 (giờ Mỹ).",
          "\"Sau khi ETF Bitcoin và Ethereum giao ngay ra mắt, nhu cầu từ các tổ chức và cố vấn quản lý tài sản mạnh hơn rất nhiều so với dự kiến\", ông nói, và cho biết xu hướng này đã kéo dài nhiều năm.",
          "Theo Mitchnick, ngay cả khi Bitcoin chuyển từ thị trường tăng sang thị trường giảm, tỷ lệ tiền rút ra so với quy mô quỹ vẫn nhỏ. Ông cho rằng đó là kết quả của việc nhà đầu tư ETF có xu hướng nắm giữ dài hạn.",
          "Ông cũng cho biết có nhà đầu tư đem một phần hoặc toàn bộ lượng Bitcoin đang giữ đổi sang cổ phần iShares Bitcoin Trust (IBIT), ETF Bitcoin giao ngay của BlackRock. \"Lý do chính là lưu ký và bảo mật tài sản\", Mitchnick giải thích, đồng thời cho biết việc cổ phần ETF dễ đem đi cầm cố khi cần vay tiền cũng góp phần nâng nhu cầu."
        ]
      }
    ],
    "tags": ["Bitcoin", "BlackRock", "IBIT", "ETF"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블루밍비트", "url": "https://bloomingbit.io/feed/news/126734" }
  },
  {
    "slug": "citi-vang-huong-loi-khi-bitcoin-giam-nhung-kha-nang-phong-ho-chua-chac",
    "image": "/thumbs/citi-vang-huong-loi-khi-bitcoin-giam-nhung-kha-nang-phong-ho-chua-chac.jpg",
    "locale": "vi",
    "date": "2026-12-17",
    "kind": "news",
    "title": "Citi: vàng có thể hưởng lợi khi crypto lao dốc, nhưng chưa chắc là tấm khiên cho nhà đầu tư Bitcoin",
    "excerpt": "Từ khi xuất hiện cảnh báo máy tính lượng tử, Bitcoin giảm khoảng 33% còn vàng tăng 5%. Chiến lược gia Citi cho rằng mối liên hệ giữa hai tài sản trong quá khứ vẫn yếu.",
    "summary": ["Từ khi có cảnh báo lượng tử đe dọa mật mã blockchain, BTC giảm khoảng 33%, vàng tăng 5%.", "Kenny Hu (Citi) cho rằng làn sóng bán do rủi ro riêng của crypto có thể kích thích nhu cầu vàng, nhưng tương quan hai tài sản trước nay yếu.", "Fed thắt chặt, USD mạnh và bán tháo diện rộng có thể kéo cả vàng lẫn Bitcoin đi xuống."],
    "body": [
      {
        "p": [
          "Đợt giảm vừa qua cho thấy Bitcoin và vàng không đi cùng một nhịp. Theo số liệu được công bố ngày 16/12 (giờ Mỹ), kể từ khi xuất hiện cảnh báo máy tính lượng tử có thể đe dọa bảo mật của mật mã blockchain, Bitcoin đã giảm khoảng 33%, trong khi vàng tăng 5%.",
          "Kenny Hu, chiến lược gia của Citi, đánh giá rằng làn sóng bán xuất phát từ các rủi ro riêng của thị trường crypto có thể kích thích nhu cầu với vàng. Nhưng ông cũng lưu ý mối tương quan giữa hai tài sản trong quá khứ khá yếu: chưa có bằng chứng cho thấy cứ Bitcoin giảm là vàng tăng một cách nhất quán. Chính sách tiền tệ thắt chặt của Fed, đồng USD mạnh và các đợt bán tháo trên toàn thị trường tài chính đều có thể gây áp lực giảm lên cả hai.",
          "Citi cũng lưu ý tới khả năng lo ngại về độ an toàn của mật mã trước sự phát triển của AI sẽ làm tăng nhu cầu vàng vật chất. Trước đó, ngày 7/12, Bloomberg đưa tin rằng trong nhóm khách hàng quản lý tài sản của Citi, ngày càng nhiều người muốn giữ vàng thật thay vì các sản phẩm tài chính gắn với vàng vì lo rủi ro an ninh mạng.",
          "Dù vậy, theo Citi, khó có thể khẳng định xu hướng chuộng tài sản vật chất sẽ đẩy giá vàng lên hay bù được khoản lỗ trên crypto. Trong các giao dịch gần nhất được dẫn ra, vàng giảm 2,5% còn Bitcoin giảm 4,9%, cho thấy cả hai cùng suy yếu."
        ]
      }
    ],
    "tags": ["Vàng", "Citi", "Bitcoin", "Phòng hộ"],
    "coins": [],
    "author": "market",
    "source": { "name": "블루밍비트", "url": "https://bloomingbit.io/feed/news/126749" }
  },
  // C56 (2026-12-17 01:38 KST) — Fintertech(다이와증권 80%·크레디트세종 20%) XRP 담보 엔화 대출 개시(12/01) · BSCN 12/15 X 게시물 3개 언어
{
    "slug": "fintertech-nhan-xrp-lam-the-chap-vay-yen-nhat-toi-500-trieu-yen",
    "image": "/thumbs/fintertech-nhan-xrp-lam-the-chap-vay-yen-nhat-toi-500-trieu-yen.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "XRP thành tài sản thế chấp vay yên Nhật…Fintertech mở khoản vay tới 500 triệu yen",
    "excerpt": "Từ 1/12, Fintertech (liên doanh của Tập đoàn Chứng khoán Daiwa và Credit Saison) nhận XRP làm vật bảo đảm cho khoản vay bằng yen, từ 50 triệu đến 500 triệu yen, lãi suất thực tế 4,0–6,8%/năm, chỉ dành cho doanh nghiệp và hộ kinh doanh.",
    "summary": [
      "Ngày 1/12, Fintertech tại Tokyo bắt đầu nhận XRP đem cầm cố cho dịch vụ cho vay bằng yen; theo khảo sát của chính công ty, đây là lần đầu tại Nhật.",
      "Khoản vay dành cho doanh nghiệp và hộ kinh doanh cá nhân, từ 50 triệu đến 500 triệu yen, lãi suất thực tế 4,0–6,8%/năm, tỷ lệ cho vay trên giá trị tài sản 30% trong khi BTC và ETH là 50%.",
      "Ngày 15/12, tài khoản BSCN (@BSCNews) đăng trên X về diễn biến này, kèm số liệu 75 triệu USD XRP giao dịch trong 24 giờ tại Hàn Quốc."
    ],
    "body": [
      {
        "p": [
          "Ngày 1/12, Fintertech – công ty liên doanh tại Tokyo do Tập đoàn Chứng khoán Daiwa nắm 80% và Credit Saison nắm 20% – bắt đầu nhận XRP đem cầm cố trong dịch vụ cho vay tài sản số, qua đó khách hàng vay được yen mà không phải bán lượng XRP đang giữ. Theo khảo sát của chính công ty tính đến ngày 30/11, đây là lần đầu một đơn vị cho vay đã đăng ký hoạt động tại Nhật cung cấp khoản vay bằng yen nhận XRP đứng bảo đảm.",
          "Điều kiện mở đầu: người vay là doanh nghiệp và hộ kinh doanh cá nhân, không gồm khách hàng cá nhân; số tiền từ 50 triệu đến 500 triệu yen; lãi suất thực tế 4,0–6,8%/năm; không cần người bảo lãnh; kỳ hạn 1 năm, có thể gia hạn và trả toàn bộ trong kỳ. Tỷ lệ cho vay trên giá trị tài sản đảm bảo của XRP là 30%, thấp hơn 50% mà Fintertech áp cho BTC và ETH ở cùng chương trình dành cho doanh nghiệp, nơi mức vay tối thiểu là 5 triệu yen và lãi suất 4,0–8,0%/năm.",
          "Fintertech cho biết XRP là tài sản mã hóa được nắm giữ nhiều thứ hai tại Nhật xét theo giá trị, dẫn số liệu tháng 8/2026 của Hiệp hội Giao dịch Tài sản Mã hóa Nhật Bản (JVCEA), và nhiều khách hàng đã đề nghị bổ sung XRP vào danh mục tài sản đảm bảo. Với mức 30%, để vay đủ 500 triệu yen, khách hàng cần thế chấp lượng XRP trị giá khoảng 1,67 tỷ yen, tức nhiều hơn khoảng 66,7% so với trường hợp dùng BTC hay ETH, theo cách tính của Bitcoinist."
        ]
      },
      {
        "p": [
          "Ngày 15/12, tài khoản BSCN (@BSCNews) đăng trên X rằng XRP đang lan rộng ở châu Á, kèm hai con số: Hàn Quốc giao dịch 75 triệu USD XRP trong 24 giờ, nhiều hơn Ethereum, và doanh nghiệp tại Nhật có thể vay tới 500 triệu yen khi thế chấp XRP. Ba tài khoản @lluciano_btc, @mananbnb và @mjb38 phản hồi bài đăng; @mjb38 tách hai thị trường thành thanh khoản giao dịch ở Hàn Quốc và kênh vay vốn doanh nghiệp ở Nhật.",
          "Với người nắm XRP, điểm mới nằm ở chỗ đồng coin có thêm một đường ra tiền mà không cần bán: XRP đem thế chấp bị khóa trong suốt kỳ hạn vay, khác với trường hợp chỉ chuyển qua một giao dịch thanh toán. Mức 30% là con số thận trọng của bên cho vay trước biến động giá, nên dư địa vay trên mỗi đồng XRP thấp hơn BTC và ETH. Fintertech nói sẽ xem xét hạ mức vay tối thiểu theo nhu cầu khách hàng; số liệu JVCEA quý tới và việc có thêm công ty Nhật nào mở sản phẩm tương tự là hai điểm để theo dõi."
        ]
      }
    ],
    "tags": [
      "XRP",
      "Nhật Bản",
      "Cho vay thế chấp"
    ],
    "coins": [
      "XRP"
    ],
    "author": "market",
    "source": {
      "name": "Fintertech (thông cáo 1/12/2026) · Times Tabloid (16/12/2026)",
      "url": "https://timestabloid.com/xrp-is-taking-over-asia-heres-what-just-happened-in-japan/"
    }
  },
{
    "slug": "fintertech-xrp-tanpo-en-shakkin-saikou-5oku-en-ja",
    "image": "/thumbs/fintertech-xrp-tanpo-en-shakkin-saikou-5oku-en-ja.jpg",
    "locale": "ja",
    "date": "2026-12-16",
    "kind": "news",
    "title": "XRPを担保に円建て融資…Fintertech、法人向けに最大5億円・金利4.0〜6.8%で開始",
    "excerpt": "大和証券グループとクレディセゾンの合弁会社Fintertechが12月1日、XRPを担保にした円建て融資の取り扱いを始めた。法人・個人事業者向けに5,000万円から5億円、実質年率4.0〜6.8%、担保掛目は30%で、BTC・ETHの50%より低い。",
    "summary": [
      "大和証券グループとクレディセゾンが共同出資するFintertechが12月1日、XRPを担保にした円建て融資の提供を始めた。同社の調査では国内の貸金業登録事業者で初となる。",
      "対象は法人と個人事業者で、5,000万円から最大5億円、実質年率4.0〜6.8%。担保掛目はXRPが30%で、BTC・ETHの50%を下回る。",
      "BSCN（@BSCNews）は12月15日のXへの投稿で、韓国で24時間に7,500万ドル相当のXRPが取引されイーサリアムを上回ったことと合わせて紹介した。"
    ],
    "body": [
      {
        "p": [
          "12月1日、大和証券グループ本社が80%、クレディセゾンが20%を出資するFintertech（東京都千代田区）は、暗号資産を担保に円を借りられる「デジタルアセット担保ローン」の担保対象にXRPを加えた。保有するXRPを売らずに円を調達できる。同社が11月30日時点で調べた範囲では、国内の貸金業登録事業者がXRPを担保に円建てで融資するのは初めてだとしている。",
          "XRPを担保とする融資の条件は、対象が法人と個人事業者で、個人向けローンや不動産購入者向けローンは含まない。融資額は5,000万円から最大5億円、実質年率4.0〜6.8%、保証人は不要。契約期間は1年で更新でき、期中の全額返済も可能。返済は元利一括で、延滞損害金は年率15.0%、担保にしたXRPそのもので弁済することもできる。担保掛目は30%で、同事業の法人向けローンでBTCとETHに適用する50%を下回る。BTCとETHの法人向け融資は500万円から最大5億円、実質年率4.0〜8.0%で、こちらは個人向けと不動産購入者向けの商品でも担保に使える。",
          "FintertechはXRPを加えた理由として、XRPが日本国内で保有金額が2番目に多い暗号資産であることを挙げ、日本暗号資産取引業協会（JVCEA）の2026年8月の統計情報を引いている。顧客から担保対象への追加を求める声が多数あったという。担保掛目30%では、5億円を借りるには時価で約16億7,000万円分のXRPを差し入れる計算になり、BTCやETHで同じ金額を借りる場合より約66.7%多い担保が必要になる。"
        ]
      },
      {
        "p": [
          "BSCN（@BSCNews）は12月15日、XにXRPがアジアで広がっていると投稿し、韓国で24時間に7,500万ドル相当のXRPが取引されてイーサリアムを上回ったこと、日本では企業がXRPを担保に最大5億円を借りられることを並べた。投稿には@lluciano_btc、@mananbnb、@mjb38の各アカウントが反応し、@mjb38は韓国を取引の流動性、日本を企業の資金調達の窓口として二つを分けて捉えた。",
          "XRPを持つ人にとっての変化は、売らずに資金を出せる経路が一つ増えたことにある。担保に出したXRPは返済まで拘束され、支払いに一度使われて終わるのとは違う。掛目30%は価格変動に備えた貸し手側の保守的な設定で、1XRPあたりで借りられる額はBTCやETHより小さくなる。同社は顧客の要望を見て最低融資額の引き下げも検討するとしている。次の四半期のJVCEA統計と、同じ商品を出す国内事業者が続くかが次に見る点になる。"
        ]
      }
    ],
    "tags": [
      "XRP",
      "日本",
      "担保融資"
    ],
    "coins": [
      "XRP"
    ],
    "author": "market",
    "source": {
      "name": "Fintertech（2026年12月1日発表）· Times Tabloid（2026年12月16日）",
      "url": "https://timestabloid.com/xrp-is-taking-over-asia-heres-what-just-happened-in-japan/"
    }
  },
{
    "slug": "fintertech-xrp-danbao-riyuan-daikuan-5yi-riyuan-zh-tw",
    "image": "/thumbs/fintertech-xrp-danbao-riyuan-daikuan-5yi-riyuan-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-16",
    "kind": "news",
    "title": "XRP 可作擔保借日圓…Fintertech 開放法人最高 5 億日圓貸款、年利率 4.0–6.8%",
    "excerpt": "大和證券集團與 Credit Saison 合資的 Fintertech 自 12 月 1 日起接受 XRP 作為日圓貸款的擔保品，對象為法人與個人事業主，金額 5,000 萬至 5 億日圓，實質年利率 4.0–6.8%，擔保成數 30%，低於 BTC、ETH 的 50%。",
    "summary": [
      "大和證券集團與 Credit Saison 合資的 Fintertech 於 12 月 1 日起把 XRP 納入日圓貸款的擔保資產；依該公司調查，這是日本註冊貸金業者首例。",
      "對象為法人與個人事業主，金額 5,000 萬至 5 億日圓，實質年利率 4.0–6.8%，不需保證人，擔保成數 30%，低於 BTC、ETH 的 50%。",
      "BSCN（@BSCNews）12 月 15 日在 X 發文，同時提到韓國 24 小時內交易 7,500 萬美元 XRP、超過以太幣。"
    ],
    "body": [
      {
        "p": [
          "12 月 1 日，由大和證券集團總社出資 80%、Credit Saison 出資 20% 的 Fintertech（東京千代田區）在「數位資產擔保貸款」中新增 XRP 為擔保資產，讓持有人不必賣出 XRP 就能借到日圓。依該公司截至 11 月 30 日的自行調查，這是日本註冊貸金業者首次提供以 XRP 為擔保的日圓融資。",
          "XRP 擔保貸款的條件為：對象限法人與個人事業主，不含個人消費貸款與不動產購買者貸款；金額 5,000 萬日圓起、最高 5 億日圓；實質年利率 4.0–6.8%；不需保證人；契約期 1 年、可續約、期中可全額還款；本息一次清償，逾期違約金年率 15.0%，也可以用擔保的 XRP 抵償。擔保成數為 30%，低於同方案法人貸款給 BTC、ETH 的 50%；BTC、ETH 的法人貸款為 500 萬至 5 億日圓、實質年利率 4.0–8.0%，個人與不動產購買者貸款也接受這兩種資產。",
          "Fintertech 說明新增 XRP 的理由是，XRP 是日本國內按市值計算持有量第二大的加密資產，引用日本加密資產交易業協會（JVCEA）2026 年 8 月的統計，並表示許多客戶要求把它加入擔保資產。以 30% 的擔保成數計算，要借滿 5 億日圓，需提供市價約 16.7 億日圓的 XRP，比用 BTC 或 ETH 借同樣金額多出約 66.7%。"
        ]
      },
      {
        "p": [
          "BSCN（@BSCNews）12 月 15 日在 X 發文稱 XRP 正在亞洲擴張，並列出兩項數據：韓國 24 小時內成交 7,500 萬美元的 XRP、超過以太幣；日本企業可用 XRP 作擔保借到最高 5 億日圓。@lluciano_btc、@mananbnb、@mjb38 等帳號在貼文下回應，@mjb38 把韓國視為交易流動性、日本視為企業籌資管道，將兩者分開來看。",
          "對 XRP 持有者而言，變化在於多了一條不賣幣就能取得資金的路。作為擔保的 XRP 在還款前會被鎖住，與只是在支付中經過一次不同。30% 的成數是貸方為價格波動留出的保守設定，每一枚 XRP 能借到的金額因此低於 BTC 與 ETH。Fintertech 表示會視客戶需求檢討調降最低貸款金額；下一季的 JVCEA 統計，以及是否有其他日本業者跟進同類商品，是接下來要看的兩件事。"
        ]
      }
    ],
    "tags": [
      "XRP",
      "日本",
      "擔保貸款"
    ],
    "coins": [
      "XRP"
    ],
    "author": "market",
    "source": {
      "name": "Fintertech（2026 年 12 月 1 日發布）· Times Tabloid（2026 年 12 月 16 日）",
      "url": "https://timestabloid.com/xrp-is-taking-over-asia-heres-what-just-happened-in-japan/"
    }
  },
  // C55 (2026-12-16 23:38 KST) — Tsinghua Kaiyi Zhang · OpenAI Codex ECDLP 논문(Lean 4 검증·The Block/Cointelegraph 16/12) 3개 언어
{
    "slug": "codex-openai-tham-gia-viet-nghien-cuu-tien-bo-ly-thuyet-pha-mat-ma-duong-cong-elliptic-bitcoin",
    "image": "/thumbs/codex-openai-tham-gia-viet-nghien-cuu-tien-bo-ly-thuyet-pha-mat-ma-duong-cong-elliptic-bitcoin.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "Codex của OpenAI tham gia viết nghiên cứu tuyên bố tiến bộ lý thuyết phá mật mã đường cong elliptic của Bitcoin…chưa thực tế với khóa 256-bit",
    "excerpt": "Bài báo ngày 16/12 của nhà nghiên cứu Đại học Thanh Hoa Kaiyi Zhang đề xuất thuật toán cổ điển giải bài toán logarit rời rạc đường cong elliptic (ECDLP), không cần máy lượng tử. Các nhà mật mã học nói chi phí lý thuyết còn cao hơn hàng triệu lần tấn công hiện có.",
    "summary": [
      "Nhà nghiên cứu Kaiyi Zhang của Đại học Thanh Hoa công bố bài báo ngày 16/12 đề xuất thuật toán cổ điển giải bài toán logarit rời rạc đường cong elliptic (ECDLP) mà không cần máy tính lượng tử.",
      "Zhang nói Codex của OpenAI đóng góp đáng kể vào thuật toán và bài viết; đến bản này chưa có phần nào vừa được kiểm tra vừa được con người hiểu.",
      "Matt Corallo gọi đây là \"vết nứt lý thuyết rất đáng kể\", còn Tim Ruffing và Alfred Menezes ước tính phương pháp mới còn kém tấn công hiện có hàng triệu lần và chỉ nhỉnh hơn Pollard rho trên đường cong lớn hơn 20.000 bit."
    ],
    "body": [
      {
        "p": [
          "Ngày 16/12, bài nghiên cứu ghi tên nhà nghiên cứu Kaiyi Zhang của Đại học Thanh Hoa (Trung Quốc) tuyên bố đạt tiến bộ lý thuyết trong việc giải bài toán logarit rời rạc đường cong elliptic (ECDLP), một trong những bài toán làm nên độ an toàn cho chữ ký giao dịch Bitcoin. Cách làm này là thuật toán cổ điển, không cần tới máy tính lượng tử.",
          "Đi từ lý thuyết sang thực tế, thuật toán đó có nghĩa là suy khóa riêng từ khóa công khai của người dùng, đủ để kẻ tấn công chiếm tiền. Nhưng nhà mật mã học kiêm đối tác nghiên cứu của 1kx Wei Dai viết trên X: \"Đây chưa phải một cuộc phá thực tế!\". Ông đặt kết quả cạnh một bài báo công bố ngày 28/10: cả hai đề xuất thuật toán dưới mũ (subexponential), tức công sức tìm khóa riêng tăng chậm hơn khi khóa lớn ra so với tấn công thông thường; bài tháng 10 có điều kiện, còn cách của Zhang cải thiện thêm thời gian chạy lý thuyết.",
          "Zhang cho biết Codex, công cụ lập trình của OpenAI, đóng góp đáng kể vào phần thiết kế thuật toán, lập luận toán học, thí nghiệm và viết bài. Hơn hai tiếng trước đó, ông công bố một bài liên quan chứa chứng minh rằng một thuật toán khác cũng giải được bài toán này trong thời gian dưới mũ. Ông dùng Lean 4, công cụ kiểm tra lỗi logic của chứng minh toán học, để xác minh kết quả; nhưng ước lượng chính xác hơn về thời gian chạy của thuật toán mới chưa được kiểm tra đầy đủ bằng Lean. \"Ở bản này, chưa có phần nào vừa được kiểm tra vừa được con người hiểu\", Zhang viết."
        ]
      },
      {
        "p": [
          "Nhà phát triển Bitcoin Core Matt Corallo gọi nghiên cứu là \"một vết nứt lý thuyết rất đáng kể trong lớp giáp của mật mã đường cong elliptic\", nhưng nói phương pháp này cần nhiều công sức hơn tấn công tốt nhất hiện biết nhắm vào đường cong 256-bit và không phải mối lo trực tiếp với Bitcoin. Ông nói thêm: \"Kiểu giảm độ phức tạp thuật toán này thường là bước đầu tiên của những cuộc tấn công tệ hơn nhiều\", đồng thời cho rằng không có lý do gì để nối bài báo với các điểm yếu mà OpenAI và Anthropic công bố đầu tháng 12.",
          "Nhà mật mã học Tim Ruffing nói ngày 16/12 rằng một số ước tính ban đầu về thời gian chạy chỉ tính một phần phép tính cần thiết, và lưu ý đánh giá sơ bộ của ông dựa một phần vào một mô hình AI. Ông ước tính sau đó rằng cách mới chỉ vượt thuật toán Pollard rho hiện có trên những đường cong lớn hơn 20.000 bit, và nhiều khả năng phải trên 100.000 bit. CEO Helius Mert Mumtaz gọi đây là thuật toán \"thiên hà\" và \"hoàn toàn không thực tế\" vì sẽ cần \"nhiều nguyên tử hơn cả vũ trụ\".",
          "Nhà mật mã học Alfred Menezes ước tính trên LinkedIn rằng chi phí tính toán lý thuyết của phương pháp mới cao hơn hàng triệu lần tấn công tổng quát hiện có nhắm vào Bitcoin, trước khi tính thêm các yếu tố tính toán khác. Công ty vận hành sàn Upbit là Dunamu ước tính ngày 16/12 rằng cần khoảng 279 nghìn tỷ năm để tìm lại một khóa riêng Bitcoin bằng 1 triệu GPU cao cấp của Nvidia chạy đồng thời hết công suất.",
          "Điểm thú vị nằm ở những khóa lớn hơn: tăng kích thước đường cong từ lâu là cách làm cho tấn công đắt lên theo cấp số nhân, nên nếu toán học của Zhang đứng vững, mức an toàn tăng thêm có thể nhỏ hơn mức tưởng. Menezes nói vẫn có chỗ để cải thiện thuật toán, có thể làm nó mạnh hơn với đường cong 256-bit mà Bitcoin đang dùng.",
          "Trong lúc đó, sau khi Ruffing kêu gọi thay đường cong 256-bit secp256k1 ngày 12/12, các nhà phát triển đã xem xét phương án 521-bit P-521; tuần trước một nhóm 10 nhà phát triển công bố đề xuất đưa P-521 đi cùng SHRINCS, lược đồ chữ ký hậu lượng tử dựa trên hàm băm, và SHRINCS được gán số BIP-363 ngày 14/12. Đồng sáng lập Lightning Labs Olaoluwa Osuntokun ngày 15/12 giới thiệu thư viện phần mềm thử nghiệm đưa nhiều chuẩn ví và chữ ký Bitcoin sang phương án 521-bit, còn nhóm 9 nhà phát triển gồm Corallo và Ruffing đặt mục tiêu có bộ đề xuất trước cuối tháng 1/2027. Việc cần theo dõi là bản kiểm tra Lean đầy đủ cho ước lượng thời gian chạy, và liệu các nhà mật mã học có rút ngắn thêm được thuật toán hay không."
        ]
      }
    ],
    "tags": [
      "Bitcoin",
      "ECDLP",
      "Lean 4",
      "mật mã đường cong elliptic"
    ],
    "coins": [
      "BTC"
    ],
    "author": "market",
    "source": {
      "name": "The Block · Cointelegraph (16/12/2026)",
      "url": "https://www.theblock.co/news/ecosystems/2026-12-16-ai-generated-research-claims-new-theoretical-advance-in-breaking-cryptography-used-by-bitcoin-but-method-remains-impractical-455792"
    }
  },
{
    "slug": "openai-codex-bunsho-sanka-bitcoin-daenkyokusen-angou-riron-shinten-256bit-ken-mada-genjitsuteki-de-nai-ja",
    "image": "/thumbs/openai-codex-bunsho-sanka-bitcoin-daenkyokusen-angou-riron-shinten-256bit-ken-mada-genjitsuteki-de-nai-ja.jpg",
    "locale": "ja",
    "date": "2026-12-16",
    "kind": "news",
    "title": "OpenAIのCodexが執筆に参加した論文、ビットコインの楕円曲線暗号に理論的進展を主張…256ビット鍵にはまだ非現実的",
    "excerpt": "清華大学のKaiyi Zhang氏が12月16日付で公表した論文は、量子コンピューターなしで楕円曲線離散対数問題（ECDLP）を解く古典的アルゴリズムを提案した。暗号研究者らは、理論上の計算コストが既存の攻撃より数百万倍高く、ビットコインへの直接の脅威ではないとしている。",
    "summary": [
      "清華大学の研究員Kaiyi Zhang氏が12月16日付の論文で、量子コンピューターを使わずに楕円曲線離散対数問題（ECDLP）を解く古典的アルゴリズムを提案した。",
      "Zhang氏は、OpenAIのコーディングツールCodexがアルゴリズムの設計や論文執筆に大きく貢献したと説明。この版では、検証と人間による理解の両方を満たした部分はないという。",
      "Bitcoin Core開発者のMatt Corallo氏は「楕円曲線暗号の鎧に生じた非常に大きな理論的亀裂」と評価したが、暗号研究者のTim Ruffing氏やAlfred Menezes氏の試算では既存の攻撃より数百万倍非効率で、2万ビット超の曲線でなければPollard rho法も上回らない。"
    ],
    "body": [
      {
        "p": [
          "12月16日付の論文で、中国・清華大学の研究員Kaiyi Zhang氏は、ビットコインの取引署名の安全性を支える数学的問題の一つである楕円曲線離散対数問題（ECDLP）を解く新しい方法を主張した。古典的アルゴリズムで、量子コンピューターは必要としない。",
          "これが現実になれば、公開鍵から秘密鍵を割り出し、攻撃者が資金を使えるようになる。暗号研究者で1kxのリサーチパートナーを務めるWei Dai氏はXで「これはまだ実用的な突破ではない！」と投稿。10月28日に公開された先行論文と比べ、どちらも鍵が大きくなるほど解読の手間の伸びが従来の攻撃より緩やかになる準指数アルゴリズムを提案していると説明し、10月の結果は条件付きだったのに対し、Zhang氏の方法は理論上の実行時間をさらに改善したとしている。",
          "Zhang氏によると、OpenAIのコーディングツールCodexがアルゴリズムの設計、数学的な議論、実験、論文の執筆に大きく寄与した。同氏はその2時間余り前に、別のアルゴリズムでも同じ問題を準指数時間で解けることを示す証明を含む関連論文も公表している。証明の論理的な誤りを検査するLean 4で結果を検証したが、新しいアルゴリズムの実行時間についてより精密な見積もりはLeanで完全には検証されていないという。「この版の時点で、検証と人間による理解の両方を満たした部分はない」とZhang氏は書いた。"
        ]
      },
      {
        "p": [
          "Bitcoin Coreの開発者Matt Corallo氏はこの研究を「楕円曲線暗号の鎧に生じた非常に大きな理論的亀裂」と評した。ただし、提案された方法は256ビット曲線に対する最良の既存攻撃より多くの計算を要し、ビットコインへの直接の懸念ではないと述べている。「この種のアルゴリズムの複雑さの低下は、しばしばはるかに強力な攻撃への第一歩になる」とも語り、12月初旬にOpenAIとAnthropicが公表した弱点と結び付ける理由はないと付け加えた。",
          "暗号研究者のTim Ruffing氏は12月16日、初期の実行時間の見積もりは必要な計算の一部しか数えていないと指摘し、自身の予備的評価はAIモデルに一部頼っていると注意を促した。その後の試算では、新しい方法が既存のPollard rho法を上回るのは2万ビットより大きい楕円曲線、おそらくは10万ビットを大きく超える曲線に限られるとした。HeliusのCEO Mert Mumtaz氏は「銀河」規模のアルゴリズムであり「完全に非現実的」、「宇宙より多くの原子が必要」だと述べた。",
          "暗号研究者Alfred Menezes氏はLinkedInで、新しい方法の理論上の計算コストは他の計算要因を除いても既存の汎用攻撃の数百万倍だと見積もった。取引所Upbitを運営するDunamuは12月16日、Nvidiaの高性能GPU 100万基を同時に最大能力で動かしても、ビットコインの秘密鍵1つを復元するには約279兆年かかるとの試算を示した。",
          "Zhang氏の研究で注目されるのはもっと大きな鍵への影響だ。楕円曲線のサイズを大きくすることは従来、攻撃コストを指数関数的に引き上げる方法だったが、Zhang氏の数学が正しければ、サイズを大きくして得られる安全性の上積みは従来の想定より小さくなる可能性がある。Menezes氏は、アルゴリズムには改善の余地があり、ビットコインが使う256ビット曲線に対してより効果的になるかもしれないと述べている。",
          "ビットコインは256ビットの曲線secp256k1を使っており、Ruffing氏は12月12日に置き換えを求め、開発者は521ビットの代替案P-521を検討している。先週、10人のビットコイン開発者がP-521と、楕円曲線ではなく暗号学的ハッシュに依拠する耐量子署名方式SHRINCSを組み合わせる提案を公表し、SHRINCSには12月14日にBIP-363が割り当てられた。Lightning Labsの共同創業者Olaoluwa Osuntokun氏は12月15日、広く使われるビットコインのウォレットや署名規格を521ビット案に適応させる実験的なソフトウェアライブラリを公開した。Corallo氏とRuffing氏を含む9人のビットコイン開発者は今月初旬、楕円曲線暗号だけに依存せずに取引できる提案を2027年1月末までにまとめる目標を示している。今後は、実行時間の見積もりについてのLeanによる完全な検証と、暗号研究者がアルゴリズムをさらに短縮できるかが焦点となる。"
        ]
      }
    ],
    "tags": [
      "ビットコイン",
      "ECDLP",
      "Codex",
      "楕円曲線暗号"
    ],
    "coins": [
      "BTC"
    ],
    "author": "market",
    "source": {
      "name": "The Block · Cointelegraph (2026-12-16)",
      "url": "https://www.theblock.co/news/ecosystems/2026-12-16-ai-generated-research-claims-new-theoretical-advance-in-breaking-cryptography-used-by-bitcoin-but-method-remains-impractical-455792"
    }
  },
{
    "slug": "codex-openai-canyu-zhuanxie-lunwen-bitcoin-tuoyuan-quxian-mima-lilun-tupo-256wei-jinyao-reng-buqieshiji-zh-tw",
    "image": "/thumbs/codex-openai-canyu-zhuanxie-lunwen-bitcoin-tuoyuan-quxian-mima-lilun-tupo-256wei-jinyao-reng-buqieshiji-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-16",
    "kind": "news",
    "title": "OpenAI Codex 參與撰寫的論文宣稱比特幣橢圓曲線密碼學理論突破…對 256 位元金鑰仍不切實際",
    "excerpt": "中國清華大學研究員 Kaiyi Zhang 12 月 16 日發表的論文，提出不靠量子電腦、以古典演算法解橢圓曲線離散對數問題（ECDLP）的方法。密碼學家指出，其理論成本仍比現有攻擊高出數百萬倍，對比特幣不是直接威脅。",
    "summary": [
      "清華大學研究員 Kaiyi Zhang 在 12 月 16 日發表的論文中，提出以古典演算法解橢圓曲線離散對數問題（ECDLP）的方法，不需量子電腦。",
      "Zhang 表示 OpenAI 的程式工具 Codex 對演算法設計與論文撰寫貢獻很大；此版本中尚無任何部分同時經過檢查並被人類理解。",
      "Bitcoin Core 開發者 Matt Corallo 稱其為「橢圓曲線密碼學盔甲上非常重大的理論裂縫」，但密碼學家 Tim Ruffing 與 Alfred Menezes 估計其成本仍比現有攻擊高數百萬倍，且只在超過 20,000 位元的曲線才勝過 Pollard rho。"
    ],
    "body": [
      {
        "p": [
          "12 月 16 日發表的論文中，中國清華大學研究員 Kaiyi Zhang 宣稱在解橢圓曲線離散對數問題（ECDLP）上取得理論進展，這是保護比特幣交易簽章安全的數學問題之一。這是一種古典演算法，不需要量子電腦。",
          "若這項結果成真，意味著可以從公開金鑰推回私鑰，讓攻擊者動用他人的資金。密碼學家、1kx 研究合夥人 Wei Dai 在 X 寫道：「這還不是實際的突破！」他把這篇結果與 10 月 28 日公開的先前論文相比：兩者都提出準指數（subexponential）演算法，也就是金鑰越大，推回私鑰所需工作量的成長比傳統攻擊更慢；10 月的結果是有條件的，而 Zhang 的方法進一步改善了理論執行時間。",
          "Zhang 表示，OpenAI 的程式工具 Codex 對演算法的設計、數學論證、實驗與論文撰寫都有重大貢獻。就在兩個多小時前，他也發表了一篇相關論文，證明另一種演算法同樣能在準指數時間內解出這個問題。他使用檢查數學證明邏輯錯誤的 Lean 4 驗證結果；不過新演算法執行時間更精確的估計，尚未在 Lean 中完成完整驗證。「就這個版本而言，沒有任何部分同時經過檢查並被人類理解，」Zhang 寫道。"
        ]
      },
      {
        "p": [
          "Bitcoin Core 開發者 Matt Corallo 稱這項研究是「橢圓曲線密碼學盔甲上非常重大的理論裂縫」，但他表示此方法所需的計算量仍高於目前針對 256 位元曲線的最佳攻擊，並非比特幣的直接威脅。「這種演算法複雜度的降低，往往是大得多攻擊的第一步，」他說；他也認為沒有理由把此事與 OpenAI 和 Anthropic 月初公布的弱點連在一起。",
          "密碼學家 Tim Ruffing 12 月 16 日指出，部分最初的執行時間估計只算到了所需計算的一部分，並提醒他的初步評估有一部分依賴 AI 模型。他之後估計，新方法只會在大於 20,000 位元的橢圓曲線上勝過現有的 Pollard rho 演算法，而且很可能要遠超過 100,000 位元。Helius 執行長 Mert Mumtaz 稱這是一個「銀河級」的演算法，「完全不切實際」，因為將需要「比宇宙還多的原子」。",
          "密碼學家 Alfred Menezes 在 LinkedIn 估計，即使不計其他計算因素，新方法的理論計算成本仍比現有對比特幣的通用攻擊高出數百萬倍；Upbit 營運商 Dunamu 12 月 16 日估計，同時全力運轉 100 萬顆 Nvidia 高階 GPU，要復原一個比特幣私鑰約需 279 兆年。",
          "Zhang 的研究有意思的地方在於更大的金鑰：長久以來，加大橢圓曲線是把攻擊成本指數級拉高的方法，若 Zhang 的數學成立，增大金鑰帶來的安全增益可能比原本以為的小。Menezes 表示演算法仍有改進空間，或許能對比特幣使用的 256 位元曲線更有效。",
          "比特幣目前使用 256 位元的 secp256k1 曲線，Ruffing 在 12 月 12 日呼籲開發者更換，開發者正評估 521 位元的替代方案 P-521；上週 10 位比特幣開發者發表提案，把 P-521 與依賴雜湊而非橢圓曲線的後量子簽章方案 SHRINCS 並用，SHRINCS 於 12 月 14 日獲配 BIP-363 編號。Lightning Labs 共同創辦人 Olaoluwa Osuntokun 12 月 15 日公開一套實驗性軟體函式庫，把多項常用的比特幣錢包與簽章標準改接到 521 位元方案。包括 Corallo 與 Ruffing 在內的 9 位比特幣開發者本月稍早表示，目標在 2027 年 1 月底前草擬一套提案，讓使用者不必只依賴橢圓曲線密碼學也能交易。接下來要看的是 Lean 對執行時間估計的完整驗證，以及密碼學家能否再把演算法縮短。"
        ]
      }
    ],
    "tags": [
      "比特幣",
      "ECDLP",
      "Codex",
      "橢圓曲線密碼學"
    ],
    "coins": [
      "BTC"
    ],
    "author": "market",
    "source": {
      "name": "The Block · Cointelegraph (2026-12-16)",
      "url": "https://www.theblock.co/news/ecosystems/2026-12-16-ai-generated-research-claims-new-theoretical-advance-in-breaking-cryptography-used-by-bitcoin-but-method-remains-impractical-455792"
    }
  },
  {
    "slug": "bnb-standard-giu-515544-bnb-them-tai-san-dam-bao-khi-gia-giam",
    "image": "/thumbs/bnb-standard-giu-515544-bnb-them-tai-san-dam-bao-khi-gia-giam.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "BNB Standard giữ hơn 515.000 BNB, phải nộp thêm 32.300 BNB thế chấp khi giá giảm",
    "excerpt": "Lượng BNB của công ty niêm yết trên Nasdaq không đổi so với quý trước, nhưng giá đi xuống buộc họ bổ sung tài sản đảm bảo cho khoản vay 20 triệu USD.",
    "summary": ["Cuối tháng 10, BNB Standard nắm 515.544 BNB, không đổi so với quý trước.", "Công ty đã thế chấp 44.198 BNB, rồi nộp thêm 32.300 BNB khi giá trị tài sản đảm bảo xuống dưới mức cam kết.", "Tính đến 14/12, tài sản thế chấp là 76.498 BNB cho dư nợ 20 triệu USD; HĐQT đã duyệt staking tối đa 375.000 BNB."],
    "body": [
      {
        "p": [
          "BNB Standard, công ty niêm yết trên Nasdaq, vừa công bố báo cáo kết quả kinh doanh ngày 15/12. Theo đó, tính đến cuối tháng 10, công ty nắm giữ 515.544 BNB, đúng bằng con số của quý trước.",
          "Điểm đáng để mắt là khoản vay. Trong quý, BNB Standard đã đem 44.198 BNB làm tài sản thế chấp cho khoản vay. Sau đó giá BNB liên tục đi xuống, khiến giá trị tài sản đảm bảo thấp hơn mức đã cam kết, và công ty phải nộp thêm 32.300 BNB. Tính đến ngày 14/12, tổng tài sản thế chấp là 76.498 BNB, trong khi dư nợ vay là 20 triệu USD.",
          "Song song, công ty đang chuẩn bị cho BNB \"làm việc\". Tháng trước, hội đồng quản trị BNB Standard đã phê duyệt staking tối đa 375.000 BNB. Trước khi bắt đầu, công ty được cho là đang làm việc với đối tác bên ngoài để vận hành node xác thực riêng."
        ]
      }
    ],
    "tags": ["BNB", "BNB Standard", "Nasdaq", "Staking"],
    "coins": ["BNB"],
    "author": "market",
    "source": { "name": "블루밍비트", "url": "https://bloomingbit.io/feed/news/126711" }
  },
  {
    "slug": "bitcoin-giam-22-6-mot-tuan-nhung-nha-dau-tu-ca-nhan-mua-nhieu-nhat-3-thang",
    "image": "/thumbs/bitcoin-giam-22-6-mot-tuan-nhung-nha-dau-tu-ca-nhan-mua-nhieu-nhat-3-thang.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "Bitcoin rơi 22,6% trong một tuần, nhà đầu tư cá nhân trên Paybis lại mua nhiều nhất 3 tháng",
    "excerpt": "Dữ liệu từ sàn Paybis cho thấy số lệnh mua tăng 13,5% so với bình thường và khách mua lần đầu tăng gần 20%, trong khi quỹ ETF Bitcoin ở Mỹ bị rút 1,8 tỷ USD cùng tuần.",
    "summary": ["Tuần 30/11–6/12, số lệnh mua trên Paybis cao hơn 13,5% so với trung bình 11 tuần trước, mức cao nhất từ tháng 9.", "BTC giảm 22,6% (từ 60.013 xuống 46.429 USD) nhưng số lệnh mua BTC tăng 16,9% so với tuần trước; khách mua lần đầu tăng 19,7%.", "Cùng tuần, các ETF Bitcoin spot tại Mỹ mất 1,8 tỷ USD vốn ròng, mức rút theo tuần lớn thứ hai từ trước tới nay."],
    "body": [
      {
        "p": [
          "Bitcoin lao dốc, nhưng khách hàng cá nhân trên sàn Paybis lại mua nhiều hơn. Theo dữ liệu giao dịch nội bộ mà sàn Paybis công bố ngày 16/12, trong tuần từ 30/11 đến 6/12, số lệnh mua tài sản số trên sàn cao hơn 13,5% so với mức trung bình của cùng thứ trong tuần ở 11 tuần trước đó. Đây là tuần mua sôi động nhất trong toàn bộ dữ liệu từ tháng 9 đến tháng 12, vượt kỷ lục cũ (tuần 26/10–1/11) 6,1%.",
          "Paybis chọn so với mức trung bình 11 tuần (7/9–22/11) thay vì tuần liền trước, vì tuần đó rơi vào kỳ nghỉ Lễ Tạ ơn nên giao dịch thấp. Nếu so với tuần trước, số lệnh mua tăng 14,57%.",
          "Giá và sức mua đi ngược chiều rõ rệt. Trong tuần đó, Bitcoin giảm 22,6%, từ 60.013 USD xuống 46.429 USD, nhưng số lệnh mua BTC trên Paybis lại tăng 16,9% so với tuần trước. Ethereum giảm 13,5% nhưng lệnh mua tăng 19,9%; Solana giảm 14,3%, lệnh mua tăng 11,1%; BNB giảm 17,4%, lệnh mua tăng 16,8%. Riêng XRP giảm 18,1% nhưng lệnh mua chỉ nhích 0,6%.",
          "Ngay cả những ngày giá rơi mạnh nhất (3–5/12), sức mua vẫn trên mức bình thường. Từ 30/11 đến 10/12, số lệnh mua vượt mức trung bình theo thứ suốt 11 ngày liên tiếp, kể cả ngày 4/12 khi đà giảm rõ nhất. Khách hàng mua lần đầu tăng 19,7% so với tuần trước, và 13 trên 15 thị trường chính được phân tích có sức mua cao hơn bình thường; Đan Mạch (+85,3%) và Phần Lan (+81,5%) dẫn đầu, Mỹ cao hơn mức thường 7,4%.",
          "Dòng tiền tổ chức thì đi hướng khác: cùng tuần, nhà đầu tư đã rút ròng 1,8 tỷ USD khỏi các ETF Bitcoin spot tại Mỹ, mức rút theo tuần lớn thứ hai từ trước tới nay. \"Mua đều đặn và bắt đáy là hai hành vi khác nhau. Dữ liệu cho thấy đây là mua đều đặn\", Paul Afshar, giám đốc marketing của Paybis, nói, đồng thời thừa nhận sàn không xác định được số tiền thực tế người dùng bỏ ra hay mục đích mua."
        ]
      }
    ],
    "tags": ["Bitcoin", "Nhà đầu tư cá nhân", "Paybis", "ETF"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블록미디어", "url": "https://www.blockmedia.co.kr/archives/1179783" }
  },
  // C54 (2026-12-16 21:39 KST) — Grayscale Research 양자 준비도 비교 차트(NEAR·Algorand·Sui·Stellar·Bittensor 라이브 / XRPL·ETH·TRON·SOL 2027 목표 / BTC 제안 단계, Times Tabloid 12:00 UTC) 3개 언어
  {
    "slug": "grayscale-bang-xep-hang-san-sang-luong-tu-xrp-ledger-2027-bitcoin-de-xuat",
    "image": "/thumbs/grayscale-bang-xep-hang-san-sang-luong-tu-xrp-ledger-2027-bitcoin-de-xuat.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "Grayscale: 5 mạng đã có ví kháng lượng tử, XRP Ledger nhắm 2027 còn Bitcoin vẫn ở bước đề xuất",
    "excerpt": "Bảng so sánh ngày 14/12 của Grayscale Research chia các mạng blockchain theo hai mục bảo vệ ví và bảo vệ trình xác thực. Stellar đã có chữ ký kháng lượng tử cho tài khoản hợp đồng thông minh, XRP Ledger đang thử nghiệm với mục tiêu 2027.",
    "summary": [
      "Grayscale Research công bố ngày 14/12 bảng so sánh các mạng blockchain lớn đã chuẩn bị tới đâu cho máy tính lượng tử, xét riêng bảo vệ ví và bảo vệ trình xác thực.",
      "NEAR, Algorand, Sui, Stellar và Bittensor đã có hỗ trợ ví kháng lượng tử đang chạy; Ethereum, TRON, Solana và XRP Ledger đặt mục tiêu trong 2027; Bitcoin, Cardano, BNB Chain và Avalanche còn ở bước đề xuất.",
      "Ripple từng nhắm mục tiêu sẵn sàng lượng tử hoàn toàn vào 2028, nhưng đầu tháng 12 CEO Brad Garlinghouse nói 2028 là quá muộn và đưa bảo vệ lượng tử thành ưu tiên hàng đầu cho 2027."
    ],
    "body": [
      {
        "p": [
          "Ngày 14/12, Grayscale Research công bố một bảng đánh giá xem các mạng blockchain lớn đã chuẩn bị tới đâu cho máy tính lượng tử, tách riêng phần bảo vệ ví và phần bảo vệ trình xác thực (validator). Bảng chia các mạng thành ba nhóm: đã chạy, đang thử nghiệm với mốc thời gian cụ thể, và còn ở bước đề xuất.",
          "Nhóm đã chạy gồm năm mạng. NEAR mở tài khoản kháng lượng tử dạng tự chọn (opt-in) từ tháng 7/2026, Algorand tiếp theo vào tháng 8, Sui có hỗ trợ trong tháng 12, còn Bittensor cũng ở dạng tự chọn. Stellar được ghi nhận với chữ ký kháng lượng tử dành cho tài khoản hợp đồng thông minh. Ngày 14/12, tài khoản X của Cointelegraph đăng bảng này và nêu rằng năm blockchain đã có hỗ trợ ví kháng lượng tử trong khi Bitcoin dừng ở bước đề xuất.",
          "Ở nhóm thử nghiệm, Ethereum đang chạy thử nâng cấp ví và trình xác thực với mục tiêu cuối 2027. TRON đặt mốc quý I/2027, Solana nhắm tháng 3/2027 cho phần ví. Cardano, BNB Chain và Avalanche mới có đề xuất đang được xem xét.",
          "Với Bitcoin, phần bảo vệ ví vẫn nằm ở bước đề xuất: các nhà phát triển chia sẻ bản thiết kế nháp trong tháng 12 và dự kiến công bố thêm đề xuất vào tháng 1/2027. Cơ chế đào proof-of-work của Bitcoin không dựa trên chữ ký số, nên phần phải chuẩn bị cho máy tính lượng tử chủ yếu là ví của người dùng.",
          "XRP Ledger đang thử nghiệm cả bảo vệ ví và bảo vệ trình xác thực, hai phần đều hướng tới 2027. Lộ trình của Ripple gồm thử chữ ký số mới, nâng cấp trình xác thực và ký kết hợp (hybrid signing); công ty cũng làm việc với Project Eleven, đơn vị chuyên về an toàn lượng tử, để tìm cách bảo vệ tài khoản trên XRPL. Một tính năng đã có giúp việc chuyển đổi bớt trở ngại là xoay khóa gốc của ledger: người giữ tài khoản thay được khóa mật mã mà không phải đổi địa chỉ ví.",
          "Tháng 4, Ripple đặt mục tiêu sẵn sàng lượng tử hoàn toàn vào 2028. Đến đầu tháng 12, sau khuyến cáo ngày 2/12 của NSA, cơ quan an ninh Hoa Kỳ, về việc đẩy nhanh chuyển hệ mật mã sang loại chống được máy tính lượng tử, CEO Brad Garlinghouse nói 2028 không còn đủ sớm và đưa bảo vệ lượng tử thành ưu tiên hàng đầu cho 2027. Khuyến cáo đó đi cùng một đợt bán tháo, khi Bitcoin mất hơn 14% và XRP xuống dưới 0,85 USD. Việc cần theo dõi là các thử nghiệm của XRP Ledger có lên mainnet trong 2027 hay không, và nhóm năm mạng đã chạy có thêm mạng nào."
        ]
      }
    ],
    "tags": [
      "Grayscale",
      "XRP Ledger",
      "Bitcoin",
      "mật mã hậu lượng tử"
    ],
    "coins": [
      "XRP",
      "BTC",
      "XLM"
    ],
    "author": "market",
    "source": {
      "name": "Times Tabloid (16/12/2026)",
      "url": "https://timestabloid.com/grayscale-reveals-xrp-bitcoin-and-other-chains-quantum-readiness/"
    }
  },
  {
    "slug": "grayscale-ryoushi-taisaku-hikaku-chart-xrp-ledger-2027-bitcoin-teian-ja",
    "image": "/thumbs/grayscale-ryoushi-taisaku-hikaku-chart-xrp-ledger-2027-bitcoin-teian-ja.jpg",
    "locale": "ja",
    "date": "2026-12-16",
    "kind": "news",
    "title": "グレースケール、量子耐性の比較チャート公開…5チェーンはウォレット稼働済み、XRP Ledgerは2027年目標、ビットコインは提案段階",
    "excerpt": "グレースケール・リサーチが12月14日に公表したチャートは、主要ブロックチェーンの量子コンピューターへの備えをウォレット保護とバリデータ保護に分けて比較した。ステラはスマートコントラクト口座向けの量子耐性署名に対応し、XRP Ledgerは2027年を目標に試験中。",
    "summary": [
      "グレースケール・リサーチは12月14日、主要ブロックチェーンの量子コンピューターへの備えを、ウォレット保護とバリデータ保護に分けて比較したチャートを公表した。",
      "NEAR、アルゴランド、スイ、ステラ、ビットテンサーは量子耐性ウォレットのサポートが稼働中。イーサリアム、TRON、ソラナ、XRP Ledgerは2027年内の目標を掲げ、ビットコイン、カルダノ、BNBチェーン、アバランチは提案段階にある。",
      "リップルは2028年の完全対応を目標としていたが、12月初旬にブラッド・ガーリングハウスCEOが2028年では遅すぎると述べ、量子対策を2027年の最優先課題に置いた。"
    ],
    "body": [
      {
        "p": [
          "グレースケール・リサーチは12月14日、主要ブロックチェーンが量子コンピューターにどこまで備えているかを比べたチャートを公表した。ウォレットの保護とバリデータの保護を分けて評価し、すでに稼働しているネットワーク、時期を決めて試験中のネットワーク、提案段階にとどまるネットワークの三つに分けている。",
          "稼働済みは5チェーン。NEARは2026年7月にオプトイン方式の量子耐性アカウントを導入し、8月にアルゴランド、12月にスイが続いた。ビットテンサーもオプトインで提供し、ステラはスマートコントラクト口座向けの量子耐性署名に対応する。コインテレグラフのXアカウントは12月14日、このチャートを画像付きで投稿し、5チェーンが量子耐性ウォレットを稼働させる一方でビットコインは提案段階にとどまると伝えた。",
          "試験中のグループでは、イーサリアムが2027年末を目標にウォレットとバリデータのアップグレードを試している。TRONは2027年第1四半期、ソラナは2027年3月のウォレット対応を目標に置く。カルダノ、BNBチェーン、アバランチは提案の検討段階にある。",
          "ビットコインのウォレット保護は提案段階だ。開発陣は12月に設計草案を共有し、2027年1月に追加の提案を公表する予定という。ビットコインのプルーフ・オブ・ワークによる採掘はデジタル署名に依存しないため、量子コンピューターへの備えが要るのは主に利用者のウォレットになる。",
          "XRP Ledgerはウォレットとバリデータの両方で量子耐性の保護を試験しており、いずれも2027年を目標とする。リップルのロードマップには新しいデジタル署名の試験、バリデータの更新、ハイブリッド署名が含まれる。同社は量子セキュリティ企業のプロジェクト・イレブンとも協力し、XRPLのアカウントを守る方法を探っている。移行を後押しする既存機能がレジャー標準の鍵ローテーションで、アカウント保有者はウォレットアドレスを変えずに暗号鍵を差し替えられる。",
          "リップルは4月の時点で2028年までの完全な量子対応を目標にしていた。だが12月初旬、米国家安全保障局（NSA）が12月2日に量子耐性暗号への移行を加速するよう求めた勧告を受けて、ガーリングハウスCEOは2028年では早くないとし、量子保護を2027年の最優先課題に据えた。この勧告は市場の急落と重なり、ビットコインは14%超下落し、XRPは0.85ドルを割り込んだ。今後はXRP Ledgerの試験が2027年中にメインネットへ移るか、稼働済みの5チェーンにどれだけ追加されるかが焦点になる。"
        ]
      }
    ],
    "tags": [
      "グレースケール",
      "XRP Ledger",
      "ビットコイン",
      "耐量子暗号"
    ],
    "coins": [
      "XRP",
      "BTC",
      "XLM"
    ],
    "author": "market",
    "source": {
      "name": "Times Tabloid (2026-12-16)",
      "url": "https://timestabloid.com/grayscale-reveals-xrp-bitcoin-and-other-chains-quantum-readiness/"
    }
  },
  {
    "slug": "grayscale-kangliangzi-zhunbeidu-tubiao-xrp-ledger-2027-bitcoin-tian-zh-tw",
    "image": "/thumbs/grayscale-kangliangzi-zhunbeidu-tubiao-xrp-ledger-2027-bitcoin-tian-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-16",
    "kind": "news",
    "title": "Grayscale 公布抗量子準備度圖表…5 條鏈錢包已上線，XRP Ledger 瞄準 2027 年、比特幣仍在提案階段",
    "excerpt": "Grayscale Research 12 月 14 日公布的圖表，把主要區塊鏈對量子電腦的準備度分成錢包保護與驗證者保護兩部分比較。Stellar 已為智慧合約帳戶提供抗量子簽章，XRP Ledger 正測試並以 2027 年為目標。",
    "summary": [
      "Grayscale Research 12 月 14 日公布圖表，比較主要區塊鏈對量子電腦的準備程度，分為錢包保護與驗證者保護兩項。",
      "NEAR、Algorand、Sui、Stellar 與 Bittensor 的抗量子錢包支援已上線；以太坊、TRON、Solana 與 XRP Ledger 以 2027 年為目標；比特幣、Cardano、BNB Chain、Avalanche 仍在提案階段。",
      "Ripple 原本把完全抗量子準備訂在 2028 年，12 月初執行長 Brad Garlinghouse 表示 2028 年不夠早，把量子保護列為 2027 年最優先事項。"
    ],
    "body": [
      {
        "p": [
          "Grayscale Research 12 月 14 日公布一張比較圖表，評估主要區塊鏈面對量子電腦的準備程度，把錢包保護與驗證者（validator）保護分開來看。圖表將各網路分成三類：已經上線、訂出時間表正在測試，以及仍在提案階段。",
          "已上線的有五條鏈。NEAR 在 2026 年 7 月推出可選擇加入（opt-in）的抗量子帳戶，Algorand 於 8 月跟進，Sui 在 12 月上線，Bittensor 同樣採選擇加入。Stellar 則是為智慧合約帳戶提供抗量子簽章。Cointelegraph 的 X 帳號 12 月 14 日貼出這張圖表，並提到已有五條區塊鏈上線抗量子錢包支援，比特幣仍停留在提案階段。",
          "測試中的網路由以太坊帶頭，目標在 2027 年底完成錢包與驗證者升級。TRON 訂在 2027 年第一季，Solana 的錢包支援目標是 2027 年 3 月。Cardano、BNB Chain 與 Avalanche 的提案仍在評估中。",
          "比特幣的錢包保護還在提案階段。開發者在 12 月分享了設計草案，並計畫在 2027 年 1 月再公布進一步提案。比特幣的工作量證明挖礦不依賴數位簽章，因此抗量子準備主要落在使用者錢包。",
          "XRP Ledger 正在測試錢包與驗證者兩邊的抗量子保護，兩者都以 2027 年為目標。Ripple 的路線圖包括測試新的數位簽章、驗證者升級與混合簽章，公司也和量子安全業者 Project Eleven 合作，尋找保護 XRPL 帳戶的方式。帳本原生的金鑰輪替功能可支援轉換，帳戶持有人能在不更改錢包地址的情況下更換密碼金鑰。",
          "Ripple 在 4 月時把完全抗量子準備的目標設在 2028 年。到了 12 月初，在美國國家安全局（NSA）12 月 2 日建議加速轉向抗量子密碼之後，Garlinghouse 表示 2028 年已經不夠早，把量子保護列為 2027 年最優先事項。這項建議公布時市場同步重挫，比特幣跌逾 14%，XRP 跌破 0.85 美元。接下來要看的是 XRP Ledger 的測試是否在 2027 年內進入主網，以及已上線的五條鏈會不會再增加。"
        ]
      }
    ],
    "tags": [
      "Grayscale",
      "XRP Ledger",
      "比特幣",
      "抗量子密碼"
    ],
    "coins": [
      "XRP",
      "BTC",
      "XLM"
    ],
    "author": "market",
    "source": {
      "name": "Times Tabloid (2026-12-16)",
      "url": "https://timestabloid.com/grayscale-reveals-xrp-bitcoin-and-other-chains-quantum-readiness/"
    }
  },
  // C53 (2026-12-16 19:36 KST) — Franklin Templeton, 스테이블코인 준비금 MMF SEC 등록(XRPL·Stellar·Ethereum, Times Tabloid 09:00 UTC) 3개 언어
  {
    "slug": "franklin-templeton-lap-quy-du-tru-stablecoin-xrp-ledger-stellar",
    "image": "/thumbs/franklin-templeton-lap-quy-du-tru-stablecoin-xrp-ledger-stellar.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "Franklin Templeton lập quỹ dự trữ stablecoin trên blockchain… XRP Ledger tối thiểu 500 USD, Stellar là mạng chính",
    "excerpt": "Công ty quản lý 1,6 nghìn tỷ USD nộp hồ sơ lên SEC ngày 14/12 cho quỹ Franklin OnChain Stablecoin Reserves Money Market Fund. Quỹ đầu tư vào trái phiếu kho bạc ngắn hạn và repo qua đêm, không nắm giữ XRP.",
    "summary": [
      "Franklin Templeton, công ty quản lý khoảng 1,6 nghìn tỷ USD tài sản, đã nộp hồ sơ đăng ký với SEC ngày 14/12 cho quỹ Franklin OnChain Stablecoin Reserves Money Market Fund.",
      "Quỹ đầu tư vào trái phiếu kho bạc Mỹ ngắn hạn, hợp đồng mua lại qua đêm có tài sản bảo đảm là trái phiếu kho bạc và tiền mặt, hướng tới giá trị 1 USD ổn định và được thiết kế để nắm giữ tài sản làm dự trữ cho stablecoin thanh toán.",
      "Stellar là mạng chính; XRP Ledger và Ethereum mở cho một số tài khoản theo yêu cầu. Mức đầu tư tối thiểu ban đầu là 20 USD trên Stellar, 500 USD trên XRP Ledger và 5 triệu USD trên Ethereum."
    ],
    "body": [
      {
        "p": [
          "Franklin Templeton, công ty quản lý khoảng 1,6 nghìn tỷ USD tài sản, vừa nộp lên Ủy ban Chứng khoán và Giao dịch Mỹ (SEC) hồ sơ đăng ký một quỹ thị trường tiền tệ trên blockchain mang tên Franklin OnChain Stablecoin Reserves Money Market Fund. Hồ sơ được nộp ngày 14/12, với Stellar, Ethereum và XRP Ledger là các mạng được hỗ trợ.",
          "Theo bản cáo bạch, quỹ được thiết kế để nắm giữ tài sản làm dự trữ bảo chứng cho các stablecoin thanh toán. Danh mục gồm trái phiếu kho bạc Mỹ ngắn hạn, hợp đồng mua lại (repo) qua đêm có tài sản bảo đảm là trái phiếu kho bạc và tiền mặt. Mục tiêu là giữ giá trị cổ phần ổn định ở mức 1 USD đồng thời tạo thu nhập.",
          "Ngày 15/12, tài khoản X @BankXRP đăng hình ảnh hồ sơ mới nhất và nêu các chi tiết đáng chú ý: XRP Ledger là mạng được nêu tên với mức đầu tư tối thiểu 500 USD, Stellar là mạng chính với mức tối thiểu 20 USD, còn Ethereum cần 5 triệu USD. Bài đăng cũng cho biết quỹ không nắm giữ XRP và giới hạn ở khách hàng tổ chức. Bản cáo bạch viết Ethereum và XRP Ledger sẽ được mở cho một số tài khoản khi có yêu cầu và tùy điều kiện, trong khi Stellar đóng vai trò mạng blockchain chính.",
          "Các mức tối thiểu này có thể thay đổi, vì cáo bạch cho phép Franklin Templeton điều chỉnh mức đầu tư tối thiểu. Với XRP, quỹ không dùng XRP làm tài sản đầu tư, nhưng nhà đầu tư dùng ví tự quản được chấp thuận phải giữ đủ XRP để trả phí giao dịch trên mạng. Việc thêm XRP Ledger vào danh sách mạng của một quỹ lớn có thể tạo thêm hoạt động trên XRPL khi các tổ chức tìm hiểu sản phẩm quỹ thị trường tiền tệ đã token hóa.",
          "Hồ sơ hiện vẫn là tài liệu đăng ký trước khi có hiệu lực; dự kiến có hiệu lực 75 ngày sau ngày nộp, tùy quy trình xét duyệt của SEC. Với XRP Ledger và Stellar, điều cần theo dõi là quỹ có được chấp thuận hay không, quy mô huy động bao nhiêu và bao nhiêu tổ chức chọn từng mạng để nắm giữ phần dự trữ stablecoin."
        ]
      }
    ],
    "tags": [
      "Franklin Templeton",
      "XRP Ledger",
      "Stellar",
      "Stablecoin"
    ],
    "coins": [
      "XRP",
      "XLM"
    ],
    "author": "market",
    "source": {
      "name": "Times Tabloid (16/12/2026)",
      "url": "https://timestabloid.com/franklin-templeton-has-fresh-news-for-xrp-army/"
    }
  },
  {
    "slug": "franklin-templeton-stablecoin-junbi-mmf-sec-todoke-xrp-ledger-stellar-ja",
    "image": "/thumbs/franklin-templeton-stablecoin-junbi-mmf-sec-todoke-xrp-ledger-stellar-ja.jpg",
    "locale": "ja",
    "date": "2026-12-16",
    "kind": "news",
    "title": "フランクリン・テンプルトン、ステーブルコイン準備金向けMMFをSECに登録申請…XRP Ledgerとステラが対応ネットワークに",
    "excerpt": "運用資産1.6兆ドル規模のフランクリン・テンプルトンが12月14日、ステーブルコインの準備金を想定したオンチェーン型マネーマーケットファンドの登録文書をSECに提出した。ステラが主軸で、XRP Ledgerとイーサリアムは条件を満たす一部口座向け。最低投資額はステラ20ドル、XRP Ledger 500ドル、イーサリアム500万ドル。",
    "summary": [
      "運用資産約1.6兆ドルのフランクリン・テンプルトンが12月14日、SECに「Franklin OnChain Stablecoin Reserves Money Market Fund」の登録文書を提出した。",
      "同ファンドは短期米国債、米国債担保のオーバーナイト・レポ、現金に投資し、1ドルの安定した価格と収益の両立を目指す。決済用ステーブルコインの準備金となる資産の保有を想定する。",
      "ステラが主なブロックチェーンで、XRP Ledgerとイーサリアムは要請に応じて一部の口座に提供される。最低投資額はステラ20ドル、XRP Ledger 500ドル、イーサリアム500万ドルで、変更される可能性がある。"
    ],
    "body": [
      {
        "p": [
          "運用資産約1.6兆ドルを預かるフランクリン・テンプルトンが、ステーブルコインの準備金を想定したオンチェーン型マネーマーケットファンドの登録文書を米証券取引委員会（SEC）に提出した。ファンド名は「Franklin OnChain Stablecoin Reserves Money Market Fund」で、提出日は12月14日。対応ネットワークにはステラ、イーサリアム、XRP Ledgerが挙がっている。",
          "目論見書によると、ファンドは決済用ステーブルコインの裏付けとなる準備金を保有するための設計で、短期の米国債、米国債を担保とするオーバーナイト・レポ取引、現金に投資する。1口あたり1ドルの価格を安定して維持しつつ、収益を生むことを目指す。",
          "暗号資産の投稿者BankXRP（@BankXRP）は12月15日、Xに登録文書の画像を投稿し、XRP Ledgerが名指しされたネットワークの一つだと指摘した。同氏によると、最低投資額はステラが20ドル、XRP Ledgerが500ドル、イーサリアムが500万ドル。ファンドはXRPを保有せず、機関投資家向けに限られるという。目論見書はステラを主要なブロックチェーンと位置づけ、イーサリアムとXRP Ledgerは要請に応じて条件を満たす一部の口座で利用できるとしている。",
          "最低投資額は今後変わる可能性がある。目論見書には、フランクリン・テンプルトンが最低投資額を調整できるとある。XRPについて、ファンドは投資対象としてXRPを保有しないが、承認された自己管理ウォレットを使う投資家は、ネットワークの取引手数料を払う分のXRPを用意しておく必要がある。機関がトークン化されたマネーマーケット商品を検討するなかで、XRP Ledger上の取引が増える可能性がある。",
          "登録文書は発効前の段階で、提出から75日後に発効する案となっており、SECの審査を経る。XRP Ledgerとステラにとっては、ファンドが実際に発効するか、資金規模がどれだけになるか、どちらのネットワークが準備金の保有先に選ばれるかが焦点になる。"
        ]
      }
    ],
    "tags": [
      "フランクリン・テンプルトン",
      "XRP Ledger",
      "ステラ",
      "ステーブルコイン"
    ],
    "coins": [
      "XRP",
      "XLM"
    ],
    "author": "market",
    "source": {
      "name": "Times Tabloid (2026-12-16)",
      "url": "https://timestabloid.com/franklin-templeton-has-fresh-news-for-xrp-army/"
    }
  },
  {
    "slug": "franklin-templeton-stablecoin-zhunbeijin-huobi-shichang-jijin-sec-xrp-ledger-stellar-zh-tw",
    "image": "/thumbs/franklin-templeton-stablecoin-zhunbeijin-huobi-shichang-jijin-sec-xrp-ledger-stellar-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-16",
    "kind": "news",
    "title": "富蘭克林坦伯頓向 SEC 申請穩定幣準備金貨幣市場基金…XRP Ledger、Stellar 入列，最低投資 500 美元",
    "excerpt": "管理資產約 1.6 兆美元的富蘭克林坦伯頓 12 月 14 日向 SEC 提交 Franklin OnChain Stablecoin Reserves Money Market Fund 註冊文件，以 Stellar 為主要網路，XRP Ledger 與以太坊提供給符合條件的特定帳戶。最低投資額為 Stellar 20 美元、XRP Ledger 500 美元、以太坊 500 萬美元。",
    "summary": [
      "管理資產約 1.6 兆美元的富蘭克林坦伯頓 12 月 14 日向 SEC 提交「Franklin OnChain Stablecoin Reserves Money Market Fund」註冊文件。",
      "基金投資短期美國公債、以公債為擔保的隔夜附買回協議與現金，目標是維持 1 美元的穩定淨值並創造收益，設計用來持有支付型穩定幣的準備資產。",
      "Stellar 為主要區塊鏈，XRP Ledger 與以太坊供符合條件並提出申請的帳戶使用；最低投資額分別為 20 美元、500 美元與 500 萬美元，日後可能調整。"
    ],
    "body": [
      {
        "p": [
          "管理資產約 1.6 兆美元的富蘭克林坦伯頓（Franklin Templeton）已向美國證券交易委員會（SEC）提交一檔鏈上貨幣市場基金的註冊文件，名稱為「Franklin OnChain Stablecoin Reserves Money Market Fund」。文件於 12 月 14 日提交，支援的網路包括 Stellar、以太坊與 XRP Ledger。",
          "公開說明書指出，該基金設計用來持有支付型穩定幣的準備資產，投資標的為短期美國公債、以美國公債擔保的隔夜附買回協議（repo）及現金，目標是在維持每單位 1 美元穩定價格的同時創造收益。",
          "加密貨幣帳號 BankXRP（@BankXRP）12 月 15 日在 X 貼出註冊文件圖片，點出 XRP Ledger 是文件列名的網路之一。貼文指出，最低投資額為 Stellar 20 美元、XRP Ledger 500 美元、以太坊 500 萬美元，基金不持有 XRP，且僅限機構參與。說明書則寫明 Stellar 是主要區塊鏈，以太坊與 XRP Ledger 依申請提供給符合條件的部分帳戶。",
          "最低投資門檻並非固定，說明書保留富蘭克林坦伯頓調整最低投資額的空間。至於 XRP，基金並不把 XRP 當作投資標的持有，但使用經核准自託管錢包的投資人，仍需保留足夠的 XRP 支付網路交易手續費。隨著機構探索代幣化的貨幣市場商品，XRP Ledger 上的活動可能隨之增加。",
          "該文件仍屬尚未生效的註冊文件，擬於提交後 75 日生效，仍須經 SEC 審查程序。對 XRP Ledger 與 Stellar 而言，後續要看的是基金是否獲准生效、資金規模有多大，以及機構選擇在哪條網路上持有穩定幣準備金。"
        ]
      }
    ],
    "tags": [
      "富蘭克林坦伯頓",
      "XRP Ledger",
      "Stellar",
      "穩定幣"
    ],
    "coins": [
      "XRP",
      "XLM"
    ],
    "author": "market",
    "source": {
      "name": "Times Tabloid (2026-12-16)",
      "url": "https://timestabloid.com/franklin-templeton-has-fresh-news-for-xrp-army/"
    }
  },
  {
    "slug": "ki-young-ju-day-bitcoin-chu-ky-nay-quanh-40000-usd-xau-nhat-30000",
    "image": "/thumbs/ki-young-ju-day-bitcoin-chu-ky-nay-quanh-40000-usd-xau-nhat-30000.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "Ki Young Ju: đáy Bitcoin chu kỳ này quanh 40.000 USD, kịch bản xấu nhất 30.000 USD… 'thấp hơn nữa có thể là đường về 0'",
    "excerpt": "CEO CryptoQuant áp mức chiết khấu so với giá thực hiện từng thấy ở các thị trường gấu trước để ước tính đáy. Mô hình dựa trên vốn hóa thực hiện của CryptoQuant cũng cho đường giá dưới quanh 40.000 USD.",
    "summary": ["Ki Young Ju (CryptoQuant) cho rằng đáy của đợt giảm này có thể quanh 40.000 USD.", "Nếu lặp lại mức chiết khấu so với giá thực hiện lớn nhất kể từ 2012, giá có thể xuống 30.000 USD, ông gọi đây là kịch bản xấu nhất.", "Ông nói dưới mức đó Bitcoin có thể đi vào đường về 0, nhưng không cho rằng điều đó sẽ xảy ra."],
    "body": [
      {
        "p": [
          "Ki Young Ju, CEO của CryptoQuant, vừa đưa ra con số cụ thể cho câu hỏi cả thị trường đang hỏi: đáy ở đâu. Trên X ngày 16/12, ông cho biết mình đang nhìn thị trường \"thận trọng hơn\", và ước tính đáy của chu kỳ giảm lần này nằm quanh 40.000 USD.",
          "Cách tính của ông dựa vào giá thực hiện (realized price), tức giá vốn bình quân của toàn bộ BTC, tính theo giá tại thời điểm mỗi đồng coin di chuyển on-chain lần cuối. Ở các thị trường gấu trước, giá Bitcoin từng rơi xuống dưới giá thực hiện một khoảng nhất định. Áp mức chênh lệch đó vào chu kỳ này, vùng 40.000 USD có thể là đáy. Còn nếu lặp lại mức chiết khấu sâu nhất kể từ năm 2012, giá có thể lùi về 30.000 USD.",
          "Mô hình dự báo giá dựa trên vốn hóa thực hiện (realized cap) của CryptoQuant cũng cho tín hiệu tương tự. Trên biểu đồ, giá BTC thực tế đã đi xuống trong năm nay và thu hẹp khoảng cách với đường giá dưới do mô hình tính ra, đường này đang ở khoảng 40.000 USD, gần với ước tính đáy của Ki Young Ju.",
          "Ông gọi 30.000 USD là \"kịch bản xấu nhất\" và nói nếu giá còn thấp hơn, Bitcoin có thể bước vào con đường về 0 USD. Dù vậy, ông cho rằng tình huống đó khó thành hiện thực, và nhấn mạnh Bitcoin đã tới gần đáy."
        ]
      }
    ],
    "tags": ["Bitcoin", "Ki Young Ju", "CryptoQuant", "Giá thực hiện"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블록미디어", "url": "https://www.blockmedia.co.kr/archives/1179738" }
  },
  // C51 (2026-12-16 15:36 KST) — 리플 CEO 미 상원 조사(백악관 연회장 기부 소명, Times Tabloid 06:00 UTC) 3개 언어
  {
    "slug": "ceo-ripple-brad-garlinghouse-bi-thuong-vien-my-dieu-tra-khoan-5-trieu-usd",
    "image": "/thumbs/ceo-ripple-brad-garlinghouse-bi-thuong-vien-my-dieu-tra-khoan-5-trieu-usd.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "CEO Ripple bị Thượng viện Mỹ điều tra… đòi hồ sơ nội bộ về khoản 5 triệu USD cho phòng tiệc Nhà Trắng",
    "excerpt": "Thượng nghị sĩ Richard Blumenthal ngày 14/12 yêu cầu Brad Garlinghouse nộp email nội bộ, nêu rõ người duyệt khoản đóng góp cho dự án phòng tiệc Nhà Trắng và liệu công ty có kỳ vọng lợi ích kinh doanh hay không. Hạn trả lời là 4/1/2027.",
    "summary": [
      "Thượng nghị sĩ Richard Blumenthal gửi thư ngày 14/12 cho CEO Ripple Brad Garlinghouse, yêu cầu nộp tài liệu về khoản đóng góp cho dự án phòng tiệc của Tổng thống Trump trước ngày 4/1/2027.",
      "Ông yêu cầu cung cấp email nội bộ, người phê duyệt khoản đóng góp và thông tin về việc Ripple có kỳ vọng được hưởng lợi kinh doanh hay không; khoản đóng góp được báo cáo là 5 triệu USD.",
      "Thư tương tự đã gửi tới 26 lãnh đạo doanh nghiệp và nhà tài trợ, trong đó có CEO Coinbase Brian Armstrong; ông Blumenthal là thành viên cấp cao phía đảng Dân chủ tại Tiểu ban Thường trực Điều tra (PSI) của Thượng viện."
    ],
    "body": [
      {
        "p": [
          "CEO Ripple Brad Garlinghouse đang bị Thượng viện Mỹ điều tra liên quan đến khoản đóng góp của công ty cho dự án phòng tiệc ở Nhà Trắng của Tổng thống Donald Trump.",
          "Ngày 15/12, nhà phân tích crypto Diana (@InvestWithD) đăng lên X bức thư của Thượng nghị sĩ Richard Blumenthal. Bức thư đề ngày 14/12 yêu cầu Garlinghouse cung cấp các trao đổi nội bộ của công ty, chi tiết về người đã phê duyệt khoản đóng góp, và thông tin về việc Ripple có kỳ vọng được hưởng lợi ích kinh doanh từ dự án hay không. Hạn trả lời là ngày 4/1/2027. Trong bài đăng, Diana viết: \"Brad Garlinghouse đang bị điều tra vì khoản đóng góp của Ripple cho phòng tiệc Nhà Trắng của Trump\", và cho biết phía điều tra đòi các trao đổi nội bộ của Ripple, người đã cho phép khoản đóng góp và liệu nó có mang lại lợi ích cho công ty hay không.",
          "Ông Blumenthal là thành viên cấp cao phía đảng Dân chủ tại Tiểu ban Thường trực Điều tra (PSI) của Thượng viện Mỹ. Cuộc điều tra của ông xoay quanh các khoản tài trợ doanh nghiệp cho phòng tiệc Nhà Trắng, nhằm làm rõ liệu các công ty có đóng tiền để đổi lấy sự đối xử thuận lợi từ chính quyền hay không. Trong thư, ông nhắc đến văn bản trao đổi trước đó ngày 24/10/2025 về khoản đóng góp của Ripple, gửi không lâu sau buổi gala nhà tài trợ Nhà Trắng mà Ripple được mời tham dự, và nói những thông tin công ty đã cung cấp làm nảy sinh thêm câu hỏi về thời điểm, hoàn cảnh và mục đích của khoản tiền.",
          "Thượng nghị sĩ muốn Garlinghouse chỉ ra tất cả những người đã kêu gọi Ripple đóng góp, gồm cả những cá nhân đứng ra chuyển tiền. Ông cũng yêu cầu xác định các nhân viên, quản lý, thành viên hội đồng quản trị và đại diện của Ripple tham gia quyết định có đóng góp hay không và đóng bao nhiêu. Danh sách tài liệu gồm email nội bộ, các trao đổi và hồ sơ bàn về số tiền, tác động tiềm tàng đến hoạt động kinh doanh và dự thảo phát ngôn công khai của Ripple, cùng liên lạc với người môi giới gây quỹ và các cá nhân liên quan dự án phòng tiệc.",
          "Khoản đóng góp được báo cáo là 5 triệu USD. Không riêng Ripple, tổng cộng 26 lãnh đạo doanh nghiệp và nhà tài trợ đã nhận yêu cầu tương tự, trong đó có CEO Coinbase Brian Armstrong. Trong khi đó, Garlinghouse trước đây có quan hệ gần gũi với ông Trump: tháng 1/2025, không lâu trước lễ nhậm chức, ông và Giám đốc pháp lý của Ripple Stuart Alderoty đã ăn tối cùng tổng thống đắc cử, và ngày 8/1 ông đăng ảnh cuộc gặp, gọi đó là khởi đầu mạnh mẽ cho năm 2025. Tháng 8/2025, ông dự một cuộc gặp tại Nhà Trắng với các lãnh đạo ngành crypto và tài chính, nơi ông Trump tự giới thiệu ông là CEO Ripple và cảm ơn vì đã đến dự. Cùng tháng đó, SEC và Ripple cùng rút kháng cáo, khép lại vụ kiện dân sự kéo dài.",
          "Cuộc điều tra của Quốc hội đặt thêm một lớp giám sát lên quan hệ giữa Ripple và Washington. Mốc cần theo dõi là ngày 4/1/2027, khi Ripple phải nộp câu trả lời và tài liệu cho tiểu ban; phản hồi của các công ty trong số 26 bên nhận thư sẽ cho biết làn sóng chất vấn này dừng ở mức yêu cầu thông tin hay mở rộng thành điều tra chính thức."
        ]
      }
    ],
    "tags": [
      "Ripple",
      "Brad Garlinghouse",
      "Quốc hội Mỹ",
      "Nhà Trắng"
    ],
    "coins": [
      "XRP"
    ],
    "author": "market",
    "source": {
      "name": "Times Tabloid (16/12/2026)",
      "url": "https://timestabloid.com/ripple-ceo-is-under-investigation-should-xrp-army-worry-details/"
    }
  },
  {
    "slug": "ripple-ceo-garlinghouse-us-jouiin-chousa-500man-dollar-kifu-ja",
    "image": "/thumbs/ripple-ceo-garlinghouse-us-jouiin-chousa-500man-dollar-kifu-ja.jpg",
    "locale": "ja",
    "date": "2026-12-16",
    "kind": "news",
    "title": "リップルCEO、米上院の調査対象に…ホワイトハウス宴会場への500万ドル寄付で内部資料の提出要求",
    "excerpt": "米上院のリチャード・ブルーメンソール議員は12月14日付の書簡で、リップルCEOのブラッド・ガーリングハウス氏に、トランプ大統領のホワイトハウス宴会場計画への寄付をめぐる内部資料と回答を求めた。期限は2027年1月4日。",
    "summary": [
      "米上院のリチャード・ブルーメンソール議員は12月14日付の書簡で、リップルCEOブラッド・ガーリングハウス氏に対し、トランプ大統領のホワイトハウス宴会場計画への同社の寄付について回答と資料の提出を求めた。期限は2027年1月4日。",
      "内部メールや寄付を承認した人物、寄付で事業上の見返りを期待していたかどうかの説明を求めている。寄付額は500万ドルと報じられている。",
      "同様の書簡はコインベースCEOのブライアン・アームストロング氏を含む26の企業首脳・寄付者に送られた。"
    ],
    "body": [
      {
        "p": [
          "リップルCEOのブラッド・ガーリングハウス氏が、米国議会上院の調査対象になった。同社によるドナルド・トランプ大統領のホワイトハウス宴会場（ボールルーム）計画への寄付が発端だ。",
          "暗号資産アナリストのダイアナ氏（@InvestWithD）は12月15日、リチャード・ブルーメンソール上院議員の書簡をXに投稿した。書簡は12月14日付で、ガーリングハウス氏に対し、社内のやり取り、寄付を承認した人物の詳細、そしてこの計画を支援することでリップルが事業上の利益を期待していたかどうかを示す情報を求めた。回答期限は2027年1月4日。投稿でダイアナ氏は「ブラッド・ガーリングハウス氏がリップルの寄付をめぐり調査を受けている」と述べ、上院側がリップルの内部のやり取りや寄付を承認した人物、寄付が同社の利益になったかを求めていると説明した。",
          "ブルーメンソール氏は上院の常設調査小委員会（PSI）で民主党側の最上位メンバー（ランキングメンバー）を務めている。同氏の調査は企業からホワイトハウス宴会場計画への寄付を対象とし、見返りに政権から有利な扱いを受けるための寄付だったかどうかを明らかにしようとしている。書簡では、リップルが招かれたホワイトハウスの寄付者向けガラの直後となる2025年10月24日付の以前のやり取りに触れ、同社がすでに提供した情報から寄付の時期、状況、目的について新たな疑問が生じたとしている。",
          "上院議員は、リップルへの寄付を働きかけた人物全員と、送金を仲介した人物の特定を求めた。寄付の可否と金額を決めたリップルの従業員、幹部、取締役、代理人の特定も求める。対象には、寄付額、事業への影響の見込み、リップルが予定していた公開声明についての社内メールや記録、資金集めの仲介役や宴会場計画の関係者との連絡も含まれる。",
          "寄付額は500万ドルと報じられている。同じ書簡はコインベースCEOのブライアン・アームストロング氏を含む26の企業トップと寄付者にも送られ、調査は企業による政治的な寄付を広く対象にしている。ガーリングハウス氏はこれまでトランプ政権と近い関係にあった。2025年1月、就任直前のトランプ氏と夕食をともにした際は、1月8日に写真を投稿し、2025年の力強いスタートだと表現した。同年8月にはホワイトハウスで開かれた暗号資産・金融業界の幹部との集まりに出席し、トランプ氏が自らリップルのCEOとして紹介して出席に感謝した。同じ2025年8月、SECとリップルは双方の上訴を取り下げ、長引いた民事訴訟を終えた。",
          "これまでリップルとワシントンの関係は、SEC訴訟の終結やホワイトハウスへの出入りに表れていた。今回の書簡は、寄付と見返りの有無という別の論点を議会の場に持ち込む。まずは2027年1月4日までにリップルが求められた資料と回答を提出するかが焦点になる。"
        ]
      }
    ],
    "tags": [
      "リップル",
      "ガーリングハウス",
      "米上院",
      "ホワイトハウス"
    ],
    "coins": [
      "XRP"
    ],
    "author": "market",
    "source": {
      "name": "Times Tabloid (2026-12-16)",
      "url": "https://timestabloid.com/ripple-ceo-is-under-investigation-should-xrp-army-worry-details/"
    }
  },
  {
    "slug": "ripple-zhixingzhang-garlinghouse-mei-senyuan-diaocha-500wan-juanzhu-zh-tw",
    "image": "/thumbs/ripple-zhixingzhang-garlinghouse-mei-senyuan-diaocha-500wan-juanzhu-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-16",
    "kind": "news",
    "title": "Ripple 執行長遭美國參院調查…白宮宴會廳 500 萬美元捐款，被要求交出內部文件",
    "excerpt": "美國參議員 Richard Blumenthal 12 月 14 日致函 Ripple 執行長 Brad Garlinghouse，要求就川普總統白宮宴會廳計畫的捐款提交內部資料並回覆，期限為 2027 年 1 月 4 日。",
    "summary": [
      "美國參議員 Richard Blumenthal 12 月 14 日致函 Ripple 執行長 Brad Garlinghouse，要求就川普總統白宮宴會廳計畫的捐款提出說明與內部資料，期限為 2027 年 1 月 4 日。",
      "信中要求提供內部郵件、核准捐款的人員，以及 Ripple 是否期待從中獲得商業利益的相關資訊；報導指出的捐款金額為 500 萬美元。",
      "同樣的信函也寄給包括 Coinbase 執行長 Brian Armstrong 在內的 26 位企業領袖與捐款者。"
    ],
    "body": [
      {
        "p": [
          "Ripple 執行長 Brad Garlinghouse 成為美國國會參議院的調查對象，起點是該公司對川普總統白宮宴會廳（ballroom）計畫的捐款。",
          "加密貨幣分析師 Diana（@InvestWithD）12 月 15 日在 X 上公布了參議員 Richard Blumenthal 的信函。信函日期為 12 月 14 日，要求 Garlinghouse 提供公司內部的往來紀錄、核准捐款的人員身分，以及 Ripple 是否因為支持該計畫而期待商業利益的資料。回覆期限為 2027 年 1 月 4 日。Diana 在貼文中寫道，Garlinghouse 因為 Ripple 對川普白宮宴會廳的捐款而遭到調查，參院調查方要求 Ripple 的內部通訊、核准捐款的人，以及這筆捐款是否讓公司受益。",
          "Blumenthal 是參院常設調查小組委員會（PSI）的民主黨首席委員（Ranking Member）。這項調查針對企業對白宮宴會廳計畫的捐款，釐清企業是否以金錢換取政府的優待。信中提及 2025 年 10 月 24 日針對 Ripple 捐款的先前信件，時間點就在 Ripple 受邀出席白宮捐款人晚宴之後不久。他表示，Ripple 已提供的資料讓捐款的時機、情境與目的產生更多疑問。",
          "這名參議員要求 Garlinghouse 指明所有向 Ripple 募款的人士，包括協助轉帳的人；也要指出決定是否捐款、捐款多少的 Ripple 員工、高層、董事與代理人。信中也要求提供討論捐款金額、可能商業影響、Ripple 擬議公開聲明的內部電子郵件、通訊與紀錄，以及與募款中介人和宴會廳計畫相關人士的往來。",
          "據報導，這筆捐款金額為 500 萬美元。收到同樣信函的共有 26 位企業領袖與捐款者，其中包括 Coinbase 執行長 Brian Armstrong，顯示調查範圍涵蓋更廣泛的企業捐款。Garlinghouse 過去與川普政府關係密切：2025 年 1 月、川普就職前不久，他與 Ripple 法務長 Stuart Alderoty 曾與川普當選人共進晚餐；Garlinghouse 在 1 月 8 日分享合照，形容這是 2025 年的強勢開局。同年 8 月，他出席白宮一場加密貨幣與金融業高層聚會，川普親自介紹他是 Ripple 執行長並感謝他出席。2025 年 8 月，SEC 與 Ripple 也共同撤回上訴，結束了這起民事訴訟。",
          "過去 Ripple 與華府的關係，主要表現在 SEC 訴訟落幕與進出白宮。如今這封信把另一個問題帶到檯面上：國會要查企業捐款是否換來政府優待。接下來要看 Ripple 是否在 2027 年 1 月 4 日期限前提交資料與答覆。"
        ]
      }
    ],
    "tags": [
      "Ripple",
      "Garlinghouse",
      "美國參院",
      "白宮"
    ],
    "coins": [
      "XRP"
    ],
    "author": "market",
    "source": {
      "name": "Times Tabloid (2026-12-16)",
      "url": "https://timestabloid.com/ripple-ceo-is-under-investigation-should-xrp-army-worry-details/"
    }
  },
  {
    "slug": "metaplanet-da-chuyen-52-bitcoin-sang-coinbase-prime-gap-3-lan-han-muc-ban",
    "image": "/thumbs/metaplanet-da-chuyen-52-bitcoin-sang-coinbase-prime-gap-3-lan-han-muc-ban.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "Metaplanet đã đưa 52% kho Bitcoin sang Coinbase Prime… gấp 3,3 lần hạn mức bán từng công bố",
    "excerpt": "Thêm 8.410 BTC được chuyển trong hai ngày, nâng tổng lượng BTC Metaplanet nạp ròng vào nền tảng tổ chức của Coinbase từ 3/12 lên 21.900 BTC. Công ty chưa nói sẽ bán hay không.",
    "summary": ["Từ 14/12, Metaplanet chuyển thêm 8.410 BTC (khoảng 384,5 triệu USD) sang Coinbase Prime trong hai ngày.", "Tổng lượng nạp ròng từ 3/12 lên 21.900 BTC, khoảng 52% trong số khoảng 41.900 BTC công ty công bố.", "Con số này gấp 3,3 lần mức bán tối đa khoảng 6.600 BTC (15%) mà Metaplanet nêu ngày 4/12."],
    "body": [
      {
        "p": [
          "Mới hai ngày trước, lượng Bitcoin Metaplanet đưa sang Coinbase Prime là khoảng một phần ba. Giờ đã là hơn một nửa. Theo hãng phân tích on-chain Kairos Research và một số nguồn khác, từ ngày 14/12, chỉ trong hai ngày công ty Nhật Bản này đã chuyển thêm 8.410 BTC, trị giá khoảng 384,5 triệu USD theo giá lúc chuyển, vào nền tảng dành cho nhà đầu tư tổ chức của Coinbase.",
          "Cộng dồn từ ngày 3/12, lượng BTC Metaplanet nạp ròng vào Coinbase Prime đã lên 21.900 BTC, tương đương khoảng 52% trong tổng số khoảng 41.900 BTC mà công ty công bố nắm giữ.",
          "Điều khiến thị trường chú ý là quy mô so với kế hoạch đã nói. Ngày 4/12, Metaplanet cho biết có thể bán tối đa 15% lượng Bitcoin nắm giữ, tức khoảng 6.600 BTC theo số liệu công bố khi đó. Lượng đã chuyển sang Coinbase Prime đến nay gấp 3,3 lần hạn mức này; nếu giả định giá BTC ở mức 45.000 USD, giá trị vào khoảng 985,5 triệu USD.",
          "Coinbase Prime cung cấp dịch vụ lưu ký, giao dịch và huy động vốn cho tổ chức, nên về thực chất Metaplanet đã đưa hơn nửa kho BTC tới nơi có thể đổi ra tiền mặt nhanh khi cần.",
          "Dù vậy, công ty chưa chính thức xác nhận có bán số BTC này hay không. Trước đây, khi có những đợt chuyển lớn tương tự, Metaplanet giải thích đó là để lưu ký tài sản. Hồi tháng 8, công ty cũng từng chuyển một lượng lớn BTC vào đúng địa chỉ nạp Coinbase Prime này, và số coin đó sau đó không bị bán mà quay về ví của Metaplanet."
        ]
      }
    ],
    "tags": ["Bitcoin", "Metaplanet", "Coinbase Prime", "Lưu ký"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블록미디어", "url": "https://www.blockmedia.co.kr/archives/1179585" }
  },
  {
    "slug": "ki-young-ju-don-bay-hop-dong-vinh-cuu-bitcoin-ve-muc-truoc-etf",
    "image": "/thumbs/ki-young-ju-don-bay-hop-dong-vinh-cuu-bitcoin-ve-muc-truoc-etf.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "CEO CryptoQuant Ki Young Ju: đòn bẩy trên hợp đồng vĩnh cửu Bitcoin đã về mức trước khi có ETF giao ngay",
    "excerpt": "Theo Ki Young Ju, phần đòn bẩy dư thừa tích tụ sau khi ETF Bitcoin giao ngay ra đời nay đã được xả hết.",
    "summary": ["Ki Young Ju, CEO CryptoQuant, cho biết mức đòn bẩy trên thị trường hợp đồng tương lai vĩnh cửu BTC đã giảm về mức trước khi có ETF giao ngay.", "Ông cho rằng đòn bẩy dư thừa tích tụ do các giao dịch kiếm lời lớn bằng đòn bẩy sau khi ETF ra đời.", "Nhận định được đưa ra trên X ngày 15/12."],
    "body": [
      {
        "p": [
          "Ki Young Ju, CEO của CryptoQuant, viết trên X ngày 15/12 rằng mức đòn bẩy trên thị trường hợp đồng tương lai vĩnh cửu Bitcoin đã giảm về ngang thời điểm trước khi ETF Bitcoin giao ngay ra mắt.",
          "Theo ông, sau khi ETF giao ngay xuất hiện, nhiều nhà giao dịch đã dùng đòn bẩy để tìm kiếm lợi nhuận lớn, khiến đòn bẩy quá mức dồn lại trên thị trường vĩnh cửu. \"Giờ phần đòn bẩy đó đã được giải tỏa về mức trước khi có ETF giao ngay\", ông viết.",
          "Ông không đưa ra dự báo giá trong nhận định này. Đòn bẩy thấp hơn thường có nghĩa là thị trường ít bị cuốn vào các chuỗi thanh lý dây chuyền, nhưng tự nó không cho biết giá sẽ đi theo hướng nào."
        ]
      }
    ],
    "tags": ["Bitcoin", "Ki Young Ju", "CryptoQuant", "Phái sinh"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블루밍비트", "url": "https://bloomingbit.io/feed/news/126679" }
  },
  {
    "slug": "23100-bitcoin-ngu-15-nam-di-chuyen-ky-luc-30-ngay-galaxy",
    "image": "/thumbs/23100-bitcoin-ngu-15-nam-di-chuyen-ky-luc-30-ngay-galaxy.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "23.100 Bitcoin ngủ hơn 15 năm đổi chỗ trong 30 ngày… gấp 10 lần kỷ lục trước đó",
    "excerpt": "Galaxy Research cho biết 23.100 BTC nằm im trên 15 năm đã di chuyển trong 30 ngày tính đến 14/12, gấp 10 lần kỷ lục 30 ngày cũ. Lượng coin ngủ từ 5 năm trở lên cũng lập đỉnh mới với 128.773 BTC.",
    "summary": [
      "Galaxy Research ngày 15/12 cho biết 23.100 BTC ngủ ít nhất 15 năm đã đổi địa chỉ trong 30 ngày tính đến 14/12, gấp 10 lần kỷ lục 30 ngày trước đó.",
      "20.250 BTC trong số này đến từ 405 phần thưởng đào năm 2009–2010; tổng lượng coin ngủ từ 5 năm trở lên di chuyển là 128.773 BTC, cao nhất từng ghi nhận.",
      "Galaxy quy dòng chảy cho việc chuyển sang địa chỉ không lộ khóa công khai; tỷ lệ nguồn cung dễ bị tấn công lượng tử ước tính giảm từ 36% xuống 33%."
    ],
    "body": [
      {
        "p": [
          "Lượng Bitcoin nằm im từ hơn 15 năm đang di chuyển với tốc độ chưa từng thấy. Galaxy Research ngày 15/12 cho biết 23.100 BTC thuộc nhóm này đã đổi địa chỉ trong 30 ngày tính đến hết ngày 14/12, gấp 10 lần kỷ lục 30 ngày trước đó.",
          "Phân tích loại trừ lượng coin đang nằm trong các sàn giao dịch và công ty lưu ký đã nhận diện. Cùng báo cáo, 128.773 BTC nằm im từ 5 năm trở lên cũng di chuyển, mức cao nhất Galaxy từng ghi nhận.",
          "Phần lớn coin rời ví là coin đào từ những block đầu tiên. Trong 23.100 BTC ngủ trên 15 năm, 20.250 BTC đến từ 405 phần thưởng đào trong hai năm 2009 và 2010. Loại địa chỉ thời đó để lộ khóa công khai ngay trên chuỗi, nên khóa riêng có thể bị suy ra nếu có máy tính lượng tử đủ mạnh.",
          "Galaxy giải thích dòng chảy chủ yếu bằng bảo mật. Theo báo cáo, các đợt chuyển nằm trong xu hướng đưa Bitcoin sang những địa chỉ ít phơi nhiễm với rủi ro mật mã, khi lo ngại về trí tuệ nhân tạo và điện toán lượng tử gia tăng. Binance và Coinbase cũng đã chuyển dự trữ sang địa chỉ chưa lộ khóa công khai như biện pháp phòng ngừa.",
          "Làn sóng này chạy rõ hơn từ đầu tháng 12. Sau khuyến cáo ngày 2/12 của Cơ quan An ninh Mỹ (NSA) về an toàn mật mã, ít nhất 5 chủ thể đã chuyển 604.431 BTC khỏi các địa chỉ dùng lại sang địa chỉ mới chưa lộ khóa công khai. Galaxy ước tính những đợt chuyển này cùng các đợt trước đã đưa tỷ lệ nguồn cung Bitcoin có thể bị tấn công bằng máy tính lượng tử từ 36% xuống 33%.",
          "Trước đó, báo cáo ngày 11/12 của Galaxy ghi nhận 19.860 BTC từ 397 phần thưởng đào thời đầu do một thợ đào duy nhất chuyển đi, và không thấy bằng chứng chuyển lên sàn giao dịch. Galaxy cho rằng thợ đào đã đưa coin sang “các kiểu địa chỉ nâng cấp không lộ khóa công khai”. Phần lớn coin thời đầu vẫn nằm ở địa chỉ cũ, nên điều cần theo dõi là tốc độ chuyển sang địa chỉ kháng lượng tử và việc có đợt nào trong số đó xuất hiện trên sàn hay không."
        ]
      }
    ],
    "tags": [
      "Bitcoin",
      "Galaxy Research",
      "on-chain",
      "lượng tử"
    ],
    "coins": [
      "BTC"
    ],
    "author": "market",
    "source": {
      "name": "Cointelegraph (15/12/2026)",
      "url": "https://cointelegraph.com/news/record-23100-btc-dormant-15-years-moves-galaxy"
    }
  },
  {
    "slug": "23100-btc-15nen-kyuumin-30nichi-idou-galaxy-ja",
    "image": "/thumbs/23100-btc-15nen-kyuumin-30nichi-idou-galaxy-ja.jpg",
    "locale": "ja",
    "date": "2026-12-16",
    "kind": "news",
    "title": "15年以上眠っていたビットコイン、30日で2万3,100BTCが移動…従来の記録の10倍",
    "excerpt": "Galaxy Researchは、15年以上動いていなかったビットコイン2万3,100BTCが12月14日までの30日間に移動し、従来の30日記録の10倍になったと発表した。5年以上休眠していたBTCの移動も12万8,773BTCと過去最高になった。",
    "summary": [
      "Galaxy Researchは12月15日、15年以上休眠していたビットコイン2万3,100BTCが12月14日までの30日間にオンチェーンで移動し、従来の30日記録の10倍になったと発表した。",
      "このうち2万250BTCは2009〜2010年に採掘された405件のブロック報酬に由来する。5年以上休眠していたBTCの移動は12万8,773BTCで過去最高。",
      "Galaxyは、AIと量子コンピューティングの進歩を背景に公開鍵が露出していないアドレスへ移す動きが広がったと説明。量子攻撃に脆弱な供給の比率は36%から33%に下がったと推定した。"
    ],
    "body": [
      {
        "p": [
          "15年以上動いていなかったビットコインが、かつてない速さで動いている。Galaxy Researchは12月15日、こうしたBTCのうち2万3,100BTCが12月14日までの30日間にオンチェーンでアドレスを移したと発表した。従来の30日記録の10倍になる。",
          "集計は、取引所やカストディアンと特定された保有分を除いた数字だ。同じ報告では、5年以上休眠していたBTCの移動も12万8,773BTCに達し、こちらもGalaxyの集計で過去最高になった。",
          "動いたコインの多くは最初期に採掘されたものだ。15年以上休眠していた2万3,100BTCのうち、2万250BTCは2009年と2010年に得られた405件のブロック報酬に由来する。当時のアドレスは公開鍵がブロックチェーン上に露出しており、十分な性能の量子コンピューターがあれば秘密鍵を導ける可能性があるとされる。",
          "Galaxyはこの流れを、売りではなくセキュリティ上の移転として説明している。報告は、AIと量子コンピューティングの進歩への懸念を背景に、暗号上のリスクを減らしたアドレスへビットコインを移す動きが広がっていると記した。バイナンスやコインベースも、予防措置として公開鍵が露出していないアドレスへ保有分を移し始めた。",
          "動きが目立つようになったのは12月初めからだ。12月2日に米国家安全保障局（NSA）が暗号セキュリティに関する注意喚起を出した後、少なくとも5つの主体が60万4,431BTCを再利用アドレスから公開鍵の露出がない新しいアドレスへ移した。Galaxyは、こうした移転により、量子攻撃に脆弱と見なされる供給の比率が36%から33%へ下がったと推定した。",
          "12月11日の報告では、初期の採掘報酬397件に由来する1万9,860BTCが単一のマイナーによって移され、取引所への送金を示す証拠は見つからなかったとしている。Galaxyはこのマイナーが「公開鍵が露出していないアップグレード済みのアドレス種別」へ移したとみる。初期のコインの大半はまだ古いアドレスに残っており、量子耐性アドレスへの移行がどこまで進むか、移したコインが取引所に現れるかが次の焦点になる。"
        ]
      }
    ],
    "tags": [
      "ビットコイン",
      "Galaxy Research",
      "オンチェーン",
      "耐量子"
    ],
    "coins": [
      "BTC"
    ],
    "author": "market",
    "source": {
      "name": "Cointelegraph (2026-12-15)",
      "url": "https://cointelegraph.com/news/record-23100-btc-dormant-15-years-moves-galaxy"
    }
  },
  {
    "slug": "23100-btc-15nian-chenshui-30tian-yidong-galaxy-zh-tw",
    "image": "/thumbs/23100-btc-15nian-chenshui-30tian-yidong-galaxy-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-16",
    "kind": "news",
    "title": "沉睡逾 15 年的比特幣，30 天內移動 23,100 枚…為舊紀錄的 10 倍",
    "excerpt": "Galaxy Research 指出，休眠超過 15 年的比特幣在截至 12 月 14 日的 30 天內有 23,100 枚移動，是先前 30 天紀錄的 10 倍；休眠 5 年以上的比特幣移動量也以 128,773 枚創新高。",
    "summary": [
      "Galaxy Research 12 月 15 日指出，休眠至少 15 年的比特幣有 23,100 枚在截至 12 月 14 日的 30 天內移動，是前一個 30 天紀錄的 10 倍。",
      "其中 20,250 枚來自 2009 至 2010 年挖出的 405 筆區塊獎勵；休眠 5 年以上的比特幣移動量達 128,773 枚，同樣創新高。",
      "Galaxy 將這波移動歸因於轉往未暴露公鑰的地址，以降低加密風險；量子攻擊可及的供給占比估計由 36% 降至 33%。"
    ],
    "body": [
      {
        "p": [
          "沉睡超過 15 年的比特幣，正以史無前例的速度移動。Galaxy Research 12 月 15 日指出，這類比特幣有 23,100 枚在截至 12 月 14 日的 30 天內完成鏈上轉移，是先前 30 天紀錄的 10 倍。",
          "這項統計排除了已被識別為交易所與託管機構的持倉。同一份報告顯示，休眠 5 年以上的比特幣移動量達 128,773 枚，同樣寫下 Galaxy 統計以來的新高。",
          "移動的幣多數來自最早期的挖礦。休眠 15 年以上的 23,100 枚中，有 20,250 枚出自 2009 與 2010 年的 405 筆區塊獎勵。當時的地址會把公鑰直接暴露在鏈上，若量子電腦性能足夠，理論上可從公鑰推回私鑰。",
          "Galaxy 把這波流動定位為安全因素，而非賣出。報告指出，隨著市場對 AI 與量子運算進步的疑慮升高，比特幣正被移往加密風險較低的地址；幣安與 Coinbase 也以防範為由，把持倉轉往未暴露公鑰的地址。",
          "這股趨勢在 12 月初變得明顯。美國國家安全局（NSA）12 月 2 日就密碼安全發布警示後，至少 5 個主體把 604,431 枚比特幣從重複使用的地址移到未暴露公鑰的新地址。Galaxy 估計，這些轉移使被視為量子攻擊可及的供給比重由 36% 降到 33%。",
          "12 月 11 日的報告則記錄，397 筆早期挖礦獎勵中的 19,860 枚比特幣由單一礦工移出，並未發現轉入交易所的證據，Galaxy 認為該礦工是轉往「未暴露公鑰的升級地址類型」。早期幣多數仍留在舊地址，接下來要看的是轉往抗量子地址的速度，以及是否有幣出現在交易所。"
        ]
      }
    ],
    "tags": [
      "比特幣",
      "Galaxy Research",
      "鏈上數據",
      "抗量子"
    ],
    "coins": [
      "BTC"
    ],
    "author": "market",
    "source": {
      "name": "Cointelegraph (2026-12-15)",
      "url": "https://cointelegraph.com/news/record-23100-btc-dormant-15-years-moves-galaxy"
    }
  },
  {
    "slug": "thuong-nghi-si-blumenthal-yeu-cau-ripple-giai-trinh-khoan-tai-tro-phong-tiec-nha-trang",
    "image": "/thumbs/thuong-nghi-si-blumenthal-yeu-cau-ripple-giai-trinh-khoan-tai-tro-phong-tiec-nha-trang.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "Thượng nghị sĩ Mỹ gửi thư chất vấn CEO Ripple: tài trợ phòng tiệc Nhà Trắng có đổi lấy ưu ái?",
    "excerpt": "Thượng nghị sĩ Dân chủ Richard Blumenthal yêu cầu Brad Garlinghouse nộp tài liệu và trả lời trước ngày 4/1/2027 về khoản Ripple đóng góp cho dự án phòng tiệc của Tổng thống Trump. Ripple nằm trong số 26 doanh nghiệp và lãnh đạo nhận thư.",
    "summary": ["Thượng nghị sĩ Richard Blumenthal gửi thư cho CEO Ripple Brad Garlinghouse ngày 14/12, yêu cầu trả lời trước 4/1.", "Ông muốn biết ai đề nghị và ai quyết định khoản tài trợ, số tiền, thời điểm và liên lạc với phía Nhà Trắng.", "Coinbase, Amazon, Meta, Palantir, Lockheed Martin nằm trong số 26 doanh nghiệp và lãnh đạo nhận thư tương tự."],
    "body": [
      {
        "p": [
          "Ripple vừa bị kéo vào một cuộc điều tra của Quốc hội Mỹ. Thượng nghị sĩ Richard Blumenthal (Đảng Dân chủ) đã gửi thư cho CEO Ripple Brad Garlinghouse, yêu cầu giải trình về khoản đóng góp của công ty cho dự án xây phòng tiệc (ballroom) ở Nhà Trắng của Tổng thống Donald Trump, và liệu công ty có nhận được ưu ái nào từ chính quyền hay không.",
          "Theo Tiểu ban Điều tra Thường trực (PSI) thuộc Ủy ban An ninh Nội địa và Các vấn đề Chính phủ Thượng viện, lá thư được gửi ngày 14/12 và đề nghị Ripple nộp thêm tài liệu, câu trả lời trước ngày 4/1 năm tới. \"Người dân Mỹ có quyền biết liệu các khoản đóng góp cho phòng tiệc có được đổi lấy sự đối xử thuận lợi từ chính quyền hay không\", ông Blumenthal viết.",
          "Danh sách câu hỏi khá chi tiết: ai đã đề nghị Ripple đóng góp hoặc tham gia vào quá trình chuyển tiền, ai trong Ripple quyết định có góp và góp bao nhiêu, số tiền và thời điểm của từng khoản cam kết tài trợ được quyết định vào lúc nào. Ông cũng yêu cầu Ripple nộp các tài liệu nội bộ bàn về số tiền và tác động của khoản đóng góp tới hoạt động kinh doanh, cùng các liên lạc với người phía Nhà Trắng hoặc bên gây quỹ.",
          "Ripple không phải là cái tên duy nhất. Ông Blumenthal đã gửi thư với nội dung tương tự tới tổng cộng 26 doanh nghiệp và lãnh đạo, trong đó có Coinbase, Amazon, Meta, Palantir và Lockheed Martin. Mục tiêu của cuộc điều tra là làm rõ liệu có xung đột lợi ích giữa việc các công ty tư nhân góp tiền xây phòng tiệc và những ưu đãi về quản lý hay kinh doanh mà họ có thể đã nhận được từ chính quyền."
        ]
      }
    ],
    "tags": ["Ripple", "Brad Garlinghouse", "Quốc hội Mỹ", "Nhà Trắng"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "블루밍비트", "url": "https://bloomingbit.io/feed/news/126639" }
  },
  {
    "slug": "gemini-co-the-ban-bitcoin-de-chi-tra-trai-phieu-loi-suat-50-trieu-usd",
    "image": "/thumbs/gemini-co-the-ban-bitcoin-de-chi-tra-trai-phieu-loi-suat-50-trieu-usd.jpg",
    "locale": "vi",
    "date": "2026-12-16",
    "kind": "news",
    "title": "Gemini muốn phát hành tối đa 50 triệu USD trái phiếu sinh lời… ghi rõ có thể bán Bitcoin để trả tiền cho nhà đầu tư",
    "excerpt": "Hồ sơ sửa đổi gửi SEC của công ty mẹ sàn Gemini có thêm một điều khoản mới: khi thiếu tiền chi trả, công ty có thể dùng tiền mặt và tiền bán Bitcoin cùng các tài sản số chưa đem thế chấp.",
    "summary": ["Gemini Space Station muốn phát hành tối đa 50 triệu USD 'Gemini Premium Yield Notes', mức đầu tư từ 1.000 USD.", "Hồ sơ sửa đổi gửi SEC cho phép dùng tiền bán BTC và tài sản số chưa thế chấp làm nguồn dự phòng khi thiếu tiền hoàn trả; bản đầu ngày 25/11 không có điều này.", "Cuối tháng 9, Gemini có 51,2 triệu USD tài sản số chưa thế chấp và 194,1 triệu USD tiền mặt, tương đương tiền."],
    "body": [
      {
        "p": [
          "Sàn giao dịch Gemini đang chuẩn bị huy động tối đa 50 triệu USD qua một sản phẩm sinh lời, và lần này công ty nói thẳng rằng có thể phải bán Bitcoin đang nắm giữ để trả tiền cho nhà đầu tư khi họ yêu cầu rút.",
          "Nội dung này nằm trong bản đăng ký chứng khoán sửa đổi mà Gemini Space Station, công ty mẹ của Gemini, nộp cho Ủy ban Chứng khoán và Giao dịch Mỹ (SEC) ngày 14/12. Theo đó, nếu tiền thu hồi từ khoản vay ký quỹ hoặc từ xử lý tài sản thế chấp về chậm hay không đủ, hoặc nếu một phần tiền huy động đã được dùng cho hoạt động chung của công ty, Gemini có thể lấy tiền mặt của công ty và tiền bán Bitcoin cùng các tài sản số chưa đem thế chấp để chi trả. Điều khoản dùng tiền bán Bitcoin làm nguồn dự phòng không có trong bản cáo bạch đầu tiên nộp ngày 25/11.",
          "Sản phẩm mang tên Gemini Premium Yield Notes, là trái phiếu không có tài sản bảo đảm: khách hàng đủ điều kiện tại Mỹ cho công ty vay từ 1.000 USD trở lên và nhận lãi suất thả nổi. Gemini dự định dùng số tiền này cho các khoản như cho vay ký quỹ, loại khoản vay có thể bị đòi trả trong thời gian ngắn. Sản phẩm chỉ được bán sau khi hồ sơ đăng ký có hiệu lực.",
          "Về nguyên tắc, Gemini phải hoàn tiền chậm nhất vào ngày làm việc đầu tiên sau 30 ngày kể từ khi nhận yêu cầu. Tuy nhiên, trong các trường hợp ngoại lệ ghi trong bản cáo bạch, như thị trường biến động cực mạnh hoặc giao dịch bị đình chỉ, thời hạn này có thể kéo dài thêm tối đa 30 ngày.",
          "Theo báo cáo quý 3, tính đến cuối tháng 9, giá trị hợp lý của tài sản số chưa thế chấp của Gemini là 51,2 triệu USD, còn tiền mặt và tương đương tiền là 194,1 triệu USD. Cổ phiếu Gemini có lúc rơi xuống 1,08 USD, thấp hơn khoảng 98% so với đỉnh tháng 9 năm ngoái."
        ]
      }
    ],
    "tags": ["Bitcoin", "Gemini", "SEC", "Trái phiếu"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블루밍비트", "url": "https://bloomingbit.io/feed/news/126658" }
  },
  // C46 (2026-12-16 03:40 KST) — Strategy STRC 과잉 발행 공식 인정(Decrypt 12/15 18:16 UTC) 3개 언어
  {
    "slug": "strategy-thua-nhan-phat-hanh-qua-muc-strc-uu-dai-mua-bitcoin",
    "image": "/thumbs/strategy-thua-nhan-phat-hanh-qua-muc-strc-uu-dai-mua-bitcoin.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Strategy thừa nhận phát hành quá nhiều cổ phiếu ưu đãi STRC… chuyển sang mua lại và giảm tốc mua bitcoin",
    "excerpt": "Giám đốc quan hệ nhà đầu tư CJ Jain nói trên podcast rằng Strategy đã \"phát hành quá mức\" cổ phiếu ưu đãi vĩnh viễn Stretch (STRC) khi thị trường hưng phấn đầu năm 2026. Giá STRC có lúc xuống 71,25 USD, công ty nâng lợi suất lên 12% rồi chuyển sang mua lại.",
    "summary": [
      "CJ Jain, Giám đốc quan hệ nhà đầu tư của Strategy, thừa nhận trên podcast Bitcoin Treasuries rằng công ty đã phát hành quá mức cổ phiếu ưu đãi vĩnh viễn Stretch (STRC) trong giai đoạn hưng phấn đầu năm 2026.",
      "STRC được thiết kế để giao dịch quanh mệnh giá 100 USD nhưng từ giữa tháng 5 đã nằm dưới mốc này, thấp nhất 71,25 USD; công ty nâng lợi suất lên 12% và không phát hành thêm được dưới mệnh giá.",
      "Strategy chuyển sang mua lại hàng trăm triệu USD STRC và giảm tốc mua bitcoin theo cơ chế \"two-way issuance\"; Jain nói lẽ ra phải giữ lại tiền mặt ngay từ giai đoạn đó."
    ],
    "body": [
      {
        "p": [
          "Strategy (trước đây là MicroStrategy), doanh nghiệp nắm bitcoin lớn nhất trong nhóm công ty niêm yết, vừa thừa nhận đã bán ra quá nhiều một loại cổ phiếu ưu đãi dùng để tài trợ cho việc mua bitcoin.",
          "Ngày 15/12 (giờ UTC), trên podcast Bitcoin Treasuries, CJ Jain, Giám đốc quan hệ nhà đầu tư của Strategy, nói công ty đã \"phát hành quá mức\" (overissued) cổ phiếu ưu đãi vĩnh viễn Stretch mang mã STRC trong giai đoạn thị trường hưng phấn đầu năm 2026. Một doanh nghiệp kho bạc bitcoin lớn như Strategy hiếm khi công khai nhận sai sót như vậy.",
          "STRC được thiết kế để giao dịch quanh mệnh giá 100 USD. Từ giữa tháng 5, giá cổ phiếu này nằm dưới mệnh giá và có lúc xuống 71,25 USD. Strategy đã nâng lợi suất lên 12%, nhưng việc phát hành mới dưới mệnh giá bị chặn, nên công ty chuyển sang mua lại chính STRC với quy mô hàng trăm triệu USD và giảm tốc độ mua bitcoin. Công ty gọi cách làm mới là \"two-way issuance\", tức phát hành theo hai chiều.",
          "Jain nhìn lại giai đoạn từ tháng 2 đến tháng 5: khi nhu cầu với STRC quá nóng, công ty lẽ ra không nên nâng cổ tức để bán thêm, và không nên đưa toàn bộ số tiền huy động vào bitcoin ngay lập tức mà phải để lại một phần tiền mặt cho cổ tức và mua lại. Ông nhấn mạnh mô hình của Strategy được thiết kế để \"antifragile\", tức không bị phá vỡ hay về 0 khi thị trường đảo chiều.",
          "Với nhà đầu tư, điểm cần theo dõi là tốc độ mua lại STRC, lượng bitcoin Strategy còn mua thêm trong các quý tới, và mức lợi suất công ty phải trả để giữ giá cổ phiếu ưu đãi quanh mệnh giá. Việc không thể phát hành dưới mệnh giá cũng có nghĩa công cụ huy động vốn chủ lực này chỉ chạy được khi giá cổ phiếu nằm trên 100 USD."
        ]
      }
    ],
    "tags": ["Strategy", "STRC", "Bitcoin"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Decrypt (15/12/2026)", "url": "https://decrypt.co/385190/saylos-strategy-admits-overissued-strc-fuel-bitcoin-buying" }
  },
  {
    "slug": "strategy-strc-overissue-admission-bitcoin-buying-ja",
    "image": "/thumbs/strategy-strc-overissue-admission-bitcoin-buying-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "title": "ストラテジー、優先株STRCの「過剰発行」を認める…自社株買いとビットコイン購入の減速へ",
    "excerpt": "投資家向け広報責任者のCJ・ジャイン氏はポッドキャストで、2026年初めの熱気の中で永久優先株ストレッチ（STRC）を過剰に発行したと認めた。STRCは一時71.25ドルまで下がり、同社は配当率を12%に上げたうえで自社株買いに転じた。",
    "summary": [
      "ストラテジーの投資家向け広報責任者CJ・ジャイン氏が、ポッドキャスト「Bitcoin Treasuries」で、2026年初めの市場の熱気の中で永久優先株ストレッチ（STRC）を「過剰発行」したと認めた。",
      "STRCは額面100ドル前後での取引を想定していたが、5月中旬以降は100ドルを下回り、最安値は71.25ドル。配当率を12%に上げても額面以下の新規発行はできず、数億ドル規模の自社株買いに転じた。",
      "ジャイン氏は2〜5月に配当引き上げを控え、調達資金を全額すぐビットコインに振り向けず現金を残すべきだったと振り返り、設計は「アンチフラジャイル」だと述べた。"
    ],
    "body": [
      {
        "p": [
          "ビットコインを財務に抱える上場企業として最大規模のストラテジー（旧マイクロストラテジー）が、ビットコイン購入の原資に使う優先株を売りすぎたと認めた。",
          "12月15日（UTC）、ポッドキャスト「Bitcoin Treasuries」で、投資家向け広報責任者のCJ・ジャイン氏は、2026年初めの熱狂の中で永久優先株「ストレッチ」、コードSTRCを「過剰発行」（overissued）だったと述べた。ビットコイン財務を掲げる大手が誤りを認めるのは異例だ。",
          "STRCは額面100ドル前後での取引を想定して設計された。しかし5月中旬以降は100ドルを下回って推移し、最安値は71.25ドル。ストラテジーは配当率を12%まで引き上げたが、額面を下回る新規発行はできなくなり、直近では数億ドル規模のSTRC自社株買いと、ビットコイン購入のペースダウンに方針を変えた。同社はこれを「two-way issuance」と呼んでいる。",
          "ジャイン氏は2月から5月を振り返り、需要が過熱していた時期に配当の引き上げを見送り、調達した資金を全額すぐビットコインに投じず、配当や自社株買いに使う現金を残すべきだったと語った。同氏は、この設計が「アンチフラジャイル」、つまり壊れたりゼロになったりしない形だと強調している。",
          "今後見るべきは、STRCの買い戻しのペースとストラテジーが追加で買うビットコインの量、そして優先株の価格を額面近くに保つために支払う配当率だ。額面以下で発行できないという制約は、株価が100ドルを上回っているときしかこの主要な資金調達手段が動かないことを意味する。"
        ]
      }
    ],
    "tags": ["ストラテジー", "STRC", "ビットコイン"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Decrypt (2026-12-15)", "url": "https://decrypt.co/385190/saylos-strategy-admits-overissued-strc-fuel-bitcoin-buying" }
  },
  {
    "slug": "strategy-chengren-strc-youxian-gu-guoliang-faxing-zh-tw",
    "image": "/thumbs/strategy-chengren-strc-youxian-gu-guoliang-faxing-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Strategy 承認 STRC 優先股「過度發行」…轉向回購、放慢買幣腳步",
    "excerpt": "投資人關係主管 CJ Jain 在 Podcast 中承認，公司在 2026 年初市場熱潮中過度發行了永久優先股 Stretch（STRC）。STRC 一度跌至 71.25 美元，公司把股息率提高到 12% 後轉為回購。",
    "summary": [
      "Strategy 投資人關係主管 CJ Jain 在 Bitcoin Treasuries Podcast 上承認，公司在 2026 年初的市場熱潮中「過度發行」了永久優先股 Stretch（STRC）。",
      "STRC 原本設計在 100 美元面額附近交易，但 5 月中旬後一直低於面額，最低 71.25 美元；公司把股息率提高到 12%，仍無法低於面額增發，於是轉為數億美元規模的回購。",
      "Jain 回顧說，2 至 5 月需求過熱時應避免調高股息，也不該把募得資金全數立刻投入比特幣，而要留下現金；他強調這套設計「反脆弱」。"
    ],
    "body": [
      {
        "p": [
          "持有比特幣規模最大的上市企業 Strategy（前 MicroStrategy）承認，用來買幣的優先股賣得太多。",
          "12 月 15 日（UTC），投資人關係主管 CJ Jain 在 Bitcoin Treasuries Podcast 上表示，公司在 2026 年初市場熱潮中對永久優先股「Stretch」（代號 STRC）「過度發行」（overissued）。對這家以比特幣財務聞名的公司而言，公開承認失誤相當罕見。",
          "STRC 的設計是在 100 美元面額附近交易，但 5 月中旬之後一直低於面額，最低跌到 71.25 美元。Strategy 把股息率提高到 12%，仍無法在面額以下增發，近期轉向回購數億美元規模的 STRC，並放慢買幣速度，公司稱之為「two-way issuance」。",
          "Jain 回顧 2 月到 5 月的情況說，需求過熱時不該調高股息，也不該把募到的錢全部立刻投入比特幣，而要留下一部分現金支付股息與回購。他強調 Strategy 的設計「反脆弱」（antifragile），不會被折斷、不會歸零。",
          "接下來要觀察的是 STRC 的回購速度、Strategy 之後還會買多少比特幣，以及為把優先股價格維持在面額附近要付出的股息率。不能在面額以下增發，也意味著這項主要籌資工具只有在股價高於 100 美元時才能運作。"
        ]
      }
    ],
    "tags": ["Strategy", "STRC", "比特幣"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Decrypt (2026-12-15)", "url": "https://decrypt.co/385190/saylos-strategy-admits-overissued-strc-fuel-bitcoin-buying" }
  },
  // C46 (2026-12-16 03:40 KST) — BTC 손실 보유 60.7%·11년 최고 + 미국 11월 근원 PPI 충격(The Block 16:05·Cointelegraph 18:03 UTC) 3개 언어
  {
    "slug": "bitcoin-lo-thuc-hien-607-nhat-11-nam-ppi-thang-11",
    "image": "/thumbs/bitcoin-lo-thuc-hien-607-nhat-11-nam-ppi-thang-11.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "60,7% nguồn cung Bitcoin đang lỗ, cao nhất 11 năm… PPI lõi tháng 11 của Mỹ gấp đôi dự báo",
    "excerpt": "K33 cho biết 60,7% lượng BTC đang lưu hành nằm dưới giá vốn, cao nhất trong 11 năm qua. Cùng ngày, PPI lõi của Mỹ tăng 0,4%, gấp đôi dự báo, và BTC có lúc về vùng 44.000 USD.",
    "summary": [
      "K33 Research: 60,7% nguồn cung Bitcoin đang lỗ, vượt đỉnh 55,1% của bear market 2022 và 60,6% hồi tháng 2/2019, cao nhất trong 11 năm, lần gần nhất cao hơn là tháng 1/2015 với 64,2%.",
      "Tỷ trọng nhà nắm giữ dài hạn giảm từ 78,5% xuống 73,7% trong 10 ngày; Glassnode ghi nhận hơn 250 triệu USD lệnh mua chờ ở vùng 38.000–41.000 USD, giá thực hiện khoảng 51.000 USD.",
      "PPI lõi tháng 11 của Mỹ tăng 0,4% so với dự báo 0,2%, PPI tổng giảm 0,1%; các quỹ ETF bitcoin niêm yết tại Mỹ rút ròng 289 triệu USD phiên 14/12, hợp đồng tương lai bị thanh lý 451 triệu USD trong 24 giờ."
    ],
    "body": [
      {
        "p": [
          "Phần lớn bitcoin đang lưu hành hiện được nắm giữ dưới giá mua vào, tỷ lệ cao nhất trong 11 năm.",
          "Ngày 15/12, K33 Research cho biết 60,7% nguồn cung Bitcoin đang lưu hành nằm trong vùng lỗ, theo tính toán của nhà phân tích Vetle Lunde. Con số này vượt đỉnh 55,1% của bear market 2022 và 60,6% ghi nhận tháng 2/2019, chỉ thấp hơn mức 64,2% của tháng 1/2015.",
          "Cùng báo cáo, tỷ trọng nhà nắm giữ dài hạn (LTH) trong nguồn cung giảm từ 78,5% xuống 73,7% trong 10 ngày. K33 nêu khả năng một phần số coin này được chuyển sang các địa chỉ ẩn khóa công khai vì lo ngại máy tính lượng tử và AI có thể giải mã.",
          "Ở phía lực cầu, Glassnode ghi nhận hơn 250 triệu USD lệnh mua đang chờ trên Binance và Coinbase trong vùng 38.000–41.000 USD, còn giá thực hiện (giá vốn trung bình của toàn thị trường) khoảng 51.000 USD. Thị trường quyền chọn Derive đang định giá 74–81% khả năng BTC đóng cửa dưới 50.000 USD vào ngày 25/12.",
          "Cùng ngày, dữ liệu giá sản xuất (PPI) tháng 11 của Mỹ cho thấy PPI tổng giảm 0,1%, ít hơn mức giảm 0,2% mà thị trường dự báo, chủ yếu do năng lượng giảm 6,8%; so với cùng kỳ năm trước PPI tăng 5,7%. Nhưng PPI lõi, loại bỏ thực phẩm và năng lượng, tăng 0,4%, gấp đôi dự báo 0,2%, với nhóm dịch vụ tăng 0,5%. Con số này đưa khả năng Fed tăng lãi suất thêm một lần vào tháng 1 trở lại bàn thảo.",
          "Dòng tiền cũng cho thấy sức ép. Các quỹ ETF bitcoin niêm yết tại Mỹ rút ròng 289 triệu USD trong phiên thứ Hai 14/12, ba phiên liền mất tổng cộng 527 triệu USD, và trong 24 giờ có 451 triệu USD hợp đồng tương lai bị thanh lý, trong đó 349 triệu USD là vị thế mua. Khi 60,7% nguồn cung đang lỗ, mỗi nhịp hồi giá đều có thể gặp người muốn bán để thoát vốn, nên điều cần theo dõi là lực mua ở vùng 38.000–41.000 USD có hấp thụ được lượng coin đó hay không."
        ]
      }
    ],
    "tags": ["Bitcoin", "K33", "PPI"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "The Block (15/12/2026)", "url": "https://www.theblock.co/news/markets/2026-12-15-share-bitcoin-supply-held-at-loss-11-year-high-btc-erases-first-weekly-gain-since-october-455632" }
  },
  {
    "slug": "bitcoin-loss-supply-607-11-year-high-ppi-ja",
    "image": "/thumbs/bitcoin-loss-supply-607-11-year-high-ppi-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "title": "ビットコインの6割超が含み損、11年ぶり高水準…米11月コアPPIは予想の2倍",
    "excerpt": "K33は、流通するBTCの60.7%が取得単価を下回り、2015年1月以来の高さになったと指摘した。同日発表の米コアPPIは前月比0.4%と予想の2倍になり、BTCは4万4,000ドル近辺まで下げた。",
    "summary": [
      "K33リサーチによると、流通するビットコインの60.7%が含み損の状態にあり、2022年弱気相場の55.1%、2019年2月の60.6%を上回り、2015年1月（64.2%）以来11年ぶりの高水準となった。",
      "長期保有者の比率は10日間で78.5%から73.7%へ低下。グラスノードは3万8,000〜4万1,000ドルに2億5,000万ドル超の買い注文が待つとし、実現価格は約5万1,000ドル。",
      "米11月のコアPPIは前月比0.4%で予想の2倍、総合PPIは0.1%減。米現物ビットコインETFは12月14日に2億8,900万ドルの純流出、24時間の先物清算は4億5,100万ドルに達した。"
    ],
    "body": [
      {
        "p": [
          "流通しているビットコインの多くが、買値より安い水準で保有されている。11年ぶりの水準だ。",
          "K33リサーチは12月15日、流通するビットコインの60.7%が含み損の状態にあると発表した。アナリストのヴェトレ・ルンデ氏の集計で、2022年弱気相場の高値55.1%と2019年2月の60.6%を上回る。これより高いのは2015年1月の64.2%だけになる。",
          "同じ報告では、長期保有者（LTH）が供給に占める比率が10日間で78.5%から73.7%へ下がった。K33は、量子コンピューターやAIによる解読を警戒して、公開鍵を隠すアドレスへ移した分が含まれる可能性にも触れている。",
          "買い注文は下に控える。グラスノードによると、バイナンスとコインベースには3万8,000〜4万1,000ドルの範囲に2億5,000万ドル超の買い注文が待ち、実現価格（市場全体の平均取得単価）は約5万1,000ドル。デライブのオプション市場は、12月25日に5万ドルを下回って終わる確率を74〜81%と織り込んでいる。",
          "同日発表された米11月の生産者物価指数（PPI）は、総合が前月比0.1%減と、市場予想の0.2%減より小幅な下げにとどまった。エネルギーが6.8%下がった影響で、前年同月比では5.7%上昇している。食品とエネルギーを除くコアPPIは0.4%上昇と、予想0.2%の2倍になり、サービスは0.5%上がった。1月のFRB追加利上げ観測が意識される内容だ。",
          "資金面の圧力も続く。米現物ビットコインETFは12月14日（月）に2億8,900万ドルの純流出となり、3営業日で5億2,700万ドルが抜けた。24時間で4億5,100万ドルの先物が清算され、うち3億4,900万ドルは買い建てだった。60.7%が含み損という状態では戻り局面ごとに売りが出やすい。3万8,000〜4万1,000ドルの買いがその供給を吸収できるかが次の焦点になる。"
        ]
      }
    ],
    "tags": ["ビットコイン", "K33", "PPI"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "The Block (2026-12-15)", "url": "https://www.theblock.co/news/markets/2026-12-15-share-bitcoin-supply-held-at-loss-11-year-high-btc-erases-first-weekly-gain-since-october-455632" }
  },
  {
    "slug": "bitcoin-kuisun-chicang-607-11-nian-xingao-ppi-zh-tw",
    "image": "/thumbs/bitcoin-kuisun-chicang-607-11-nian-xingao-ppi-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "title": "比特幣六成以上持倉陷虧損、創 11 年新高…美 11 月核心 PPI 為預期兩倍",
    "excerpt": "K33 指出，流通中的比特幣有 60.7% 處於虧損，是 2015 年 1 月以來最高。同日公布的美國 11 月核心 PPI 月增 0.4%、為預期兩倍，比特幣一度跌向 4.4 萬美元。",
    "summary": [
      "K33 Research 指出，流通中的比特幣有 60.7% 處於虧損，超過 2022 年熊市高點的 55.1% 與 2019 年 2 月的 60.6%，為 2015 年 1 月（64.2%）以來 11 年新高。",
      "長期持有者占比 10 天內由 78.5% 降至 73.7%；Glassnode 指 3.8 萬至 4.1 萬美元區間有逾 2.5 億美元買單等待，實現價格約 5.1 萬美元。",
      "美國 11 月核心 PPI 月增 0.4%，是預期的兩倍，整體 PPI 月減 0.1%；美國現貨比特幣 ETF 12 月 14 日淨流出 2.89 億美元，24 小時期貨清算 4.51 億美元。"
    ],
    "body": [
      {
        "p": [
          "流通中的比特幣，多數現在是賠錢的持倉，比例創下 11 年新高。",
          "K33 Research 12 月 15 日指出，流通中的比特幣有 60.7% 處於虧損，這是分析師 Vetle Lunde 的統計。數字超過 2022 年熊市高點的 55.1% 與 2019 年 2 月的 60.6%，只低於 2015 年 1 月的 64.2%。",
          "同一份報告顯示，長期持有者（LTH）占供給的比重在 10 天內從 78.5% 降到 73.7%。K33 也提到，其中一部分可能因為擔心量子電腦與 AI 破解加密，而移到隱藏公鑰的地址。",
          "買盤則在下方等待。Glassnode 指出，幣安與 Coinbase 在 3.8 萬至 4.1 萬美元區間有逾 2.5 億美元買單，實現價格（全市場平均成本）約 5.1 萬美元。Derive 選擇權市場反映，比特幣在 12 月 25 日收在 5 萬美元以下的機率為 74% 至 81%。",
          "同一天公布的美國 11 月生產者物價指數（PPI），整體月減 0.1%，減幅小於市場預期的 0.2%，主要受能源下跌 6.8% 影響，年增 5.7%。剔除食品與能源的核心 PPI 月增 0.4%，是預期 0.2% 的兩倍，服務類上漲 0.5%，讓 1 月聯準會再升息的疑慮回到市場。",
          "資金面同樣承壓。美國現貨比特幣 ETF 在 12 月 14 日（週一）淨流出 2.89 億美元，3 個交易日合計流出 5.27 億美元；24 小時內期貨清算 4.51 億美元，其中多單 3.49 億美元。六成以上持倉虧損，意味每次反彈都可能遇到解套賣壓，3.8 萬至 4.1 萬美元的買單能否吸收，是接下來要看的重點。"
        ]
      }
    ],
    "tags": ["比特幣", "K33", "PPI"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "The Block (2026-12-15)", "url": "https://www.theblock.co/news/markets/2026-12-15-share-bitcoin-supply-held-at-loss-11-year-high-btc-erases-first-weekly-gain-since-october-455632" }
  },
  // C45 (2026-12-15 20:50 GST) — 시바리움 웹·익스플로러 Cloudflare 장애(12/12)·개발자 "체인 정상" (3개 언어)
  {
    "slug": "shibarium-shib-io-shibariumscan-cloudflare-outage-chain-healthy",
    "image": "/thumbs/shibarium-shib-io-shibariumscan-cloudflare-outage-chain-healthy.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Shibarium mất shib.io và Shibariumscan vì Cloudflare… dev khẳng định chuỗi vẫn chạy, không phải sập mạng",
    "excerpt": "Ngày 12/12, website shib.io, trang tài liệu và explorer Shibariumscan không truy cập được vì Cloudflare không tới được server gốc. Nhà phát triển Mazrael nói block, validator và checkpoint vẫn bình thường, explorer có lại ngay trong ngày.",
    "summary": [
      "Ngày 12/12, shib.io, trang tài liệu dự án và Shibariumscan mất kết nối do Cloudflare không tới được server gốc; explorer trở lại trong cùng ngày.",
      "Nhà phát triển Mazrael khẳng định Shibarium vẫn tạo block, validator và checkpoint khỏe mạnh — sự cố nằm ở lớp web, không phải ở chuỗi.",
      "Số giao dịch 24 giờ trên Shibarium ghi nhận 404; các hợp đồng ERC-4337 và nền tảng Eternity Hub vẫn chạy trên chuỗi."
    ],
    "body": [
      {
        "p": [
          "Ngày 12/12, người dùng Shiba Inu không mở được shib.io, trang tài liệu của dự án và explorer Shibariumscan. Nguyên nhân được nhà phát triển lâu năm của hệ sinh thái là Mazrael nêu trong một bài đăng cùng ngày: Cloudflare không tới được server gốc của các trang này. Ông cũng chia sẻ link explorer, bridge, stake, claim và trang tình trạng riêng để người dùng tra cứu trong lúc chờ.",
          "Trong bài đăng, Mazrael viết Shibarium không gặp vấn đề gì: block, validator và checkpoint đều khỏe mạnh. Đây là điểm cần tách rõ, vì một trang web hay explorer dừng hoạt động chỉ chặn đường vào dữ liệu, còn chuỗi phía sau vẫn có thể đang chạy. Explorer Shibariumscan sau đó hoạt động trở lại trong ngày 12/12, lỗi Cloudflare trước đó không còn hiển thị.",
          "Số liệu đi kèm lại cho thấy mức sử dụng mạng ở mức thấp: tổng giao dịch 24 giờ ghi nhận 404. Con số này tính cả ngày chứ không riêng khoảng thời gian gián đoạn, nên không đủ để nói sự cố web có làm giảm hoạt động hay không."
        ]
      },
      {
        "p": [
          "Song song với sự cố, mảng hạ tầng của hệ sinh thái vẫn có thêm phần mới. Ngày 28/11, Mazrael ra mắt Eternity Hub, nền tảng on-chain cho game thẻ Shiba Eternity, và đưa 448.907 thẻ do người chơi giành được lên chuỗi. Bản ghi chú cập nhật sau đó bổ sung Shadow Santa, một boss cốt truyện giới hạn thời gian trong chế độ chơi có AI.",
          "Ngày 8/12, ông nói đang đặt nền cho tài khoản thông minh, riêng tư và an toàn lượng tử trên Shibarium, dẫn các phiên bản ERC-4337 EntryPoint 0.6, 0.7 và 0.8. EntryPoint 0.7, bản mà các bản demo tài khoản hậu lượng tử trên Ethereum dùng, đã có sẵn trên Shibarium. Chuỗi này cũng đã có opcode Cancun, hỗ trợ ghép cặp BN254 cho chứng minh không tiết lộ thông tin, các factory CreateX và Arachnid, cùng hợp đồng PoseidonT3 và PoseidonT4 đã xác minh tại địa chỉ Ethereum tương ứng; Shibarium dùng chain ID 109.",
          "Với người dùng, việc cần theo dõi là thời gian hoạt động của shib.io và explorer, số giao dịch hằng ngày sau khi trang trở lại, và các bản cập nhật hợp đồng mà Mazrael công bố. Các bước chuyển tài sản qua bridge vẫn nên kiểm tra trên trang tình trạng trước khi ký giao dịch."
        ]
      }
    ],
    "tags": ["Shibarium", "SHIB", "Cloudflare"],
    "coins": ["SHIB"],
    "author": "market",
    "source": { "name": "U.Today (13/12/2026)", "url": "https://u.today/shiba-inu-developer-addresses-shibarium-website-outage-is-network-safe" }
  },
  {
    "slug": "shibarium-website-explorer-down-cloudflare-dev-says-chain-fine-ja",
    "image": "/thumbs/shibarium-website-explorer-down-cloudflare-dev-says-chain-fine-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Shibarium、公式サイトとエクスプローラーがCloudflare障害で停止…開発者「チェーンは正常」",
    "excerpt": "12月12日、shib.ioとドキュメント、ShibariumscanがCloudflareからオリジンサーバーに到達できず閲覧不能になった。開発者のMazrael氏はブロック生成・バリデータ・チェックポイントに異常はないと説明し、エクスプローラーは同日中に復旧した。",
    "summary": [
      "12月12日、shib.io・ドキュメント・ShibariumscanがCloudflare経由で接続できなくなり、エクスプローラーは同日中に復旧した。",
      "開発者のMazrael氏は、ブロック生成・バリデータ・チェックポイントはいずれも健全で、障害はWeb側だと説明した。",
      "直近24時間の取引数は404件。ERC-4337のスマートアカウント基盤とEternity Hubはオンチェーンで稼働を続けている。"
    ],
    "body": [
      {
        "p": [
          "12月12日、Shiba Inuの利用者はshib.io、プロジェクトのドキュメント、ブロックエクスプローラーのShibariumscanを開けなくなった。理由について、エコシステムで長く開発を担うMazrael氏が同日の投稿で説明した。Cloudflareがこれらのサイトのオリジンサーバーに到達できず、同氏はエクスプローラーやブリッジ、ステーク、クレーム、稼働状況の各ページへの代替リンクを併せて示した。",
          "同氏は投稿で、Shibarium自体に問題はなく、ブロック、バリデータ、チェックポイントはいずれも健全だと述べた。ここは分けて見る必要がある。サイトやエクスプローラーが止まってもデータへの入り口が塞がるだけで、背後のチェーンは動き続けていることがある。Shibariumscanは同日中に復旧し、それまで表示されていたCloudflareのエラーも消えた。",
          "一方で利用状況の数字は低い水準にある。直近24時間の取引数は404件だった。この数字は丸1日分であり、障害の時間帯だけを切り出したものではないため、Web側の停止が利用を減らしたかどうかまでは分からない。"
        ]
      },
      {
        "p": [
          "障害とは別に、基盤の整備は続いている。Mazrael氏は11月28日、カードゲームShiba Eternity向けのオンチェーンプラットフォームEternity Hubを公開し、プレイヤーが獲得した44万8,907枚のカードをShibarium上に移した。その後のパッチノートでは、AI対戦モードに期間限定のストーリーボス「Shadow Santa」を追加している。",
          "12月8日の投稿では、Shibariumにスマートアカウント、プライバシー、量子耐性アカウントの土台を敷いていると説明し、ERC-4337 EntryPointの0.6、0.7、0.8を挙げた。イーサリアムのポスト量子アカウントのデモが使うEntryPoint 0.7はすでにShibariumで稼働している。Cancunのオペコード、ゼロ知識証明向けのBN254ペアリング、CreateXとArachnidのファクトリー、イーサリアム上のアドレスで検証済みのPoseidonT3とPoseidonT4も揃う。ShibariumのチェーンIDは109だ。",
          "利用者にとっての確認点は、shib.ioとエクスプローラーの稼働状況、復旧後の1日あたり取引数、そしてMazrael氏が公表するコントラクト更新だ。ブリッジで資産を移す前に、稼働状況のページで状態を見てから署名するのが安全である。"
        ]
      }
    ],
    "tags": ["Shibarium", "SHIB", "Cloudflare"],
    "coins": ["SHIB"],
    "author": "market",
    "source": { "name": "U.Today (2026-12-13)", "url": "https://u.today/shiba-inu-developer-addresses-shibarium-website-outage-is-network-safe" }
  },
  {
    "slug": "shibarium-wangzhan-liulanqi-cloudflare-guzhang-lian-shang-zhengchang-zh-tw",
    "image": "/thumbs/shibarium-wangzhan-liulanqi-cloudflare-guzhang-lian-shang-zhengchang-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Shibarium 官網與區塊瀏覽器因 Cloudflare 故障離線…開發者：鏈本身運作正常",
    "excerpt": "12 月 12 日，shib.io、官方文件與 Shibariumscan 因 Cloudflare 無法連到來源伺服器而無法開啟。開發者 Mazrael 表示區塊、驗證者與檢查點都正常，瀏覽器已於同日恢復。",
    "summary": [
      "12 月 12 日 shib.io、文件與 Shibariumscan 無法連線，原因是 Cloudflare 到不了來源伺服器；瀏覽器當天恢復。",
      "開發者 Mazrael 說明 Shibarium 的區塊、驗證者與檢查點皆正常，問題出在網站層而非鏈上。",
      "近 24 小時交易數為 404 筆；ERC-4337 智慧帳戶基礎與 Eternity Hub 仍在鏈上運作。"
    ],
    "body": [
      {
        "p": [
          "12 月 12 日，Shiba Inu 使用者無法開啟 shib.io、專案文件與區塊瀏覽器 Shibariumscan。長期參與生態開發的 Mazrael 在同日發文說明原因：Cloudflare 無法連到這些網站的來源伺服器。他同時附上瀏覽器、跨鏈橋、質押、領取與狀態頁面的替代連結，供使用者在等待期間查詢。",
          "他在文中強調 Shibarium 本身沒有問題，區塊、驗證者與檢查點都維持正常。這一點需要分開看：網站或瀏覽器停擺只會擋住資料入口，背後的鏈可能仍在運作。Shibariumscan 隨後在同一天恢復，原本顯示的 Cloudflare 錯誤也消失。",
          "使用量的數字則偏低。近 24 小時的鏈上交易數為 404 筆。這個數字涵蓋完整一天，並非只計算斷線時段，因此無法判斷網站中斷是否讓使用量下滑。"
        ]
      },
      {
        "p": [
          "與故障同時，底層建設仍在推進。Mazrael 於 11 月 28 日推出卡牌遊戲 Shiba Eternity 的鏈上平台 Eternity Hub，把玩家獲得的 448,907 張卡牌搬到 Shibarium。之後的更新說明加入期間限定的故事頭目 Shadow Santa，放在 AI 對戰模式中。",
          "12 月 8 日的發文提到，團隊正為 Shibarium 鋪設智慧、隱私與抗量子帳戶的基礎，並列出 ERC-4337 EntryPoint 0.6、0.7、0.8 三個版本。以太坊抗量子帳戶示範所用的 EntryPoint 0.7 已在 Shibarium 上線。鏈上另有 Cancun 操作碼、供零知識證明使用的 BN254 配對、CreateX 與 Arachnid 工廠，以及在以太坊對應位址完成驗證的 PoseidonT3 與 PoseidonT4。Shibarium 的鏈 ID 為 109。",
          "對使用者來說，接下來要留意 shib.io 與瀏覽器的可用性、恢復後的每日交易數，以及 Mazrael 公布的合約更新。若要透過跨鏈橋移動資產，先到狀態頁確認再簽署交易較為穩妥。"
        ]
      }
    ],
    "tags": ["Shibarium", "SHIB", "Cloudflare"],
    "coins": ["SHIB"],
    "author": "market",
    "source": { "name": "U.Today (2026-12-13)", "url": "https://u.today/shiba-inu-developer-addresses-shibarium-website-outage-is-network-safe" }
  },
  // C45 (2026-12-15 20:50 GST) — 스텔라 스테이블코인 공급 사상 최대 5억7,200만 달러(DefiLlama, 12/15) 3개 언어
  {
    "slug": "stellar-stablecoin-ky-luc-572-trieu-usd-usdc-pyusd",
    "image": "/thumbs/stellar-stablecoin-ky-luc-572-trieu-usd-usdc-pyusd.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Stablecoin trên Stellar lập kỷ lục 572 triệu USD… USDC và PYUSD kéo thanh khoản lên đỉnh mới",
    "excerpt": "Dữ liệu DefiLlama cho thấy tổng cung stablecoin trên Stellar đạt 572,0 triệu USD ngày 15/12, đỉnh mới trong chuỗi số liệu từ tháng 5/2022. USDC thêm 48,8 triệu USD trong một tuần, PYUSD tăng khoảng 2,5 lần.",
    "summary": [
      "Tổng stablecoin trên Stellar đạt 572,0 triệu USD ngày 15/12, tăng 18,6% trong tuần từ 482,1 triệu USD ngày 8/12 và là mức cao nhất trong chuỗi dữ liệu DefiLlama từ tháng 5/2022.",
      "USDC tăng 48,8 triệu USD lên 428,2 triệu USD, riêng khoảng 35,3 triệu USD vào trong 24 giờ; PYUSD từ 26,7 triệu USD lên 68,0 triệu USD.",
      "XLM giao dịch quanh 0,119 USD, giảm 2,2% trong 24 giờ; lượng stablecoin tăng không đồng nghĩa nhu cầu nắm giữ XLM tăng theo."
    ],
    "body": [
      {
        "p": [
          "Tổng cung stablecoin trên mạng Stellar đạt 572,0 triệu USD vào ngày 15/12, theo dữ liệu DefiLlama mà BSCN kiểm tra. Đây là đỉnh của chuỗi số liệu Stellar mà DefiLlama ghi từ tháng 5/2022.",
          "Một tuần trước, ngày 8/12, con số này là 482,1 triệu USD, tức tăng 18,6%. Đỉnh trước đó là 563,5 triệu USD ghi nhận ngày 11/12. So với cùng ngày năm ngoái, 15/12/2025, mạng lưới giữ 217,2 triệu USD stablecoin, tức hiện tại đã hơn gấp đôi."
        ]
      },
      {
        "p": [
          "Hai loại tiền đô la làm gần như toàn bộ phần tăng. USDC do Circle phát hành tăng từ 379,4 triệu USD lên 428,2 triệu USD trong tuần, thêm 48,8 triệu USD. Phần lớn đến trong ngày cuối: USDC ở mức 392,9 triệu USD ngày 14/12, nghĩa là khoảng 35,3 triệu USD vào trong 24 giờ.",
          "PayPal USD bổ sung phần còn lại. Cung PYUSD trên Stellar tăng từ 26,7 triệu USD ngày 8/12 lên 68,0 triệu USD ngày 11/12, khoảng 2,5 lần, và giữ nguyên từ đó.",
          "Kiểm tra trực tiếp trên sổ cái Stellar, USDC đang lưu hành khoảng 439,4 triệu USD trên tài khoản thường, hợp đồng thông minh và bể thanh khoản, với 2.649.282 tài khoản được cấp quyền nắm giữ. Các stablecoin khác gần như không đổi: MoneyGram USD và YLDS của Figure mỗi loại khoảng 25,4 triệu USD, EUR CoinVertible 16,1 triệu euro, EURC 4,2 triệu euro, AUDD 1,8 triệu đô la Australia. Dữ liệu không cho biết ai là bên đúc số token mới."
        ]
      },
      {
        "p": [
          "Giá XLM đứng quanh 0,119 USD lúc 12:15 UTC ngày 15/12, giảm 2,2% trong 24 giờ, vốn hóa khoảng 4,23 tỷ USD theo CoinGecko. Kỷ lục stablecoin xuất hiện ba ngày sau khi có báo cáo tổng cung stablecoin trên Stellar tăng 146,6 triệu USD trong 30 ngày, và sau báo cáo của BlackRock ghi nhận Stellar nắm khoảng 10% thị trường tài sản thực được token hóa trị giá 31 tỷ USD.",
          "Điều cần theo dõi là tổng cung này có giữ được mức mới hay quay lại vùng cũ, và dòng tiền đô la mới đến từ đối tác nào. Stablecoin tăng giúp mạng có thêm thanh khoản định danh bằng đô la cho thanh toán và quyết toán, nhưng người dùng vẫn có thể chuyển stablecoin mà không cần giữ nhiều XLM."
        ]
      }
    ],
    "tags": ["Stellar", "Stablecoin", "USDC"],
    "coins": ["XLM"],
    "author": "market",
    "source": { "name": "BSCN (15/12/2026)", "url": "https://bsc.news/news/stellar-stablecoins-record-572-million" }
  },
  {
    "slug": "stellar-stablecoin-record-572-million-usdc-pyusd-ja",
    "image": "/thumbs/stellar-stablecoin-record-572-million-usdc-pyusd-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "title": "ステラのステーブルコイン供給が過去最高5億7,200万ドル…USDCとPYUSDが押し上げ",
    "excerpt": "DefiLlamaのデータで、ステラ上のステーブルコイン供給が12月15日に5億7,200万ドルとなり、2022年5月以降の最高を更新した。USDCは1週間で4,880万ドル増え、PYUSDは約2.5倍になった。",
    "summary": [
      "ステラのステーブルコイン供給は12月15日に5億7,200万ドルへ増え、1週間で18.6%増、DefiLlamaのステラ系列で2022年5月以来の最高値となった。",
      "USDCは4,880万ドル増の4億2,820万ドル、直近24時間だけで約3,530万ドル流入。PYUSDは2,670万ドルから6,800万ドルへ増えた。",
      "XLMは0.119ドル前後で24時間に2.2%下落。ステーブルコインの増加はXLMの保有需要の増加を意味しない。"
    ],
    "body": [
      {
        "p": [
          "ステラ上のステーブルコイン供給は12月15日に5億7,200万ドルに達した。BSCNがDefiLlamaのデータを確認したもので、同社のステラ系列で2022年5月の集計開始以降の最高値にあたる。",
          "1週間前の12月8日は4億8,210万ドルだったため、伸びは18.6%になる。直前の高値は12月11日の5億6,350万ドル。前年同日の2025年12月15日は2億1,720万ドルで、1年で2倍を超えた。"
        ]
      },
      {
        "p": [
          "増加分のほとんどは2種類のドル建てトークンによる。Circle発行のUSDCは1週間で3億7,940万ドルから4億2,820万ドルへ4,880万ドル増えた。伸びの大半は直近に入っており、12月14日の時点で3億9,290万ドルだったことから、24時間ほどで約3,530万ドルが流入した計算になる。",
          "残りを埋めたのがPayPal USDだ。ステラ上のPYUSDは12月8日の2,670万ドルから12月11日には6,800万ドルへ約2.5倍になり、その後は水準を保っている。",
          "ステラの台帳を直接確認すると、USDCは通常口座、スマートコントラクト、流動性プールを合わせて約4億3,940万ドルが流通し、保有を許可された口座は264万9,282件だった。他のステーブルコインはほぼ動いていない。MoneyGram USDとFigureのYLDSがそれぞれ約2,540万ドル、EUR CoinVertibleが1,610万ユーロ、EURCが420万ユーロ、AUDDが180万豪ドルとなる。新規発行分を誰が鋳造したかはデータに出ていない。"
        ]
      },
      {
        "p": [
          "XLMは12月15日12時15分UTC時点で0.119ドル前後、24時間で2.2%下落し、時価総額は約42億3,000万ドル（CoinGecko）。今回の記録は、ステラのステーブルコイン供給が30日間で1億4,660万ドル増えたという3日前の報道に続くもので、ブラックロックの報告書がステラを310億ドル規模のトークン化資産市場の約10%と位置づけたことにも連なる。",
          "見るべき点は、この供給が新しい水準を保つのか、元の範囲に戻るのか、そして新しいドル資金がどのパートナーから来たのかだ。ステーブルコインの増加は決済や決済網のためのドル流動性を厚くするが、利用者は多くのXLMを保有しなくてもステーブルコインを送れる。"
        ]
      }
    ],
    "tags": ["ステラ", "ステーブルコイン", "USDC"],
    "coins": ["XLM"],
    "author": "market",
    "source": { "name": "BSCN (2026-12-15)", "url": "https://bsc.news/news/stellar-stablecoins-record-572-million" }
  },
  {
    "slug": "stellar-wendingbi-chuang-572-million-meiyuan-jilu-zh-tw",
    "image": "/thumbs/stellar-wendingbi-chuang-572-million-meiyuan-jilu-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Stellar 穩定幣規模創新高 5.72 億美元…USDC 與 PYUSD 推升",
    "excerpt": "DefiLlama 數據顯示，Stellar 上的穩定幣供給在 12 月 15 日達到 5.72 億美元，是 2022 年 5 月以來最高。USDC 一週增加 4,880 萬美元，PYUSD 約成長 2.5 倍。",
    "summary": [
      "Stellar 穩定幣供給 12 月 15 日達 5.72 億美元，一週增加 18.6%，為 DefiLlama 統計自 2022 年 5 月以來最高。",
      "USDC 增加 4,880 萬美元至 4.282 億美元，其中約 3,530 萬美元在近 24 小時流入；PYUSD 從 2,670 萬美元增至 6,800 萬美元。",
      "XLM 報約 0.119 美元，24 小時下跌 2.2%；穩定幣增加不等於 XLM 持有需求同步上升。"
    ],
    "body": [
      {
        "p": [
          "Stellar 上的穩定幣總供給在 12 月 15 日達到 5.72 億美元。BSCN 核對 DefiLlama 數據後指出，這是該平台 Stellar 系列自 2022 年 5 月開始統計以來的最高值。",
          "12 月 8 日為 4.821 億美元，一週增加 18.6%。前一高點是 12 月 11 日的 5.635 億美元。與去年同日的 2025 年 12 月 15 日相比，當時網絡僅有 2.172 億美元，一年間成長超過一倍。"
        ]
      },
      {
        "p": [
          "增加的金額幾乎全由兩種美元代幣貢獻。Circle 發行的 USDC 一週從 3.794 億美元升至 4.282 億美元，增加 4,880 萬美元，其中多數集中在最後一天：12 月 14 日為 3.929 億美元，等於約 3,530 萬美元在 24 小時內流入。",
          "其餘由 PayPal USD 補上。Stellar 上的 PYUSD 從 12 月 8 日的 2,670 萬美元升至 12 月 11 日的 6,800 萬美元，約 2.5 倍，之後維持在該水準。",
          "直接查看 Stellar 帳本，USDC 在一般帳戶、智慧合約與流動性池合計約 4.394 億美元流通，獲授權持有的帳戶為 264 萬 9,282 個。其他穩定幣幾乎沒有變動：MoneyGram USD 與 Figure 的 YLDS 各約 2,540 萬美元，EUR CoinVertible 1,610 萬歐元，EURC 420 萬歐元，AUDD 180 萬澳元。數據未顯示新增代幣由誰鑄造。"
        ]
      },
      {
        "p": [
          "XLM 在 12 月 15 日 12:15 UTC 報約 0.119 美元，24 小時下跌 2.2%，市值約 42.3 億美元（CoinGecko）。這次新高出現在 Stellar 穩定幣供給 30 天增加 1.466 億美元的報導三天之後，也接在貝萊德報告指 Stellar 佔 310 億美元代幣化資產市場約一成之後。",
          "接下來要觀察的是這個水位能否維持、新的美元資金來自哪些合作方。穩定幣增加會讓網絡多一層美元流動性，用於支付與清算，但使用者轉帳穩定幣時並不需要持有大量 XLM。"
        ]
      }
    ],
    "tags": ["Stellar", "穩定幣", "USDC"],
    "coins": ["XLM"],
    "author": "market",
    "source": { "name": "BSCN (2026-12-15)", "url": "https://bsc.news/news/stellar-stablecoins-record-572-million" }
  },
  // C44 (2026-12-16 01:10 KST) — Ledger 공식 기술 포스트모템(12/15): cx_bn_rng() 난수 편향·영향 8개 앱 확정 3개 언어
  {
    "slug": "bao-cao-ky-thuat-ledger-ham-so-ngau-nhien-lech-6-bit-cuoi-taproot",
    "image": "/thumbs/bao-cao-ky-thuat-ledger-ham-so-ngau-nhien-lech-6-bit-cuoi-taproot.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Báo cáo kỹ thuật Ledger: 6 bit cuối của số ngẫu nhiên luôn là 000001… khóa Taproot có thể bị dựng lại từ chữ ký cũ",
    "excerpt": "Ledger ngày 15/12 công bố báo cáo kỹ thuật về lỗ hổng Taproot: hàm cx_bn_rng() trong Ledger OS trả về số ngẫu nhiên bị lệch, và tám ứng dụng dùng chữ ký Schnorr ở chế độ nonce ngẫu nhiên nằm trong danh sách bị ảnh hưởng.",
    "summary": [
      "Hàm cx_bn_rng() trong Ledger OS để 24 byte thấp nhất bằng 0, nên mọi kết quả đều có 6 bit cuối là 000001.",
      "Tám ứng dụng bị ảnh hưởng: Bitcoin Taproot (bản 2.5.1 trở về trước, 2.2.9 trên Nano S), Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi và Solar.",
      "Cụm từ khôi phục, chip tạo số ngẫu nhiên phần cứng và giao thức blockchain không bị ảnh hưởng; bản vá phát hành ngày 11/12."
    ],
    "body": [
      {
        "p": [
          "Ngày 15/12, Ledger công bố báo cáo kỹ thuật giải thích vì sao khóa riêng của một số người dùng Bitcoin Taproot có thể bị dựng lại chỉ từ những chữ ký đã nằm công khai trên blockchain. Theo báo cáo, lỗi nằm ở cx_bn_rng(), hàm cấp số ngẫu nhiên cho các ứng dụng trong Ledger OS: sáu bit thấp nhất của mọi kết quả luôn giống nhau là 000001. Trên X cùng ngày, hãng ví phần cứng viết: \"Với đủ số chữ ký từ cùng một địa chỉ, kẻ tấn công có thể dựng lại khóa riêng.\"",
          "Cơ chế lỗi nằm ở cách hàm này lấp đầy con số trước khi rút gọn. Với đường cong 256 bit, hàm cần 40 byte ngẫu nhiên, nhưng bộ xử lý số lớn cấp phát theo từng khối 32 byte nên 40 byte bị làm tròn thành một số 64 byte. Hàm ghi 40 byte ngẫu nhiên vào phần cao và để nguyên 24 byte thấp ở giá trị 0. Bước rút gọn sau đó chạy trên cả số 64 byte theo modulo n-1 rồi cộng 1; vì n-1 của secp256k1 chia hết cho 64, kết quả luôn là bội số của 64 cộng 1, tức sáu bit cuối cố định 000001."
        ]
      },
      {
        "p": [
          "Phần lớn chức năng bên trong hệ điều hành không bị ảnh hưởng vì số ngẫu nhiên ở đó chỉ dùng để che một phép tính trung gian. Ngoại lệ là những ứng dụng ký bằng chữ ký Schnorr ở chế độ nonce ngẫu nhiên, nơi SDK lấy thẳng kết quả của cx_bn_rng() làm nonce, khiến chữ ký trở nên đoán được một phần và mỗi chữ ký rò rỉ một ít thông tin về khóa riêng.",
          "Báo cáo xác nhận tám ứng dụng thuộc diện này: Bitcoin Taproot, Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi và Solar. Với Bitcoin, các bản ứng dụng từ 2.5.1 trở về trước trên mọi thiết bị, và bản 2.2.9 trên Nano S, là những bản có chữ ký đi qua hàm bị lỗi. Cụm từ khôi phục bí mật, chip tạo số ngẫu nhiên thật của thiết bị và bản thân các giao thức blockchain không bị ảnh hưởng, theo báo cáo.",
          "Ledger cho biết đã sửa hàm này trong bản cập nhật Ledger OS phát hành ngày 11/12, cùng các ứng dụng mới trên toàn bộ thiết bị gồm cả Nano S đã ngừng sản xuất. Bản sửa ghi ngẫu nhiên vào toàn bộ 64 byte thay vì 40 byte. Trước đó, ứng dụng Bitcoin phiên bản 2.6.0 ra ngày 12/11 đã chuyển sang nonce tổng hợp theo khuyến nghị BIP-340 và kiểm tra chữ ký trước khi gửi, nên đường tấn công vào Taproot đã bị chặn trước khi lỗi được báo. Hãng nhấn mạnh bản 2.6.0 \"không phải để đối phó sự cố này\" mà là bước gia cố chung làm trước khi biết về độ lệch."
        ]
      },
      {
        "p": [
          "Báo cáo không nêu số tiền đã bị lấy. Ledger cho biết đang phối hợp với các công ty điều tra và theo dõi dòng tiền on-chain để giám sát số tài sản liên quan và \"thực hiện các bước có thể để đóng băng khi khả thi\". Hãng cảm ơn nhà phát triển Robert Clarke, Galaxy Research và cựu giám đốc điều hành Mt. Gox Mark Karpelès, người công bố phân tích riêng về độ lệch này.",
          "Với người dùng, khuyến nghị là cập nhật Ledger OS, cài lại ứng dụng thiết bị rồi chuyển tài sản khỏi những khóa đã từng ký giao dịch. Ai đã gửi Bitcoin từ tài khoản Taproot, địa chỉ bắt đầu bằng bc1p, bằng ứng dụng Bitcoin cũ hơn 2.6.0, hoặc dùng một trong bảy ứng dụng còn lại, đều được xếp vào diện cần chuyển. Lựa chọn Ledger ưu tiên là ví mới tạo từ cụm từ khôi phục 24 từ; mức tối thiểu là chuyển sang tài khoản khác hoặc địa chỉ Native SegWit (bc1q). Người giữ Ordinals, Inscriptions hoặc Runes nên chuyển nhóm tài sản đó trước bằng ví hỗ trợ Ordinals để tránh mất hẳn.",
          "Từ nay, hãng cho biết sẽ chạy kiểm định thống kê định kỳ trên mọi hàm cấp số ngẫu nhiên trong Ledger OS và công bố kết quả cùng mỗi bản phát hành, đồng thời đưa link đánh giá bảo mật độc lập vào ghi chú phát hành khi có. Địa chỉ Taproot đã ký giao dịch trước bản vá vẫn nằm trong diện phơi nhiễm, nên việc chuyển tài sản là bước tiếp theo mà người dùng cần tự làm."
        ]
      }
    ],
    "tags": ["Ledger", "Bitcoin", "Taproot", "Bảo mật ví"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Decrypt", "url": "https://decrypt.co/385155/ledger-traces-bitcoin-taproot-key-flaw-to-randomness-bug-affecting-eight-apps" }
  },
  {
    "slug": "ledger-taproot-8-app-random-nonce-bias-ja",
    "image": "/thumbs/ledger-taproot-8-app-random-nonce-bias-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "title": "レジャーの乱数関数に偏り、下位6ビットは常に000001…タップルートの秘密鍵が署名から復元可能に、影響アプリは8本",
    "excerpt": "レジャーは12月15日、タップルートの鍵漏えい問題に関する技術報告書を公開した。原因はLedger OSの乱数関数cx_bn_rng()の偏りで、ランダムノンス方式のシュノア署名を使う8本のアプリが影響を受けた。",
    "summary": [
      "Ledger OSのcx_bn_rng()は下位24バイトを0のまま扱うため、出力の下位6ビットが常に000001になっていた。",
      "影響はビットコインタップルート（2.5.1以前、Nano Sは2.2.9）に加え、Kaspa、Qtum、Acre、Babylon Vault、Core、Hashi、Solarの計8本。",
      "リカバリーフレーズ、ハードウェア乱数生成器、ブロックチェーンのプロトコル自体は影響を受けていない。修正は12月11日に配信。"
    ],
    "body": [
      {
        "p": [
          "レジャーは12月15日、一部のビットコインタップルート利用者の秘密鍵が、すでにブロックチェーン上で公開されている署名だけから復元できた理由を説明する技術報告書を公開した。原因はLedger OSがアプリに乱数を渡す関数cx_bn_rng()にあり、返り値の下位6ビットが常に000001で固定されていた。同社はXで「同じアドレスから十分な数の署名が集まれば、攻撃者は秘密鍵を復元できる」と説明している。",
          "偏りは、関数が作業用の数をどの程度まで乱数で埋めるかにあった。256ビットの曲線では40バイトの乱数が必要だが、大きな数を扱う内部処理は32バイト単位で領域を確保するため、40バイトの要求は64バイトに切り上げられる。関数は40バイトを上位側に書き込み、下位24バイトは新規確保時の0のまま残した。続く還元処理は64バイト全体に対して法n-1で行い、最後に1を足す。secp256k1ではn-1が64で割り切れるため、結果は常に64の倍数に1を足した値、つまり下位6ビットが000001となる。",
          "OS内部のほとんどの用途では乱数は中間計算を隠すためだけに使われ、最終結果では打ち消される。例外はランダムノンス方式のシュノア署名で、SDKがcx_bn_rng()の出力をそのまま署名用ノンスとして使っていた。このため署名は一部予測可能になり、1回の署名ごとに秘密鍵の情報が少しずつ漏れた。"
        ]
      },
      {
        "p": [
          "報告書が影響を受けたと確定したのは8本のアプリで、ビットコインタップルートのほか、Kaspa、Qtum、Acre、Babylon Vault、Core、Hashi、Solarが名指しされた。ビットコインでは、Nano Sを除く全製品でアプリ2.5.1以前、Nano Sで2.2.9が該当する。リカバリーフレーズ、デバイスのハードウェア真性乱数生成器（TRNG）、ブロックチェーンのプロトコル自体は影響を受けていないとしている。",
          "レジャーは12月11日、販売終了したNano Sを含む全デバイス向けにLedger OSとデバイスアプリの修正版を配信した。修正後は作業用の数の64バイトすべてを乱数で埋める。その前の11月12日に配信されたビットコインアプリ2.6.0は、BIP-340の推奨に沿って合成ノンスを導入し、送信前に署名を検証していたため、タップルートへの攻撃経路は問題の報告前にふさがっていた。同社はこの更新が「今回の問題への対応ではなく」、偏りを知る前に行った実装の改善だったと強調した。"
        ]
      },
      {
        "p": [
          "報告書は盗まれた金額には触れていない。レジャーはオンチェーン調査と資金追跡の企業と協力し、関連資金を監視して「可能な場合は凍結するための措置」を取ると説明した。開発者のロバート・クラーク氏、ギャラクシー・リサーチ、そして独自に偏りの分析を公開したMt.Gox元CEOのマーク・カルペレス氏への謝意も記している。",
          "利用者への案内は、Ledger OSとデバイスアプリを更新したうえで、過去に署名した鍵から資金を移すことだ。bc1pで始まるタップルート口座から2.6.0より前のビットコインアプリで送金したことがある人、または残り7本の影響アプリを使う人は移行が必要になる。同社がまず勧めるのは24語のリカバリーフレーズから作った新しいウォレットで、最低限でも別の口座かNative SegWit（bc1q）アドレスへの移動とする。オーディナルズ、インスクリプション、ルーンを保有する人は、対応ウォレットを使ってそれらを先に移すよう求めている。",
          "今後はLedger OSで乱数を返すすべての関数に定期的な統計検定をかけ、リリースごとに結果を公開する。第三者の独立したセキュリティ評価へのリンクも、入手できればリリースノートに載せる方針だ。修正前に署名したタップルートのアドレスは依然として露出したままで、資金の移動は利用者自身が進める作業として残っている。"
        ]
      }
    ],
    "tags": ["レジャー", "ビットコイン", "タップルート", "ウォレットセキュリティ"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Decrypt", "url": "https://decrypt.co/385155/ledger-traces-bitcoin-taproot-key-flaw-to-randomness-bug-affecting-eight-apps" }
  },
  {
    "slug": "ledger-taproot-luanyuan-hanshu-pianyi-8-ge-yingyong-zh-tw",
    "image": "/thumbs/ledger-taproot-luanyuan-hanshu-pianyi-8-ge-yingyong-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Ledger 公布 Taproot 漏洞技術報告：亂數函式末 6 位固定為 000001…8 款 App 受影響、私鑰可由舊簽章還原",
    "excerpt": "Ledger 12 月 15 日發布技術報告，說明 Taproot 私鑰外洩的根因是 Ledger OS 亂數函式 cx_bn_rng() 出現偏差。除比特幣 Taproot 外，另有 7 款採隨機 nonce 模式 Schnorr 簽章的 App 受影響。",
    "summary": [
      "Ledger OS 的 cx_bn_rng() 讓最低 24 位元組維持為 0，因此每次輸出的最低 6 位元固定是 000001。",
      "受影響的 8 款 App 為比特幣 Taproot（2.5.1 以前版本，Nano S 為 2.2.9）、Kaspa、Qtum、Acre、Babylon Vault、Core、Hashi 與 Solar。",
      "恢復助記詞、硬體真隨機數產生器與區塊鏈協定本身都不受影響，修補程式已於 12 月 11 日發布。"
    ],
    "body": [
      {
        "p": [
          "Ledger 於 12 月 15 日發布技術報告，說明為何部分比特幣 Taproot 使用者的私鑰，只靠區塊鏈上已公開的簽章就可能被還原。報告指出問題出在 Ledger OS 提供亂數給 App 的函式 cx_bn_rng()：每次回傳值的最低 6 位元都是 000001。該公司在 X 上表示：「只要同一個地址累積足夠的簽章，攻擊者就能還原私鑰。」",
          "偏差來自函式填滿運算數的方式。以 256 位元曲線計算，函式需要 40 位元組亂數，但大數運算介面以 32 位元組為單位配置記憶體，40 位元組因此被進位成 64 位元組。函式把 40 位元組寫進高位，低位的 24 位元組則維持配置時的 0。接著的縮減步驟對整個 64 位元組以 n-1 取模再加 1；secp256k1 的 n-1 可被 64 整除，結果必定是 64 的倍數加 1，最低 6 位元就固定為 000001。",
          "在作業系統內部，多數用途只是用亂數遮蔽中間運算，最後會在結果中抵消，因此沒有影響。例外是採隨機 nonce 模式的 Schnorr 簽章：開發套件直接把 cx_bn_rng() 的輸出當成簽章 nonce，讓簽章在某種程度上可被預測，每簽一次就外洩一點私鑰資訊。"
        ]
      },
      {
        "p": [
          "報告確認共有 8 款 App 受影響：比特幣 Taproot，加上 Kaspa、Qtum、Acre、Babylon Vault、Core、Hashi 與 Solar。比特幣方面，Nano S 以外的所有產品在 App 2.5.1 及更早版本簽出的簽章會經過有問題的函式，Nano S 則是 2.2.9。恢復助記詞、裝置內的硬體真隨機數產生器（TRNG）以及區塊鏈協定本身都不受影響。",
          "Ledger 表示已於 12 月 11 日推出 Ledger OS 更新，並同步在所有裝置（含已停產的 Nano S）發布新版 App。修正後會把 64 位元組全部填滿亂數。早在 11 月 12 日推出的比特幣 App 2.6.0，就已依 BIP-340 建議改用合成 nonce 並在送出前驗證簽章，因此在漏洞被回報前就擋住 Taproot 的攻擊路徑。該公司強調，2.6.0「並非為了回應這次事件」，而是在得知偏差之前所做的實作強化。"
        ]
      },
      {
        "p": [
          "報告沒有說明被盜金額。Ledger 表示正與鏈上調查與資金追蹤公司合作，監控相關資金並「在可行時採取凍結等一切可能措施」。報告也感謝開發者 Robert Clarke、Galaxy Research，以及自行公開偏差分析的 Mt. Gox 前執行長 Mark Karpelès。",
          "對使用者的建議是：更新 Ledger OS、重新安裝裝置 App，然後把資金移出曾經簽過交易的私鑰。曾用 2.6.0 以前的比特幣 App 從 bc1p 開頭的 Taproot 帳戶轉出比特幣，或使用其餘 7 款受影響 App 的人，都屬於需要搬遷的範圍。Ledger 首選做法是以新的 24 字恢復助記詞建立錢包；最低限度也要轉到另一個帳戶或 Native SegWit（bc1q）地址。持有 Ordinals、Inscriptions 或 Runes 的人，應先用支援 Ordinals 的錢包把這些資產移走，以免永久遺失。",
          "今後 Ledger 將對 Ledger OS 中所有提供亂數的函式定期做統計檢定，並在每次版本發布時公布結果，也會在發布說明中加入第三方獨立安全評估的連結。修補前已簽過交易的 Taproot 地址仍處於曝險狀態，資金搬遷仍是用戶要自行完成的一步。"
        ]
      }
    ],
    "tags": ["Ledger", "比特幣", "Taproot", "錢包安全"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Decrypt", "url": "https://decrypt.co/385155/ledger-traces-bitcoin-taproot-key-flaw-to-randomness-bug-affecting-eight-apps" }
  },
  {
    "slug": "ca-voi-nap-135000-btc-len-san-trong-13-ngay-ky-luc",
    "image": "/thumbs/ca-voi-nap-135000-btc-len-san-trong-13-ngay-ky-luc.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Cá voi nạp 135.000 BTC lên sàn chỉ trong 13 ngày đầu tháng 12, gần gấp đôi kỷ lục cũ",
    "excerpt": "Lượng Bitcoin cá voi đưa lên sàn trong nửa đầu tháng 12 cao nhất từ trước tới nay, ba ngày nạp nhiều nhất năm đều rơi vào tháng này. Nhưng ở thị trường giao ngay, lực mua chủ động cũng đang quay lại.",
    "summary": ["Từ 1 đến 13/12, cá voi Bitcoin nạp 135.000 BTC lên sàn, gần gấp đôi kỷ lục 68.000 BTC hồi tháng 2.", "Ba ngày nạp nhiều nhất năm (6/12, 5/12, 12/12) cộng lại 64.600 BTC, khoảng 48% tổng của tháng.", "Tuần 5–11/12, khối lượng mua chủ động trên thị trường giao ngay nhiều hơn bán chủ động 33.161 BTC."],
    "body": [
      {
        "p": [
          "Trong lúc Bitcoin trượt về vùng 45.000 USD, các ví lớn đang đẩy coin lên sàn với tốc độ chưa từng thấy. Theo CryptoQuant, từ ngày 1 đến 13/12, lượng BTC cá voi nạp lên sàn giao dịch đạt 135.000 BTC, cao nhất từ trước tới nay và gần gấp đôi kỷ lục cũ 68.000 BTC lập hồi tháng 2. Nếu tính BTC ở mức 46.000 USD, số coin này trị giá khoảng 6,21 tỷ USD.",
          "Cả ba ngày cá voi nạp nhiều nhất trong năm đều nằm trong tháng 12: ngày 6/12 với 22.700 BTC, ngày 5/12 với 21.200 BTC và ngày 12/12 với 20.700 BTC. Riêng ba ngày này đã chiếm 64.600 BTC, khoảng 48% tổng lượng nạp của tháng.",
          "Thông thường, việc cá voi chuyển BTC từ ví riêng lên sàn được đọc là tín hiệu áp lực bán đang tăng, nhất là khi giá đang giảm, vì lượng coin có thể bị tung ra thị trường tăng lên và biến động giá dễ mạnh hơn. Tuy vậy, nạp lên sàn không đồng nghĩa với bán: dòng coin lớn cũng có thể đến từ việc sàn sắp xếp lại ví nội bộ, dùng dịch vụ lưu ký hay chuyển tài sản làm ký quỹ cho giao dịch phái sinh.",
          "Áp lực vẫn hiện rõ trên bảng giá. Sáng 15/12, BTC có lúc xuống 45.565 USD, thấp nhất trong một tuần, còn hợp đồng mở của hợp đồng tương lai vĩnh cửu trên các sàn giảm 3,92% trong một giờ, còn khoảng 19,33 tỷ USD.",
          "Ở chiều ngược lại, thị trường giao ngay đang có người bắt đáy. Trong tuần 5–11/12, khối lượng khớp lệnh do bên mua chủ động nhiều hơn bên bán 33.161 BTC, trái hẳn với tuần trước đó khi bên bán áp đảo 6.762 BTC. Woo Min-kyu, cây bút cộng tác của CryptoQuant, cho rằng lực mua giao ngay ở vùng giá thấp có thể hấp thụ một phần áp lực bán, nhưng vì BTC chưa giữ được trên 50.000 USD nên vẫn chưa thể nói thị trường đã tạo đáy."
        ]
      }
    ],
    "tags": ["Bitcoin", "Cá voi", "On-chain", "CryptoQuant"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블록미디어", "url": "https://www.blockmedia.co.kr/archives/1179190" }
  },
  {
    "slug": "zama-dua-ma-hoa-dong-hinh-len-testnet-bnb-chain",
    "image": "/thumbs/zama-dua-ma-hoa-dong-hinh-len-testnet-bnb-chain.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Zama đưa mã hóa đồng hình lên testnet BNB Chain… stablecoin BEP-20 giấu số dư, mainnet dự kiến năm 2027",
    "excerpt": "Sau Ethereum, giao thức mã hóa đồng hình hoàn toàn Zama đã tích hợp xong với testnet BNB Smart Chain. Ứng dụng đầu tiên nhắm tới thanh toán stablecoin, trả lương và quản lý ngân quỹ doanh nghiệp.",
    "summary": ["Zama hoàn tất tích hợp với testnet BNB Smart Chain và lên kế hoạch ra mainnet năm 2027.", "Nhà phát triển có thể tạo stablecoin BEP-20 bảo mật, tương thích chuẩn ERC-7984, bằng Solidity và SDK quen thuộc.", "Địa chỉ và thời điểm giao dịch vẫn kiểm chứng được, còn số dư và số tiền chuyển được mã hóa."],
    "body": [
      {
        "p": [
          "Quyền riêng tư trên BNB Chain vừa có thêm một bước tiến cụ thể. Zama, giao thức mã hóa đồng hình hoàn toàn (FHE), đã mở rộng hỗ trợ từ Ethereum sang testnet BNB Smart Chain, đồng thời lên kế hoạch đưa lên mainnet vào năm 2027.",
          "Các ứng dụng đầu tiên Zama nhắm tới gồm thanh toán bằng stablecoin, trả lương và quản lý ngân quỹ doanh nghiệp, những lĩnh vực mà số tiền giao dịch thường cần được giữ kín thay vì hiển thị công khai trên blockchain.",
          "Về kỹ thuật, nhà phát triển có thể dùng đúng Solidity và bộ SDK như khi làm trên Ethereum để tạo stablecoin BEP-20 dạng bảo mật, tương thích với chuẩn ERC-7984. Cách làm này giữ cho địa chỉ người dùng và thời điểm giao dịch vẫn kiểm chứng được, nhưng số dư và số tiền chuyển thì được mã hóa. Khi cần, quyền xem có thể được cấp trong một khoảng thời gian cho bên kiểm toán hoặc đơn vị tương tự.",
          "Zama không phải cái tên mới với BNB Chain. Trong sách trắng về quyền riêng tư công bố trong tháng này, BNB Chain đã nhắc tới Zama là đơn vị cung cấp công nghệ mã hóa đồng hình hoàn toàn."
        ]
      }
    ],
    "tags": ["BNB Chain", "Zama", "Quyền riêng tư", "Stablecoin"],
    "coins": ["BNB"],
    "author": "market",
    "source": { "name": "블루밍비트", "url": "https://bloomingbit.io/feed/news/126631" }
  },
  // C41 (2026-12-15 17:52 KST) 1) The Block — BTC 44,044 USD 9일 최저·ETF 3일 연속 순유출
  {
    "slug": "bitcoin-lui-ve-44044-usd-thap-nhat-9-ngay-etf-rut-rong-3-phien",
    "image": "/thumbs/bitcoin-lui-ve-44044-usd-thap-nhat-9-ngay-etf-rut-rong-3-phien.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "Bitcoin lùi về 44.044 USD, thấp nhất 9 ngày… ETF Bitcoin spot rút ròng 289 triệu USD ba phiên liền",
    "excerpt": "Đợt bán tháo lan từ chứng khoán Mỹ sang châu Á kéo Bitcoin xuống mức thấp nhất kể từ 5/12, trong khi tiền tiếp tục rời các quỹ ETF Bitcoin spot phiên thứ ba liên tiếp. Giới phân tích chỉ ra bất định vĩ mô, thanh lý đòn bẩy và áp lực bán lỗ cuối năm.",
    "summary": [
      "Bitcoin giảm 7,3% trong 24 giờ về 44.044 USD lúc 1h30 ngày 15/12 giờ ET, mức thấp nhất trong 9 ngày; ETH về 1.369 USD, giảm 7,7%",
      "Quỹ ETF Bitcoin spot tại Mỹ bị rút ròng 289 triệu USD trong phiên 14/12, phiên thứ ba liên tiếp; quỹ ETF ETH spot mất thêm 46,5 triệu USD",
      "S&P 500 giảm 1,15%, Nasdaq 1,18%, Kospi 2,36%, Nikkei 0,83%; cổ phiếu Nvidia mất 3,1%, xuống thấp nhất kể từ tháng 5/2025"
    ],
    "body": [
      {
        "p": [
          "Bitcoin ngày 15/12 rơi về quanh 44.000 USD, mức thấp nhất trong 9 ngày, khi đợt bán tháo đồng loạt trên thị trường chứng khoán Mỹ và châu Á kéo tài sản rủi ro đi xuống. Theo dữ liệu giá của The Block, BTC đứng ở 44.044 USD lúc 1h30 sáng 15/12 giờ ET, giảm 7,3% trong 24 giờ, còn ETH ở 1.369 USD, giảm 7,7%. Vùng giá này từng xuất hiện ngày 5/12, khi Bitcoin lao về khoảng 41.000 USD giữa lo ngại trí tuệ nhân tạo và máy tính lượng tử đe dọa mật mã.",
          "Áp lực lớn nhất đến từ dòng tiền qua quỹ ETF. Theo dữ liệu của Farside Investors, quỹ ETF Bitcoin spot niêm yết tại Mỹ ghi nhận 289 triệu USD rút ròng trong phiên 14/12, ngày thứ ba liên tiếp tiền ra nhiều hơn tiền vào. Quỹ ETF ETH spot mất thêm 46,5 triệu USD trong cùng phiên.",
          "Dominick John, chuyên viên phân tích tại Zeus Research, cho rằng ba lực đẩy cùng lúc: \"Đợt bán tháo đang được dẫn dắt bởi bất định vĩ mô, thanh lý đòn bẩy và nhu cầu từ tổ chức đang phai nhạt\". Ông cũng nói triển vọng lãi suất cứng rắn của Fed đang bóp khẩu vị rủi ro. Jeff Mei, giám đốc vận hành sàn BTSE, chỉ thêm hai yếu tố mùa vụ: bán lỗ để giảm thuế cuối năm và việc tổ chức tái cơ cấu danh mục trước kỳ nghỉ lễ.",
          "Chứng khoán đi cùng chiều. Chỉ số S&P 500 mất 1,15% trong phiên 14/12, Nasdaq Composite giảm 1,18%, Dow Jones 1%. Cổ phiếu Nvidia giảm 3,1%, xuống mức thấp nhất kể từ tháng 5/2025 và xóa phần tăng từ khi Jensen Huang trở lại vị trí giám đốc điều hành, theo CNBC. Sang phiên 15/12, Kospi của Hàn Quốc giảm 2,36%, Nikkei 225 của Nhật 0,83%, Hang Seng của Hong Kong 0,76%. John nói nhà giao dịch sẽ chờ số liệu giá sản xuất (PPI) của Mỹ công bố trong ngày, số đơn xin trợ cấp thất nghiệp ngày 17/12, và xem dòng tiền của hai nhóm quỹ ETF Bitcoin, ETH là thước đo nhu cầu tổ chức."
        ]
      }
    ],
    "tags": ["Bitcoin", "ETF", "Fed"],
    "coins": ["BTC", "ETH"],
    "author": "market",
    "source": { "name": "The Block", "url": "https://www.theblock.co/news/markets/2026-12-15-bitcoin-slides-44000-etf-outflows-455411" }
  },
  {
    "slug": "bitcoin-44044-dollar-9-day-low-etf-outflows-three-days-ja",
    "image": "/thumbs/bitcoin-44044-dollar-9-day-low-etf-outflows-three-days-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "ビットコイン44,044ドルへ下落、9日ぶり安値…米ビットコインETFは3日連続2億8,900万ドルの純流出",
    "excerpt": "米国とアジアの株式市場がそろって売られ、ビットコインは12月5日以来の安値に沈んだ。米国の現物ビットコインETFは3日連続の純流出となり、アナリストはマクロの不確実性と年末の損出し売り、FRBのタカ派姿勢を指摘している。",
    "summary": [
      "ビットコインは24時間で7.3％下落し、米東部時間15日午前1時30分時点で44,044ドルと9日ぶり安値。イーサは1,369ドル（7.7％安）",
      "米国の現物ビットコインETFは14日に2億8,900万ドルの純流出で3日連続、現物イーサETFも4,650万ドルが流出",
      "S&P500は1.15％安、ナスダック総合は1.18％安、韓国コスピは2.36％安、日経平均は0.83％安。エヌビディアは3.1％安で2025年5月以来の安値"
    ],
    "body": [
      {
        "p": [
          "ビットコインは12月15日、約4万4,000ドルまで下落して9日ぶりの安値をつけた。米国とアジアの株式市場で売りが広がり、投資家がリスク資産から資金を引き上げた。The Blockの価格データによると、BTCは米東部時間15日午前1時30分時点で44,044ドルと24時間で7.3％下落し、イーサ（ETH）は1,369ドルで7.7％安となった。この水準は12月5日以来で、当時はAIと量子コンピューティングが暗号技術を脅かすとの懸念から約4万1,000ドルまで急落していた。",
          "重荷になっているのはETFを通じた資金流出だ。Farside Investorsのデータによると、米国に上場する現物ビットコインETFは14日に2億8,900万ドルの純流出を記録し、3営業日連続で流出が流入を上回った。現物イーサETFからも同じ日に4,650万ドルが抜けた。",
          "Zeus Researchのアナリスト、ドミニク・ジョン氏は「今回の売りはマクロの不確実性、レバレッジの清算、そして薄れつつある機関需要が同時に働いた結果だ」と述べた。FRBのタカ派的な金利見通しがリスク選好を押し下げているとも指摘する。BTSEの最高執行責任者（COO）ジェフ・メイ氏は、年末の損出し売りとホリデー前の機関投資家のポートフォリオ組み替えという季節要因を挙げた。",
          "株式市場も同じ方向に動いた。14日のS&P500は1.15％安、ナスダック総合は1.18％安、ダウ工業株30種は1％安。エヌビディア株は3.1％下落し、2025年5月以来の安値をつけてジェンセン・フアン氏のCEO復帰以降の上昇分を消したとCNBCが伝えた。15日のアジア市場では韓国コスピが2.36％安、日経平均が0.83％安、香港ハンセン指数が0.76％安となった。ジョン氏は、取引参加者がこの日発表される米生産者物価指数（PPI）と17日の新規失業保険申請件数を見極めるとし、ビットコインとイーサのETF資金動向が機関需要の回復を測る指標になると述べた。"
        ]
      }
    ],
    "tags": ["ビットコイン", "ETF", "FRB"],
    "coins": ["BTC", "ETH"],
    "author": "market",
    "source": { "name": "The Block", "url": "https://www.theblock.co/news/markets/2026-12-15-bitcoin-slides-44000-etf-outflows-455411" }
  },
  {
    "slug": "bitcoin-44044-usd-9-day-low-etf-outflows-zh-tw",
    "image": "/thumbs/bitcoin-44044-usd-9-day-low-etf-outflows-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "比特幣跌至 44,044 美元、創 9 日新低…美國現貨比特幣 ETF 連 3 日淨流出 2.89 億美元",
    "excerpt": "美股與亞股同步走弱，比特幣跌至 12 月 5 日以來最低。美國現貨比特幣 ETF 連續第 3 個交易日淨流出，分析師點出總體不確定性、槓桿清算與年底節稅賣壓三大原因。",
    "summary": [
      "比特幣 24 小時內下跌 7.3%，美東時間 15 日凌晨 1 時 30 分報 44,044 美元，創 9 日新低；以太幣報 1,369 美元、跌 7.7%",
      "美國現貨比特幣 ETF 於 14 日淨流出 2.89 億美元，為連續第 3 個交易日；現貨以太幣 ETF 同日再流出 4,650 萬美元",
      "標普 500 跌 1.15%、那斯達克跌 1.18%、韓國 KOSPI 跌 2.36%、日經 225 跌 0.83%；輝達下跌 3.1%，創 2025 年 5 月以來新低"
    ],
    "body": [
      {
        "p": [
          "比特幣 15 日回落至約 44,000 美元，寫下 9 日以來最低價位，美股與亞洲股市同步遭到拋售，風險資產全面走弱。根據 The Block 的報價資料，BTC 在美東時間 15 日凌晨 1 時 30 分報 44,044 美元，24 小時內下跌 7.3%；以太幣（ETH）報 1,369 美元，跌幅 7.7%。前一次出現這個價位是在 12 月 5 日，當時市場憂心 AI 與量子運算威脅加密技術，比特幣一度急跌至約 41,000 美元。",
          "ETF 資金流向是這波跌勢的主要壓力來源。據 Farside Investors 統計，在美國掛牌的現貨比特幣 ETF 於 14 日淨流出 2.89 億美元，為連續第 3 個交易日資金淨流出；現貨以太幣 ETF 同日也流失 4,650 萬美元。",
          "Zeus Research 分析師多明尼克・約翰（Dominick John）指出，這波賣壓同時來自三個方向：「總體經濟的不確定性、槓桿部位遭到清算，以及機構需求轉淡。」他並表示，聯準會偏鷹的利率展望正壓抑市場的風險胃納。交易所 BTSE 營運長梅傑夫（Jeff Mei）則補上季節性因素：年底的節稅賣壓，以及機構在假期前調整投資組合。",
          "股市同步走跌。14 日標普 500 下跌 1.15%，那斯達克綜合指數跌 1.18%，道瓊工業指數跌 1%。輝達（NVIDIA）股價下跌 3.1%，寫下 2025 年 5 月以來新低，並回吐執行長黃仁勳回任以來的全部漲幅，CNBC 報導指出。15 日亞股方面，韓國 KOSPI 下跌 2.36%，日經 225 指數跌 0.83%，香港恆生指數跌 0.76%。約翰表示，交易員接下來將緊盯當天公布的美國生產者物價指數（PPI）與 17 日的初領失業救濟金數據，並以比特幣、以太幣 ETF 的資金流向判斷機構需求是否回籠。"
        ]
      }
    ],
    "tags": ["比特幣", "ETF", "聯準會"],
    "coins": ["BTC", "ETH"],
    "author": "market",
    "source": { "name": "The Block", "url": "https://www.theblock.co/news/markets/2026-12-15-bitcoin-slides-44000-etf-outflows-455411" }
  },
  // C41 2) Times Tabloid — XRPL rippled → xrpld 명칭 전환 완료
  {
    "slug": "xrp-ledger-xoa-ten-ripple-phan-mem-loi-rippled-doi-thanh-xrpld",
    "image": "/thumbs/xrp-ledger-xoa-ten-ripple-phan-mem-loi-rippled-doi-thanh-xrpld.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "XRP Ledger xóa dấu vết cuối cùng của tên Ripple… phần mềm lõi rippled đổi thành xrpld",
    "excerpt": "Một validator của XRP Ledger xác nhận mã nguồn, tệp nhị phân, tài liệu và tệp cấu hình đã chuyển hết sang tên xrpld. Thay đổi chủ yếu mang tính biểu tượng, tách phần mềm mã nguồn mở khỏi công ty Ripple.",
    "summary": [
      "Validator Vet (@Vet_X0) thông báo trên X ngày 14/12 rằng tên cũ rippled (Ripple Daemon) đã chuyển hoàn toàn sang xrpld (XRPL Daemon)",
      "Tài khoản XRP Ledger Operations cũng xác nhận và nhắc lập trình viên chạy bản sao cục bộ cập nhật git remote",
      "Giao dịch, đồng thuận và xác thực không thay đổi; XRPL là mạng mã nguồn mở mà Ripple không sở hữu hay kiểm soát"
    ],
    "body": [
      {
        "p": [
          "Phần mềm lõi của XRP Ledger đã bỏ toàn bộ chữ \"rippled\" khỏi mã nguồn, tệp nhị phân, tài liệu và tệp cấu hình; tên mới là xrpld. Ngày 14/12, Vet (@Vet_X0), một validator của mạng, đăng lên X xác nhận việc chuyển đổi đã xong và gọi đây là bước lớn nhất trong quá trình đổi tên kéo dài nhiều năm.",
          "Vet chia sẻ lại bài đăng của tài khoản XRP Ledger Operations, nơi thông báo việc chuyển từ rippled sang xrpld đã hoàn tất và nhắc lập trình viên đang chạy bản sao cục bộ của mã nguồn cập nhật git remote. Anh giải thích thêm rằng daemon là chương trình chạy nền liên tục, giống phần mềm của XRP Ledger, nên cái tên mới nói đúng thứ phần mềm đang làm.",
          "Ripple, công ty gắn với đồng XRP, đã nhiều năm tách thương hiệu của mình khỏi danh tính của XRP Ledger. Hai bên khác nhau về pháp lý và vận hành: Ripple không sở hữu hay kiểm soát XRPL, một mạng mã nguồn mở, phi tập trung do nhiều validator và lập trình viên cùng duy trì. Tên cũ rippled vẫn khiến công chúng gắn phần mềm với công ty, còn xrpld thì không còn chỗ cho cách hiểu đó.",
          "Không phải ai cũng thấy đây là thắng lợi trọn vẹn. Amonyx phản ứng mạnh, cho rằng Ripple và XRP bị coi là một khi thuận tiện, và chỉ ra các đợt bán XRP hằng tháng mà theo anh người nắm giữ dài hạn đã hấp thụ với khoản lỗ. Một người dùng khác đoán tên mới là cách nhắc đến Matt Damon; Vet trả lời rằng anh thường được hỏi chữ \"d\" trong xrpld hay rippled nghĩa là gì, nên nhân dịp này đùa lại. Damon là diễn giả chính tại hội nghị Swell 2026 của Ripple hồi tháng 10.",
          "Bản thân việc đổi tên không thay đổi cách mạng lưới chạy: giao dịch, đồng thuận và xác thực vẫn như trước. Thay đổi nằm ở thương hiệu và cách nhìn. Ripple tách bạch hơn khỏi mạng lưới mà công ty này góp phần xây dựng nhưng không còn kiểm soát, còn một phần cộng đồng XRP vẫn tranh luận về quan hệ giữa công ty và đồng tiền."
        ]
      }
    ],
    "tags": ["XRP", "XRPL", "Ripple"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid · X @Vet_X0 2026-12-14 (https://x.com/Vet_X0/status/2132524525694615966)", "url": "https://timestabloid.com/xrp-ledger-just-cut-its-last-link-to-ripples-name-heres-what-happened/" }
  },
  {
    "slug": "xrpl-rippled-kara-xrpld-namae-henkou-ja",
    "image": "/thumbs/xrpl-rippled-kara-xrpld-namae-henkou-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "title": "XRP Ledgerの中核ソフトが「rippled」から「xrpld」へ…リップル社との名称の分離が完了",
    "excerpt": "XRP Ledgerの検証者が、コードやバイナリ、ドキュメント、設定ファイルから「rippled」の表記がすべて消えて「xrpld」に切り替わったと公表した。送金や合意形成の仕組みは変わらず、変更はブランドと受け取られ方にとどまる。",
    "summary": [
      "XRP Ledgerの検証者Vet（@Vet_X0）が12月14日、旧名称rippled（Ripple Daemon）からxrpld（XRPL Daemon）への移行完了をXで発表",
      "XRP Ledger Operationsも移行を確認し、ローカルでコードを動かす開発者にgit remoteの更新を呼びかけた",
      "取引・合意形成・検証の動作は従来どおり。XRPLはリップル社が所有も管理もしないオープンソースの分散型ネットワーク"
    ],
    "body": [
      {
        "p": [
          "XRP Ledgerの中核サーバーソフトから「rippled」の文字がコード、バイナリ、ドキュメント、設定ファイルのすべてで消え、新名称の「xrpld」に切り替わった。12月14日、ネットワークの検証者であるVet氏（@Vet_X0）がXで移行完了を公表し、長年続いた改名作業の最大の節目だと位置づけた。",
          "同氏はXRP Ledger Operationsの投稿を共有し、rippledからxrpldへの切り替えが終わったこと、手元のコードを動かす開発者はgit remoteを更新すべきことを伝えた。デーモンとは常時バックグラウンドで動き続けるプログラムで、XRP Ledgerのソフトウェアもこれに当たると説明したうえで、新しい名前はソフトの実態に合っていると述べた。",
          "背景には、リップル社のブランドとXRP Ledgerの成り立ちを切り離そうとする長年の動きがある。両者は法的にも運営上も別物で、XRPLは多数の検証者と開発者が維持するオープンソースの分散型ネットワークであり、リップル社が所有したり管理したりしているわけではない。旧名称はソフトウェアを同社と結びつけて受け取られやすくしていた。",
          "反応は一様ではない。Amonyx氏は強く反発し、都合の良いときだけリップル社とXRPが同一視されていると主張、毎月の多額のXRP売却分を長期保有者が損失を抱えたまま吸収してきたと指摘した。別のユーザーは今回の改名がマット・デイモン氏を意識したものだと推測し、Vet氏はxrpldやrippledの「d」の意味をよく尋ねられるため冗談を返したと答えた。デイモン氏は10月のリップル社のイベント「Swell 2026」で基調講演を務めている。",
          "改名によってネットワークの動きは変わらない。取引も合意形成も検証も従来と同じで、変わるのはブランドと見え方だ。リップル社は自らが築いたネットワークとの距離をより明確にする一方、XRPコミュニティーの一部では企業と資産の関係をめぐる議論が続いている。"
        ]
      }
    ],
    "tags": ["XRP", "XRPL", "リップル"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid · X @Vet_X0 2026-12-14 (https://x.com/Vet_X0/status/2132524525694615966)", "url": "https://timestabloid.com/xrp-ledger-just-cut-its-last-link-to-ripples-name-heres-what-happened/" }
  },
  {
    "slug": "xrpl-hexin-ruanjian-zhengshi-gaiming-xrpld-zh-tw",
    "image": "/thumbs/xrpl-hexin-ruanjian-zhengshi-gaiming-xrpld-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "title": "XRP Ledger 核心軟體正式改名「xrpld」…與瑞波公司的名稱連結全數切斷",
    "excerpt": "XRP Ledger 驗證人宣布，程式碼、二進位檔、文件與設定檔中的「rippled」已全面改為「xrpld」。交易與共識機制不受影響，此舉主要是把開源網路軟體與瑞波公司的品牌徹底分開。",
    "summary": [
      "XRP Ledger 驗證人 Vet（@Vet_X0）12 月 14 日在 X 宣布，舊名 rippled（Ripple Daemon）已全面改為 xrpld（XRPL Daemon）",
      "XRP Ledger Operations 同步確認改版完成，並提醒在本機執行節點軟體的開發者更新 git remote",
      "交易、共識與驗證流程完全未變；XRPL 是瑞波公司並不擁有、也不控制的開源去中心化網路"
    ],
    "body": [
      {
        "p": [
          "XRP Ledger 的核心伺服器軟體已把「rippled」這個字從程式碼、二進位檔、文件與設定檔中全面移除，改用新名稱「xrpld」。12 月 14 日，網路驗證人 Vet（@Vet_X0）在 X 上宣布改版完成，並稱這是這項多年改名工程中最關鍵的一步。",
          "他轉發了 XRP Ledger Operations 的貼文，內容確認 rippled 已切換為 xrpld，並提醒在本機執行原始碼副本的開發者更新 git remote。他同時解釋，daemon 指的是長時間在背景運作的程式，XRP Ledger 的軟體正屬於這一類，因此新名稱更貼近軟體實際的功能。",
          "改名背後是瑞波公司多年來試圖把自家品牌與 XRP Ledger 的定位分開。兩者在法律與營運上本來就是不同實體：XRPL 是由眾多驗證人與開發者共同維護的開源去中心化網路，瑞波公司既不擁有也不控制它。舊名稱 rippled 讓外界容易把這套軟體與公司畫上等號，xrpld 則去掉了這層聯想。",
          "社群反應並不全是支持。Amonyx 強烈反駁，認為瑞波公司與 XRP 只在方便的時候被當成同一件事，並指出每月大量的 XRP 賣出量，是由長期持有者認賠吸收。另有使用者猜測新名字是在向麥特戴蒙（Matt Damon）致意，Vet 回應說經常有人問他 xrpld 或 rippled 裡的「d」代表什麼，乾脆趁這個機會開個玩笑。麥特戴蒙今年 10 月曾在瑞波公司的 Swell 2026 大會擔任主講。",
          "改名不影響網路的實際運作，交易、共識與驗證都和過去一樣，改變的是品牌與外界觀感。瑞波公司與它協助打造、但已不再掌控的網路之間界線更清楚，而 XRP 社群內部對於公司與資產之間關係的爭論仍未平息。"
        ]
      }
    ],
    "tags": ["XRP", "XRPL", "瑞波"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid · X @Vet_X0 2026-12-14 (https://x.com/Vet_X0/status/2132524525694615966)", "url": "https://timestabloid.com/xrp-ledger-just-cut-its-last-link-to-ripples-name-heres-what-happened/" }
  },
  {
    "slug": "metaplanet-chuyen-them-1600-btc-coinbase-prime",
    "image": "/thumbs/metaplanet-chuyen-them-1600-btc-coinbase-prime.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Metaplanet chuyển thêm 1.600 BTC… từ 3/12 đã đưa khoảng 32% kho Bitcoin sang Coinbase Prime",
    "excerpt": "Công ty đầu tư Bitcoin Nhật Bản tiếp tục chuyển BTC ra ví ngoài, phần lớn vào dịch vụ lưu ký và giao dịch dành cho tổ chức của Coinbase. Mục đích và việc có bán hay không vẫn chưa được xác nhận.",
    "summary": ["Metaplanet vừa chuyển tổng cộng 1.600 BTC (khoảng 74,86 triệu USD) ra ví bên ngoài.", "1.410 BTC vào Coinbase Prime, 190 BTC còn lại sang một ví mới.", "Từ 3/12, lượng BTC chuyển ròng sang Coinbase Prime khoảng 13.530 BTC, tức 32,3% lượng nắm giữ công bố gần nhất."],
    "body": [
      {
        "p": [
          "Metaplanet, công ty Nhật Bản theo mô hình tích trữ Bitcoin, lại vừa có một đợt chuyển coin cỡ lớn. Theo dữ liệu nền tảng Onchain Lens công bố ngày 14/12, công ty gần đây đã chuyển tổng cộng 1.600 BTC, trị giá khoảng 74,86 triệu USD, ra các ví bên ngoài.",
          "Phần lớn, 1.410 BTC (khoảng 66 triệu USD), đi thẳng vào Coinbase Prime, dịch vụ giao dịch và lưu ký crypto dành cho nhà đầu tư tổ chức. 190 BTC còn lại (khoảng 8,86 triệu USD) được đưa sang một ví mới tạo. Onchain Lens cho rằng số BTC ở ví mới này cũng có thể được chuyển tiếp vào Coinbase Prime sau đó.",
          "Đây không phải lần đầu. Cộng dồn từ ngày 3/12, Metaplanet đã chuyển ròng khoảng 13.530 BTC sang Coinbase Prime, tương đương 32,3% tổng lượng Bitcoin mà công ty công bố gần nhất.",
          "Việc chuyển một lượng lớn BTC vào nền tảng có chức năng giao dịch dễ làm dấy lên đồn đoán về khả năng bán ra. Tuy vậy, mục đích cụ thể của các lần chuyển này, cũng như việc có thực sự bán hay không, đến nay vẫn chưa được xác nhận. Coinbase Prime cũng là nơi nhiều tổ chức dùng để lưu ký tài sản."
        ]
      }
    ],
    "tags": ["Bitcoin", "Metaplanet", "Coinbase", "On-chain"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블루밍비트", "url": "https://bloomingbit.io/feed/news/126592" }
  },
  {
    "slug": "lo-hong-ledger-lan-sang-ordinals-runes-doi-boi-thuong",
    "image": "/thumbs/lo-hong-ledger-lan-sang-ordinals-runes-doi-boi-thuong.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Lỗ hổng ví Ledger lan sang NFT Ordinals và Runes… thiệt hại thật lớn hơn nhiều so với lượng BTC bị rút",
    "excerpt": "Lượng BTC bị rút trong đợt tấn công thứ hai chỉ khoảng 2,07 BTC, nhưng thứ kẻ tấn công nhắm tới có thể là inscription. Một gương mặt lớn của cộng đồng Ordinals đòi Ledger bồi thường toàn bộ.",
    "summary": ["Từ 1/12 đến 12/12, khoảng 8 BTC bị nghi rút khỏi 521 ví Bitcoin Taproot.", "Đợt tấn công thứ hai di chuyển 50.126 UTXO, 95% trong đó có giá trị từ 1.000 satoshi trở xuống, dấu hiệu nhắm vào inscription.", "Một nhà đồng sáng lập Satflow ước tính inscription và Runes bị lấy trị giá khoảng 22 BTC; Ledger chưa công bố cách bồi thường."],
    "body": [
      {
        "p": [
          "Sự cố bảo mật ở phần mềm ví Ledger phiên bản cũ đang để lộ một lớp thiệt hại mà con số BTC bị rút không phản ánh hết: NFT Ordinals và token Runes trên mạng Bitcoin.",
          "Dữ liệu của hãng phân tích Bitquery cho thấy từ ngày 1 đến 12/12 có khoảng 8 BTC bị nghi đã bị rút khỏi 521 ví Bitcoin Taproot. Đợt tấn công thứ hai, bắt đầu từ ngày 11/12 sau khi lỗ hổng được công bố, đã di chuyển 50.126 UTXO (đầu ra giao dịch chưa chi tiêu) từ 493 ví. Có điều, 95% trong số đó chỉ có giá trị từ 1.000 satoshi (0,00001 BTC) trở xuống, tổng lượng BTC bị rút chỉ 2,07 BTC. Bitquery cho rằng kiểu giao dịch này nhiều khả năng liên quan tới việc lấy cắp inscription.",
          "Inscription là tài sản số gắn dữ liệu như hình ảnh hay văn bản vào từng satoshi, và giao thức Ordinals cho phép chuyển quyền sở hữu NFT đi cùng satoshi đó. Vì vậy một UTXO 1.000 satoshi, chỉ khoảng 0,45 USD khi BTC ở mức 45.000 USD, có thể chứa một NFT có giá thị trường 0,1 BTC, tức khoảng 4.500 USD.",
          "Robert Clark, đồng sáng lập nền tảng giao dịch Satflow, cho biết người dùng Ordinals thường quản lý nhiều tài sản trong cùng một địa chỉ Taproot. Thói quen dùng lại địa chỉ này được xem là lý do họ chịu thiệt hại nặng. Lỗi gốc nằm ở khâu tạo số ngẫu nhiên khi ký giao dịch của phần mềm ví cũ: càng giao dịch nhiều lần từ một địa chỉ, càng nhiều chữ ký yếu nằm trên blockchain và kẻ tấn công càng dễ suy ra khóa riêng. Clark ước tính khoảng 11,5 BTC đã bị lấy, còn inscription và Runes bị mất có giá trị khoảng 22 BTC theo giá sàn, tương đương khoảng 990.000 USD nếu tính BTC ở mức 45.000 USD. Ông cũng cho biết hơn 6.300 inscription ở 109 ví đã được chuyển sang địa chỉ an toàn, ngăn ít nhất 25 BTC tài sản khác bị lấy thêm.",
          "Leonidas, nhà sáng lập memecoin DOG trên Bitcoin và là gương mặt lớn của cộng đồng Ordinals, phản đối cách Ledger công bố thiệt hại. Ông cho rằng con số ban đầu khoảng 1 BTC mà Ledger đưa ra đã bỏ qua thiệt hại liên quan tới hơn 10.000 inscription và Runes, và yêu cầu bồi thường đầy đủ theo toàn bộ tài sản bị lấy. Ledger hiện đang nhận báo cáo và xem xét từng trường hợp, nhưng chưa công bố quy mô thiệt hại cuối cùng hay tiêu chí bồi thường cụ thể."
        ]
      }
    ],
    "tags": ["Bitcoin", "Ledger", "Ordinals", "Bảo mật"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블록미디어", "url": "https://www.blockmedia.co.kr/archives/1179188" }
  },
  // ── C39 (2026-12-15 14:55 KST) 신규 2건 · 3개국어 ─────────────────────────
  // 1) CoinDesk: Bitcoin slips below $45,000 as the dollar 'wrecking-ball' rally continues
  {
    "slug": "bitcoin-thung-45000-usd-chi-so-dxy-ap-sat-106-du-lieu-trung-quoc-yeu",
    "image": "/thumbs/bitcoin-thung-45000-usd-chi-so-dxy-ap-sat-106-du-lieu-trung-quoc-yeu.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "Bitcoin thủng mốc 45.000 USD khi chỉ số USD áp sát 106… số liệu Trung Quốc gây thêm áp lực",
    "excerpt": "Bitcoin giảm hơn 2% xuống 44.700 USD trong ngày 15/12 khi đồng USD tăng mạnh nhất kể từ cuối năm 2024 và số liệu kinh tế tháng 11 của Trung Quốc đồng loạt thấp hơn kỳ vọng, kéo XRP và ETH đi xuống theo.",
    "summary": [
      "Bitcoin rơi xuống dưới 45.000 USD (khoảng 44.700 USD, giảm hơn 2%) khi chỉ số Dollar Index tiến sát mốc 106, nâng mức tăng từ đầu quý lên 4,43%",
      "Các altcoin vốn hóa lớn như XRP, ETH và SOL cũng chịu áp lực giảm theo diễn biến thắt chặt thanh khoản toàn cầu từ đồng USD mạnh",
      "Số liệu tháng 11 của Trung Quốc gây thất vọng trên diện rộng: sản lượng công nghiệp tăng 4,6% (dự báo 5,0%), bán lẻ tăng 0,5%, đầu tư tài sản cố định giảm 8,9%"
    ],
    "body": [
      {
        "p": [
          "Bitcoin ngày 15/12 lùi xuống dưới ngưỡng 45.000 USD khi đà tăng của đồng bạc xanh tiếp tục siết chặt điều kiện tài chính toàn cầu, còn số liệu kinh tế mới từ Trung Quốc khiến tâm lý né rủi ro thêm nặng nề. Theo dữ liệu của CoinDesk, BTC giảm hơn 2% kể từ 0h UTC xuống quanh 44.700 USD, rời xa nhịp hồi gần 51.000 USD hôm 9/12.",
          "Chỉ số Dollar Index (DXY) tiến sát mốc 106, đánh dấu mức tăng 4,43% từ đầu quý đến nay — quý tăng mạnh nhất kể từ cuối năm 2024. Đồng USD tăng giá khiến nợ định danh bằng USD đắt đỏ hơn, hút dòng vốn về tài sản Mỹ có lợi suất cao và thu hẹp thanh khoản ở các thị trường rủi ro; các đồng lớn như XRP, ETH và SOL đều diễn biến yếu theo Bitcoin.",
          "Cùng lúc, số liệu tháng 11 của Trung Quốc đồng loạt thấp hơn dự báo: sản lượng công nghiệp tăng 4,6% so với mức kỳ vọng 5,0%, doanh số bán lẻ chỉ nhích 0,5% (dự báo 0,7%), đầu tư tài sản cố định giảm 8,9% từ đầu năm và đầu tư bất động sản giảm 22,1%. Lợi suất trái phiếu chính phủ Trung Quốc kỳ hạn 10 năm rơi về mức thấp kỷ lục quanh 1,5%, trái ngược với vùng 5% của trái phiếu Mỹ kỳ hạn 10 năm."
        ]
      }
    ],
    "tags": ["Bitcoin", "XRP", "Dollar Index", "Vĩ mô"],
    "coins": ["BTC", "XRP", "ETH"],
    "author": "market",
    "source": { "name": "CoinDesk", "url": "https://www.coindesk.com/markets/2026/12/15/bitcoin-slips-below-usd45-000-as-the-dollar-wrecking-ball-rally-continues-china-adds-to-bad-news" }
  },
  {
    "slug": "bitcoin-slips-below-45000-dollar-index-106-china-data-ja",
    "image": "/thumbs/bitcoin-slips-below-45000-dollar-index-106-china-data-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "ビットコイン4万5000ドル割れ、ドル指数106迫る…中国の低調な経済指標も重荷",
    "excerpt": "12月15日、ドル指数の急伸による世界的な金融引き締め圧力と中国11月指標の下振れを受け、ビットコインは4万4700ドルへ下落。XRPやETHなど主要アルトも軟調となった。",
    "summary": [
      "ビットコインが2％超下落し4万4700ドルと4万5000ドルを割り込み、ドル指数（DXY）は106に接近（四半期ベース＋4.43％）",
      "ドル高による世界的な流動性引き締めを受け、XRP・ETH・SOLなど主要アルトコインも連動して下落基調",
      "中国11月の鉱工業生産（＋4.6％）・小売売上高（＋0.5％）・固定資産投資（▲8.9％）がいずれも予想を下回り、リスク回避が強まる"
    ],
    "body": [
      {
        "p": [
          "12月15日の暗号資産市場で、ビットコイン（BTC）は節目の4万5000ドルを割り込んだ。CoinDeskのデータによると、UTC午前0時以降で2％超下落し4万4700ドル近辺で推移しており、12月9日に付けた約5万1000ドルの戻り高値から反落している。",
          "背景にはドル指数（DXY）の106接近がある。今四半期の上昇率は4.43％に達し、2024年第4四半期以来の強い伸びとなった。ドル高は世界のドル建て債務の返済負担を高め、高利回りの米国資産へ資金を引き寄せるため、リスク資産全体の重荷となりやすく、XRPやETH、SOLなど主要アルトコインも同様の値動きを見せている。",
          "さらに中国11月の経済指標が軒並み市場予想を下回ったこともリスクオフを加速させた。鉱工業生産は前年同月比4.6％増（予想5.0％）、小売売上高は0.5％増（予想0.7％）、固定資産投資は年初来8.9％減（予想8.3％減）、不動産投資は22.1％減と落ち込んだ。中国の10年債利回りが過去最低水準の約1.5％に沈む一方、米国10年債利回りは5％近辺にとどまっており、金利差によるドル高圧力が続いている。"
        ]
      }
    ],
    "tags": ["Bitcoin", "XRP", "ドル指数", "マクロ経済"],
    "coins": ["BTC", "XRP", "ETH"],
    "author": "market",
    "source": { "name": "CoinDesk", "url": "https://www.coindesk.com/markets/2026/12/15/bitcoin-slips-below-usd45-000-as-the-dollar-wrecking-ball-rally-continues-china-adds-to-bad-news" }
  },
  {
    "slug": "bitcoin-slips-below-45000-dollar-index-106-china-data-zh-tw",
    "image": "/thumbs/bitcoin-slips-below-45000-dollar-index-106-china-data-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "比特幣跌破 45,000 美元、美元指數逼近 106…中國 11 月經濟數據失色再添壓力",
    "excerpt": "受美元強勢走高收緊全球流動性及中國工業、零售與投資數據全面低於預期影響，比特幣 15 日下跌逾 2% 至 44,700 美元，XRP 與 ETH 同步承壓。",
    "summary": [
      "比特幣 15 日跌逾 2% 至 44,700 美元，失守 45,000 美元關卡；美元指數（DXY）逼近 106，本季累計上漲 4.43%",
      "美元走強收緊全球金融環境，XRP、ETH 與 SOL 等主要競爭幣同步走弱",
      "中國 11 月工業產出年增 4.6%（預期 5.0%）、零售銷售僅增 0.5%、固定資產投資年減 8.9%，加劇市場避險情緒"
    ],
    "body": [
      {
        "p": [
          "比特幣 15 日跌破 45,000 美元大關。根據 CoinDesk 報價，BTC 自 UTC 零時以來下跌超過 2% 至 44,700 美元附近，自 12 月 9 日接近 51,000 美元的反彈高點回落。",
          "拖累市場的主因之一是美元指數（DXY）強勢逼近 106，本季以來漲幅達 4.43%，創 2024 年第四季以來最佳季度表現。美元持續升值提高了美元計價債務的償付成本，並吸引資金流向高殖利率美元資產、抽緊全球流動性；XRP、ETH 與 SOL 等主流幣種也隨之走低。",
          "同時，中國公布的 11 月宏觀數據全線遜於預期：規模以上工業增加值年增 4.6%（低於預期的 5.0%），社會消費品零售總額僅增 0.5%（預期 0.7%），年初至今固定資產投資年減 8.9%，房地產投資大減 22.1%。中國 10 年期公債殖利率跌至約 1.5% 的歷史低點，與維持在 5% 附近的美債 10 年期殖利率形成鮮明對比，短期內高利率與強美元仍持續壓抑風險資產。"
        ]
      }
    ],
    "tags": ["Bitcoin", "XRP", "美元指數", "總體經濟"],
    "coins": ["BTC", "XRP", "ETH"],
    "author": "market",
    "source": { "name": "CoinDesk", "url": "https://www.coindesk.com/markets/2026/12/15/bitcoin-slips-below-usd45-000-as-the-dollar-wrecking-ball-rally-continues-china-adds-to-bad-news" }
  },
  // 2) Cointelegraph: Vitalik Buterin pitches 160-bit Ethereum security
  {
    "slug": "vitalik-buterin-de-xuat-nang-chuan-bao-mat-ethereum-len-160-bit",
    "image": "/thumbs/vitalik-buterin-de-xuat-nang-chuan-bao-mat-ethereum-len-160-bit.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Vitalik Buterin đề xuất nâng chuẩn bảo mật dài hạn của Ethereum lên 160-bit… lo ngại AI bẻ khóa mật mã",
    "excerpt": "Nhà đồng sáng lập Ethereum cho rằng chuẩn 128-bit không còn chắc chắn trước tốc độ tiến bộ của AI trong phân tích mật mã, nên cần nâng lên 160-bit dù dung lượng dữ liệu và chi phí tính toán có thể tăng 25–50%.",
    "summary": [
      "Vitalik Buterin đề xuất trên diễn đàn Ethereum Magicians việc nâng mục tiêu bảo mật dài hạn của Ethereum từ 128-bit lên 160-bit",
      "Trong mật mã học, tăng từ 128-bit lên 160-bit giúp mức độ khó khi tấn công tăng khoảng 4,3 tỷ lần, nhằm đón đầu rủi ro từ AI",
      "Chuẩn 160-bit đã được chọn cho leanSPHINCS, leanXMSS và leanVM; chi phí tính toán và kích thước hash (từ 32 byte lên 40 byte) dự kiến tăng 25–50%"
    ],
    "body": [
      {
        "p": [
          "Nhà đồng sáng lập Ethereum Vitalik Buterin ngày 15/12 đề xuất nâng chuẩn bảo mật dài hạn của mạng lưới từ 128-bit lên 160-bit, với lo ngại trí tuệ nhân tạo (AI) sẽ khiến các chuẩn mã hóa hiện tại dễ bị phá vỡ hơn trong tương lai.",
          "Trong bài đăng trên diễn đàn Ethereum Magicians và mạng xã hội X, Buterin nhấn mạnh 128-bit không còn bảo đảm an toàn dài hạn trước tiến bộ phân tích mật mã dựa trên AI. Về mặt lý thuyết, mỗi 1 bit tăng thêm sẽ làm chi phí tính toán để bẻ khóa tăng gấp đôi; do đó, nâng từ 128-bit lên 160-bit khiến một cuộc tấn công trở nên khó hơn khoảng 4,3 tỷ lần.",
          "Ông cho biết các cơ chế chữ ký hậu lượng tử leanSPHINCS, leanXMSS và leanVM trong tháng này đều đã hướng theo chuẩn 160-bit, nên toàn bộ hệ sinh thái Ethereum cần đồng bộ thay vì duy trì mức bảo mật chênh lệch. Dù kích thước dữ liệu và chi phí tính toán có thể tăng 25–50% (nhiều giá trị hash tăng từ 32 byte lên 40 byte), Buterin đánh giá mức tăng này \"hoàn toàn hấp thụ được\" nhờ các tối ưu hóa bằng AI thời gian gần đây."
        ]
      }
    ],
    "tags": ["Ethereum", "Vitalik Buterin", "Bảo mật", "AI"],
    "coins": ["ETH"],
    "author": "market",
    "source": { "name": "Cointelegraph", "url": "https://cointelegraph.com/news/rip-that-bandaid-off-vitalik-buterin-pitches-160-bit-ethereum-security" }
  },
  {
    "slug": "vitalik-buterin-pitches-160-bit-ethereum-security-ja",
    "image": "/thumbs/vitalik-buterin-pitches-160-bit-ethereum-security-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "title": "ヴィタリック氏、イーサリアムの長期セキュリティ基準「160ビット」引き上げを提案…AI暗号解読に備え",
    "excerpt": "Ethereum共同創業者のヴィタリック・ブテリン氏が、AIによる暗号解読リスクを踏まえ長期安全水準を128ビットから160ビットへ引き上げるよう提案。データ・計算コスト25〜50％増も吸収可能と説明。",
    "summary": [
      "ヴィタリック・ブテリン氏がEthereum Magiciansフォーラムで、長期セキュリティ目標を128ビットから160ビットへ引き上げる提案を公表",
      "128ビットから160ビットへの強化により、理論上の解読コストは約43億倍に高まり、AIによる暗号解析リスクに備える狙い",
      "leanSPHINCS・leanXMSS・leanVMでは既に採用済み。ハッシュ長の32→40バイト化等で計算コストは25〜50％増えるが、AI最適化で十分吸収可能と主張"
    ],
    "body": [
      {
        "p": [
          "Ethereum共同創業者のヴィタリック・ブテリン氏は12月15日、同ネットワークの長期的な暗号セキュリティ目標を現行の128ビットから160ビットへ引き上げるべきだと提案した。AIの発展によって暗号基準の突破が容易になるリスクを見据えた措置だ。",
          "ブテリン氏はEthereum MagiciansフォーラムおよびXで「128ビットは将来にわたる安全性が保証されていない。特にAI主導の暗号解析が想定以上に進むリスクがある」と指摘。暗号理論上、安全性が1ビット増えるごとに解読に必要な計算量は2倍になるため、160ビット化により攻撃難度は理論上約43億倍に跳ね上がる。",
          "同氏によれば、耐量子・AI対応署名方式のleanSPHINCSやleanXMSSに加え、今月進めているleanVMでも既に160ビット基準が採用されており、他の領域も統一しなければ不整合が生じるという。ハッシュ値の32バイトから40バイトへの拡大に伴いデータサイズや計算コストは25〜50％増える見通しだが、直近2カ月間のAI最適化によって同程度のコスト削減が進んでいるため「十分吸収可能」と述べている。"
        ]
      }
    ],
    "tags": ["Ethereum", "ヴィタリック", "セキュリティ", "AI"],
    "coins": ["ETH"],
    "author": "market",
    "source": { "name": "Cointelegraph", "url": "https://cointelegraph.com/news/rip-that-bandaid-off-vitalik-buterin-pitches-160-bit-ethereum-security" }
  },
  {
    "slug": "vitalik-buterin-pitches-160-bit-ethereum-security-zh-tw",
    "image": "/thumbs/vitalik-buterin-pitches-160-bit-ethereum-security-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Vitalik Buterin 提議將以太坊長期安全標準升至 160 位元…防範 AI 加速破解風險",
    "excerpt": "以太坊共同創辦人表示，面對人工智慧推進密碼分析的速度，128 位元已難保長期安全；升至 160 位元雖會讓資料與運算成本增加 25–50%，但近期 AI 最佳化已足以抵銷。",
    "summary": [
      "Vitalik Buterin 在 Ethereum Magicians 論壇提議，將以太坊長期安全目標從 128 位元調升至 160 位元",
      "密碼學上每多 1 位元破解難度倍增，升至 160 位元可使理論攻擊成本提高約 43 億倍，以因應 AI 帶來的密碼分析威脅",
      "leanSPHINCS、leanXMSS 與本月推進的 leanVM 已採用此標準；雜湊值從 32 位元組增至 40 位元組將推升 25–50% 成本，但評估仍可吸收"
    ],
    "body": [
      {
        "p": [
          "以太坊共同創辦人 Vitalik Buterin 於 12 月 15 日提議，將以太坊的長期安全目標從現行的 128 位元提高至 160 位元，原因是人工智慧（AI）技術快速進展，未來可能讓現有密碼防線更容易被攻破。",
          "Buterin 在 Ethereum Magicians 論壇與 X 平台發文指出，128 位元並無法保證面向未來依然安全，與其反覆小幅升級，不如一次拉高到 160 位元。依密碼學理論，安全強度每增加 1 位元，破解所需的運算量就翻倍，因此從 128 位元升至 160 位元，理論上能讓攻擊難度提高約 43 億倍。",
          "他補充，後量子與 AI 時代簽章方案 leanSPHINCS、leanXMSS 以及本月處理中的 leanVM 均已敲定 160 位元標準，以太坊其餘模組終究必須跟進，否則網路安全等級將出現落差。雖然許多雜湊值由 32 位元組增至 40 位元組可能帶來 25% 至 50% 的資料與運算成本增加，但過去兩個月由 AI 驅動的效能最佳化幅度已足以抵銷這項負擔。"
        ]
      }
    ],
    "tags": ["Ethereum", "Vitalik Buterin", "資安", "AI"],
    "coins": ["ETH"],
    "author": "market",
    "source": { "name": "Cointelegraph", "url": "https://cointelegraph.com/news/rip-that-bandaid-off-vitalik-buterin-pitches-160-bit-ethereum-security" }
  },
  {
    "slug": "mike-mcglone-canh-bao-bitcoin-co-the-ve-10000-usd",
    "image": "/thumbs/mike-mcglone-canh-bao-bitcoin-co-the-ve-10000-usd.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Mike McGlone cảnh báo Bitcoin có thể rơi về 10.000 USD trong kịch bản xấu nhất: bong bóng đầu cơ thời Trump phải xả hết mới có đáy thật",
    "excerpt": "Chiến lược gia của Bloomberg Intelligence cho rằng chính sách thân crypto của Tổng thống Trump đã đẩy Bitcoin lên đỉnh quá nhanh, nhưng cũng kéo theo dòng tiền đầu cơ mà theo ông phải bị rửa sạch trước khi thị trường tạo đáy.",
    "summary": ["Mike McGlone (Bloomberg Intelligence) cho rằng Bitcoin có thể quay về vùng 10.000 USD trong kịch bản xấu nhất.", "Ông nói 'cú hích Trump' kéo giá lên quá nhanh và hút cả dòng tiền đầu cơ, lấy memecoin như DOGE làm ví dụ.", "Theo McGlone, lợi suất trái phiếu Mỹ ở vùng cao nhất khoảng 25 năm khiến Bitcoin, tài sản không trả lãi, kém hấp dẫn hơn."],
    "body": [
      {
        "p": [
          "Mike McGlone, chiến lược gia hàng hóa cấp cao của Bloomberg Intelligence, vừa đưa ra một kịch bản khiến phe giữ Bitcoin lạnh gáy: trong trường hợp xấu nhất, giá có thể lùi về quanh 10.000 USD. Theo ông, chính sách ủng hộ crypto của Tổng thống Donald Trump đã đẩy thị trường \"bung nóc\" (blow its top) sớm hơn dự kiến.",
          "McGlone không phải cái tên xa lạ với các cú ngoặt của Bitcoin. Năm 2018, khi giá quanh 10.000 USD, ông dự báo giá sẽ \"mất một số 0\" và Bitcoin sau đó rơi xuống khoảng 3.000 USD. Đến năm 2020, cũng ở vùng 10.000 USD, ông quay sang lạc quan với dự báo \"thêm một số 0\", và Bitcoin về sau vượt mốc 100.000 USD. Lần này, ông cho rằng xu hướng giá dài hạn của Bitcoin đã quay đầu đi xuống, gọi đó là \"tín hiệu đơn giản nhưng buộc phải tôn trọng\".",
          "Gốc rễ của đợt giảm, theo McGlone, là phần bọt đầu cơ mà \"đợt tăng nhờ Trump\" để lại. Sự ủng hộ từ Nhà Trắng đã kéo giá lên nhanh hơn nhịp tự nhiên, nhưng cũng hút vào lượng lớn tiền đầu cơ không có giá trị thực đỡ phía sau. Ông lấy các memecoin như DOGE làm ví dụ, đồng coin không có giá trị nội tại nhưng vẫn giữ vốn hóa hàng tỷ USD, và nhấn mạnh rằng phải rửa sạch lớp bọt đó thì thị trường mới tạo được đáy thật.",
          "Bối cảnh vĩ mô cũng không đứng về phía Bitcoin. Lợi suất trái phiếu Mỹ đang ở vùng cao nhất khoảng 25 năm, riêng kỳ hạn 5 năm từng chạm mức cao nhất kể từ 1999. \"Khi nhà đầu tư có thể khóa mức lợi suất phi rủi ro cao như vậy, Bitcoin, thứ không trả cổ tức hay lãi, khó tránh khỏi bị giảm sức hút\", McGlone giải thích.",
          "Ông dự báo áp lực lãi suất sẽ dịu dần khi chỉ số giá sản xuất (PPI) chuyển sang tăng trưởng âm trong năm tới, và lợi suất trái phiếu dài hạn có thể lùi từ khoảng 5,3% hiện nay về quanh 3% vào cuối năm sau. Dù vậy, McGlone không khuyên rời bỏ crypto hoàn toàn: theo ông, đây không phải lúc rút hẳn khỏi thị trường, cũng không phải lúc cứ mua rồi ôm, mà là giai đoạn cần giao dịch khôn ngoan dựa trên biến động."
        ]
      }
    ],
    "tags": ["Bitcoin", "Mike McGlone", "Dự báo", "Trái phiếu Mỹ"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블록미디어", "url": "https://www.blockmedia.co.kr/archives/1179069" }
  },
  {
    "slug": "bitcoin-va-chung-khoan-my-tuong-quan-sat-muc-cao-nhat",
    "image": "/thumbs/bitcoin-va-chung-khoan-my-tuong-quan-sat-muc-cao-nhat.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Tương quan giữa Bitcoin và chứng khoán Mỹ sát mức cao nhất lịch sử… lý do 'đa dạng hóa danh mục' bị đặt dấu hỏi",
    "excerpt": "Khi S&P 500 giảm tới 12% từ đỉnh tháng 10, trái phiếu dài hạn tăng còn Bitcoin mất khoảng một phần ba giá trị. Phố Wall bắt đầu nghi ngờ hiệu quả đa dạng hóa của BTC.",
    "summary": ["Mức tương quan giữa Bitcoin và chứng khoán Mỹ đã tiến sát vùng cao nhất từ trước tới nay.", "Từ đỉnh tháng 10, S&P 500 giảm tối đa 12%, ETF trái phiếu dài hạn tăng 5,4%, còn Bitcoin mất khoảng một phần ba.", "Goldman Sachs cho rằng BTC không giúp đa dạng hóa; Fidelity và Wells Fargo vẫn giữ quan điểm nắm một tỷ trọng nhỏ."],
    "body": [
      {
        "p": [
          "Lập luận đầu tư của nhiều tổ chức, vốn kỳ vọng Bitcoin mang lại dòng lợi nhuận khác với cổ phiếu, đang lung lay. Theo Bloomberg, mức tương quan giữa Bitcoin và chứng khoán Mỹ đã tiến sát vùng cao nhất từ trước tới nay. Ngoài các rủi ro riêng của thị trường crypto như cầu đầu cơ yếu đi hay mối lo máy tính lượng tử, BTC giờ còn phản ứng nhạy với các đợt giảm của chứng khoán Mỹ.",
          "Số liệu cho thấy rõ điều đó. Trong lúc chỉ số S&P 500 giảm tối đa 12% so với đỉnh tháng 10, các ETF trái phiếu dài hạn của Mỹ tăng 5,4%, còn ETF phòng hộ rủi ro đuôi Cambria Tail Risk tăng 13%. Cùng giai đoạn, Bitcoin mất khoảng một phần ba giá trị, vàng cũng giảm hơn 15%. Ngày 10/12, khi S&P 500 và Nasdaq 100 cùng giảm khoảng 3%, Bitcoin rơi 5% về vùng 47.000 USD. \"Bitcoin giống một cổ phiếu công nghệ nhỏ chưa có lãi, chạy theo khẩu vị rủi ro\", chiến lược gia Michael Antonelli của Baird nhận xét.",
          "Trước đó, Phố Wall đã từng bước mở cửa cho Bitcoin. Năm 2024, BlackRock đánh giá tỷ trọng 1–2% là hợp lý; năm nay JPMorgan Asset Management lần đầu đưa Bitcoin vào dự báo thị trường vốn dài hạn. Theo thống kê của Bloomberg, quỹ phòng hộ, quỹ hưu trí và ngân hàng hiện nắm khoảng một phần ba ETF Bitcoin giao ngay IBIT của BlackRock.",
          "Phe hoài nghi cũng có lập luận riêng. Bộ phận quản lý tài sản của Goldman Sachs cho rằng Bitcoin không mang lại hiệu quả đa dạng hóa cho danh mục rủi ro trung bình: với độ biến động cao và phần bù rủi ro chưa rõ, chỉ cần phân bổ 1% thì BTC đã phải đạt lợi nhuận quy năm khoảng 60% mới đáng.",
          "Ở chiều ngược lại, Fidelity Digital Assets phân tích dữ liệu 10 năm và cho biết phân bổ nhỏ vào Bitcoin, kèm tái cân bằng định kỳ, giúp cải thiện lợi nhuận đã điều chỉnh rủi ro. Brian Rehling của Wells Fargo Investment Institute cho rằng rủi ro lượng tử đang bị phản ánh quá mức và vẫn giữ khuyến nghị 3% tài sản số trong danh mục tăng trưởng. Nhưng tâm lý nhà đầu tư thì đã nguội: \"Bây giờ không có khách hàng nào gọi để nói muốn mua Bitcoin\", CEO Chuck Cumello của Essex Financial Services nói, dù trước đây ông từng khuyên khách phân bổ 1–3% qua ETF giao ngay."
        ]
      }
    ],
    "tags": ["Bitcoin", "Chứng khoán Mỹ", "Phố Wall", "ETF"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "블루밍비트", "url": "https://bloomingbit.io/feed/news/126577" }
  },
  // ── C35 (2026-12-15 06:55 KST) 신규 1건 · 3개국어 ─────────────────────────
  // 원문: Cointelegraph "Etherscan discloses server breach linked to Microsoft vulnerabilities" (2026-12-14)
  {
    "slug": "etherscan-xac-nhan-xam-nhap-may-chu-lo-hong-microsoft",
    "image": "/thumbs/etherscan-xac-nhan-xam-nhap-may-chu-lo-hong-microsoft.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "Etherscan xác nhận máy chủ bị xâm nhập qua lỗ hổng Microsoft… cảnh báo nguy cơ lộ dữ liệu người dùng",
    "excerpt": "Trình khám phá khối Ethereum cho biết một số máy chủ bị khai thác qua hai lỗ hổng NemesIIS và IIS2Bleed của Microsoft, đang vá lỗi, xoay vòng khóa bảo mật và điều tra xem dữ liệu ngoài chuỗi có bị truy cập hay không.",
    "summary": [
      "Etherscan ngày 14/12 xác nhận một số máy chủ bị xâm nhập liên quan đến hai lỗ hổng máy chủ web Microsoft: NemesIIS (CVE-2026-142748) và IIS2Bleed (CVE-2026-145705)",
      "Dù giao dịch Ethereum công khai trên chuỗi, Etherscan lưu dữ liệu ngoài chuỗi như email, lịch sử tìm kiếm và nhật ký kỹ thuật — nếu lộ có thể giúp kẻ tấn công ghép danh tính với địa chỉ ví",
      "Etherscan đang vá lỗi, thay khóa xác thực và cảnh báo người dùng đề phòng email lừa đảo; các trình khám phá liên kết gồm BscScan, PolygonScan và BaseScan vẫn hoạt động"
    ],
    "body": [
      {
        "p": [
          "Etherscan, trình khám phá khối Ethereum phổ biến nhất hiện nay, ngày 14/12 thông báo một số máy chủ của hãng đã bị xâm nhập thông qua hai lỗ hổng bảo mật mới được phát hiện trên hạ tầng máy chủ web Microsoft. Sự cố liên quan đến NemesIIS (CVE-2026-142748), lỗ hổng cho phép thực thi mã từ xa không cần xác thực, và IIS2Bleed (CVE-2026-145705), có thể làm lộ dữ liệu cấu hình máy chủ cùng một số khóa mã hóa.",
          "Microsoft đã phát hành bản vá cho cả hai lỗ hổng từ ngày 8/12, nhưng hãng an ninh mạng Huntress ghi nhận hơn 3.000 máy chủ đã bị khai thác kể từ ngày 9/12 để đánh cắp thông tin đăng nhập và cài mã độc. Etherscan chưa công bố số lượng máy chủ bị ảnh hưởng, chỉ cho biết đã bắt đầu vá hệ thống, xoay vòng khóa bảo mật và phát cảnh báo phòng ngừa email lừa đảo.",
          "Theo chính sách quyền riêng tư của Etherscan, dù dữ liệu giao dịch trên Ethereum vốn công khai, nền tảng vẫn thu thập dữ liệu ngoài chuỗi gồm địa chỉ email, truy vấn tìm kiếm và nhật ký kỹ thuật. Nhà điều tra on-chain ZachXBT đặt câu hỏi liệu kẻ tấn công nhắm tới lừa đảo người dùng hay nhằm truy vết danh tính chủ ví. Etherscan cho biết cuộc điều tra phạm vi ảnh hưởng vẫn đang tiếp diễn, trong khi Etherscan, BscScan, PolygonScan và BaseScan đều đang vận hành bình thường."
        ]
      }
    ],
    "tags": ["Etherscan", "Bảo mật", "Ethereum"],
    "coins": ["ETH"],
    "author": "market",
    "source": { "name": "Cointelegraph", "url": "https://cointelegraph.com/news/etherscan-server-breach-linked-microsoft-vulnerabilities" }
  },
  {
    "slug": "etherscan-server-breach-microsoft-vulnerabilities-ja",
    "image": "/thumbs/etherscan-server-breach-microsoft-vulnerabilities-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "Etherscan、Microsoft製サーバーの脆弱性突かれ侵害を公表…オフチェーン情報流出の有無を調査",
    "excerpt": "Ethereumのブロックエクスプローラー大手Etherscanが、NemesIISとIIS2Bleedの2つの脆弱性に関連するサーバー侵害を発表。パッチ適用と認証キー刷新を進め、フィッシング警戒を呼びかけた。",
    "summary": [
      "Etherscanは12月14日、Microsoft製Webサーバーの2つの脆弱性「NemesIIS（CVE-2026-142748）」および「IIS2Bleed（CVE-2026-145705）」に関連し一部サーバーが侵害されたと公表",
      "オンチェーン取引は公開情報である一方、Etherscanはメールアドレスや検索履歴、技術ログなどのオフチェーン情報を保有しており、ウォレットと身元の紐づけリスクが懸念される",
      "パッチ適用と認証キーのローテーションを実施中で、フィッシング詐欺への注意喚起を発出。BscScan・PolygonScan・BaseScanを含め稼働自体は継続"
    ],
    "body": [
      {
        "p": [
          "Ethereumの代表的なブロックエクスプローラーであるEtherscanは12月14日、MicrosoftのWebサーバー基盤に見つかった2つのセキュリティ脆弱性に関連し、一部サーバーが不正アクセスを受けたと明らかにした。対象は認証なしで遠隔コード実行を許すNemesIIS（CVE-2026-142748）と、サーバー設定情報や一部の暗号鍵が漏れる恐れのあるIIS2Bleed（CVE-2026-145705）。",
          "Microsoftは12月8日に修正パッチを公開していたが、セキュリティ企業Huntressは12月9日以降に3,000台超のサーバーが認証情報の窃取やマルウェア展開の標的にされたと報告している。Etherscanは影響を受けたサーバー台数やユーザー情報の流出有無を明らかにしていないものの、パッチ適用と認証キーの刷新に着手し、フィッシングへの警戒を呼びかけた。",
          "プライバシーポリシー上、Etherscanはメールアドレスや検索クエリ、技術ログなどのオフチェーンデータを収集している。オンチェーン調査官のZachXBT氏は、狙いがフィッシングかウォレット保有者の特定にあるのか疑問を呈した。現在も影響範囲の調査は続いており、Etherscanおよび関連のBscScan、PolygonScan、BaseScanは通常通り稼働している。"
        ]
      }
    ],
    "tags": ["Etherscan", "セキュリティ", "Ethereum"],
    "coins": ["ETH"],
    "author": "market",
    "source": { "name": "Cointelegraph", "url": "https://cointelegraph.com/news/etherscan-server-breach-linked-microsoft-vulnerabilities" }
  },
  {
    "slug": "etherscan-server-breach-microsoft-vulnerabilities-zh-tw",
    "image": "/thumbs/etherscan-server-breach-microsoft-vulnerabilities-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "Etherscan 證實伺服器遭微軟漏洞入侵…正輪換金鑰並清查用戶資料是否外洩",
    "excerpt": "以太坊區塊瀏覽器 Etherscan 披露部分伺服器受微軟 NemesIIS 與 IIS2Bleed 兩項漏洞波及，已著手修補、更新憑證並提醒用戶防範釣魚攻擊。",
    "summary": [
      "Etherscan 於 12 月 14 日證實，部分伺服器因微軟網頁伺服器兩項漏洞 NemesIIS（CVE-2026-142748）與 IIS2Bleed（CVE-2026-145705）遭到入侵",
      "鏈上交易雖為公開，但 Etherscan 蒐集電子郵件、搜尋紀錄與技術日誌等鏈下資料，若外洩恐讓攻擊者將用戶身分與錢包地址關聯",
      "官方已套用修補程式並輪換安全金鑰與憑證，同時發布釣魚警告；目前 Etherscan 與 BscScan、PolygonScan、BaseScan 皆維持運作"
    ],
    "body": [
      {
        "p": [
          "以太坊主流區塊瀏覽器 Etherscan 於 12 月 14 日公告，公司基礎設施檢視發現部分伺服器遭到入侵，事件與微軟網頁伺服器架構近期揭露的兩項漏洞有關，分別為可未經驗證遠端執行惡意程式的 NemesIIS（CVE-2026-142748），以及可能外洩伺服器設定與部分加密金鑰的 IIS2Bleed（CVE-2026-145705）。",
          "微軟已於 12 月 8 日釋出兩項漏洞的修補程式，但資安公司 Huntress 指出，自 12 月 9 日以來已有超過 3,000 台伺服器遭駭客利用來竊取憑證並植入惡意軟體。Etherscan 未公布受影響伺服器數量及用戶資料是否外洩，僅表示已展開修補與金鑰輪換，並提醒用戶防範釣魚郵件。",
          "依隱私權政策，Etherscan 仍保存電子郵件、搜尋查詢與技術日誌等鏈下資料。鏈上調查員 ZachXBT 也質疑攻擊動機究竟是釣魚詐騙，還是試圖去匿名化鏈上用戶。Etherscan 表示影響範圍仍在調查中，目前旗下 BscScan、PolygonScan 與 BaseScan 均正常運作。"
        ]
      }
    ],
    "tags": ["Etherscan", "資安", "Ethereum"],
    "coins": ["ETH"],
    "author": "market",
    "source": { "name": "Cointelegraph", "url": "https://cointelegraph.com/news/etherscan-server-breach-linked-microsoft-vulnerabilities" }
  },
  // ── C34 (2026-12-15 04:5x KST) 신규 2건 · 3개국어 ─────────────────────────
  // 원문: Decrypt "Bitcoin Wallet Maker Trezor Says More Customer Data Has Been Exposed" (2026-12-14)
  //       Cointelegraph "Bitcoin slips below $47K as US stocks rise ahead of Trump-Xi talks" (2026-12-14)
  {
    "slug": "trezor-lo-them-du-lieu-114133-khach-hang-don-tu-2021",
    "image": "/thumbs/trezor-lo-them-du-lieu-114133-khach-hang-don-tu-2021.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "Trezor lộ thêm dữ liệu 114.133 khách hàng… đơn từ 2021 vẫn chưa được xóa",
    "excerpt": "Hãng ví phần cứng Bitcoin công bố thêm hai bộ dữ liệu khách hàng bị rò rỉ qua đối tác vận chuyển Skladon, trong đó 103.964 đơn cũ từ 2021 lẽ ra phải được xóa hoặc ẩn danh.",
    "summary": [
      "Trezor ngày 14/12 cho biết thêm 114.133 khách hàng bị lộ thông tin cá nhân qua đối tác vận chuyển Skladon, nối tiếp vụ việc công bố hồi tháng 11",
      "Hai bộ dữ liệu: 10.169 khách đặt hàng từ 8/11 đến 4/12, và 103.964 đơn cũ hơn, phần lớn từ năm 2021, mà chính sách của Trezor yêu cầu phải xóa hoặc ẩn danh",
      "Thông tin bị lộ không gồm khóa riêng tư; Trezor đã rút thời gian Skladon lưu dữ liệu từ 90 ngày xuống 24 giờ sau khi giao hàng"
    ],
    "body": [
      {
        "p": [
          "Trezor thông báo ngày 14/12 rằng thêm 114.133 khách hàng bị lộ thông tin cá nhân qua Skladon, đơn vị vận chuyển của hãng. Đây là phần mở rộng của vụ rò rỉ mà hãng ví phần cứng Bitcoin này công bố lần đầu vào tháng 11.",
          "Skladon xác nhận hai lần lộ dữ liệu mới vào ngày 9/12 và 13/12. Thông tin gồm tên, số điện thoại, email, địa chỉ giao hàng và chi tiết đơn hàng. Một bộ thuộc về 10.169 khách đặt hàng giữa ngày 8/11 và 4/12; bộ còn lại là 103.964 đơn cũ hơn, phần lớn từ năm 2021, mà theo chính sách của Trezor đơn vị vận chuyển không còn được giữ ở dạng nhận diện được.",
          "Trezor nói chính sách dữ liệu của hãng yêu cầu số dữ liệu này phải được xóa hoặc ẩn danh, và bày tỏ thất vọng vì đối tác không tuân thủ. Hãng cho biết đang thông báo cho những khách hàng mới được xác định trong ngày 14/12, và chưa đưa ra con số hợp nhất về số người bị ảnh hưởng sau tất cả các lần công bố.",
          "Dữ liệu bị lộ không chứa khóa riêng tư để mở ví. Nhưng biết một người sống ở đâu và đã mua ví phần cứng tự nó đã là rủi ro, vì kẻ lừa đảo có thể dùng đúng thông tin đó để giả danh hãng. Trezor khẳng định hãng không bao giờ gọi điện hay yêu cầu bản sao lưu ví.",
          "Trong năm nay, hãng đã xử lý vài sự cố tương tự. Tháng 8, vụ rò rỉ ở đối tác ShipMonk ban đầu được ghi nhận dưới 14.000 khách, sau đó tăng lên 80.689. Tháng 9, hệ thống email của hãng bị chiếm và tin cảnh báo giả đi ra từ chính hạ tầng liên lạc của Trezor. Tuần trước, ví Bitkey của Jack Dorsey cho biết khoảng 8.700 địa chỉ email khách bị lộ qua đơn vị theo dõi vận chuyển AfterShip.",
          "Trezor đã rút thời gian Skladon được lưu thông tin khách từ 90 ngày xuống 24 giờ sau khi giao hàng. Cuộc điều tra của Skladon vẫn tiếp tục nên con số cuối cùng có thể còn thay đổi. Với người giữ BTC trong ví tự quản, phần cần kiểm tra là email, tin nhắn và thư giấy mạo danh hãng ví, không phải khóa riêng tư."
        ]
      }
    ],
    "tags": ["Trezor", "Bảo mật", "Ví phần cứng"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Decrypt", "url": "https://decrypt.co/385076/bitcoin-wallet-trezor-more-customer-data-exposed-breach" }
  },
  {
    "slug": "bitcoin-duoi-47-000-usd-truoc-dam-phan-trump-xi-177-trieu-usd-bi-thanh-ly",
    "image": "/thumbs/bitcoin-duoi-47-000-usd-truoc-dam-phan-trump-xi-177-trieu-usd-bi-thanh-ly.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Bitcoin dưới 47.000 USD trước đàm phán Trump–Xi… 177 triệu USD vị thế bị thanh lý",
    "excerpt": "Bitcoin giảm 1,4% xuống 46.824 USD ngay sau khi chấm dứt chuỗi 9 tuần giảm, trong lúc chứng khoán Mỹ tăng và giới đầu tư chờ cuộc gặp Mỹ–Trung bên lề hội nghị G20.",
    "summary": [
      "Bitcoin giao dịch ở 46.824 USD lúc 4 giờ 33 phút chiều 14/12 (giờ UTC), giảm 1,4% trong 24 giờ, sau khi vừa kết thúc chuỗi 9 tuần giảm liên tiếp",
      "Hơn 177 triệu USD vị thế đòn bẩy bị xóa trong 24 giờ, theo CoinGlass, ảnh hưởng hơn 67.500 nhà giao dịch; lệnh long chiếm gần 68% giá trị",
      "Cuộc gặp Trump–Xi bên lề hội nghị G20 tại Florida dự kiến bàn việc gia hạn thỏa thuận thương mại hết hạn ngày 10/1/2027"
    ],
    "body": [
      {
        "p": [
          "Bitcoin giảm 1,4% trong phiên 14/12, giao dịch ở 46.824 USD lúc 4 giờ 33 phút chiều giờ UTC theo CoinGecko, một ngày sau khi chấm dứt chuỗi 9 tuần giảm liên tiếp. Ether giảm 1,7% xuống 1.445 USD, XRP giảm 1,1% xuống 0,77 USD, BNB giảm 0,7% xuống 445 USD, Solana gần như đứng giá ở 57,54 USD. Vốn hóa toàn thị trường crypto ở khoảng 1,79 nghìn tỷ USD.",
          "Trong 24 giờ, hơn 177 triệu USD vị thế đòn bẩy bị thanh lý với hơn 67.500 nhà giao dịch, theo CoinGlass. Phe đặt cược giá tăng chiếm gần 68% giá trị bị thanh lý, với khoảng 120 triệu USD là lệnh long so với 57,4 triệu USD lệnh short. Bitcoin dẫn đầu ở 82,8 triệu USD, Ether 25,5 triệu USD; khoản lớn nhất là một vị thế long BTC trị giá 12,8 triệu USD trên sàn Gate.",
          "Phía sau đợt giảm là lịch sự kiện. Tổng thống Mỹ Donald Trump và Chủ tịch Trung Quốc Tập Cận Bình dự kiến gặp nhau vào thứ Ba bên lề hội nghị G20 ở Florida, bàn việc gia hạn thỏa thuận đình chiến thương mại sẽ hết hạn ngày 10/1/2027. Ông Trump nói hôm thứ Năm rằng Mỹ sẽ gia hạn, phía Bắc Kinh chưa xác nhận. Chứng khoán Mỹ cùng lúc tăng, với Nasdaq khoảng 0,7% và S&P 500 0,3% tính đến 4 giờ 01 phút chiều giờ UTC.",
          "Dòng tiền qua các quỹ ETF vẫn trái chiều. Quỹ ETF Bitcoin spot tại Mỹ có hai phiên rút ròng liên tiếp nhưng cả tuần vẫn hút ròng 570,9 triệu USD, theo SoSoValue; quỹ ETF Ether spot ghi nhận tuần rút ròng thứ 11 liên tiếp với 21,8 triệu USD. Tuần trước, Fed đã nâng lãi suất điều hành thêm 25 điểm cơ bản, với lý do lạm phát còn cao, đưa mức lãi suất chính sách lên vùng 4,00–4,25%.",
          "Trang Ha Nguyen, trưởng bộ phận nghiên cứu của nền tảng phân tích Birdeye, nói với Cointelegraph rằng nên chờ một tuần giằng co thay vì hồi phục rõ rệt: \"Bitcoin đã ổn định ở vùng 40.000 USD cao, nhưng tâm lý đã kẹt ở mức sợ hãi cực độ suốt một tháng và thị trường phản ứng với từng tiêu đề.\" Bà cũng cho rằng nếu dữ liệu lạm phát và chi tiêu tiêu dùng của Mỹ cho thấy giá vẫn nóng, khả năng Fed tăng lãi suất thêm một lần vào tháng 1 sẽ cao hơn.",
          "Điều cần theo dõi trong tuần là kết quả cuộc gặp Mỹ–Trung và các số liệu lạm phát, chi tiêu của Mỹ. Với người đang dùng đòn bẩy, mức thanh lý 177 triệu USD cho thấy biên an toàn bị đẩy qua trong một phiên giảm 1,4%, nên khoảng cách tới giá thanh lý quan trọng hơn dự đoán hướng đi."
        ]
      }
    ],
    "tags": ["Bitcoin", "Thanh lý", "Đàm phán thương mại"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Cointelegraph", "url": "https://cointelegraph.com/news/bitcoin-hovers-47k-crypto-markets-fall-despite-wall-street-gains" }
  },
  {
    "slug": "trezor-customer-data-leak-114133-ja",
    "image": "/thumbs/trezor-customer-data-leak-114133-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "Trezor、運送委託先経由で新たに11万4,133人分の顧客情報が流出…2021年の注文データも",
    "excerpt": "ビットコイン用ハードウェアウォレットのTrezorは、運送委託先Skladon経由で新たに11万4,133人分の顧客情報が流出したと発表した。2021年以降の10万3,964件の注文データは、本来削除・匿名化されているはずだった。",
    "summary": [
      "Trezorは12月14日、運送委託先Skladon経由で新たに11万4,133人分の顧客情報が流出したと発表。11月に初めて公表した事案の拡大にあたる",
      "2つのデータセットの内訳は、11月8日から12月4日までの注文1万169人分と、大半が2021年の古い注文10万3,964件。後者はTrezorのポリシー上、識別できる形で保管してはならないものだった",
      "流出情報に秘密鍵は含まれない。TrezorはSkladonが顧客情報を保管できる期間を配送後90日から24時間に短縮した"
    ],
    "body": [
      {
        "p": [
          "Trezorは12月14日、運送委託先のSkladon経由で新たに11万4,133人分の顧客情報が流出したと発表した。ビットコイン用ハードウェアウォレットを手がける同社が11月に初めて公表した漏えい事案の拡大にあたる。",
          "Skladonは12月9日と13日に新たな漏えいを確認した。流出したのは氏名、電話番号、メールアドレス、配送先住所、注文内容。1万169人分は11月8日から12月4日までの注文で、10万3,964件はそれより古い注文、大半が2021年のものだった。Trezorのポリシーでは、これらは識別できる形で保管してはならないデータにあたる。",
          "Trezorは自社のデータポリシーがこのデータの削除または匿名化を求めていたと説明し、委託先が従わなかったことに失望を表明した。新たに判明した該当顧客への通知は14日に行い、これまでの公表分を合わせた実人数は明らかにしていない。",
          "流出した情報に、ウォレットを開くための秘密鍵は含まれていない。それでも、どこに住み、ハードウェアウォレットを買ったという事実は、なりすましに使える情報になる。Trezorは「当社が電話をかけたり、ウォレットのバックアップを尋ねたりすることはない」としている。",
          "同社は今年、同種の事案を繰り返している。8月のShipMonkの漏えいは当初1万4,000人未満とされたが、後に8万689人に増えた。9月にはメール配信システムが侵害され、正規の連絡経路から偽の警告が送られた。先週は、Jack Dorsey氏が支援するBitkeyが、配送追跡サービスAfterShip経由で約8,700件のメールアドレスが流出したと公表した。",
          "TrezorはSkladonが顧客情報を保管できる期間を、配送後90日から24時間に短縮した。Skladonの調査は続いており、最終的な件数は変わりうる。自分でBTCを管理する利用者にとって確認すべきは、ウォレット会社を装ったメールや郵便であり、秘密鍵ではない。"
        ]
      }
    ],
    "tags": ["Trezor", "セキュリティ", "ハードウェアウォレット"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Decrypt", "url": "https://decrypt.co/385076/bitcoin-wallet-trezor-more-customer-data-exposed-breach" }
  },
  {
    "slug": "bitcoin-46824-usd-trump-xi-talks-177m-liquidation-ja",
    "image": "/thumbs/bitcoin-46824-usd-trump-xi-talks-177m-liquidation-ja.jpg",
    "locale": "ja",
    "date": "2026-12-15",
    "kind": "news",
    "title": "ビットコイン4万6,824ドルへ下落、米中協議を前に…1億7,700万ドル相当が清算",
    "excerpt": "ビットコインは12月14日、24時間で1.4%下落して4万6,824ドル。9週連続下落を止めた直後だった。24時間の清算額は1億7,700万ドルを超え、15日の米中首脳会談を前に市場は様子見に戻っている。",
    "summary": [
      "ビットコインは12月14日午後4時33分（UTC）時点で4万6,824ドル、24時間で1.4%下落。9週連続下落を終えた翌日だった",
      "24時間の清算額は1億7,700万ドル超、影響を受けた取引者は6万7,500人超（CoinGlass）。買い方の損失が全体の約68%を占めた",
      "15日にフロリダのG20首脳会議の場で予定されるトランプ・習会談では、2027年1月10日に期限を迎える貿易停戦の延長が議題になる見込み"
    ],
    "body": [
      {
        "p": [
          "ビットコインは12月14日の取引で1.4%下落し、午後4時33分（UTC）時点で4万6,824ドル（CoinGecko）。9週連続の下落を終えた翌日の動きだった。イーサは1.7%安の1,445ドル、XRPは1.1%安の0.77ドル、BNBは0.7%安の445ドル、ソラナは57.54ドルでほぼ横ばい。暗号資産の時価総額合計は約1兆7,900億ドル。",
          "24時間で1億7,700万ドル超のレバレッジ建玉が清算され、6万7,500人超の取引者が影響を受けた（CoinGlass）。値上がりに賭けた買い方が清算額の約68%を占め、ロングが約1億2,000万ドル、ショートが5,740万ドルだった。通貨別ではビットコインが8,280万ドルで最も多く、イーサが2,550万ドル。単体で最大はGateでのビットコインのロング1,280万ドル。",
          "背景にあるのはイベント日程だ。トランプ米大統領と習近平・中国国家主席は15日、フロリダで開かれるG20首脳会議の場で会談する予定で、2027年1月10日に期限を迎える貿易停戦の延長を話し合う見通し。トランプ氏は先週木曜、米国が延長すると述べたが、中国側はまだ確認していない。同じ時間帯の米株は上昇し、ナスダックは約0.7%、S&P500は0.3%高（午後4時1分UTC時点）。",
          "ETFへの資金流入は方向が定まらない。米国のビットコイン現物ETFは2日連続の流出のあと、週間では5億7,090万ドルの純流入だった（SoSoValue）。イーサ現物ETFは2,180万ドルの純流出で、11週連続の流出となる。前週、FRBはインフレが高い状態にあるとして政策金利を0.25%ポイント引き上げ、4.00〜4.25%とした。",
          "Birdeyeの調査責任者、Trang Ha Nguyen氏はCointelegraphに対し、はっきりした回復ではなく「神経質なもみ合いの一週間」になると話した。「ビットコインは4万ドル台後半で落ち着いたが、センチメントは一カ月にわたり極度の恐怖に固定され、市場は見出しのたびに反応している」。同氏は、米国のインフレと個人消費のデータが価格の強さを示せば、1月の追加利上げの可能性が高まるとも述べた。",
          "今週見るべきは米中会談の結果と、米国のインフレ・消費関連の統計だ。レバレッジを使っている場合、1.4%の下落で1億7,700万ドルが清算されたことは、値動きの予想以上に清算価格までの距離が重要になることを示している。"
        ]
      }
    ],
    "tags": ["ビットコイン", "清算", "米中協議"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Cointelegraph", "url": "https://cointelegraph.com/news/bitcoin-hovers-47k-crypto-markets-fall-despite-wall-street-gains" }
  },
  {
    "slug": "trezor-customer-data-leak-114133-zh-tw",
    "image": "/thumbs/trezor-customer-data-leak-114133-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "breaking": true,
    "title": "Trezor 再公布 11 萬 4,133 名客戶資料外洩…2021 年訂單仍未刪除",
    "excerpt": "比特幣硬體錢包廠商 Trezor 表示，透過物流夥伴 Skladon 又有 11 萬 4,133 名客戶的個人資料外洩。其中 10 萬 3,964 筆是 2021 年的舊訂單，依公司政策早該刪除或匿名化。",
    "summary": [
      "Trezor 於 12 月 14 日表示，透過物流夥伴 Skladon 又有 11 萬 4,133 名客戶的個人資料外洩，是 11 月首次公布事件的擴大",
      "兩批資料分別為 11 月 8 日至 12 月 4 日的 1 萬 169 名客戶，以及 10 萬 3,964 筆較舊訂單、多數為 2021 年，依 Trezor 政策不應以可辨識形式保存",
      "外洩資料不含私鑰；Trezor 已把 Skladon 保存客戶資料的期限從出貨後 90 天縮短為 24 小時"
    ],
    "body": [
      {
        "p": [
          "Trezor 於 12 月 14 日表示，透過物流夥伴 Skladon 又有 11 萬 4,133 名客戶的個人資料外洩。這是這家比特幣硬體錢包廠商 11 月首次公布外洩事件後的擴大。",
          "Skladon 在 12 月 9 日與 13 日確認了兩批新的外洩。外洩內容包括姓名、電話號碼、電子郵件、收件地址與訂單明細。其中一批是 11 月 8 日至 12 月 4 日下單的 1 萬 169 名客戶，另一批是 10 萬 3,964 筆更早的訂單，多數可追溯至 2021 年，依 Trezor 政策，物流商不應再以可辨識的形式保存。",
          "Trezor 表示公司資料政策要求這些資料必須刪除或匿名化，並對夥伴未遵守表達失望。公司稱 14 日已通知新確認的受影響客戶，但未提供歷次公告合計的實際受影響人數。",
          "外洩資料不包含開啟錢包所需的私鑰。不過，知道一個人住在哪裡、買過硬體錢包，本身就是可被利用的風險，詐騙者可拿這些資訊假冒廠商。Trezor 強調，公司不會打電話給客戶，也不會詢問錢包備份。",
          "今年該公司已多次處理類似事件。8 月 ShipMonk 的外洩最初記錄不到 1 萬 4,000 名客戶，後來增至 8 萬 689 人。9 月公司的電子郵件系統遭入侵，假的安全通知從 Trezor 自己的聯絡管道發出。上週，Jack Dorsey 支持的 Bitkey 表示約 8,700 個客戶電子郵件透過物流追蹤服務 AfterShip 外洩。",
          "Trezor 已把 Skladon 保存客戶資料的期限，從出貨後 90 天縮短到 24 小時。Skladon 的調查仍在進行，最終數字可能再變動。對自行保管 BTC 的人來說，要檢查的是冒充錢包廠商的郵件、訊息與實體信件，而不是私鑰。"
        ]
      }
    ],
    "tags": ["Trezor", "資安", "硬體錢包"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Decrypt", "url": "https://decrypt.co/385076/bitcoin-wallet-trezor-more-customer-data-exposed-breach" }
  },
  {
    "slug": "bitcoin-46824-usd-trump-xi-talks-177m-liquidation-zh-tw",
    "image": "/thumbs/bitcoin-46824-usd-trump-xi-talks-177m-liquidation-zh-tw.jpg",
    "locale": "zh-tw",
    "date": "2026-12-15",
    "kind": "news",
    "title": "比特幣回落至 46,824 美元、川習會前觀望…24 小時清算 1.77 億美元",
    "excerpt": "比特幣 12 月 14 日下跌 1.4%，報 46,824 美元，才剛結束連續 9 週下跌。24 小時內槓桿部位清算超過 1.77 億美元，市場在 15 日川習會前轉為觀望。",
    "summary": [
      "比特幣 12 月 14 日 UTC 下午 4 時 33 分報 46,824 美元，24 小時下跌 1.4%，就在結束連續 9 週下跌的隔天",
      "24 小時清算金額超過 1.77 億美元，逾 6.75 萬名交易者受影響（CoinGlass），多方占清算金額近 68%",
      "15 日在佛州 G20 峰會場邊舉行的川習會，預計討論 2027 年 1 月 10 日到期的貿易休戰延長"
    ],
    "body": [
      {
        "p": [
          "比特幣 12 月 14 日下跌 1.4%，UTC 下午 4 時 33 分報 46,824 美元（CoinGecko），就在結束連續 9 週下跌的隔天。以太幣跌 1.7% 至 1,445 美元，XRP 跌 1.1% 至 0.77 美元，BNB 跌 0.7% 至 445 美元，Solana 幾乎持平於 57.54 美元。整體加密貨幣市值約 1.79 兆美元。",
          "24 小時內有超過 1.77 億美元的槓桿部位被清算，逾 6.75 萬名交易者受影響（CoinGlass）。押注上漲的多方占清算金額近 68%，多單約 1.2 億美元，空單 5,740 萬美元。幣別上比特幣最多，達 8,280 萬美元，以太幣 2,550 萬美元；單筆最大是 Gate 上一筆 1,280 萬美元的比特幣多單。",
          "背後是事件時程。美國總統川普與中國國家主席習近平預計 15 日在佛州舉行的 G20 峰會場邊會面，討論延長 2027 年 1 月 10 日到期的貿易休戰。川普上週四表示美國會延長，北京方面尚未確認。同一時間美股走高，那斯達克漲約 0.7%，標普 500 漲 0.3%（UTC 下午 4 時 1 分）。",
          "ETF 資金流向仍分歧。美國比特幣現貨 ETF 連續兩個交易日淨流出，但整週仍淨流入 5.709 億美元（SoSoValue）；以太幣現貨 ETF 淨流出 2,180 萬美元，為連續第 11 週淨流出。前一週，Fed 以通膨仍高為由升息 0.25 個百分點，利率區間來到 4.00% 至 4.25%。",
          "Birdeye 研究主管 Trang Ha Nguyen 對 Cointelegraph 表示，本週較可能是「震盪、緊張的一週」，而非明確復甦：「比特幣在高 4 萬美元區間站穩，但市場情緒一個月來都停在極度恐懼，任何頭條都會引發反應。」她也指出，若美國通膨與消費支出數據顯示價格仍偏熱，1 月再升息的機率會上升。",
          "本週要觀察的是川習會結果與美國通膨、消費數據。對使用槓桿的人來說，1.4% 的跌幅就造成 1.77 億美元清算，代表清算價距離比預測方向更值得先算清楚。"
        ]
      }
    ],
    "tags": ["比特幣", "清算", "美中會談"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Cointelegraph", "url": "https://cointelegraph.com/news/bitcoin-hovers-47k-crypto-markets-fall-despite-wall-street-gains" }
  },
  {
    "slug": "bnb-chain-cong-bo-thiet-ke-quyen-rieng-tu-cap-l1",
    "image": "/thumbs/bnb-chain-cong-bo-thiet-ke-quyen-rieng-tu-cap-l1.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "BNB Chain công bố thiết kế quyền riêng tư ngay ở tầng L1: thanh toán công khai, sổ sách riêng tư",
    "excerpt": "Trong sách trắng mới, BNB Chain đề xuất khung 'Public Settlement, Private Books', cho phép giấu tài sản và lịch sử giao dịch mà vẫn tham gia được giao dịch công khai.",
    "summary": ["BNB Chain đề xuất khung 'Public Settlement, Private Books': chỉ xác minh thông tin cần thiết, chỉ công khai phần bắt buộc", "Kiến trúc mới chạy song song môi trường EVM công khai với một không gian riêng tư, tài sản biểu diễn dưới dạng 'note' mã hóa", "Hỗ trợ BNB và các token BEP-20 được cho phép; tính năng AtomicCall cho phép dùng tiền riêng tư để tham gia giao dịch công khai"],
    "body": [
      {
        "p": [
          "BNB Chain muốn đưa quyền riêng tư vào thẳng tầng nền. Theo trang tin Odaily ngày 14/12, mạng lưới này đã công bố sách trắng về quyền riêng tư, đề xuất khung mang tên \"Public Settlement, Private Books\" (thanh toán công khai, sổ sách riêng tư). Nguyên tắc cốt lõi là chỉ kiểm tra những thông tin cần cho việc xác minh giao dịch, và chỉ công khai ra bên ngoài những gì thực sự bắt buộc.",
          "Sách trắng điểm lại các công cụ riêng tư đang dùng trên BNB Smart Chain (BSC), gồm Fluidkey, Privacy Pools của 0xbow, Hinkal, Primus, zkPass và Brevis.",
          "Bên cạnh đó, BNB Chain đưa ra kiến trúc riêng tư gốc ở tầng L1: một không gian riêng tư chạy song song với môi trường EVM công khai. Trong không gian này, tài sản được biểu diễn dưới dạng các \"note\" đã mã hóa, hỗ trợ BNB và những token BEP-20 được cho phép. BNB Chain còn thiết kế tính năng AtomicCall, cho phép dùng tiền đang nằm trong vùng riêng tư để tham gia các giao dịch công khai."
        ]
      }
    ],
    "tags": ["BNB", "BNB Chain", "Quyền riêng tư", "Layer 1"],
    "coins": ["BNB"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126548" }
  },
  {
    "slug": "thu-nhap-tho-dao-bitcoin-chi-bang-mot-nua-chi-phi",
    "image": "/thumbs/thu-nhap-tho-dao-bitcoin-chi-bang-mot-nua-chi-phi.jpg",
    "locale": "vi",
    "date": "2026-12-15",
    "kind": "news",
    "title": "Thu nhập thợ đào Bitcoin chỉ bằng khoảng một nửa chi phí ước tính, nguy cơ thêm máy phải tắt",
    "excerpt": "Theo Unfolded, tính đến 5/12, ngành đào Bitcoin thu về khoảng 0,50 USD cho mỗi 1 USD chi phí ước tính. Hashrate trung bình 30 ngày đã thấp hơn cùng kỳ năm trước 133 ngày liên tiếp.",
    "summary": ["Theo Unfolded, ngày 5/12 thu nhập của ngành đào BTC chỉ khoảng 0,50 USD trên mỗi 1 USD chi phí ước tính", "Hashrate trung bình 30 ngày thấp hơn cùng kỳ năm trước 133 ngày liên tiếp, theo Unfolded là chuỗi giảm so với cùng kỳ dài nhất từ trước tới nay, gấp hơn hai lần chuỗi 64 ngày sau lệnh cấm khai thác ở Trung Quốc năm 2021", "Unfolded dự báo thêm máy có thể ngừng chạy cho tới khi độ khó giảm đủ sâu để cải thiện biên lợi nhuận"],
    "body": [
      {
        "p": [
          "Áp lực lợi nhuận lên thợ đào Bitcoin đang gia tăng. Theo nền tảng thông tin crypto Unfolded ngày 14/12 (giờ địa phương), tính đến 5/12, ngành đào Bitcoin chỉ thu về khoảng 0,50 USD cho mỗi 1 USD chi phí ước tính. Đây là con số ước tính cho toàn ngành, không có nghĩa mọi doanh nghiệp đào đều có kết quả lãi lỗ như nhau.",
          "Một số liệu khác được Unfolded dẫn lại cho thấy hashrate trung bình 30 ngày của mạng Bitcoin đã thấp hơn cùng kỳ năm trước trong 133 ngày liên tiếp. Unfolded gọi đây là chuỗi giảm so với cùng kỳ dài nhất từ trước tới nay, dài gấp hơn hai lần chuỗi 64 ngày sau khi Trung Quốc cấm khai thác năm 2021.",
          "Unfolded dự báo sẽ có thêm máy đào ngừng hoạt động cho tới khi độ khó giảm đủ để cải thiện biên lợi nhuận. Khi độ khó được điều chỉnh xuống, những doanh nghiệp còn trụ lại có thể được hưởng lợi. Theo dữ liệu mạng lưới Bitcoin, lần điều chỉnh độ khó gần nhất vào ngày 12/12 đã giảm 7,18%."
        ]
      }
    ],
    "tags": ["Bitcoin", "Khai thác", "Hashrate"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Bloomingbit", "url": "https://bloomingbit.io/feed/news/126560" }
  },
  // ── v2 시범 기사 1호 (2026-12-14) ─────────────────────────────────────────
  // 원문(Times Tabloid, 2026-12-14)을 그대로 옮기지 않고, 팩트만 확인해 다시 쓴 기사입니다.
  // 도리님 영상의 시각(양자 금융 대비·기관 테이블 합류·XRP·XLM 동반 부각)은 "도리아크 시각" 상자에 따로 분리했습니다.
  {
    slug: "xrp-ngoi-cung-jpmorgan-visa-imf-ban-soan-luat-g20",
    image: "/thumbs/g20-xrp-miami.jpg",
    locale: "vi",
    date: "2026-12-14",
    kind: "news",
    breaking: true,
    title: "XRP ngồi cùng JPMorgan, Visa và IMF ở bàn soạn luật G20 — điểm đáng chú ý nằm ở phần “chống lượng tử”",
    excerpt:
      "Báo cáo của G20 Digital Assets Task Force công bố trước thềm hội nghị ở Miami có tên Ripple trong danh sách người đóng góp, cạnh JPMorganChase, Visa, Swift và IMF. Nhưng khuyến nghị về hạ tầng “sẵn sàng cho máy tính lượng tử” mới là phần đáng đọc kỹ.",
    summary: [
      "G20 Digital Assets Task Force công bố báo cáo phối hợp với Atlantic Council, IIF và Phòng Thương mại Mỹ, trước thềm Hội nghị thượng đỉnh G20 tại Miami",
      "Danh sách người đóng góp gồm JPMorganChase, Goldman Sachs, BNY, Swift, Visa, Mastercard, Santander, Euroclear, IMF — và Ripple, với hai nhân sự được ghi tên",
      "Khuyến nghị chính: đánh giá mức sẵn sàng của mật mã hậu lượng tử cho hệ thống tài chính, và công nhận lẫn nhau quy tắc stablecoin (GENIUS Act, MiCA). Đây là khuyến nghị, chưa phải luật",
    ],
    body: [
      {
        h: "Chuyện gì đã xảy ra",
        p: [
          "Hội nghị thượng đỉnh G20 năm 2026 nhóm họp tại Miami. Vài ngày trước khi hội nghị khai mạc, G20 Digital Assets Task Force công bố báo cáo thực hiện cùng Atlantic Council, Institute of International Finance (IIF) và Phòng Thương mại Mỹ.",
          "Tài khoản Archie (@Archie_XRPL) đăng danh sách người đóng góp lên X ngày 13/12. Trong danh sách có JPMorganChase, Goldman Sachs, BNY, Swift, Visa, Mastercard, Santander, Euroclear và IMF. Ripple cũng ở đó, với hai nhân sự là Sam Dreiman và Tatiana Manga được ghi tên trong phần cảm ơn.",
          "Điểm đáng chú ý không phải việc một công ty crypto được nhắc tên. Điểm đáng chú ý là đây là danh sách người soạn khuyến nghị chính sách cho G20, không phải danh sách nhà tài trợ hay khách mời dự khán.",
        ],
      },
      {
        h: "Khuyến nghị: hạ tầng tài chính phải sẵn sàng cho máy tính lượng tử",
        p: [
          "Khuyến nghị được nhắc nhiều nhất là đưa các tuyến thanh toán xuyên biên giới lên trạng thái sẵn sàng với máy tính lượng tử. Báo cáo kêu gọi đánh giá mức độ sẵn sàng của mật mã hậu lượng tử (post-quantum cryptography) trong các hệ thống tài chính then chốt.",
          "Báo cáo cũng đề cập việc công nhận lẫn nhau giữa các bộ quy tắc stablecoin, dựa trên những khuôn khổ như GENIUS Act của Mỹ và MiCA của EU. Nếu đi vào thực thi, một stablecoin đáp chuẩn ở thị trường này sẽ dễ được chấp nhận ở thị trường kia hơn — thay vì mỗi nơi kiểm tra lại từ đầu.",
          "Cần nói rõ: đây là văn bản khuyến nghị. Nó không tạo ra nghĩa vụ pháp lý cho bất kỳ quốc gia nào.",
        ],
      },
      {
        h: "Vì sao XRP và XLM thường xuất hiện cùng một chỗ",
        p: [
          "Trong các tài liệu được cộng đồng chia sẻ lại, tên Stellar (XLM) và Hedera (HBAR) cũng xuất hiện bên cạnh Ripple. Cả ba đều là mạng ghi sổ (ledger) hướng tới thanh toán, vận hành bằng một bộ xác thực viên do tổ chức hoặc đối tác tin cậy chỉ định — khác với mạng mở, nơi bất kỳ ai có thiết bị cũng có thể tham gia xác thực.",
          "Cấu trúc đó giải thích vì sao nhóm này hay đi cùng nhau trong các rổ chỉ số. Khi câu hỏi là “hệ thống này đã sẵn sàng cho lượng tử chưa”, một mạng có danh sách xác thực viên hữu hạn thường dễ trả lời hơn: chỉ cần nâng cấp giao thức cho một nhóm đã biết, thay vì thuyết phục toàn bộ một mạng mở.",
          "Đây là mô tả về cơ chế, không phải đánh giá mạng nào an toàn hơn mạng nào.",
        ],
      },
      {
        h: "CEO Ripple có tên trong chương trình nghị sự",
        p: [
          "Một tài liệu chương trình khác được chia sẻ trên X ghi Brad Garlinghouse, CEO Ripple, là diễn giả và đối tác của hội nghị, kèm một phiên kín tên “Tokenized Nations” do Ripple đồng tổ chức, bàn về hạ tầng của hệ thống tài chính kế tiếp.",
          "Thông tin này đến từ tài liệu do cộng đồng đăng lại, chưa có xác nhận đầy đủ từ ban tổ chức hội nghị. Vì vậy nên đọc nó như một dấu hiệu, không phải sự thật đã được xác nhận.",
        ],
      },
      {
        h: "Điều cần giữ lại",
        p: [
          "Báo cáo khuyến nghị không phải luật. Một cái tên nằm trong danh sách người đóng góp cũng không tạo ra dòng tiền mới, và giá không đổi chỉ vì một danh sách được công bố.",
          "Phần đáng theo dõi là bước tiếp theo: Mỹ giữ vai trò chủ tịch G20 trong phần cuối nhiệm kỳ, Anh tiếp quản vào năm 2027. Nếu những khuyến nghị này đi vào văn bản chính thức, lúc đó mới có thứ để đối chiếu và đo lường.",
        ],
      },
    ],
    opinion: [
      "Trong video ngày 14/12, DooriArk gọi đây là tin mang tính cấu trúc, không phải tin giá. Lập luận quen thuộc: khi hạ tầng tài chính toàn cầu chuyển sang mật mã hậu lượng tử, mạng nào có bộ xác thực do tổ chức vận hành và có lộ trình nâng cấp rõ ràng sẽ vào bàn trước. Đó cũng là lý do XRP và XLM thường được nhắc cùng nhau.",
      "Kênh cũng nhắc lại một con số đáng chú ý: 8 trong 10 coin thuộc danh mục theo dõi đã nằm trong rổ Coinbase 50 Index dùng cho sản phẩm ETP tại châu Âu; BNB và TRON là hai coin còn ngoài rổ. Với cách nhìn đó, câu chuyện G20 không còn là câu chuyện riêng của Ripple.",
      "Đây là góc nhìn của kênh, không phải khuyến nghị mua hay bán. Báo cáo chưa thành luật, và giá vẫn do thị trường quyết định.",
    ],
    figure: {
      src: "/thumbs/g20-xrp-quantum-road.jpg",
      caption: "Đồ họa DooriNews: từ báo cáo của G20 Digital Assets Task Force đến hai khuyến nghị được chú ý nhất — đánh giá mật mã hậu lượng tử và công nhận lẫn nhau quy tắc stablecoin.",
    },
    video: { id: "zXGwUkCETTM", title: "XRP의 신분 상승 / 글로벌 금융자산이 된다?" },
    tags: ["G20", "XRP", "XLM", "Ripple", "IMF", "chống lượng tử", "stablecoin"],
    coins: ["XRP", "XLM", "HBAR"],
    author: "market",
    source: { name: "Times Tabloid", url: "https://timestabloid.com/ripple-xrp-joins-payment-giants-at-g20-leaders-summit-heres-why/" },
    sourceCredit: {
      name: "Times Tabloid — “Ripple (XRP) Joins Payment Giants At G20 Leaders Summit. Here’s why” (Solomon Odunayo, 14/12/2026)",
      url: "https://timestabloid.com/ripple-xrp-joins-payment-giants-at-g20-leaders-summit-heres-why/",
    },
  },

  {
    slug: "xrp-jpmorgan-visa-imf-to-g20-rule-table",
    image: "/thumbs/g20-xrp-miami-ja.jpg",
    locale: "ja",
    date: "2026-12-14",
    kind: "news",
    breaking: true,
    title: "XRPがJPモルガン、Visa、IMFと同じテーブルに — G20ルール策定で本当に読むべきは「量子対策」の部分",
    excerpt:
      "マイアミのG20首脳会議を前に公表された G20 Digital Assets Task Force の報告書に、Ripple の名前が JPモルガン、Visa、Swift、IMF と並んで入っていました。ただし読みどころは、国家間決済網を「量子計算機に備える」よう求めた勧告のほうです。",
    summary: [
      "G20 Digital Assets Task Force が Atlantic Council、IIF、米国商工会議所と共同で報告書を公表（マイアミ首脳会議の直前）",
      "寄稿者リストには JPモルガン、ゴールドマン・サックス、BNY、Swift、Visa、マスターカード、サンタンデール、Euroclear、IMF、そして Ripple（Sam Dreiman、Tatiana Manga の2名が名前入り）",
      "主な勧告は「ポスト量子暗号への準備状況の評価」と「ステーブルコイン規則の相互承認（GENIUS Act・MiCA）」。勧告であって法律ではない",
    ],
    body: [
      {
        h: "何が起きたか",
        p: [
          "2026年のG20首脳会議はマイアミで開かれます。開幕の数日前、G20 Digital Assets Task Force が Atlantic Council、Institute of International Finance（IIF）、米国商工会議所と共同で報告書を公表しました。",
          "X アカウント Archie（@Archie_XRPL）は12月13日、寄稿者リストを投稿しました。名を連ねたのは JPモルガン・チェース、ゴールドマン・サックス、BNY、Swift、Visa、マスターカード、サンタンデール、Euroclear、IMF。そこに Ripple も入り、Sam Dreiman と Tatiana Manga の2名が謝辞に明記されています。",
          "重要なのは「暗号資産企業が名前を出した」ことではありません。これが G20 への政策勧告を書いた人たちのリストであって、スポンサーや聴衆のリストではない、という点です。",
        ],
      },
      {
        h: "勧告：金融インフラを量子計算機に備えさせる",
        p: [
          "最も注目されたのは、クロスボーダー決済網を量子計算機に対応した状態にする、という勧告です。報告書は主要な金融システムにおけるポスト量子暗号（post-quantum cryptography）の準備状況を評価するよう求めています。",
          "あわせて、ステーブルコイン規則の相互承認にも触れています。米国の GENIUS Act や EU の MiCA のような枠組みを前提に、一方の市場で基準を満たしたステーブルコインが他方でも受け入れられやすくする、という発想です。",
          "ただし、これは勧告文書です。どの国にも法的義務を生むものではありません。",
        ],
      },
      {
        h: "XRP と XLM が同じ場所に出てくる理由",
        p: [
          "コミュニティで共有された資料には、Ripple の隣に Stellar（XLM）と Hedera（HBAR）の名前も見えます。3つに共通するのは、決済向けの台帳を、信頼できる機関・パートナーが指定したバリデータ群で運営している点です。誰でも機器さえあれば検証に参加できるオープン型とは違います。",
          "この構造が、指数バスケットでこのグループが一緒に入る理由でもあります。「このシステムは量子時代に備えられているか」と問われたとき、バリデータが有限のリストで管理されているネットワークは答えやすいからです。既知の集団にプロトコルの更新を促せばよく、開かれたネットワーク全体を説得する必要はありません。",
          "これは仕組みの説明であって、どのネットワークがより安全かの評価ではありません。",
        ],
      },
      {
        h: "リップルCEOの名前がアジェンダに",
        p: [
          "X で共有された別のアジェンダ資料には、リップルの Brad Garlinghouse CEO が登壇者兼サミットパートナーとして載り、「Tokenized Nations」という非公開ラウンドテーブルをリップルが共催し、次の金融システムのレールを議論する、と書かれていました。",
          "この情報はコミュニティが転載した資料に基づくもので、主催者による完全な確認は取れていません。事実として確定したものではなく、兆候として読むべきです。",
        ],
      },
      {
        h: "残しておきたいこと",
        p: [
          "勧告は法律ではありません。寄稿者リストに名前があるからといって資金が流れ込むわけでも、価格が動くわけでもありません。",
          "次に見るべきはその先です。米国がG20議長国の任期の最後を担当し、2027年には英国が引き継ぎます。この勧告が公式文書に入るかどうかが、後から検証できる最初の分岐点になります。",
        ],
      },
    ],
    opinion: [
      "DooriArk は12月14日の動画で、これを「価格のニュースではなく構造のニュース」と位置づけました。よく使う論理はこうです。世界の金融インフラがポスト量子暗号へ移るとき、機関が運用するバリデータ群を持ち、更新の道筋が明確なネットワークからテーブルに着く。だから XRP と XLM はよく一緒に語られる、と。",
      "動画では数字も挙げています。追跡している10銘柄のうち8銘柄が、欧州のETP向け Coinbase 50 Index に入っており、BNB と TRON は外れている、という点です。この見方に立てば、G20の話はリップルだけの話ではありません。",
      "これはチャンネルの見解であり、売買の推奨ではありません。報告書はまだ法律ではなく、価格は市場が決めます。",
    ],
    figure: {
      src: "/thumbs/g20-xrp-quantum-road-ja.jpg",
      caption: "DooriNews 作成：G20 Digital Assets Task Force の報告書から、注目された2つの勧告（ポスト量子暗号の準備評価・ステーブルコイン規則の相互承認）まで。",
    },
    video: { id: "zXGwUkCETTM", title: "XRP의 신분 상승 / 글로벌 금융자산이 된다?" },
    tags: ["G20", "XRP", "XLM", "リップル", "IMF", "ポスト量子", "ステーブルコイン"],
    coins: ["XRP", "XLM", "HBAR"],
    author: "market",
    source: { name: "Times Tabloid", url: "https://timestabloid.com/ripple-xrp-joins-payment-giants-at-g20-leaders-summit-heres-why/" },
    sourceCredit: {
      name: "Times Tabloid — “Ripple (XRP) Joins Payment Giants At G20 Leaders Summit. Here’s why” (Solomon Odunayo, 2026-12-14)",
      url: "https://timestabloid.com/ripple-xrp-joins-payment-giants-at-g20-leaders-summit-heres-why/",
    },
  },
  {
    slug: "xrp-yu-mogen-dachang-visa-imf-tong-zhuo-g20-guize",
    image: "/thumbs/g20-xrp-miami-zh-tw.jpg",
    locale: "zh-tw",
    date: "2026-12-14",
    kind: "news",
    breaking: true,
    title: "XRP 與摩根大通、Visa、IMF 同桌起草 G20 規則 — 真正該讀的是「抗量子」那一段",
    excerpt:
      "邁阿密 G20 領袖峰會登場前，G20 Digital Assets Task Force 公布報告，Ripple 與摩根大通、Visa、Swift、IMF 同列貢獻名單。不過最值得細讀的，是要求跨境金融軌道「為量子電腦做好準備」的那條建議。",
    summary: [
      "G20 Digital Assets Task Force 與大西洋理事會、國際金融協會（IIF）、美國商會共同發布報告，時間點就在邁阿密 G20 峰會前",
      "貢獻名單包括摩根大通、高盛、BNY、Swift、Visa、萬事達卡、桑坦德、Euroclear、IMF，以及 Ripple（Sam Dreiman、Tatiana Manga 兩位員工列名致謝）",
      "主要建議為「評估後量子密碼準備度」與「穩定幣規則相互承認（GENIUS Act、MiCA）」。這是建議，還不是法律",
    ],
    body: [
      {
        h: "發生了什麼事",
        p: [
          "2026 年 G20 領袖峰會在邁阿密舉行。開幕前幾天，G20 Digital Assets Task Force 與大西洋理事會、國際金融協會（IIF）、美國商會共同發布報告。",
          "X 帳號 Archie（@Archie_XRPL）於 12 月 13 日貼出貢獻者名單：摩根大通、高盛、BNY、Swift、Visa、萬事達卡、桑坦德、Euroclear、IMF，以及 Ripple；Ripple 的 Sam Dreiman 與 Tatiana Manga 列在致謝名單中。",
          "重點不是「有加密公司在名單上」，而是這是一份替 G20 撰寫政策建議的名單，不是贊助商名單，也不是與會來賓名單。",
        ],
      },
      {
        h: "建議：金融基礎設施必須為量子電腦做好準備",
        p: [
          "最受關注的一條，是讓跨境支付軌道具備量子電腦時代的防護能力。報告建議評估關鍵金融系統的後量子密碼（post-quantum cryptography）準備程度。",
          "報告同時談到穩定幣規則的相互承認，以美國 GENIUS Act 與歐盟 MiCA 這類框架為基礎，讓在一個市場符合標準的穩定幣，在另一個市場更容易被接受。",
          "需要說清楚：這是建議文件，不會對任何國家產生法律義務。",
        ],
      },
      {
        h: "為什麼 XRP 與 XLM 常一起出現",
        p: [
          "社群轉貼的資料中，Ripple 旁邊還出現 Stellar（XLM）與 Hedera（HBAR）。三者共同點是：以支付為主的帳本，由機構或合作夥伴指定的驗證者群運作，而不是任何人都能加入驗證的開放式網路。",
          "這也解釋了它們為何常被放進同一個指數籃子。當問題是「這套系統準備好面對量子時代了嗎」，驗證者名單有限、可以針對已知群體推動協定升級的網路，比較容易給出答案。",
          "這是機制描述，不是在評價哪個網路更安全。",
        ],
      },
      {
        h: "Ripple 執行長列在議程上",
        p: [
          "另一份在 X 上流傳的議程文件寫著：Ripple 執行長 Brad Garlinghouse 為講者與峰會合作夥伴，並有一場名為「Tokenized Nations」的閉門圓桌由 Ripple 共同主辦，討論下一套金融體系的軌道。",
          "這項資訊來自社群轉貼的文件，尚未獲得主辦單位完整確認，應視為徵兆，而不是已確認的事實。",
        ],
      },
      {
        h: "該留下來的重點",
        p: [
          "建議不是法律。名字出現在貢獻者名單裡，不會帶來新資金，價格也不會因為一份名單而改變。",
          "接下來要看的是下一步：美國擔任 G20 主席國到任期結束，2027 年由英國接棒。這些建議會不會寫進正式文件，才是之後可以對照檢驗的第一個分岔點。",
        ],
      },
    ],
    opinion: [
      "DooriArk 在 12 月 14 日的影片中把這件事定位為「結構新聞」，而不是價格新聞。慣用的論證是：當全球金融基礎設施轉向後量子密碼，擁有機構營運的驗證者群、升級路徑明確的網路會先進到談判桌。這也是 XRP 與 XLM 經常被一起提到的原因。",
      "影片也提到一個數字：追蹤的 10 檔幣中，有 8 檔已被納入歐洲 ETP 使用的 Coinbase 50 指數，BNB 與 TRON 則不在其中。用這個角度看，G20 的故事不只是 Ripple 的故事。",
      "以上是頻道觀點，不是買賣建議。報告還不是法律，價格仍由市場決定。",
    ],
    figure: {
      src: "/thumbs/g20-xrp-quantum-road-zh-tw.jpg",
      caption: "DooriNews 自製圖：從 G20 Digital Assets Task Force 報告，到最受關注的兩項建議（後量子密碼準備評估、穩定幣規則相互承認）。",
    },
    video: { id: "zXGwUkCETTM", title: "XRP의 신분 상승 / 글로벌 금융자산이 된다?" },
    tags: ["G20", "XRP", "XLM", "瑞波", "IMF", "抗量子", "穩定幣"],
    coins: ["XRP", "XLM", "HBAR"],
    author: "market",
    source: { name: "Times Tabloid", url: "https://timestabloid.com/ripple-xrp-joins-payment-giants-at-g20-leaders-summit-heres-why/" },
    sourceCredit: {
      name: "Times Tabloid — “Ripple (XRP) Joins Payment Giants At G20 Leaders Summit. Here’s why” (Solomon Odunayo, 2026-12-14)",
      url: "https://timestabloid.com/ripple-xrp-joins-payment-giants-at-g20-leaders-summit-heres-why/",
    },
  },
  {
    "slug": "ripple-gop-ten-trong-bao-cao-tai-san-so-g20",
    "image": "/thumbs/ripple-gop-ten-trong-bao-cao-tai-san-so-g20.jpg",
    "locale": "vi",
    "date": "2026-12-14",
    "kind": "news",
    "title": "Ripple có tên trong nhóm đóng góp báo cáo tài sản số của G20, cùng JPMorgan, Visa và IMF",
    "excerpt": "Vài ngày trước Hội nghị thượng đỉnh G20 tại Miami, Nhóm công tác Tài sản số G20 công bố báo cáo khuyến nghị chính sách. Hai nhân viên Ripple có tên trong danh sách đóng góp, bên cạnh các ngân hàng và tổ chức thanh toán lớn.",
    "summary": ["Báo cáo của Nhóm công tác Tài sản số G20 được thực hiện cùng Atlantic Council, Viện Tài chính Quốc tế (IIF) và Phòng Thương mại Mỹ", "Danh sách đóng góp có JPMorganChase, Goldman Sachs, BNY, Swift, Visa, Mastercard, Santander, Euroclear, IMF và Ripple; hai nhân viên Ripple được nêu tên", "Báo cáo khuyến nghị kiểm tra hệ thống tài chính đã sẵn sàng cho mật mã hậu lượng tử hay chưa và công nhận lẫn nhau quy tắc stablecoin giữa các khung như GENIUS Act và MiCA"],
    "body": [
      {
        "p": [
          "Hội nghị thượng đỉnh các nhà lãnh đạo G20 năm 2026 sắp khai mạc tại Miami, và Ripple xuất hiện trong phần tài liệu nền phía sau. Vài ngày trước hội nghị, Nhóm công tác Tài sản số G20 (G20 Digital Assets Task Force) đã công bố báo cáo khuyến nghị chính sách, thực hiện qua hợp tác giữa Atlantic Council, Viện Tài chính Quốc tế (IIF) và Phòng Thương mại Mỹ.",
          "Báo cáo đưa ra các khuyến nghị cho chính sách tài sản số của G20 trong giai đoạn cuối nhiệm kỳ Chủ tịch G20 của Mỹ và nhiệm kỳ Chủ tịch G20 của Anh năm 2027. Theo danh sách được tài khoản Archie (@Archie_XRPL) đăng trên X ngày 13/12, các bên đóng góp gồm JPMorganChase, Goldman Sachs, BNY, Swift, Visa, Mastercard, Santander, Euroclear và IMF. Ripple cũng có mặt trong danh sách này, với hai nhân viên là Sam Dreiman và Tatiana Manga được nêu tên ở phần ghi nhận.",
          "Về nội dung, báo cáo kêu gọi đánh giá mức độ sẵn sàng của các hệ thống tài chính trọng yếu trước kỷ nguyên mật mã hậu lượng tử, đồng thời khuyến nghị công nhận lẫn nhau các quy tắc stablecoin theo những khung pháp lý như GENIUS Act của Mỹ và MiCA của EU.",
          "Archie cho rằng đây là bằng chứng giới tài chính truyền thống và doanh nghiệp crypto đã ngồi chung bàn để định hình luật chơi toàn cầu cho tài sản số, và báo cáo là \"nền tảng cho chính sách tài sản số của G20\". Dưới bài đăng, một người dùng chia sẻ tài liệu chương trình hội nghị, tài liệu này được cho là liệt kê CEO Ripple Brad Garlinghouse là diễn giả và đối tác của hội nghị, kèm một phiên bàn tròn kín mang tên \"Tokenized Nations\" đồng tổ chức với Ripple."
        ]
      }
    ],
    "tags": ["XRP", "Ripple", "G20", "Chính sách", "Stablecoin"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/ripple-xrp-joins-payment-giants-at-g20-leaders-summit-heres-why/" }
  },
  {
    "slug": "luong-btc-de-ton-thuong-luong-tu-giam-910000-btc-trong-9-ngay",
    "image": "/thumbs/luong-btc-de-ton-thuong-luong-tu-giam-910000-btc-trong-9-ngay.jpg",
    "locale": "vi",
    "date": "2026-12-14",
    "kind": "news",
    "title": "Lượng Bitcoin dễ tổn thương trước máy tính lượng tử giảm khoảng 910.000 BTC trong 9 ngày",
    "excerpt": "Sau cảnh báo của NSA, nhà đầu tư dồn dập chuyển BTC sang địa chỉ chưa lộ khóa công khai. Theo Glassnode, lượng BTC dễ tổn thương giảm 12,5% còn khoảng 6,36 triệu BTC.",
    "summary": ["Theo Glassnode, lượng BTC dễ tổn thương trước máy tính lượng tử giảm từ 7,27 triệu (3/12) xuống 6,36 triệu (12/12); đến 13/12 còn khoảng 6,35 triệu, bằng 31,6% tổng cung", "Theo Chainalysis, từ 3 đến 10/12, hơn 30 tỷ USD BTC đã rời các địa chỉ lộ khóa công khai qua hơn 610.000 giao dịch", "Khoảng 1,1 triệu BTC được cho là của Satoshi vẫn lộ khóa công khai; Coinbase dự kiến hoàn tất gia cố bảo mật toàn bộ BTC lưu ký trước 19/1/2027"],
    "body": [
      {
        "p": [
          "Cảnh báo về máy tính lượng tử đang làm thay đổi bản đồ ví Bitcoin. Theo Glassnode, lượng BTC được xếp vào nhóm dễ tổn thương trước máy tính lượng tử giảm từ 7,27 triệu BTC ngày 3/12 xuống 6,36 triệu BTC ngày 12/12, tức giảm 12,5%, tương đương khoảng 910.000 BTC chỉ trong 9 ngày. Đến 13/12, con số còn khoảng 6,35 triệu BTC, bằng 31,6% tổng cung.",
          "Lý do chính là nhà đầu tư chuyển coin sang ví chưa lộ khóa công khai. Mốc khởi đầu là cảnh báo ngày 2/12 của NSA, cho biết các công ty AI đã báo cáo những kết quả nghiên cứu mới có thể ảnh hưởng đến an toàn của hệ mật mã hiện hành, và khuyến nghị đẩy nhanh việc áp dụng mật mã kháng lượng tử (PQC).",
          "Dữ liệu của Chainalysis cho thấy từ 3 đến 10/12, hơn 30 tỷ USD Bitcoin đã rời các địa chỉ lộ khóa công khai, qua hơn 610.000 giao dịch. Trong số coin nằm im hơn 10 năm, gần 1 tỷ USD cũng đã dịch chuyển, có cả BTC được đào từ tháng 5/2009. Tuy vậy, chỉ khoảng 3% lượng coin ngủ đông lâu năm mà Chainalysis theo dõi được chuyển thẳng lên sàn.",
          "Rủi ro chưa biến mất. Tính đến 13/12, khoảng 1,86 triệu BTC lộ khóa công khai do yếu tố cấu trúc như kiểu giao dịch P2PK đời đầu và Taproot, còn khoảng 4,49 triệu BTC chủ yếu do các yếu tố như tái sử dụng địa chỉ ví. Khoảng 1,1 triệu BTC mà giới phân tích gắn với Satoshi Nakamoto cũng đã lộ khóa, và khó giảm rủi ro nếu chính Satoshi không chuyển coin. Đến nay, chưa có máy tính lượng tử nào được công khai xác nhận đủ sức phá hệ mật mã này.",
          "Giới trong ngành đang tăng tốc ứng phó. Ngày 10/12, Coinbase cho biết trên blog chính thức rằng đã bắt đầu cải thiện cách tái sử dụng khóa của các ví hiện có, và dự kiến hoàn tất gia cố bảo mật cho toàn bộ BTC lưu ký trên nền tảng trước ngày 19/1/2027."
        ]
      }
    ],
    "tags": ["Bitcoin", "Lượng tử", "On-chain", "Glassnode"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1178710" }
  },
  {
    "slug": "hop-dong-quyen-chon-bitcoin-12-26-ty-usd-dao-han-giang-sinh",
    "image": "/thumbs/hop-dong-quyen-chon-bitcoin-12-26-ty-usd-dao-han-giang-sinh.jpg",
    "locale": "vi",
    "date": "2026-12-14",
    "kind": "news",
    "title": "12,26 tỷ USD quyền chọn Bitcoin đáo hạn dịp Giáng sinh, giá 'max pain' cao hơn giá hiện tại hơn 30%",
    "excerpt": "Lượng quyền chọn BTC đáo hạn ngày 25/12 trên 4 sàn lớn chiếm khoảng 42% tổng hợp đồng mở quyền chọn. Mức max pain gộp là 62.000 USD, trong khi giá chỉ số đang ở khoảng 47.464 USD.",
    "summary": ["Quyền chọn BTC đáo hạn 25/12 trên Deribit, OKX, Binance, Bybit trị giá 12,26 tỷ USD, gấp khoảng 5 lần lượng đáo hạn 18/12", "Max pain gộp 62.000 USD, cao hơn 30,6% so với giá chỉ số Deribit 47.464 USD; riêng Deribit 64.000 USD", "Tỷ lệ put/call 0,78 nghiêng về call, nhưng put chiếm khoảng 56% khối lượng giao dịch ngày 13/12"],
    "body": [
      {
        "p": [
          "Thị trường quyền chọn Bitcoin đang dồn về một ngày: 25/12. Theo một nền tảng phân tích dữ liệu tài sản số, sáng 14/12 (giờ Mỹ), hợp đồng mở quyền chọn BTC đáo hạn ngày Giáng sinh trên Deribit, OKX, Binance và Bybit lên tới 12,26 tỷ USD. Con số này bằng khoảng 42% tổng hợp đồng mở quyền chọn và gấp khoảng 5 lần lượng đáo hạn ngày 18/12 (2,44 tỷ USD).",
          "Deribit chiếm khoảng 80% lượng đáo hạn Giáng sinh, với mức max pain cao nhất là 64.000 USD. Max pain ở OKX là 60.000 USD, Bybit 59.000 USD, Binance 58.000 USD; tính gộp cả 4 sàn là 62.000 USD. Max pain là mức giá khiến tổng số tiền phải trả cho người mua quyền chọn khi đáo hạn là nhỏ nhất. Việc bên bán điều chỉnh vị thế phòng hộ có thể tác động đến giá giao ngay và hợp đồng tương lai, nhưng giá BTC không nhất thiết phải hội tụ về mức này.",
          "Khoảng cách hiện khá xa. Giá chỉ số BTC trên Deribit cùng thời điểm là 47.464 USD, cần tăng 30,6% để chạm max pain gộp và khoảng 35% để chạm mức của Deribit.",
          "Về cơ cấu, hợp đồng mở call là 145.490 BTC, put là 112.890 BTC, tỷ lệ put/call 0,78, tức bên đặt cược tăng giá vẫn nhiều hơn. Dù vậy, theo Bitcoinist, put chiếm khoảng 56% khối lượng giao dịch quyền chọn ngày 13/12, và biến động ngụ ý của put đáo hạn Giáng sinh cao hơn call tương đương 17 điểm phần trăm, cho thấy nhu cầu phòng ngừa giảm giá vẫn lớn.",
          "Khi đợt đáo hạn lớn trùng với thanh khoản mỏng cuối năm, biến động có thể tăng do các vị thế phòng hộ được đóng và hợp đồng được chuyển sang kỳ sau. Deribit sẽ chốt giá quyền chọn Giáng sinh lúc 15:00 ngày 25/12 (giờ Việt Nam), dựa trên giá trung bình theo thời gian (TWAP) của chỉ số BTC trong 30 phút trước đó."
        ]
      }
    ],
    "tags": ["Bitcoin", "Quyền chọn", "Phái sinh", "Deribit"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1178642" }
  },
  {
    "slug": "bitcoin-cham-dut-chuoi-9-tuan-giam-lien-tiep",
    "image": "/thumbs/bitcoin-cham-dut-chuoi-9-tuan-giam-lien-tiep.jpg",
    "locale": "vi",
    "date": "2026-12-14",
    "kind": "news",
    "title": "Bitcoin chấm dứt chuỗi 9 tuần giảm liên tiếp, nhưng kịch bản năm 2022 vẫn khiến thị trường dè chừng",
    "excerpt": "BTC tăng khoảng 3% trong tuần qua, tuần tăng đầu tiên sau 10 tuần. Lần duy nhất trước đây có chuỗi giảm 9 tuần là năm 2022, và khi đó giá đã rơi thêm khoảng 40% chỉ chưa đầy hai tuần sau cú hồi.",
    "summary": ["BTC tăng khoảng 3% tuần qua (2,9–3,6% tùy sàn), kết thúc chuỗi 9 tuần giảm liên tiếp", "Trong 9 tuần đó, giá đi từ khoảng 86.500 USD xuống quanh 46.400 USD, giảm khoảng 46%", "Năm 2022, sau chuỗi 9 tuần giảm 37%, BTC hồi lên rồi lại mất thêm khoảng 40% trong chưa đầy hai tuần"],
    "body": [
      {
        "p": [
          "Bitcoin cuối cùng đã có một tuần tăng giá. Theo Cointelegraph và các nguồn khác, BTC tăng khoảng 3% trong tuần vừa qua, với mức tăng 2,9–3,6% tùy sàn, khép lại chuỗi 9 tuần giảm liên tiếp. Đây là tuần tăng đầu tiên sau 10 tuần.",
          "Chuỗi giảm bắt đầu từ tuần có ngày 5/10. Trong 9 tuần, giá đi từ khoảng 86.500 USD xuống quanh 46.400 USD, mất khoảng 46%. Riêng tuần vừa rồi cũng không yên ả: BTC có lúc rơi xuống vùng 45.600 USD, rồi vọt qua 51.000 USD, trước khi trả lại một phần và đóng tuần trong khoảng 47.000–48.000 USD.",
          "Thị trường từng gặp kịch bản tương tự. Từ 28/3 đến 29/5/2022, Bitcoin cũng giảm 9 tuần liền, từ 46.828 USD xuống 29.468 USD, tức khoảng 37%. Sau đó giá cũng hồi lên, nhưng chưa đầy hai tuần sau lại lao dốc thêm khoảng 40%. Lần này, mức giảm trong 9 tuần còn sâu hơn 2022 khoảng 9 điểm phần trăm.",
          "Dòng tiền tổ chức chưa cho thấy chuyển biến rõ ràng. Trong giai đoạn giá hồi, các quỹ ETF Bitcoin spot ở Mỹ lúc vào lúc ra, riêng phiên thứ Sáu đã rút ròng 197,2 triệu USD."
        ]
      }
    ],
    "tags": ["Bitcoin", "Thị trường", "ETF"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1178590" }
  },
  {
    "slug": "noi-tinh-vu-binance-mat-7000-btc-nam-2019",
    "image": "/thumbs/noi-tinh-vu-binance-mat-7000-btc-nam-2019.jpg",
    "locale": "vi",
    "date": "2026-12-14",
    "kind": "news",
    "title": "Nội tình vụ Binance mất 7.000 BTC năm 2019: phát hiện kẻ xâm nhập nhưng không chặn được",
    "excerpt": "Một cựu nhân viên an ninh Binance kể lại chuỗi sai sót dẫn tới vụ hack năm 2019: nhân viên khai gian về máy tính nhiễm mã độc, mật khẩu quản trị không mã hóa và tài khoản không có 2FA.",
    "summary": ["Ngày 13/4/2019, đội an ninh Binance phát hiện dấu hiệu xâm nhập, nhưng một nhân viên khai máy công ty bị nhiễm mã độc là máy cá nhân nên máy này bị loại khỏi diện xử lý bảo mật chung", "Mật khẩu quản trị lưu không mã hóa, không được đổi theo yêu cầu, tài khoản quản trị không có xác thực hai lớp", "Ngày 7/5/2019, 7.000 BTC (khoảng 40 triệu USD lúc đó) rời ví nóng trong một giao dịch; Binance thừa nhận có vấn đề trong quản lý tài sản và quyền truy cập"],
    "body": [
      {
        "p": [
          "Bảy năm sau vụ Binance mất 7.000 BTC, những gì xảy ra bên trong mới được kể lại. Trong cuộc phỏng vấn độc quyền với trang tin WuBlockchain ngày 14/12 (giờ Mỹ), một cựu nhân viên an ninh từng tham gia điều tra vụ việc mô tả cách hàng rào bảo mật nội bộ sụp đổ. Thời điểm câu chuyện được công bố là chưa đầy hai tháng sau vụ hack 6,34 tỷ USD mà Binance gặp phải hồi tháng 10.",
          "Theo người này, dấu hiệu đầu tiên xuất hiện ngày 13/4/2019. Đội an ninh phát hiện vết xâm nhập từ bên ngoài và bắt đầu kiểm tra xem máy tính trong công ty có bị nhiễm mã độc hay không. Nhưng một nhân viên đã nói dối rằng chiếc máy công ty bị nhiễm là thiết bị cá nhân, khiến nó nằm ngoài diện xử lý bảo mật chung.",
          "Lớp bảo vệ máy chủ cũng có lỗ hổng. Theo cựu nhân viên này, người phụ trách DevOps lưu mật khẩu quản trị ở dạng không mã hóa và không làm theo yêu cầu đổi mật khẩu; tài khoản quản trị thậm chí không bật xác thực hai lớp (2FA). Kẻ tấn công sau đó lọt vào hệ thống và, theo lời người này, đã dùng các lệnh rút tiền giả mạo để gần như vét sạch BTC trong ví nóng.",
          "Ngày 7/5/2019 (UTC), chỉ bằng một giao dịch on-chain, 7.000 BTC đã rời Binance, trị giá khoảng 40 triệu USD lúc đó và tương đương khoảng 2% tổng lượng BTC sàn nắm giữ. Thiệt hại được bù bằng quỹ bảo vệ người dùng SAFU. Cựu nhân viên tóm gọn vụ việc: \"Phát hiện thì thành công, nhưng ứng phó thì thất bại.\"",
          "Vụ hack ngày 29/10 năm nay lớn hơn nhiều. Theo báo cáo điều tra Binance công bố ngày 3/11, tổng tài sản bị ảnh hưởng là 6,34 tỷ USD, gấp khoảng 159 lần năm 2019, trong đó 2,85 tỷ USD đã bị phong tỏa hoặc chặn lại. Trả lời WuBlockchain, Binance thừa nhận năm 2019 công ty \"có vấn đề trong quản lý tài sản, kiểm soát quyền truy cập, quản lý mật khẩu và cơ chế phối hợp ứng phó sự cố giữa các bộ phận\", và mong việc nhìn lại sẽ là bài học cho toàn ngành."
        ]
      }
    ],
    "tags": ["Bitcoin", "Binance", "Bảo mật", "Hack"],
    "coins": ["BTC", "BNB"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1178606" }
  },
  {
    "slug": "credit-union-of-texas-cho-vay-the-chap-xrp",
    "image": "/thumbs/credit-union-of-texas-cho-vay-the-chap-xrp.jpg",
    "locale": "vi",
    "date": "2026-12-14",
    "kind": "news",
    "title": "Credit Union of Texas sắp cho hội viên vay tiền thế chấp bằng XRP, tối đa 2 triệu USD",
    "excerpt": "Sản phẩm CUTX UNLOC, làm cùng BankSocial, cho phép hội viên cầm cố tài sản số thay vì bán để vay từ 1.000 USD đến 2 triệu USD, kỳ hạn cố định 24 tháng.",
    "summary": ["Credit Union of Texas (CUTX) hợp tác với BankSocial ra mắt CUTX UNLOC, cho vay dựa trên tài sản số; hiện nhận BTC, ETH, LINK và sắp bổ sung XRP", "Khoản vay từ 1.000 USD đến 2 triệu USD, kỳ hạn cố định 24 tháng, tỷ lệ cho vay trên giá trị tài sản tối đa 50% khi nộp hồ sơ", "Điều kiện vay dựa chủ yếu vào giá trị tài sản cầm cố, không phải thu nhập hay lịch sử tín dụng"],
    "body": [
      {
        "p": [
          "Một quỹ tín dụng tại Mỹ sắp nhận XRP để cầm cố vay tiền. Credit Union of Texas (CUTX) ở bang Texas ngày 2/12 đã công bố CUTX UNLOC, mở rộng danh mục tài sản được chấp nhận khi cho vay. Hiện Bitcoin, Ethereum và Chainlink đã đủ điều kiện, XRP sẽ được bổ sung sớm. Nhà nghiên cứu SMQKE chia sẻ trên X ngày 12/12 rằng CUTX \"sắp cho phép hội viên vay thế chấp bằng XRP\".",
          "Sản phẩm mang tên CUTX UNLOC, được xây dựng cùng BankSocial. Hội viên cầm cố tài sản số thay vì bán, rồi rút tiền mặt dựa trên giá trị đó. Mỗi khoản vay từ 1.000 USD đến 2 triệu USD, kỳ hạn cố định 24 tháng, tỷ lệ cho vay trên giá trị tài sản (LTV) tối đa 50% tại thời điểm nộp hồ sơ. Tài sản thế chấp phải nằm trong ví BankSocial của hội viên suốt thời hạn khoản vay.",
          "Khác với khoản vay truyền thống dựa vào thu nhập và lịch sử tín dụng, CUTX UNLOC xét điều kiện chủ yếu theo giá trị tài sản số mà hội viên đem cầm cố.",
          "Chủ tịch kiêm CEO CUTX Eric Pointer gắn sản phẩm mới với sứ mệnh của quỹ: \"Gần 100 năm qua, CUTX đã giúp người Texas tận dụng tốt nhất đồng tiền của mình, và cam kết đó không thay đổi.\" Ông cũng cho rằng cách hội viên nắm giữ tài sản đã thay đổi.",
          "Động thái này diễn ra song song với kế hoạch riêng của Ripple. Công ty này dự kiến ra mắt dịch vụ tín dụng dùng XRP làm thế chấp cho các khoản vay thanh toán vào năm 2027, theo những gì Chủ tịch Ripple Monica Long trình bày tại hội nghị XRP Seoul ngày 3/10/2026. Khi XRP bị khóa làm tài sản thế chấp trong suốt kỳ hạn vay, lượng coin đó tạm thời rời khỏi thị trường, khác với việc chỉ đi qua trong một giao dịch thanh toán."
        ]
      }
    ],
    "tags": ["XRP", "Cho vay", "Mỹ", "Quỹ tín dụng"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/credit-union-of-texas-news-for-xrp-holders/" }
  },
  {
    "slug": "strategy-chi-2-ty-usd-mua-lai-co-phieu-uu-dai-strc-gap-5-lan-mua-btc",
    "image": "/thumbs/strategy-chi-2-ty-usd-mua-lai-co-phieu-uu-dai-strc-gap-5-lan-mua-btc.jpg",
    "locale": "vi",
    "date": "2026-12-14",
    "kind": "news",
    "title": "Strategy chi 2,02 tỷ USD mua lại cổ phiếu ưu đãi STRC, gấp hơn 5 lần tiền mua Bitcoin trong quý 4",
    "excerpt": "Từ 1/10 đến 6/12, Strategy dùng 2,02 tỷ USD mua lại cổ phiếu ưu đãi STRC nhưng chỉ chi 378,3 triệu USD mua BTC. Gánh nặng cổ tức và thị trường tín dụng co lại là lý do chính.",
    "summary": ["Theo hồ sơ SEC, Strategy mua lại khoảng 20,5 triệu cổ phiếu STRC với 2,02 tỷ USD trong khi chỉ chi 378,3 triệu USD mua BTC", "Tuần đến 6/12: bán 4,37 triệu cổ phiếu MSTR thu 319,7 triệu USD, dùng 292,7 triệu USD mua lại cổ phiếu ưu đãi, chỉ 24,1 triệu USD (7,5%) mua BTC", "Strategy cho biết BTC phải giảm về khoảng 12.309 USD thì tài sản mới chỉ còn ngang tổng mệnh giá STRC cộng các khoản nợ ưu tiên hơn"],
    "body": [
      {
        "p": [
          "Strategy vẫn mua Bitcoin, nhưng phần lớn tiền đang đi vào chỗ khác. Theo phân tích hồ sơ nộp lên SEC của The Block, từ 1/10 đến 6/12, công ty đã chi 2,02 tỷ USD mua lại khoảng 20,5 triệu cổ phiếu ưu đãi vĩnh viễn lãi suất thả nổi Stretch (STRC). Cùng giai đoạn, số tiền dành cho BTC chỉ là 378,3 triệu USD, tức chưa bằng một phần năm.",
          "Tuần gần nhất cho thấy rõ hơn. Trong 7 ngày đến 6/12, Strategy bán 4,37 triệu cổ phiếu phổ thông loại A (MSTR), thu 319,7 triệu USD. Trong đó 292,7 triệu USD được dùng mua lại cổ phiếu ưu đãi, còn khoản mua 500 BTC chỉ tốn 24,1 triệu USD, khoảng 7,5% tổng số tiền huy động. Ngay cả tháng 10, khi công ty bỏ qua việc mua BTC, họ vẫn chi 204,9 triệu USD mua lại cổ phiếu ưu đãi. Ngày 13/12 (giờ Mỹ), Michael Saylor đăng biểu đồ các lần mua BTC kèm dòng chữ \"Dots don't panic\" (Các chấm không hoảng loạn), kiểu bài thường xuất hiện một ngày trước khi công ty công bố đợt mua mới, gợi ý tuần mua thứ bảy liên tiếp.",
          "Lý do nằm ở cổ tức. STRC được thiết kế để giao dịch quanh mệnh giá 100 USD, và Strategy điều chỉnh tỷ lệ cổ tức hằng tháng để giữ giá ở đó. Khi BTC giảm và thị trường tín dụng co lại, giá STRC bị kéo xuống: phiên 11/12 nó đóng cửa ở 91,96 USD, thấp hơn mệnh giá hơn 8%, đẩy tỷ suất cổ tức thực tế lên 13,05%. Hồi tháng 7, khi công bố kế hoạch mua lại, CEO Phong Le giải thích rằng mua lại cổ phiếu ưu đãi khi giá dưới mệnh giá 100 USD là cách giảm gánh nặng cổ tức tương lai với giá chiết khấu.",
          "Saylor nói trong buổi trình bày trực tuyến với nhà đầu tư ngày 20/11 rằng công ty đang thu hẹp lượng STRC lưu hành về mức thị trường có thể hấp thụ với cổ tức 12%/năm, ước tính 5–7,5 tỷ USD. Hiện lượng lưu hành khoảng 7 tỷ USD, đã nằm trong khoảng này. Tính đến 6/12, hạn mức mua lại còn 600,6 triệu USD, đủ cho hơn hai tuần nếu giữ tốc độ tuần trước.",
          "Strategy hiện giữ 853.000 BTC, tổng chi phí 64,32 tỷ USD, giá vốn bình quân 75.409 USD. Với giá khoảng 47.800 USD, lượng BTC này trị giá khoảng 40,8 tỷ USD, lỗ chưa thực hiện khoảng 23,5 tỷ USD. Để trấn an nhà đầu tư cổ phiếu ưu đãi, công ty công bố phân tích rằng BTC phải giảm khoảng 74%, về 12.309 USD, thì giá trị tài sản mới chỉ còn ngang tổng mệnh giá STRC cộng phần nghĩa vụ ưu tiên thanh toán cao hơn."
        ]
      }
    ],
    "tags": ["Bitcoin", "Strategy", "MicroStrategy", "Cổ phiếu ưu đãi"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1178521" }
  },
  {
    "slug": "blackrock-dua-xrpl-vao-sach-trang-blockchain-hop-dong-thong-minh",
    "image": "/thumbs/blackrock-dua-xrpl-vao-sach-trang-blockchain-hop-dong-thong-minh.jpg",
    "locale": "vi",
    "date": "2026-12-14",
    "kind": "news",
    "title": "BlackRock đưa XRP Ledger vào sách trắng so sánh 7 blockchain, nhắc XRP 22 lần",
    "excerpt": "Trong sách trắng về blockchain hợp đồng thông minh, BlackRock đặt XRPL cạnh Ethereum, Solana, BNB Chain, TRON, Hyperliquid và Avalanche, đồng thời ghi rõ doanh thu của XRPL quá nhỏ để tính ra một bội số doanh thu có ý nghĩa.",
    "summary": ["Sách trắng của BlackRock so sánh 7 mạng, lấy Ethereum làm chuẩn; XRP được nhắc 22 lần", "XRPL được mô tả là không dùng staking, phí khoảng 0,0002 USD, xác nhận trong 3–5 giây, phí giao dịch bị đốt toàn bộ", "BlackRock tính vốn hóa XRP 79 tỷ USD ở giá 1,25 USD, điều chỉnh lên 125 tỷ USD nếu tính cả lượng Ripple nắm giữ; doanh thu 12 tháng chỉ khoảng 2 triệu USD"],
    "body": [
      {
        "p": [
          "XRP Ledger có mặt trong một tài liệu nghiên cứu của công ty quản lý tài sản lớn nhất thế giới. Sách trắng của BlackRock về các blockchain hợp đồng thông minh so sánh 7 mạng: Ethereum, Solana, BNB Chain, TRON, Hyperliquid, XRP Ledger và Avalanche C-Chain, trong đó Ethereum được dùng làm mốc chuẩn. Theo tài khoản BankXRP trên X, bài đăng ngày 11/12 chỉ ra rằng XRP được nhắc tới 22 lần trong tài liệu.",
          "Về cơ chế, báo cáo ghi: \"XRP Ledger không sử dụng staking\". Mỗi máy chủ xác nhận sổ cái khi 80% validator trong danh sách tin cậy của nó đồng thuận. BlackRock gọi đây là Giao thức Đồng thuận XRPL và lưu ý rằng an ninh của mạng phụ thuộc vào độ tin cậy của validator và sự chồng lấn giữa các danh sách tin cậy, chứ không dựa vào vốn bị khóa của người nắm giữ.",
          "Các con số vận hành được nêu khá cụ thể. Phí giao dịch trung bình khoảng 0,0002 USD, thời gian xác nhận cuối cùng 3–5 giây, và toàn bộ phí bị đốt, không chia cho validator. Báo cáo cũng ghi nhận XRPL có sẵn chức năng phát hành token và sàn trao đổi tích hợp, hỗ trợ thanh toán và chuyển tài sản token hóa mà không cần một lớp hợp đồng thông minh riêng.",
          "Về định giá, BlackRock tính vốn hóa XRP khoảng 79 tỷ USD ở mức giá 1,25 USD dùng trong báo cáo. Nếu tính cả lượng XRP Ripple nắm giữ và lượng đang ký quỹ trên sổ cái, vốn hóa điều chỉnh lên khoảng 125 tỷ USD. Nguồn cung lưu hành tăng 5% trong 12 tháng, mà theo báo cáo đến từ việc token đi vào lưu thông, \"bao gồm việc bán và các hình thức phân phối khác từ lượng nắm giữ của Ripple\".",
          "Doanh thu 12 tháng của XRPL chỉ khoảng 2 triệu USD, và BlackRock đánh giá con số này quá nhỏ để tính ra một bội số doanh thu có ý nghĩa. XRPL được BlackRock đánh giá bằng cùng bộ tiêu chí về độ tin cậy và hiệu suất mà hãng áp dụng cho Ethereum, Solana và các mạng còn lại."
        ]
      }
    ],
    "tags": ["XRP", "XRPL", "BlackRock", "BNB", "TRON"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/blackrock-is-analyzing-xrp-ledger-heres-what-just-happened/" }
  },
  {
    "slug": "chi-so-lai-lo-bitcoin-sat-day-2022-lo-thuc-hien-ky-luc",
    "image": "/thumbs/chi-so-lai-lo-bitcoin-sat-day-2022-lo-thuc-hien-ky-luc.jpg",
    "locale": "vi",
    "date": "2026-12-14",
    "kind": "news",
    "title": "Chỉ số lãi lỗ Bitcoin sát mức đáy năm 2022, lỗ thực hiện một tuần lập kỷ lục 16,4 tỷ USD",
    "excerpt": "Chỉ số P&L của Bitcoin xuống −1,93, chỉ cách đáy tháng 11/2022 0,09 điểm. MVRV khoảng 0,92 cho thấy giá vẫn nằm dưới giá vốn trung bình của thị trường.",
    "summary": ["Chỉ số lãi lỗ (P&L Index) của Bitcoin chạm −1,93 ngày 5/12, sát mức −2,02 của đáy tháng 11/2022; dưới −1,2 được xem là vùng định giá thấp", "Theo Glassnode, lỗ thực hiện trong 7 ngày đến 6/12 là 16,4 tỷ USD, cao nhất tính bằng USD, nhưng chỉ bằng 1,6% vốn hóa thực hiện", "Theo CoinShares, MVRV khoảng 0,92: vốn hóa thị trường thấp hơn vốn hóa thực hiện khoảng 8%"],
    "body": [
      {
        "p": [
          "Các chỉ báo on-chain của Bitcoin đang lặp lại hình ảnh của những đáy thị trường gấu trước đây. Theo NewsBTC, chỉ số lãi lỗ (P&L Index) của Bitcoin xuống −1,93 vào ngày 5/12, khi giá BTC có lúc thủng 41.000 USD, chỉ cao hơn 0,09 điểm so với mức −2,02 ở đáy tháng 11/2022.",
          "Chỉ số này gộp lãi lỗ chưa thực hiện và lãi lỗ phát sinh khi coin di chuyển, dựa trên các thước đo như MVRV, NUPL và SOPR của nhóm nắm giữ dài hạn. Càng thấp nghĩa là người nắm giữ càng chịu áp lực tài chính; dưới −1,2 được xếp vào vùng định giá thấp. Lịch sử cho thấy chỉ số còn có thể xuống sâu hơn: −2,40 vào tháng 12/2018 và −3,25 vào tháng 1/2015. Năm 2022, chỉ số chạm −1,64 trong đợt sập tháng 6 rồi tiếp tục trượt đến −2,02 năm tháng sau, trong khi tháng 3/2020, khi xảy ra cú sốc COVID-19, chỉ số xuống −1,58 và thoát khỏi vùng thấp khá nhanh.",
          "Lỗ thực hiện cũng phá kỷ lục. Báo cáo của Glassnode ngày 8/12 cho biết trong 7 ngày tính đến 6/12, nhà đầu tư đã chốt lỗ tổng cộng 16,4 tỷ USD, lớn nhất từ trước đến nay tính bằng USD. Tuy vậy, so với quy mô vốn của thị trường, con số này chỉ bằng 1,6% vốn hóa thực hiện, chưa đến một nửa các đợt bán tháo lớn trước đây: 3,6% tháng 6/2022, 3,3% tháng 3/2020 và 4,3% tháng 2/2018.",
          "Từ đáy 40.832,9 USD ngày 5/12 trên Binance, BTC đã hồi lên 47.625,4 USD khi đóng cửa ngày 12/12 (giờ Hàn Quốc), tăng khoảng 16,6%. Nhưng giá vẫn nằm dưới giá thực hiện, tức giá vốn trung bình của toàn thị trường. Báo cáo của CoinShares ngày 11/12 ghi MVRV khoảng 0,92, nghĩa là vốn hóa thị trường đang thấp hơn vốn hóa thực hiện khoảng 8%.",
          "Áp lực còn nằm ở những người vẫn đang lỗ. Ví dụ, ai mua ở 60.000 USD thì dù giá hồi từ 41.000 lên 50.000 USD vẫn lỗ gần 17%; nếu nhóm này bán để giảm lỗ khi giá hồi, thị trường cần thêm lực mua mới để hấp thụ. NewsBTC lưu ý BTC từng lấy lại 50.000 USD ngày 9/12 rồi giảm ngay hôm sau, và cho rằng điều quan trọng không chỉ là vượt 50.000 USD mà là lấy lại giá vốn trung bình, kèm lỗ thực hiện giảm và chỉ số lãi lỗ cải thiện."
        ]
      }
    ],
    "tags": ["Bitcoin", "On-chain", "MVRV", "Glassnode"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1178488" }
  },
  {
    "slug": "hop-dong-mo-xrp-giam-74-phan-tram-thap-nhat-hai-nam",
    "image": "/thumbs/hop-dong-mo-xrp-giam-74-phan-tram-thap-nhat-hai-nam.jpg",
    "locale": "vi",
    "date": "2026-12-13",
    "kind": "news",
    "title": "Hợp đồng mở XRP trên 5 sàn lớn giảm 74%, thấp nhất hơn hai năm",
    "excerpt": "Tổng hợp đồng mở (open interest) của XRP trên Binance, Bybit, OKX, Bitfinex và Kraken chỉ còn 412,2 triệu USD. Riêng Binance và Bybit đã mất hơn 1,1 tỷ USD so với mức cuối năm 2024.",
    "summary": ["Theo CryptoQuant, OI XRP trên 5 sàn lớn còn 412,2 triệu USD ngày 12/12, giảm 74,4% so với 1,61 tỷ USD ngày 22/11/2024", "Bybit giảm mạnh nhất về giá trị (−83%), Binance −69,2%, OKX −55,9%; Bitfinex (−95,9%) và Kraken (−99,8%) gần như không còn OI", "Binance và Bybit chiếm khoảng 92% tổng mức giảm, tương đương 1,1025 tỷ USD"],
    "body": [
      {
        "p": [
          "Giá XRP đi xuống kéo theo cả dòng tiền đầu cơ rút khỏi thị trường phái sinh. Theo dữ liệu CryptoQuant ngày 12/12, tổng hợp đồng mở (open interest, OI) của XRP trên 5 sàn lớn là Binance, Bybit, OKX, Bitfinex và Kraken chỉ còn 412,2 triệu USD. So với mức 1,61 tỷ USD ghi nhận ngày 22/11/2024, con số này đã giảm 74,4%, xuống thấp nhất kể từ tháng 11/2024.",
          "OI phản ánh lượng hợp đồng phái sinh còn mở. Chỉ số này giảm đồng nghĩa nhà giao dịch đang chốt bớt vị thế và thu hẹp mức rủi ro trên thị trường phái sinh.",
          "Phần lớn dòng tiền rút ra nằm ở hai sàn lớn nhất. Gộp lại, Binance và Bybit mất 1,1025 tỷ USD OI, khoảng 92% tổng mức giảm của cả 5 sàn. Bybit giảm sâu nhất trong nhóm này, còn 126,3 triệu USD so với 742,8 triệu USD cuối năm 2024 (−83%); Binance còn 216,2 triệu USD từ 702,2 triệu USD (−69,2%). OKX nhẹ hơn, từ 157,6 triệu USD xuống 69,4 triệu USD (−55,9%).",
          "Ở hai sàn nhỏ, OI XRP gần như về không: Kraken chỉ còn khoảng 2.000 USD OI so với 1,04 triệu USD trước đây (−99,8%), Bitfinex còn 260.500 USD so với 6,37 triệu USD (−95,9%)."
        ]
      }
    ],
    "tags": ["XRP", "Phái sinh", "Open Interest"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1178500" }
  },
  {
    "slug": "ngan-hang-nam-phi-gotyme-dua-xrp-xlm-vao-ung-dung-nam-2027",
    "image": "/thumbs/ngan-hang-nam-phi-gotyme-dua-xrp-xlm-vao-ung-dung-nam-2027.jpg",
    "locale": "vi",
    "date": "2026-12-13",
    "kind": "news",
    "title": "Ngân hàng số Nam Phi GoTyme sẽ cho mua bán XRP, XLM và 8 coin khác ngay trong app từ quý 1/2027",
    "excerpt": "Sau khi được cơ quan quản lý FSCA cấp phép, GoTyme Bank chuẩn bị mở dịch vụ mua, giữ và bán vàng, stablecoin và 10 loại tiền số, trong đó có XRP và Stellar.",
    "summary": ["GoTyme Bank được FSCA Nam Phi cho phép cung cấp dịch vụ trung gian tài sản crypto theo giấy phép dịch vụ tài chính Hạng I", "Danh sách 10 coin gồm BTC, ETH, SOL, XRP, BNB, TRX, LINK, LTC, XLM và AVAX, cùng vàng và stablecoin", "Dịch vụ dự kiến triển khai giai đoạn đầu có giới hạn trong quý 1/2027"],
    "body": [
      {
        "p": [
          "Một ngân hàng có giấy phép tại Nam Phi sắp đưa tiền số vào ứng dụng ngân hàng hằng ngày. Trong thông báo ngày 9/12, GoTyme cho biết mảng ngân hàng tại Nam Phi sẽ mở rộng dịch vụ sang vàng, stablecoin và tiền mã hóa trong quý 1/2027.",
          "Bước đi này dựa trên phê duyệt của Cơ quan Quản lý Hành vi Khu vực Tài chính Nam Phi (FSCA), cho phép GoTyme Bank Ltd cung cấp dịch vụ trung gian tài sản crypto theo giấy phép dịch vụ tài chính Hạng I (Category I).",
          "Khách hàng sẽ mua, giữ và bán tài sản trực tiếp trong app GoTyme. Danh sách gồm 10 đồng: Bitcoin, Ethereum, Solana, XRP, BNB, Tron, Chainlink, Litecoin, Stellar và Avalanche. Ngân hàng hứa hẹn giao dịch một chạm, giá minh bạch, thanh toán tức thì và dùng các lớp bảo mật, giám sát giao dịch sẵn có.",
          "Theo CEO tập đoàn Coenraad Jonker, việc mở sang tài sản số là bước đi tự nhiên trong cách công ty đơn giản hóa dịch vụ tài chính, đưa thêm sản phẩm đầu tư vào trải nghiệm ngân hàng mà khách đã quen. GoTyme sẽ bắt đầu bằng một giai đoạn giới hạn để đánh giá trải nghiệm khách hàng và vận hành trước khi mở rộng.",
          "Nhà nghiên cứu crypto SMQKE đã chia sẻ thông tin này trên X ngày 11/12, nhấn mạnh sự có mặt của XRP và XLM. Tuy vậy, cả hai chỉ là một phần trong danh mục đầu tư số rộng hơn; GoTyme không công bố dịch vụ riêng cho XRP hay Stellar."
        ]
      }
    ],
    "tags": ["XRP", "XLM", "Nam Phi", "Ngân hàng", "GoTyme"],
    "coins": ["XRP", "XLM"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/a-licensed-south-african-bank-is-set-activate-xrp-and-xlm/" }
  },
  {
    "slug": "my-tranh-duoc-dong-cua-chinh-phu-bitcoin-vuot-48400-usd",
    "image": "/thumbs/my-tranh-duoc-dong-cua-chinh-phu-bitcoin-vuot-48400-usd.jpg",
    "locale": "vi",
    "date": "2026-12-13",
    "kind": "news",
    "title": "Mỹ tránh được đóng cửa chính phủ, Bitcoin vượt 48.400 USD nhờ phe bán khống bị thanh lý",
    "excerpt": "Tổng thống Trump đã ký dự luật ngân sách tạm thời kéo dài đến 19/3/2027. Bitcoin nới rộng đà tăng cuối tuần, nhưng lực đẩy chủ yếu đến từ thị trường phái sinh chứ không phải người mua giao ngay.",
    "summary": ["Nhà Trắng cho biết ngày 12/12 Tổng thống Trump đã ký dự luật ngân sách tạm thời H.R. 1520, duy trì hoạt động phần lớn cơ quan liên bang đến 19/3/2027", "BTC giao dịch quanh 48.437 USD trưa 13/12 (giờ Việt Nam); phe short mất 133 triệu USD vì thanh lý trong một ngày, chiếm khoảng 82% tổng số", "Trên Binance, lệnh mua chủ động chiếm ưu thế ở hợp đồng vĩnh cửu nhưng thị trường giao ngay nghiêng về bên bán"],
    "body": [
      {
        "p": [
          "Rủi ro chính phủ Mỹ đóng cửa dịp cuối năm đã qua, và Bitcoin nới rộng đà tăng trong phiên cuối tuần. Theo TradingView, BTC giao dịch quanh 48.437 USD lúc 12:20 trưa 13/12 (giờ Việt Nam), sau khi lấy lại mốc 48.000 USD vào buổi sáng rồi tăng tốc vượt 48.400 USD.",
          "Nhà Trắng cho biết ngày 12/12 (giờ Mỹ), Tổng thống Donald Trump đã ký dự luật ngân sách tạm thời H.R. 1520, cấp kinh phí cho phần lớn cơ quan liên bang đến ngày 19/3/2027. Thượng viện thông qua dự luật với 82 phiếu thuận, 14 phiếu chống, chỉ khoảng 3 giờ trước khi ngân sách cũ hết hiệu lực. Ban đầu đảng Cộng hòa muốn thông qua một gói ngân sách toàn diện, gồm cả quốc phòng, nhưng bất đồng với đảng Dân chủ về khoản chi liên quan đến chiến tranh Iran khiến họ phải chuyển sang phương án tạm thời.",
          "Bất định ngắn hạn giảm đi, nhưng vòng đàm phán tháng 3 sẽ diễn ra với cục diện khác: từ tháng 1, đảng Dân chủ nắm đa số ở cả Thượng viện và Hạ viện.",
          "Trên thị trường phái sinh, phe đặt cược giá giảm chịu thiệt nặng. Dữ liệu CoinGlass cho thấy trong 24 giờ, tổng vị thế bị thanh lý toàn thị trường là 162 triệu USD, trong đó short chiếm 133 triệu USD, khoảng 82%. Phía long chỉ bị thanh lý khoảng 29 triệu USD.",
          "Điểm cần lưu ý là ai đang mua. Theo CoinDesk, trên hợp đồng vĩnh cửu BTC của Binance, khối lượng mua chủ động vượt khối lượng bán chủ động 176,5 triệu USD từ chiều hôm trước đến sáng hôm sau. Cùng khoảng thời gian, ở thị trường giao ngay, bên bán chủ động lại nhiều hơn bên mua 40 triệu USD. Nghĩa là lực mua trên thị trường phái sinh, hơn là nhu cầu mua BTC giao ngay, đang dẫn dắt đà hồi. Khi việc thanh lý bắt buộc và đóng vị thế short diễn ra cùng lúc, trong phiên cuối tuần thanh khoản mỏng, mức tăng có thể bị khuếch đại.",
          "Nếu giữ được đà, BTC có cơ hội chấm dứt chuỗi giảm 9 tuần liên tiếp. Theo CoinDesk, chỉ cần đóng tuần trên 46.492 USD, Bitcoin sẽ có tuần tăng đầu tiên kể từ đầu tháng 10."
        ]
      }
    ],
    "tags": ["Bitcoin", "Vĩ mô", "Thanh lý", "Chính phủ Mỹ"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1178469" }
  },
  {
    "slug": "trump-media-chuyen-300-btc-vao-binance-trong-mot-tuan",
    "image": "/thumbs/trump-media-chuyen-300-btc-vao-binance-trong-mot-tuan.jpg",
    "locale": "vi",
    "date": "2026-12-13",
    "kind": "news",
    "title": "Trump Media chuyển 300 BTC vào cùng một địa chỉ nạp Binance trong một tuần",
    "excerpt": "Ví liên kết với Trump Media đã gửi hai lần, mỗi lần 150 BTC, vào cùng một địa chỉ nạp tiền trên Binance. Số dư ví chính giảm khoảng 39% trong 9 ngày, nhưng chưa rõ công ty có bán hay không.",
    "summary": ["Ví liên kết Trump Media gửi 150 BTC vào Binance ngày 4/12 và thêm 150 BTC ngày 11/12, tổng trị giá khoảng 14,22 triệu USD theo giá lúc chuyển", "Số dư ví chính giảm từ 4.263,6 BTC xuống 2.589,8 BTC, tương đương khoảng 122,8 triệu USD", "Công ty đã nộp 25 triệu USD để đáp ứng lệnh gọi ký quỹ của khoản vay thế chấp BTC 200 triệu USD; việc bán ra chưa được xác nhận"],
    "body": [
      {
        "p": [
          "Ví Bitcoin của Trump Media & Technology Group (TMTG) tiếp tục chuyển coin lên sàn. Theo dữ liệu blockchain, ví liên kết với công ty đã gửi 150 BTC vào một địa chỉ nạp tiền trên Binance lúc 20:54 (UTC) ngày 11/12. Đúng một tuần trước đó, ngày 4/12, khi BTC trượt về vùng 42.000 USD, cùng ví này cũng gửi 150 BTC vào chính địa chỉ đó.",
          "Tổng cộng 300 BTC, trị giá khoảng 14,22 triệu USD theo giá tại thời điểm chuyển. Nhà phân tích CryptoReviewing ước tính lần chuyển thứ hai trị giá khoảng 6,98 triệu USD; theo Lookonchain, lần đầu khoảng 7,24 triệu USD, và trong 2 giờ hôm đó công ty đã di chuyển tổng cộng 575,5 BTC.",
          "Không chỉ có Binance. Theo mempool.space, từ ngày 3 đến 5/12 ví chính đã gửi 1.773,8 BTC sang một địa chỉ khác, rồi nhận lại 400 BTC vào ngày 8/12. Tính cả hai lần nạp Binance, số dư ví chính giảm từ 4.263,6 BTC xuống 2.589,8 BTC, tức khoảng 39% trong 9 ngày. Với giá 47.435 USD ngày 12/12, phần còn lại trị giá khoảng 122,8 triệu USD. Trước đó, tổng lượng BTC trên các địa chỉ liên quan đến công ty được ước tính khoảng 8.773,5 BTC.",
          "Cùng thời điểm này, công ty cũng phải xử lý khoản vay. Theo Reuters, Trump Media đã chuyển 25 triệu USD để đáp ứng lệnh gọi ký quỹ (margin call) từ khoản vay thế chấp Bitcoin trị giá 200 triệu USD. CryptoReviewing cho rằng công ty có thể đang bán ra, viện dẫn việc nhà sáng lập Binance Changpeng Zhao được Tổng thống Donald Trump ân xá hồi tháng 10 năm ngoái. Tuy vậy, chưa có xác nhận nào cho thấy số BTC này đã được bán.",
          "Thời điểm các lần chuyển trùng với giai đoạn thị trường biến động mạnh: BTC chạm 40.832 USD ngày 5/12, mức thấp nhất trong khoảng hai năm, hồi lên 51.100 USD ngày 9/12 rồi giảm 7% sau khi Fed tăng lãi suất."
        ]
      }
    ],
    "tags": ["Bitcoin", "Trump Media", "Binance", "On-chain"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1178433" }
  },
  {
    "slug": "do-kho-khai-thac-bitcoin-giam-7-18-phan-tram",
    "image": "/thumbs/do-kho-khai-thac-bitcoin-giam-7-18-phan-tram.jpg",
    "locale": "vi",
    "date": "2026-12-13",
    "kind": "news",
    "title": "Độ khó khai thác Bitcoin giảm 7,18%, lần thứ năm trong năm giảm hơn 7%",
    "excerpt": "Độ khó khai thác Bitcoin vừa được điều chỉnh xuống 134,68 nghìn tỷ, mức thấp nhất từ đầu tháng 10. Thợ đào có thể thu thêm khoảng 7,7% doanh thu nếu giá BTC và phần thưởng khối giữ nguyên.",
    "summary": ["Ngày 12/12, độ khó khai thác Bitcoin giảm 7,18% xuống 134,68 nghìn tỷ tại khối 979.776, thấp hơn đỉnh tháng 10 năm ngoái khoảng 14%", "Đây là lần thứ năm trong năm độ khó giảm hơn 7% trong một lần điều chỉnh, nhiều nhất trong một năm kể từ khi mạng ra đời", "Hashprice ở mức khoảng 21,54 USD/PH/s mỗi ngày; phí giao dịch chỉ chiếm 1,1% tổng phần thưởng"],
    "body": [
      {
        "p": [
          "Thợ đào Bitcoin vừa được nới bớt áp lực. Theo The Defiant, ngày 12/12 (giờ Mỹ), độ khó khai thác của mạng lưới được điều chỉnh giảm 7,18% xuống 134,68 nghìn tỷ tại khối 979.776. Đây là mức thấp nhất kể từ đầu tháng 10 và thấp hơn khoảng 14% so với đỉnh lịch sử ghi nhận cuối tháng 10 năm ngoái.",
          "Bitcoin tự điều chỉnh độ khó sau mỗi 2.016 khối để giữ thời gian tạo khối trung bình ở 10 phút. Ngay trước lần điều chỉnh này, thời gian trung bình đã kéo dài lên 10,8 phút.",
          "Một tháng qua, độ khó dao động khá mạnh. Ngày 14/11 nó giảm 9,13%, đến 27/11 tăng lại 7,61%, và lần điều chỉnh mới đã xóa sạch phần tăng đó. Tính từ đầu năm, đây là lần thứ năm độ khó giảm hơn 7% trong một lần, nhiều nhất trong một năm kể từ khi mạng Bitcoin ra đời. Sau điều chỉnh, hashrate toàn mạng được ước tính khoảng 963 EH/s.",
          "Với thợ đào, độ khó giảm nghĩa là cùng một lượng máy sẽ đào được nhiều BTC hơn. Nếu giá BTC và phần thưởng khối giữ nguyên, doanh thu dự kiến của họ có thể tăng khoảng 7,7%. Hashprice, chỉ số đo doanh thu mỗi ngày trên mỗi PH/s, hiện ở khoảng 21,54 USD.",
          "Tuy nhiên, phần cải thiện này có thể bị giá BTC bù trừ. Phí giao dịch hiện chỉ chiếm 1,1% tổng phần thưởng, nghĩa là khoảng 99% doanh thu của thợ đào đến từ BTC mới phát hành. Nếu giá tiếp tục giảm, lợi ích từ độ khó thấp hơn có thể bị triệt tiêu."
        ]
      }
    ],
    "tags": ["Bitcoin", "Khai thác", "Hashrate"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1178445" }
  },
  {
    "slug": "babylon-tvl-giam-92-phan-tram-sau-de-xuat-dung-staking",
    "image": "/thumbs/babylon-tvl-giam-92-phan-tram-sau-de-xuat-dung-staking.jpg",
    "locale": "vi",
    "date": "2026-12-13",
    "kind": "news",
    "title": "Babylon mất 92% TVL trong 17 ngày sau đề xuất dừng staking Bitcoin",
    "excerpt": "Tổng giá trị khóa trên Babylon rơi xuống 194 triệu USD, mức thấp nhất từ trước tới nay, sau khi đồng sáng lập đề xuất dừng staking để chuyển sang công nghệ vay thế chấp BTC.",
    "summary": ["TVL của Babylon giảm từ 2,48 tỷ USD ngày 25/11 xuống 194 triệu USD ngày 12/12, thấp hơn khoảng 97% so với đỉnh 7,14 tỷ USD", "Lượng BTC gửi giảm 87% trong khoảng 25/11–3/12; Kraken được ước tính đã rút khoảng 33.000 BTC, hơn 90% tổng lượng rút", "Đồng sáng lập Fisher Yu đề xuất dừng staking để tập trung vào 'trustless Bitcoin vault' cho vay thế chấp BTC; đề xuất chưa được phê duyệt chính thức qua quản trị"],
    "body": [
      {
        "p": [
          "Babylon, giao thức staking Bitcoin từng giữ hàng tỷ USD, đang bị rút vốn ồ ạt. Theo DefiLlama, tổng giá trị khóa (TVL) của Babylon giảm từ 2,48 tỷ USD ngày 25/11 xuống còn 194 triệu USD ngày 12/12, tức giảm hơn 92% chỉ trong 17 ngày và là mức thấp nhất từ trước tới nay. So với đỉnh 7,14 tỷ USD hồi tháng 10 năm ngoái, con số này thấp hơn khoảng 97%.",
          "Dòng tiền bắt đầu rời đi sau khi đồng sáng lập Fisher Yu đăng đề xuất quản trị ngày 17/11, đề nghị dừng staking trong năm nay. Ngày 23/11, ông cho biết đã bàn với các nhà gửi lớn và dự kiến một số bên sẽ rút vốn.",
          "Giá BTC giảm cũng góp phần kéo TVL tính bằng USD đi xuống, nhưng lượng coin gửi cũng sụt thật: từ khoảng 41.600 BTC ngày 25/11 còn 5.400 BTC ngày 3/12, giảm 87%. Theo nhà phân tích on-chain Punkquidity, Kraken được ước tính đã rút khoảng 33.000 BTC trong giai đoạn này, chiếm hơn 90% tổng lượng rút. Kraken, một trong những bên gửi lớn nhất của Babylon suốt hai năm, đã dừng dịch vụ staking Bitcoin vào ngày 10/12.",
          "Theo đề xuất, Babylon sẽ dừng nhận tiền gửi mới và ngừng trả thưởng, còn việc rút của người đang tham gia vẫn theo quy định hiện hành. Thay vào đó, nhóm sẽ tập trung vào 'trustless Bitcoin vault', công nghệ cho phép vay thế chấp BTC mà không phải giao coin cho bên thứ ba hay chuyển sang blockchain khác. Babylon Labs đã huy động 15 triệu USD từ mảng tài sản số của Andreessen Horowitz hồi tháng 1 cho hướng đi này.",
          "Thành lập năm 2022, Babylon trả thưởng bằng token BABY cho người gửi BTC để hỗ trợ bảo mật cho các mạng khác. Fisher Yu cho rằng dừng staking có thể giúp hạ tốc độ tăng cung BABY mỗi năm từ 5,5% xuống 2%. Giá BABY đã giảm hơn 68% từ đầu năm. Đề xuất này đến nay vẫn chưa được thông qua chính thức."
        ]
      }
    ],
    "tags": ["Bitcoin", "Babylon", "Staking", "DeFi"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia", "url": "https://www.blockmedia.co.kr/archives/1178424" }
  },
  {
    "slug": "xrpl-vuot-bnb-chain-len-thu-5-bang-xep-hang-rwa",
    "image": "/thumbs/xrpl-vuot-bnb-chain-len-thu-5-bang-xep-hang-rwa.jpg",
    "locale": "vi",
    "date": "2026-12-13",
    "kind": "news",
    "title": "XRPL vượt BNB Chain, lên thứ 5 về giá trị tài sản thực token hóa với 7 tỷ USD",
    "excerpt": "Theo bảng xếp hạng RWA mới nhất, XRP Ledger nắm khoảng 7 tỷ USD tài sản thực token hóa, nhỉnh hơn BNB Chain khoảng 400 triệu USD dù số dự án ít hơn nhiều.",
    "summary": ["XRPL đứng thứ 5 trong bảng xếp hạng tài sản thực (RWA) token hóa với 7 tỷ USD, tăng 12,13% trong 30 ngày", "BNB Chain lùi xuống thứ 6 với 6,6 tỷ USD, dù có 3.099 dự án RWA so với 464 của XRPL", "Canton Network vẫn dẫn đầu áp đảo với 408,5 tỷ USD, chiếm 81,85% thị phần"],
    "body": [
      {
        "p": [
          "XRP Ledger vừa leo thêm một bậc trên bảng xếp hạng tài sản thực (RWA) token hóa. Theo dữ liệu được tài khoản X Finance Bull chia sẻ trên X ngày 10/12, XRPL hiện đứng thứ 5 với tổng giá trị RWA khoảng 7 tỷ USD, chiếm 1,41% thị phần, sau khi tăng 12,13% trong 30 ngày qua.",
          "Người bị vượt là BNB Chain. Mạng này lùi xuống vị trí thứ 6 với 6,6 tỷ USD và 1,32% thị phần, mức tăng trong cùng kỳ chỉ 2,76%. Khoảng cách giữa hai bên vào khoảng 400 triệu USD.",
          "Điểm đáng để ý nằm ở số dự án. BNB Chain có tới 3.099 dự án RWA, trong khi XRPL chỉ có 464. Dù vậy, XRPL vẫn dẫn trước về tổng giá trị tài sản.",
          "Nhóm dẫn đầu vẫn cách rất xa. Canton Network đứng số 1 với 408,5 tỷ USD, tức 81,85% toàn thị trường. Provenance theo sau với 28 tỷ USD (5,60%), Ethereum 14,8 tỷ USD (2,96%) và Avalanche 12,3 tỷ USD (2,46%).",
          "Dưới bài đăng, không phải ai cũng hào hứng. Một người dùng chỉ ra rằng giá XRP không đi lên cùng chiều với số liệu này. X Finance Bull đáp rằng giá chỉ là một yếu tố, còn thị phần RWA ngày càng lớn của XRPL là một diễn biến quan trọng."
        ]
      }
    ],
    "tags": ["XRP", "XRPL", "BNB", "RWA", "Token hóa"],
    "coins": ["XRP", "BNB"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/xrp-ledger-just-flipped-bnb-chain-heres-what-happened/" }
  },
  {
    "slug": "xrpl-co-thang-11-soi-dong-nhat-nam-2026",
    "image": "/thumbs/xrpl-co-thang-11-soi-dong-nhat-nam-2026.jpg",
    "locale": "vi",
    "date": "2026-12-13",
    "kind": "news",
    "title": "XRPL có tháng 11 sôi động nhất năm: 146.002 tài khoản mới, giá XRP vẫn giảm gần 25%",
    "excerpt": "Tháng 11, XRP Ledger mở thêm hơn 146.000 tài khoản và xử lý gần 110 triệu giao dịch, mức cao nhất kể từ tháng 1/2024. Cùng tháng đó, XRP ghi nhận tháng 11 tệ nhất lịch sử.",
    "summary": ["Theo dữ liệu XRPScan, XRPL có 146.002 tài khoản mới trong tháng 11, cao hơn tháng 10 gần 40% và là mức cao nhất năm", "Số giao dịch đạt 109,59 triệu, cao nhất kể từ tháng 1/2024", "Giá XRP lại giảm gần 25% trong tháng 11, từ 1,25 USD xuống 0,94 USD; sang tháng 12, giá tiếp tục giảm và tốc độ mở tài khoản cũng chậm lại"],
    "body": [
      {
        "p": [
          "Trên chuỗi, tháng 11 là tháng bận rộn nhất của XRP Ledger trong năm 2026. Dữ liệu XRPScan do trang BSCN dẫn ngày 10/12 cho thấy mạng lưới có thêm 146.002 tài khoản mới, cao hơn khoảng 40% so với 104.749 của tháng 10. Trong năm nay chưa tháng nào khác vượt mốc 111.000; sát nhất là tháng 9 với 110.763, còn thấp nhất là tháng 8 với 61.301.",
          "Tính trung bình, mỗi ngày tháng 11 có gần 4.900 tài khoản được mở (4.867). Số giao dịch cũng tăng mạnh, từ 86,41 triệu trong tháng 10 lên 109,59 triệu, mức cao nhất của mạng lưới kể từ tháng 1/2024.",
          "Giá thì đi theo hướng ngược lại. XRP mất gần 25% trong tháng 11, từ 1,25 USD xuống 0,94 USD. Đây là tháng 11 tệ nhất từ trước tới nay của đồng coin, tệ hơn cả mức giảm 23,5% năm 2019.",
          "Sang tháng 12, giá tiếp tục đi xuống còn hoạt động mạng lưới cũng hạ nhiệt. XRP mở tháng ở 0,94 USD rồi có lúc xuống 0,65 USD, còn số tài khoản mới mỗi ngày giảm còn khoảng 4.200. Dù vậy, tốc độ này vẫn cao hơn tháng 10.",
          "Nói cách khác, số ví mới và số giao dịch phản ánh việc mạng lưới được dùng nhiều đến đâu, chứ chưa nói lên nhà đầu tư lạc quan hay bi quan về giá. Tháng 11 cho thấy rõ độ vênh đó: hoạt động trên sổ cái lên đỉnh năm trong khi giá XRP có tháng 11 tệ nhất lịch sử."
        ]
      }
    ],
    "tags": ["XRP", "XRPL", "On-chain"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/november-was-xrps-busiest-month-of-2026-here-are-the-numbers/" }
  },
  {
    "slug": "uphold-cho-vay-rlusd-the-chap-xrp-qua-flare",
    "image": "/thumbs/uphold-cho-vay-rlusd-the-chap-xrp-qua-flare.jpg",
    "locale": "vi",
    "date": "2026-12-12",
    "kind": "news",
    "title": "Uphold mở dịch vụ vay RLUSD thế chấp bằng XRP, chạy trên hạ tầng Flare",
    "excerpt": "Khách hàng Uphold tại một số bang của Mỹ giờ có thể gửi XRP làm tài sản đảm bảo để vay stablecoin RLUSD mà không phải bán coin. Phía sau là FXRP của Flare cùng Morpho và LayerZero.",
    "summary": ["Uphold cho phép người giữ XRP vay RLUSD bằng cách dùng XRP làm tài sản thế chấp, ngay trong ứng dụng di động", "Hệ thống chuyển XRP thành FXRP trên Flare; thị trường cho vay do Morpho cung cấp, LayerZero lo chuyển chuỗi, Sentora theo dõi rủi ro", "Khoản vay không có hạn trả cố định, không kiểm tra tín dụng, lãi suất thả nổi; tài sản thế chấp có thể bị thanh lý nếu XRP giảm sâu"],
    "body": [
      {
        "p": [
          "Người giữ XRP trên sàn Uphold vừa có thêm một cách tiếp cận thanh khoản mà không phải bán coin. Theo thông báo của đồng sáng lập Flare Hugo Philion trên X ngày 10/12, khách hàng Uphold nay có thể gửi XRP làm tài sản đảm bảo và vay stablecoin RLUSD của Ripple. Philion gọi đây là \"một bước mở khóa lớn cho người giữ XRP trên Uphold\" và là sự tín nhiệm dành cho Flare khi sàn này chọn Flare làm đối tác công nghệ.",
          "Về phía người dùng, quy trình được làm gọn trong ứng dụng. Khách không cần tạo ví ngoài, tự giữ khóa riêng hay thao tác với cầu nối chuỗi. Khi XRP được nạp vào, hệ thống FAssets của Flare chuyển nó thành FXRP, phiên bản XRP hoạt động trên blockchain Flare, rồi dùng FXRP làm tài sản thế chấp. RLUSD vay được sẽ được ghi thẳng vào tài khoản Uphold.",
          "Đằng sau còn vài bên hạ tầng khác. Morpho cung cấp thị trường cho vay nơi FXRP được dùng để vay RLUSD, LayerZero xử lý việc chuyển tài sản khi thị trường cho vay nằm trên một mạng EVM khác, còn Sentora giám sát phân bổ rủi ro.",
          "Điều kiện hiện tại khá cụ thể: dịch vụ chỉ dành cho khách ở các bang đủ điều kiện tại Mỹ, cần ứng dụng Uphold bản 6.118.1 trở lên, và lượng XRP gửi tối thiểu tương đương 100 USD. Khoản vay RLUSD không có hạn trả cố định, không yêu cầu kiểm tra tín dụng, nhưng lãi tính theo lãi suất thả nổi cho đến khi tất toán. Khác với các sản phẩm vay USD và USDC sẵn có của Uphold, khoản vay RLUSD không liên kết được với thẻ tín dụng Exa.",
          "Rủi ro nằm ở giá. Nếu XRP giảm đủ sâu, Uphold có thể thanh lý tài sản thế chấp để bảo vệ khoản vay. FXRP cũng không được bảo đảm giữ đúng giá trị như XRP khi thị trường căng thẳng, và người dùng có thể phải trả thêm phí mạng, phí đúc (mint) và phí quy đổi ngược (redemption).",
          "Với Flare, việc Uphold tích hợp FXRP đưa token này vào một sản phẩm tài chính thực tế, còn người dùng phổ thông không cần hiểu về cầu nối hay ví để sử dụng."
        ]
      }
    ],
    "tags": ["XRP", "RLUSD", "Uphold", "Flare", "DeFi"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid", "url": "https://timestabloid.com/big-uphold-news-for-xrp-holders/" }
  },
  {
    "slug": "sbi-lo-chua-thuc-hien-57-phan-tram-khoan-dau-tu-evernorth",
    "image": "/thumbs/sbi-lo-chua-thuc-hien-57-phan-tram-khoan-dau-tu-evernorth.jpg",
    "locale": "vi",
    "date": "2026-12-12",
    "kind": "news",
    "title": "SBI lỗ chưa thực hiện khoảng 57% ở khoản đầu tư Evernorth…cổ phiếu công ty dự trữ XRP rơi về 7,14 USD",
    "excerpt": "Tập đoàn tài chính Nhật Bản SBI Holdings đang lỗ chưa thực hiện khoảng 110,8 triệu USD ở cổ phần Evernorth, công ty chuyên tích trữ XRP, khi giá XRP giảm sâu.",
    "summary": ["Theo hồ sơ Schedule 13D, SBI và các công ty liên kết mua khoảng 11,79 triệu cổ phiếu Evernorth, giá bình quân 16,54 USD, tổng 195 triệu USD; giá đóng cửa 10/12 là 7,14 USD.", "Số cổ phiếu SBI được phân bổ giảm khoảng 40% vì điều khoản gắn với giá XRP, sau khi XRP rơi từ khoảng 2,40 USD xuống 1,43 USD trong giai đoạn tính.", "SBI vẫn coi đây là khoản đầu tư chiến lược và chưa có thông tin cho thấy đã bán cổ phiếu; quỹ ETF XRP ở Mỹ mất khoảng 31,12 triệu USD trong 9 phiên đầu tháng 12."],
    "body": [
      {
        "p": [
          "Đà giảm của XRP đang gây thiệt hại cho cả chiến lược tích trữ của các nhà đầu tư tổ chức.",
          "Theo hồ sơ công bố sở hữu (Schedule 13D) nộp SEC, SBI Holdings và các công ty liên kết đã mua khoảng 11,79 triệu cổ phiếu Evernorth, công ty niêm yết chuyên tích trữ XRP, với giá bình quân 16,54 USD, tổng cộng 195 triệu USD. Cổ phiếu Evernorth đóng cửa ngày 10/12 ở 7,14 USD, kéo giá trị phần nắm giữ của SBI xuống khoảng 84,2 triệu USD, tức lỗ chưa thực hiện khoảng 110,8 triệu USD, tương đương khoảng 57%.",
          "Điều khoản hợp đồng đã đẩy giá vốn thực tế lên cao. Theo thỏa thuận ký tháng 10 năm ngoái, SBI dự kiến nhận 19,5 triệu cổ phiếu với giá 10 USD mỗi cổ phiếu. Nhưng hợp đồng được sửa vào tháng 8, số cổ phiếu cuối cùng gắn với giá XRP. Trong giai đoạn tính, XRP rơi từ khoảng 2,40 USD xuống 1,43 USD, nên số cổ phiếu SBI được phân bổ giảm khoảng 40% và giá vốn thực tế mỗi cổ phiếu tăng lên.",
          "Bản thân Evernorth cũng chịu áp lực. Công ty lên Nasdaq ngày 12/10 sau khi sáp nhập với Armada Acquisition Corp. II, lúc đó nắm khoảng 473 triệu XRP, trị giá khoảng 672 triệu USD. Theo số liệu tài chính công bố tháng 11, khoản lỗ suy giảm giá trị lũy kế với lượng XRP nắm giữ trước sáp nhập đã lên khoảng 505 triệu USD tính đến 30/9; theo chính sách kế toán của công ty, khoản này không được hoàn nhập chỉ vì giá XRP hồi phục. XRP hiện giao dịch quanh 0,76 USD, rất xa đỉnh 3,65 USD hồi tháng 7 năm ngoái.",
          "Dòng tiền tổ chức cũng chưa quay lại: theo SoSoValue, các quỹ ETF XRP niêm yết ở Mỹ ghi nhận dòng tiền ra khoảng 31,12 triệu USD trong 9 phiên đầu tháng 12. Dù vậy, SBI vẫn giữ quan điểm đây là khoản đầu tư chiến lược để hỗ trợ mảng tích trữ XRP. Tập đoàn cho biết dùng vốn lưu động và tiền của các công ty liên kết chứ không vay nợ, và để ngỏ khả năng mua thêm. Đến nay chưa có thông tin cho thấy SBI đã bán cổ phiếu nào."
        ]
      }
    ],
    "tags": ["SBI", "Evernorth", "Doanh nghiệp"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Blockmedia (11/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1178217" }
  },
  {
    "slug": "thi-diem-tai-tro-doanh-nghiep-the-chap-xrp-dau-tien-tren-canton",
    "image": "/thumbs/thi-diem-tai-tro-doanh-nghiep-the-chap-xrp-dau-tien-tren-canton.jpg",
    "locale": "vi",
    "date": "2026-12-12",
    "kind": "news",
    "title": "Hoàn tất thử nghiệm tài trợ doanh nghiệp đầu tiên thế chấp bằng XRP trên Canton…người giữ XRP nhận phí mà không phải bán",
    "excerpt": "Zeconomy hoàn tất giao dịch thử nghiệm: XRP khóa ký quỹ trên XRP Ledger, sổ sách riêng tư ghi trên Canton Network, còn USD đi qua ngân hàng truyền thống. Khoản vay được trả đủ sau khoảng ba tuần.",
    "summary": ["Zeconomy hoàn tất thử nghiệm tài trợ hóa đơn cho một nhà thầu phụ ở Mỹ, dùng XRP làm tài sản đảm bảo qua cơ chế RAPS.", "XRP khóa ký quỹ (escrow) trên XRPL, Canton Network ghi sổ riêng tư, USD giải ngân và hoàn trả qua ngân hàng; khoản tài trợ được trả đủ sau khoảng ba tuần.", "Đây mới là bằng chứng khái niệm nội bộ: cả tiền USD lẫn XRP đều từ các bên liên quan đến Zeconomy, chưa mở cho người dùng bên ngoài."],
    "body": [
      {
        "p": [
          "Người nắm XRP có thể kiếm phí bằng cách dùng XRP làm tài sản thế chấp cho khoản tài trợ doanh nghiệp, mà không cần bán coin. Ít nhất là trên lý thuyết, và giờ là trong một giao dịch thử nghiệm.",
          "Ngày 9/12, trang tin độc lập Generation Infinity (@Genfinity) đưa tin trên X rằng thử nghiệm tài trợ doanh nghiệp đầu tiên thế chấp bằng XRP, ghi nhận trên Canton Network, đã hoàn tất. Đơn vị đứng sau là Zeconomy, với cơ chế RAPS (Risk Allocation and Pledge Structure) tách vai trò bên cấp tiền mặt khỏi bên cung cấp tài sản đảm bảo. Trong giao dịch này, một nền tảng tài chính chuyên biệt ứng trước tiền cho một nhà thầu phụ tại Mỹ dựa trên hóa đơn chưa được thanh toán, còn một người giữ XRP cầm cố coin để bảo đảm khoản tài trợ.",
          "Ba hệ thống chia nhau công việc. XRP Ledger giữ tài sản đảm bảo bằng tính năng ký quỹ (escrow) gốc: XRP bị khóa cho đến khi các điều kiện thỏa thuận được đáp ứng. Canton Network ghi sổ riêng tư, gồm vị thế tài chính, cam kết thế chấp, trạng thái thanh toán và điều kiện giải phóng, đồng thời che thông tin hóa đơn nhạy cảm. Còn dòng tiền USD, cả lúc giải ngân lẫn lúc hoàn trả, đi qua ngân hàng truyền thống.",
          "Khoảng ba tuần sau khi giải ngân, khách hàng thanh toán hóa đơn, bên cho vay thu lại tiền, XRP được trả về cho chủ sở hữu kèm phí cầm cố cho cả thời gian tài trợ. Người giữ XRP không phải bán coin và vẫn giữ nguyên mức phơi nhiễm với giá.",
          "Tuy vậy, đây vẫn là bằng chứng khái niệm nội bộ. Cả tiền USD lẫn XRP thế chấp đều đến từ các bên liên quan đến Zeconomy; công ty chưa mở thị trường cho bên thứ ba, và người giữ XRP thông thường hiện chưa có cổng đăng ký để tham gia."
        ]
      }
    ],
    "tags": ["XRPL", "Canton", "Tài trợ"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (11/12/2026)", "url": "https://timestabloid.com/first-xrp-backed-business-financing-pilot-is-complete/" }
  },
  {
    "slug": "justin-sun-va-world-liberty-tranh-cai-ve-lenh-chi-phi-to-tung",
    "image": "/thumbs/justin-sun-va-world-liberty-tranh-cai-ve-lenh-chi-phi-to-tung.jpg",
    "locale": "vi",
    "date": "2026-12-12",
    "kind": "news",
    "title": "Justin Sun nói tòa buộc World Liberty trả một phần chi phí kiện…đồng sáng lập WLFI phản bác",
    "excerpt": "Nhà sáng lập Tron Justin Sun và World Liberty Financial, dự án được gia đình Trump hậu thuẫn, đưa ra hai phiên bản trái ngược về quyết định của tòa liên bang California. Văn bản quyết định chưa được công bố.",
    "summary": ["Justin Sun nói ngày 10/12 tòa liên bang California buộc World Liberty và luật sư của họ chịu một phần chi phí kiện của ông, vì không công khai cơ cấu sở hữu ở nước ngoài.", "Đồng sáng lập Zach Witkoff phản bác: yêu cầu áp chế tài của Sun bị bác, World Liberty chỉ đồng ý trả khoản chi phí đi lại nhỏ của luật sư.", "Văn bản quyết định chưa được công bố; nghị sĩ Richard Blumenthal cảnh báo có thể ra trát đòi nếu World Liberty không nộp tài liệu trước 4/1/2027."],
    "body": [
      {
        "p": [
          "Cuộc chiến pháp lý giữa nhà sáng lập Tron (TRX) Justin Sun và World Liberty Financial (WLFI), dự án được gia đình Trump hậu thuẫn, vừa có thêm một màn đấu khẩu.",
          "Theo Crypto in America, Sun nói ngày 10/12 (giờ Mỹ) tòa án liên bang ở California đã ra lệnh buộc World Liberty và luật sư đại diện chịu một phần chi phí kiện tụng của ông, vì tòa cho rằng việc công ty không công khai cơ cấu sở hữu ở nước ngoài là hành vi liều lĩnh. Đồng sáng lập World Liberty Zach Witkoff phản bác trên X: \"Thẩm phán đã bác yêu cầu áp chế tài của anh\", và \"chúng tôi chỉ đồng ý trả khoản chi phí đi lại nhỏ của luật sư\". Ông còn nói vụ kiện sẽ bị bác.",
          "Văn bản quyết định của tòa chưa được công bố, nên Crypto in America cho biết chưa thể kiểm chứng độc lập tuyên bố của hai bên; số tiền phải trả cũng không được nêu. Trước đó Sun đã yêu cầu bồi hoàn 263.821,20 USD chi phí phát sinh khi phản đối việc World Liberty muốn đưa tranh chấp ra trọng tài.",
          "Tranh chấp bắt đầu từ tháng 4, khi Sun kiện World Liberty vì cho rằng công ty đóng băng trái phép token ông mua theo hợp đồng ký tháng 11/2024; World Liberty phủ nhận. Theo Sun, ban đầu World Liberty chỉ công khai chủ sở hữu tại Florida, rồi đến tháng 8 mới nộp danh sách 22 thành viên, trong đó có liên hệ với UAE, và dùng chính cơ cấu sở hữu nước ngoài đó để chất vấn thẩm quyền của tòa liên bang. Sun cho biết đã nộp đơn kiện lại tại tòa bang California.",
          "Áp lực từ Quốc hội Mỹ cũng tăng. Sau khi token WLFI lao dốc và stablecoin USD1 tạm mất neo giá tháng trước, các hạ nghị sĩ Dân chủ đề nghị các cơ quan quản lý liên bang điều tra công ty và hoãn phê duyệt cuối cùng giấy phép ngân hàng ủy thác liên bang. Thượng nghị sĩ Elizabeth Warren, Jeff Merkley và hạ nghị sĩ Ro Khanna cũng yêu cầu nộp tài liệu; thượng nghị sĩ Richard Blumenthal, người sắp làm chủ tịch Tiểu ban Điều tra thường trực Thượng viện, cảnh báo có thể ra trát đòi nếu tài liệu không được nộp trước ngày 4/1/2027."
        ]
      }
    ],
    "tags": ["Justin Sun", "World Liberty", "Pháp lý"],
    "coins": ["TRX"],
    "author": "market",
    "source": { "name": "Blockmedia (11/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1178165" }
  },
  {
    "slug": "chi-so-thanh-khoan-xrp-tren-binance-thap-nhat-tu-2019",
    "image": "/thumbs/chi-so-thanh-khoan-xrp-tren-binance-thap-nhat-tu-2019.jpg",
    "locale": "vi",
    "date": "2026-12-11",
    "kind": "news",
    "title": "Chỉ số thanh khoản XRP trên Binance giảm 92%, thấp nhất từ 2019…lệnh lớn dễ làm giá biến động mạnh hơn",
    "excerpt": "Theo CryptoQuant, chỉ số thanh khoản 30 ngày của XRP trên Binance rơi từ 0,041 xuống 0,0031, mức thấp nhất khoảng bảy năm. Khối lượng giao dịch 30 ngày còn khoảng 204,89 triệu USD.",
    "summary": ["Báo cáo ngày 8/12 của CryptoQuant: chỉ số thanh khoản 30 ngày của XRP trên Binance giảm khoảng 92%, từ 0,041 xuống 0,0031, thấp nhất kể từ 2019.", "Khối lượng giao dịch XRP 30 ngày trên Binance vào khoảng 204,89 triệu USD.", "Thanh khoản mỏng làm lệnh lớn tác động mạnh hơn lên giá, nhưng tự nó không dự báo giá sẽ tăng hay giảm, và chỉ phản ánh riêng Binance."],
    "body": [
      {
        "p": [
          "Thanh khoản XRP trên Binance vừa rơi xuống mức thấp nhất trong khoảng bảy năm.",
          "Theo báo cáo ngày 8/12 của CryptoQuant, chỉ số thanh khoản 30 ngày của XRP trên Binance đã giảm khoảng 92%, từ 0,041 xuống 0,0031, mức thấp nhất kể từ năm 2019, tức khoảng bảy năm. Kênh tin BSCN (@BSCNews) chia sẻ số liệu này trên X ngày 9/12. Cùng báo cáo, khối lượng giao dịch XRP 30 ngày trên Binance vào khoảng 204,89 triệu USD.",
          "Con số này đo khả năng thị trường \"hấp thụ\" lệnh mua bán lớn. Khi sổ lệnh dày, một lệnh lớn được khớp dần với các lệnh chờ sẵn mà giá không xê dịch nhiều. Khi sổ lệnh mỏng, cùng lệnh đó có thể đẩy giá đi xa hơn, chênh lệch giá mua và bán (spread) cũng dễ nới rộng, và cá voi muốn mua bán khối lượng lớn sẽ chịu trượt giá nhiều hơn.",
          "Tuy vậy, thanh khoản thấp không có nghĩa XRP sắp sập thêm. Chỉ số này không dự báo hướng đi của giá; nó chỉ cho biết biến động có thể bị khuếch đại theo cả hai chiều, tùy bên mua hay bên bán chiếm ưu thế. Số liệu cũng chỉ nói về Binance, không có nghĩa thanh khoản biến mất trên mọi sàn; các sàn tập trung khác và nền tảng phi tập trung có thể cho kết quả khác.",
          "Điều giới giao dịch sẽ theo dõi trong vài tuần tới là chỉ số này có phục hồi hay không, cùng với khối lượng giao dịch và độ sâu sổ lệnh trên Binance."
        ]
      }
    ],
    "tags": ["Thanh khoản", "Binance", "On-chain"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (11/12/2026)", "url": "https://timestabloid.com/xrp-liquidity-on-binance-shocks-xrp-army-heres-the-current-number/" }
  },
  {
    "slug": "garlinghouse-o-abu-dhabi-vu-hack-binance-la-hoi-chuong-canh-tinh",
    "image": "/thumbs/garlinghouse-o-abu-dhabi-vu-hack-binance-la-hoi-chuong-canh-tinh.jpg",
    "locale": "vi",
    "date": "2026-12-11",
    "kind": "news",
    "title": "CEO Ripple tại Abu Dhabi: vụ hack Binance là \"hồi chuông cảnh tỉnh cho toàn bộ dịch vụ tài chính\"…con người là mắt xích yếu nhất",
    "excerpt": "Tại Abu Dhabi Finance Week, Brad Garlinghouse dùng vụ Binance bị tấn công bằng thủ đoạn lừa đảo xã hội để cảnh báo rằng con người mới là điểm yếu lớn nhất của mọi hệ thống bảo mật.",
    "summary": ["Brad Garlinghouse tham gia phiên trò chuyện \"Crypto, Incorporated: The Institutional Era\" tại Abu Dhabi Finance Week.", "Ông nói vụ hack Binance, dùng thủ đoạn lừa đảo xã hội nhắm vào kỹ sư, là \"hồi chuông cảnh tỉnh cho toàn bộ dịch vụ tài chính\".", "Ripple trước đó đã đẩy lịch chống lượng tử cho XRP từ 2028 lên 2027."],
    "body": [
      {
        "p": [
          "CEO Ripple Brad Garlinghouse vừa nhắc cả ngành tài chính một điều khó nghe: điểm yếu lớn nhất của hệ thống bảo mật là chính con người.",
          "Garlinghouse là khách mời phiên trò chuyện mang tên \"Crypto, Incorporated: The Institutional Era\" tại Abu Dhabi Finance Week. Nhà bình luận Archie (@Archie_XRPL) đăng đoạn video ngày 10/12 trên X, gọi đây là những hình ảnh đầu tiên của Garlinghouse tại sự kiện.",
          "Trọng tâm phần phát biểu là vụ tấn công Binance. Trong vụ việc này, tin tặc ban đầu lấy khoảng 6,3 tỷ USD và Binance mất khoảng 3,5 tỷ USD. Garlinghouse giải thích vụ việc dùng thủ đoạn lừa đảo xã hội (social engineering): một người đã phỏng vấn một kỹ sư trước khi phần mềm độc hại được tải xuống. Ông dùng vụ việc để giải thích kẻ tấn công có thể lọt vào hệ thống qua chính những nhân viên có quyền truy cập. \"Đó là mắt xích yếu nhất trong mọi cơ chế bảo mật của chúng ta, chính là chúng ta\", ông nói, rồi mở rộng: \"Đây thực sự là hồi chuông cảnh tỉnh cho toàn bộ dịch vụ tài chính, cho mọi loại tài sản được bảo vệ\".",
          "Bài đăng của Archie còn nối phát biểu này với câu chuyện bảo mật lượng tử. NSA gần đây khuyến nghị các tổ chức đẩy nhanh việc thay hệ mật mã cũ bằng loại chống được máy lượng tử, còn Garlinghouse đã đẩy lịch chống lượng tử của XRP sớm lên một năm, từ 2028 về 2027. XRPL đã cho phép đổi khóa ký mà không đổi địa chỉ, nhưng muốn kháng lượng tử thực sự vẫn phải nâng cấp mật mã. \"Ripple đang chuẩn bị cho những mối đe dọa của ngày mai\", Archie viết."
        ]
      }
    ],
    "tags": ["Ripple", "Bảo mật", "Binance"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (11/12/2026)", "url": "https://timestabloid.com/first-footage-of-ripple-ceo-in-abu-dhabi-heres-what-he-said/" }
  },
  {
    "slug": "david-schwartz-phu-nhan-la-satoshi-nakamoto",
    "image": "/thumbs/david-schwartz-phu-nhan-la-satoshi-nakamoto.jpg",
    "locale": "vi",
    "date": "2026-12-11",
    "kind": "news",
    "title": "David Schwartz lên tiếng về tin đồn là Satoshi: \"Chắc chắn là có lý, chỉ là không đúng\"",
    "excerpt": "Nhân vật kỳ cựu của Ripple David Schwartz bác tin đồn ông là Satoshi Nakamoto, đồng thời thừa nhận không có cách nào chứng minh điều đó. Tin đồn bùng lại sau phát biểu của Charles Hoskinson và một bài đăng gây hiểu lầm.",
    "summary": ["Ngày 10/12, David Schwartz viết trên X rằng giả thuyết ông là Satoshi \"chắc chắn có lý, chỉ là không đúng\".", "Tin đồn nóng lại sau khi Charles Hoskinson nói lý lịch của Schwartz phù hợp, và First Ledger đăng bài gây hiểu lầm rằng một người có ảnh hưởng đã xác nhận.", "Người có ảnh hưởng Clavicular thực tế chỉ nói biết danh tính Satoshi và hứa công bố trong hai tuần, chưa nêu tên Schwartz hay đưa bằng chứng."],
    "body": [
      {
        "p": [
          "Một trong những tin đồn lâu năm nhất của crypto vừa nhận câu trả lời trực tiếp từ người trong cuộc.",
          "\"Chắc chắn là có lý, chỉ là nó không đúng. Tôi không có bằng chứng thực sự nào để chứng minh mình không phải, và nếu đúng thì tôi cũng sẽ phủ nhận, vậy đấy\", David Schwartz (@JoelKatz), nhân vật kỳ cựu của Ripple và là người tham gia phát triển XRP Ledger, viết trên X ngày 10/12.",
          "Câu trả lời đến sau khi nhà sáng lập Cardano Charles Hoskinson nói Schwartz có kỹ năng và lý lịch phù hợp với hình mẫu Satoshi. Hoskinson còn nhắc thời gian Schwartz làm việc tại NSA, cho rằng kinh nghiệm đó có thể giải thích vì sao Satoshi chọn một đường cong elliptic ít phổ biến thay vì đường cong tiêu chuẩn có thể đã bị can thiệp. Trước đó, tài khoản First Ledger đăng bài nói người có ảnh hưởng Clavicular đã xác nhận Schwartz là Satoshi. Bài này gây hiểu lầm: Clavicular chỉ nói biết danh tính Satoshi và định công bố trong hai tuần, chưa hề nêu tên Schwartz hay đưa bằng chứng.",
          "Phản hồi của cộng đồng đưa ra nhiều lập luận khác nhau. Validator XRPL Vet (@Vet_X0) phản bác từ góc độ kỹ thuật: theo anh, lõi XRP Ledger trông giống một phiên bản Bitcoin được \"giải ngược\" rồi lược bớt tính năng, và anh cho rằng sản phẩm của Satoshi lẽ ra sẽ đi theo dòng proof-of-stake hay mô hình extended UTXO của Cardano. Một người khác lại so việc Satoshi nói đã \"chuyển sang việc khác\" với thói quen của Schwartz là giải xong một bài toán thì chuyển sang bài toán mới.",
          "Đến nay chưa có bằng chứng xác thực nào cho thấy Schwartz là Satoshi, và chính ông đã phủ nhận."
        ]
      }
    ],
    "tags": ["Satoshi", "Ripple", "XRPL"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (11/12/2026)", "url": "https://timestabloid.com/ripple-veteran-finally-responds-to-satoshi-nakamoto-rumors-xrp-army-reacts/" }
  },
  {
    "slug": "galaxy-research-lo-hong-ledger-toi-da-1211-btc-gap-rui-ro",
    "image": "/thumbs/galaxy-research-lo-hong-ledger-toi-da-1211-btc-gap-rui-ro.jpg",
    "locale": "vi",
    "date": "2026-12-11",
    "kind": "news",
    "title": "Galaxy Research: lỗ hổng ứng dụng Bitcoin cũ của Ledger có thể đe dọa tới 1.211 BTC…51.855 địa chỉ Taproot",
    "excerpt": "Báo cáo của Galaxy Research ước tính tối đa 1.211 BTC ở 51.855 địa chỉ Taproot có thể bị lộ do lỗi tạo số ngẫu nhiên khi ký Schnorr trên ứng dụng Bitcoin cũ của Ledger.",
    "summary": ["Galaxy Research ngày 11/12 (giờ Mỹ) ước tính tối đa 1.211 BTC, khoảng 0,006% lượng lưu hành, có thể gặp rủi ro; số địa chỉ Taproot có thể bị ảnh hưởng là 51.855.", "Từ 1/12 đến 10/12, 22 địa chỉ Taproot đã bị rút tổng cộng 1,1 BTC, nhưng chưa xác định được đó có phải ví Ledger hay không.", "Cập nhật ứng dụng không tự đổi khóa riêng cũ; cần chuyển tài sản sang ví tạo từ cụm từ khôi phục mới. Địa chỉ bc1q không bị ảnh hưởng."],
    "body": [
      {
        "p": [
          "Một lỗ hổng trong ứng dụng Bitcoin cũ của Ledger có thể khiến tới 1.211 BTC gặp rủi ro.",
          "Trong báo cáo ngày 11/12 (giờ Mỹ), Galaxy Research cho rằng lỗi trong quá trình ký giao dịch của ứng dụng Bitcoin phiên bản cũ trên Ledger có thể làm lộ tối đa 1.211 BTC, khoảng 0,006% tổng lượng Bitcoin lưu hành. Phân tích dữ liệu on-chain, nhóm nghiên cứu lọc ra 51.855 địa chỉ Taproot có khả năng bị ảnh hưởng, đều đã ký ít nhất 55 đầu vào giao dịch; địa chỉ của sàn giao dịch và cầu nối được loại khỏi phân tích.",
          "Đã có dấu hiệu tiền bị rút. Từ ngày 1 đến 10/12, tổng cộng 1,1 BTC rời khỏi 22 địa chỉ Taproot, tất cả đều từng ký từ 61 đầu vào giao dịch trở lên. Tuy nhiên, chưa xác định được các ví này có phải sản phẩm Ledger hay không, nên con số 1.211 BTC là ước tính mức phơi nhiễm tiềm năng, không phải thiệt hại thực tế.",
          "Theo phân tích, gốc rễ nằm ở cách tạo số ngẫu nhiên (nonce) khi ký Schnorr, loại chữ ký dùng cho giao dịch Taproot. Nếu giá trị ngẫu nhiên này được tạo yếu, kẻ tấn công có thể phân tích nhiều chữ ký để suy ngược ra khóa riêng. Các nhà phát triển Ledger đã sửa cách tạo số ngẫu nhiên, áp dụng phương pháp tổng hợp theo chuẩn BIP-340.",
          "Điểm quan trọng: cập nhật ứng dụng không tự đổi khóa riêng của các địa chỉ cũ. Cụm từ khôi phục và địa chỉ Native SegWit bắt đầu bằng bc1q không bị ảnh hưởng bởi lỗ hổng này. Galaxy Research khuyến nghị cập nhật ứng dụng Ledger lên bản mới nhất và chuyển tài sản ở các địa chỉ Taproot có thể bị ảnh hưởng sang ví tạo từ cụm từ khôi phục mới; nhóm cũng cung cấp công cụ theo dõi on-chain miễn phí để người dùng tự kiểm tra."
        ]
      }
    ],
    "tags": ["Bảo mật", "Ledger", "Taproot"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (11/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1177972" }
  },
  {
    "slug": "sp-dow-jones-ngung-tinh-chi-so-bitcoin-tu-18-12",
    "image": "/thumbs/sp-dow-jones-ngung-tinh-chi-so-bitcoin-tu-18-12.jpg",
    "locale": "vi",
    "date": "2026-12-11",
    "kind": "news",
    "title": "S&P Dow Jones ngừng tính S&P Bitcoin Index và một số chỉ số tài sản số từ 18/12…lý do \"việc tính chỉ số bị tổn hại\"",
    "excerpt": "Nhà cung cấp chỉ số S&P Dow Jones Indices sẽ dừng tính giá theo thời gian thực và giá đóng cửa của một số chỉ số Bitcoin, tài sản số sau phiên 18/12, viện dẫn \"Index Impairment\".",
    "summary": ["Theo thông báo ngày 10/12 (giờ Mỹ), sau phiên 18/12, S&P Dow Jones Indices ngừng tính S&P Bitcoin Index và một số chỉ số tài sản số khác.", "Lý do được nêu là \"Index Impairment\" (việc tính chỉ số bị tổn hại), không kèm nguyên nhân cụ thể; giá thời gian thực, giá đóng cửa và một số tệp dữ liệu cũng dừng.", "Quyết định trùng thời điểm công ty hợp nhất mảng chỉ số tài sản số với Kaiko thành hệ \"S&P Kaiko\"; phương pháp mới áp dụng trước giờ mở cửa ngày 21/12."],
    "body": [
      {
        "p": [
          "Một trong những thước đo Bitcoin quen thuộc của giới tổ chức sắp biến mất.",
          "Trong thông báo chính thức ngày 10/12 (giờ Mỹ), S&P Dow Jones Indices cho biết sẽ ngừng vận hành một số chỉ số sau khi kết thúc phiên giao dịch 18/12, gồm S&P Bitcoin Index, chỉ số thị trường rộng toàn cầu (BMI) và Cryptocurrency Broad Digital Asset Index. Lý do được ghi là \"Index Impairment\", tức việc tính chỉ số bị tổn hại, nhưng công ty không nói rõ nguyên nhân cụ thể.",
          "Kể từ đó, các chỉ số này sẽ không còn giá theo thời gian thực hay giá đóng cửa hằng ngày. Các tệp dữ liệu đóng cửa liên quan cũng bị ảnh hưởng; một số tệp sẽ ngừng phân phối qua nền tảng SFTP (EDX), kể cả các phiên bản NC, NCS và NS. Các tổ chức tài chính và công ty dữ liệu từng dùng những chỉ số này nhiều khả năng phải tìm thước đo thay thế và rà lại hệ thống nội bộ.",
          "Thời điểm này trùng với đợt tái cấu trúc mảng chỉ số tài sản số của S&P Dow Jones. Ngày 1/9, công ty công bố hợp tác với hãng dữ liệu Kaiko, gộp các chỉ số tài sản số của S&P và mảng dữ liệu, chỉ số của Kaiko thành một hệ duy nhất mang tên S&P Kaiko. Ngày 8/12, công ty tiếp tục thông báo thay đổi phương pháp tính: S&P Digital Asset Broad Index (BDA) sẽ đổi tên thành S&P Kaiko Broad Digital Asset Index, đồng thời thay tiêu chí chọn tài sản, đánh giá sàn, cách tính thanh khoản và vốn hóa. Phương pháp mới áp dụng trước giờ mở cửa ngày 21/12.",
          "Quyết định này không tác động trực tiếp đến giá Bitcoin hay hoạt động của mạng lưới. Ảnh hưởng chủ yếu rơi vào các tổ chức dùng những chỉ số này làm chuẩn so sánh hiệu suất hoặc xây chiến lược đầu tư; họ nhiều khả năng sẽ phải tìm chuẩn tham chiếu mới."
        ]
      }
    ],
    "tags": ["S&P", "Chỉ số", "Tổ chức"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (11/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1177905" }
  },
  {
    "slug": "canh-bao-vi-ledger-cu-lo-khoa-taproot-bitcoin",
    "image": "/thumbs/canh-bao-vi-ledger-cu-lo-khoa-taproot-bitcoin.jpg",
    "locale": "vi",
    "date": "2026-12-11",
    "kind": "news",
    "title": "Cảnh báo khẩn: ví Ledger chạy OS cũ hơn 2.6.0 có thể lộ khóa riêng Taproot…đã có người mất sạch BTC ở địa chỉ bc1p",
    "excerpt": "Đồng sáng lập Satflow Robert Clark cảnh báo thiết bị Ledger chưa cập nhật lên OS 2.6.0 có thể làm lộ khóa riêng của địa chỉ Taproot trong một số điều kiện. Ledger chưa xác nhận lỗ hổng.",
    "summary": ["Robert Clark, đồng sáng lập Satflow, nói trên X rằng thiết bị Ledger chạy OS trước 2.6.0 có thể làm lộ khóa riêng Taproot (địa chỉ bắt đầu bằng bc1p) trong điều kiện nhất định.", "Ông đang hỗ trợ những người đã mất toàn bộ BTC ở địa chỉ Taproot; các loại địa chỉ khác cùng cụm từ khôi phục không bị ảnh hưởng trong các trường hợp ông xem xét.", "Khuyến nghị: cập nhật OS ngay và chuyển BTC ở địa chỉ Taproot sang địa chỉ mới. Ledger chưa chính thức xác nhận lỗ hổng."],
    "body": [
      {
        "p": [
          "Nếu bạn đang giữ Bitcoin trên ví cứng Ledger mà lâu rồi chưa cập nhật phần mềm, đây là tin cần đọc ngay.",
          "Theo tin ngày 10/12 (giờ Mỹ), Robert Clark, đồng sáng lập Satflow, đã cảnh báo trên X rằng các thiết bị Ledger chạy hệ điều hành (OS) cũ hơn phiên bản 2.6.0 có thể làm lộ khóa riêng của địa chỉ Taproot trong một số điều kiện nhất định. Taproot là nâng cấp của Bitcoin từ năm 2021 nhằm cải thiện hiệu quả giao dịch và quyền riêng tư; địa chỉ Taproot bắt đầu bằng \"bc1p\".",
          "Clark cho biết ông đang hỗ trợ những người dùng đã bị lấy sạch Bitcoin ở địa chỉ Taproot. Trong các trường hợp ông xem xét, tài sản ở những loại địa chỉ khác được tạo từ cùng cụm từ khôi phục (seed phrase) không bị ảnh hưởng. Theo trang chính thức của Ledger, OS 2.6.0 ra mắt ngày 17/11/2025, nên nhóm có nguy cơ chính là thiết bị chưa cập nhật từ đó đến nay.",
          "Lời khuyên của Clark khá rõ: cập nhật hệ điều hành ngay và chuyển Bitcoin đang nằm ở địa chỉ Taproot sang địa chỉ mới. Ông đã gửi kết quả nghiên cứu cho Ledger và sẽ công bố báo cáo chi tiết sau khi người dùng chuyển tài sản an toàn. Các nhà nghiên cứu bảo mật khác, trong đó có Udi Wertheimer, đồng sáng lập Taproot Wizards, cũng cảnh báo có thể còn thêm nạn nhân. Ledger hiện chưa chính thức xác nhận lỗ hổng này.",
          "Đây không phải rắc rối duy nhất của Ledger gần đây. Tháng 10, thiết bị Ledger bán qua đại lý chính thức CryptoBilis ở Indonesia, Malaysia và Philippines bị phát hiện có gắn phần cứng trái phép; sau hàng loạt báo cáo mất tài sản, Ledger mở điều tra và yêu cầu đại lý này ngừng bán, giao hàng. Tháng 11, các trường hợp tương tự xuất hiện ở Berlin (Đức) và Dubai (UAE), với thiết bị bị sửa để đánh cắp cụm từ khôi phục khi người dùng thiết lập ví lần đầu. Khi đó Ledger cho biết sự cố chuỗi cung ứng không xuất phát từ lỗi chip bảo mật hay hệ điều hành của hãng, và chưa ghi nhận thiệt hại với thiết bị mua trực tiếp trên trang chính thức."
        ]
      }
    ],
    "tags": ["Bảo mật", "Ledger", "Taproot"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (11/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1177871" }
  },
  {
    "slug": "bitcoin-rot-ve-47500-usd-dow-giam-1258-diem-sau-cpi",
    "image": "/thumbs/bitcoin-rot-ve-47500-usd-dow-giam-1258-diem-sau-cpi.jpg",
    "locale": "vi",
    "date": "2026-12-11",
    "kind": "news",
    "title": "Bitcoin rơi về 47.500 USD, vốn hóa thủng 1.000 tỷ USD…Dow mất 1.258 điểm vì lo thắt chặt và AI",
    "excerpt": "CPI tháng 11 của Mỹ khớp dự báo nhưng không xua được nỗi lo Fed tăng lãi suất tiếp. Chứng khoán Mỹ lao dốc, Bitcoin giảm hơn 6% và chỉ số sợ hãi chỉ ở mức 4.",
    "summary": ["Ngày 10/12 (giờ Mỹ), BTC giảm 6,39% xuống khoảng 47.546 USD, vốn hóa xuống dưới 1.000 tỷ USD; Dow giảm 1.258 điểm (2,48%) trong phiên.", "CPI tháng 11 tăng 3,7% so với cùng kỳ, khớp dự báo; xác suất Fed tăng tiếp 0,25 điểm ngày 27/1 lên khoảng 80%.", "Khoảng 491 triệu USD vị thế phái sinh bị đóng cưỡng bức trong một ngày, phần lớn là lệnh mua; chỉ số sợ hãi và tham lam ở mức 4."],
    "body": [
      {
        "p": [
          "Số liệu lạm phát không gây bất ngờ, nhưng thị trường vẫn bán tháo.",
          "Theo Cục Thống kê Lao động Mỹ (BLS), CPI tháng 11 tăng 3,7% so với cùng kỳ và giảm 0,1% so với tháng trước; CPI lõi (bỏ thực phẩm, năng lượng) tăng 2,9% và 0,2%. Cả bốn con số đều khớp dự báo. Giá năng lượng giảm 4,6% trong tháng nhờ xăng rẻ đi, nhưng CPI lõi theo năm đã tăng từ 2,6% (tháng 9) lên 2,9%. Một ngày trước, Fed vừa nâng lãi suất lên 4,00–4,25% và phát tín hiệu tăng thêm ít nhất 0,5 điểm trong năm tới. Chủ tịch Kevin Warsh nói lạm phát vẫn quá cao. Theo CME FedWatch, khoảng 15 phút sau khi CPI ra, xác suất Fed tăng tiếp 0,25 điểm ngày 27/1 lên 80,4%, so với 74,1% hôm trước và 60,1% một tháng trước.",
          "Phố Wall đổ dốc trong phiên 10/12 (giờ Mỹ): Dow Jones có lúc mất 1.258,65 điểm (2,48%) xuống 49.476,50, S&P 500 giảm 2,14%, Nasdaq giảm 2,09%. Ngoài chuyện lãi suất, nỗi lo về đầu tư hạ tầng AI bùng lên sau khi Nscale dừng xây một trung tâm dữ liệu ở bang West Virginia liên quan đến Anthropic vì vướng vốn; Caterpillar mất hơn 6%, CoreWeave giảm 3%, Nebius giảm 7%.",
          "Crypto đi theo. Theo CoinMarketCap, BTC giảm 6,39% xuống khoảng 47.546 USD, vốn hóa rơi dưới 1.000 tỷ USD; tổng vốn hóa thị trường giảm 4,26% còn 1.730 tỷ USD. ETH giảm 1,93% xuống khoảng 1.472 USD, BNB giảm 3,01% xuống khoảng 445 USD, XRP giảm 1,02% xuống khoảng 0,798 USD, TRX giảm 0,49%. Khoảng 491 triệu USD vị thế phái sinh đã bị xóa sổ trong một ngày, trong đó khoảng 323 triệu USD là lệnh mua (long). Trước quyết định của Fed, BTC từng thử vượt 51.000 USD.",
          "Giới phân tích chia rẽ. Bitfinex cho rằng nhịp hồi vừa rồi có thể chủ yếu do phe bán khống đóng lệnh, chưa có dòng mua giao ngay đủ mạnh. Theo Glassnode, chu kỳ giảm hiện đã kéo dài 431 ngày, lâu hơn thời gian chạm đáy của ba lần trước, dù mức giảm từ đỉnh (61%) nhẹ hơn. Matt Mena của 21Shares cảnh báo BTC có thể lùi về 38.800 USD nếu lạm phát dai dẳng; ngược lại, K33 nghiêng về khả năng đáy chu kỳ đã qua nhưng dự báo giá sẽ đi ngang, biến động mạnh. Chỉ số sợ hãi và tham lam của CoinMarketCap ở mức 4, \"sợ hãi tột độ\"."
        ]
      }
    ],
    "tags": ["Bitcoin", "CPI", "Fed"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (10/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1177631" }
  },
  {
    "slug": "dtcc-dua-tai-san-token-hoa-len-stellar-nua-dau-2027",
    "image": "/thumbs/dtcc-dua-tai-san-token-hoa-len-stellar-nua-dau-2027.jpg",
    "locale": "vi",
    "date": "2026-12-11",
    "kind": "news",
    "title": "DTCC chuẩn bị token hóa tài sản trên Stellar từ nửa đầu 2027…Bu11runner: XLM có thể dẫn đầu nhịp hồi",
    "excerpt": "Nhà bình luận Bu11runner cho rằng kế hoạch token hóa của DTCC trên Stellar có thể giúp XLM dẫn đầu đợt phục hồi tới. Giai đoạn đầu dự kiến bắt đầu nửa đầu 2027.",
    "summary": ["Tháng 5/2026, DTCC và Stellar Development Foundation công bố hợp tác token hóa tài sản do DTC lưu ký trên Stellar; giai đoạn đầu dự kiến nửa đầu 2027.", "Theo nhà bình luận Bu11runner, tài sản đưa lên gồm trái phiếu kho bạc Mỹ, ETF và cổ phiếu thuộc chỉ số Russell 1000.", "Stellar không phải mạng duy nhất: lộ trình token hóa của DTCC còn có Canton, Solana và hạ tầng Besu riêng."],
    "body": [
      {
        "p": [
          "Stellar (XLM) vừa được một trong những tổ chức nặng ký nhất của hạ tầng tài chính Mỹ đưa vào lộ trình token hóa, và có người cho rằng đó là lý do XLM có thể dẫn đầu nhịp hồi tới.",
          "Ngày 8/12, nhà bình luận crypto Bu11runner (@thebu11runner) viết trên X rằng tài chính truyền thống \"không chỉ nhìn vào đường ray crypto nữa, mà đang xây trên đó\". Theo anh, DTCC, xương sống của hệ thống thanh toán bù trừ thị trường Mỹ, dự định đưa trái phiếu kho bạc Mỹ, ETF và cổ phiếu Russell 1000 dạng token lên Stellar trong nửa đầu 2027.",
          "Là đơn vị lo phần bù trừ, thanh toán và lưu ký cho thị trường Mỹ, DTCC đã công bố hợp tác với Stellar Development Foundation từ tháng 5/2026 nhằm token hóa tài sản do Depository Trust Company (DTC) lưu ký. Giai đoạn đầu dự kiến khởi động trong nửa đầu 2027. Điều này có thể mở cho Stellar một kết nối với hạ tầng tài chính truyền thống, thay vì chỉ dừng ở giao dịch và thanh toán crypto.",
          "Stellar vốn được xây quanh thanh toán, phát hành tài sản và dịch vụ tài chính, với các tính năng tuân thủ dành cho tổ chức chịu quản lý. Mạng này đã có mặt ở các tích hợp với Franklin Templeton, MoneyGram và Circle. Tuy vậy, Stellar không phải lựa chọn duy nhất của DTCC: lộ trình token hóa của tổ chức này còn có Canton, Solana cùng hạ tầng Besu riêng.",
          "Bu11runner tin những diễn biến này có thể đặt XLM vào vị trí dẫn đầu đợt phục hồi tới của thị trường. Đây là nhận định cá nhân, dựa trên xu hướng token hóa tài sản thực và việc tổ chức tài chính ngày càng dùng blockchain. Tuy nhiên, việc mạng được dùng nhiều hơn không tự động kéo giá XLM tăng tương ứng, và lịch trình của DTCC vẫn phụ thuộc vào yếu tố pháp lý, vận hành."
        ]
      }
    ],
    "tags": ["Stellar", "DTCC", "Token hóa"],
    "coins": ["XLM"],
    "author": "market",
    "source": { "name": "Times Tabloid (10/12/2026)", "url": "https://timestabloid.com/pundit-says-xlm-will-lead-the-recovery-in-2027-heres-why/" }
  },
  {
    "slug": "kien-truc-su-aws-ung-ho-manh-xrp-ledger-tu-goc-nhin-nha-phat-trien",
    "image": "/thumbs/kien-truc-su-aws-ung-ho-manh-xrp-ledger-tu-goc-nhin-nha-phat-trien.jpg",
    "locale": "vi",
    "date": "2026-12-11",
    "kind": "news",
    "title": "Trưởng kiến trúc giải pháp AWS tự nhận rất ủng hộ XRP Ledger từ góc nhìn nhà phát triển…nhắc tới tài chính do AI agent vận hành",
    "excerpt": "Greg Pierce, trưởng bộ phận kiến trúc giải pháp của Amazon Web Services, đánh giá cao các tính năng có sẵn và lịch sử vận hành của XRP Ledger trong podcast của XRPL Commons.",
    "summary": ["Greg Pierce (AWS) nói ông là người ủng hộ mạnh XRP Ledger, nhất là từ góc nhìn nhà phát triển, vì mạng có sẵn nhiều tính năng.", "Theo ông, lịch sử vận hành dài giúp doanh nghiệp tự tin hơn khi cân nhắc XRPL làm đối tác công nghệ.", "Cuộc trò chuyện xoay quanh \"agentic finance\": doanh nghiệp muốn dùng AI agent cung cấp dịch vụ tài chính trên cả blockchain công khai lẫn riêng tư."],
    "body": [
      {
        "p": [
          "Một lãnh đạo mảng kiến trúc giải pháp của Amazon Web Services (AWS) vừa dành lời khen cho XRP Ledger.",
          "Greg Pierce, trưởng bộ phận kiến trúc giải pháp của AWS, là khách mời của XRPL Insights Podcast do XRPL Commons thực hiện, trò chuyện với Odelia Torteman, trưởng mảng tài sản số của XRPL Commons, bên lề AI and FinTech XRPL Hackathon ở New York. Nhà thiết kế game Chad Steingraber (@ChadSteingraber) chia sẻ tập podcast trên X ngày 8/12 với dòng chú thích về \"tiền của robot\".",
          "Pierce cho biết AWS thấy ngày càng nhiều ngân hàng, tổ chức tài chính và công ty blockchain muốn kết hợp công nghệ của nhau: bên tài chính tìm ứng dụng blockchain, bên blockchain muốn mở rộng sang khách doanh nghiệp. Ông nối điều này với khái niệm agentic finance, tức doanh nghiệp dùng AI agent để cung cấp dịch vụ tài chính trên cả blockchain công khai lẫn riêng tư; nền tảng Amazon Bedrock cho phép nhà phát triển chọn mô hình AI phù hợp.",
          "Một trong những phần đáng chú ý nhất là đánh giá của ông về XRPL. Pierce tự nhận là người ủng hộ mạnh mạng này, nhất là từ góc nhìn nhà phát triển, vì XRPL có sẵn nhiều tính năng, giúp giảm phần hạ tầng phải tự dựng khi làm ứng dụng tài chính. Ông cũng nhấn mạnh lịch sử vận hành: tổ chức tài chính cần công nghệ có thể kiểm chứng và tin cậy trong thời gian dài, và quá trình hoạt động lâu năm của XRPL giúp doanh nghiệp yên tâm hơn khi cân nhắc nó làm đối tác công nghệ.",
          "Hai bên còn bàn về môi trường có cấp phép (permissioned), có thể giúp tổ chức chịu quản lý chuyển từ blockchain riêng sang mạng công khai mà vẫn kiểm soát được hoạt động, và về vai trò của xác minh danh tính khi AI agent bắt đầu tự thực hiện giao dịch."
        ]
      }
    ],
    "tags": ["AWS", "XRPL", "AI"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (10/12/2026)", "url": "https://timestabloid.com/the-xrp-ledger-and-amazon-heres-what-just-happened/" }
  },
  {
    "slug": "remixpoint-mua-them-toi-da-500-trieu-yen-bitcoin",
    "image": "/thumbs/remixpoint-mua-them-toi-da-500-trieu-yen-bitcoin.jpg",
    "locale": "vi",
    "date": "2026-12-10",
    "kind": "news",
    "title": "Remixpoint của Nhật mua thêm Bitcoin tới 500 triệu yen…3 ngày sau thương vụ 1 tỷ yen",
    "excerpt": "Công ty niêm yết Nhật Bản Remixpoint thông qua kế hoạch mua thêm Bitcoin tối đa 500 triệu yen, chỉ ba ngày sau khi công bố đã chi 1 tỷ yen mua 127,5 BTC.",
    "summary": ["HĐQT Remixpoint ngày 10/12 duyệt mua thêm Bitcoin tối đa 500 triệu yen (khoảng 3,1 triệu USD); nếu dùng hết, tổng vốn hai đợt là 1,5 tỷ yen.", "Đợt công bố ngày 7/12: 1 tỷ yen cho 127,5 BTC, giá bình quân 7.842.925 yen/BTC.", "Công ty đang giữ khoảng 1.641 BTC, trong đó 1.200 BTC cho vay lấy phí, không thể đòi lại trong 180 ngày, đến hết 29/5/2027."],
    "body": [
      {
        "p": [
          "Một doanh nghiệp niêm yết Nhật Bản tiếp tục gom Bitcoin, lần thứ hai chỉ trong vài ngày.",
          "Remixpoint, công ty niêm yết tại Nhật, cho biết HĐQT ngày 10/12 đã thông qua kế hoạch mua thêm Bitcoin giao ngay, tối đa 500 triệu yen (khoảng 3,1 triệu USD). Quyết định đến chỉ ba ngày sau khi công ty công bố, vào ngày 7/12, đã chi 1 tỷ yen mua 127,5 BTC với giá bình quân 7.842.925 yen mỗi đồng. Nếu dùng hết hạn mức mới, tổng số tiền rót vào hai đợt sẽ là 1,5 tỷ yen. Thời điểm mua cụ thể sẽ tùy diễn biến giá và thị trường, và nguồn tiền là vốn nhàn rỗi sau khi đã giữ đủ cho vận hành và đầu tư tăng trưởng.",
          "Hai ngày trước đó, ngày 8/12, Remixpoint vừa giải thích với cổ đông về cách quản lý Bitcoin. Nhắc đến việc giá cổ phiếu gần đây đi xuống, công ty cho biết mỗi lần mua thêm sẽ cân nhắc cả sức khỏe tài chính lẫn các cơ hội đầu tư kinh doanh khác, và loại trừ việc phát hành chứng quyền (warrant) để huy động tiền mua BTC.",
          "Tính đến 7/12, Remixpoint giữ khoảng 1.641 BTC. Phần lớn (1.200 BTC, khoảng 73%) đang cho vay lấy phí và bị khóa 180 ngày đến 29/5/2027; công ty định gia hạn hợp đồng khi đáo hạn. Khoảng 441 BTC còn lại là phần có thể bán để rót vốn vào kinh doanh nếu cần.",
          "Công ty định giá tài sản số theo giá thị trường mỗi quý và ghi nhận lãi lỗ vào kết quả hợp nhất, nghĩa là kể cả không bán, giá BTC cuối quý vẫn tác động thẳng vào lợi nhuận. Remixpoint sẽ công bố chi tiết đợt mua mới khi hoàn tất. Lúc 15:16 ngày 10/12 (giờ Hàn Quốc), Bitcoin giao dịch quanh 48.705 USD, tăng 2,52% trong 24 giờ, theo TradingView."
        ]
      }
    ],
    "tags": ["Doanh nghiệp", "Nhật Bản", "Bitcoin"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (10/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1177399" }
  },
  {
    "slug": "khoang-68000-co-dong-sbi-nhan-xrp-qua-chuong-trinh-uu-dai",
    "image": "/thumbs/khoang-68000-co-dong-sbi-nhan-xrp-qua-chuong-trinh-uu-dai.jpg",
    "locale": "vi",
    "date": "2026-12-10",
    "kind": "news",
    "title": "Khoảng 68.000 cổ đông SBI ở Nhật nhận XRP qua chương trình ưu đãi…hơn 70% người đủ điều kiện tham gia",
    "excerpt": "SBI Global Asset Management cho biết khoảng 68.000 cổ đông cá nhân đã nhận phần thưởng XRP, chiếm hơn 70% người đủ điều kiện. Cổ đông phải mở tài khoản SBI VC Trade để nhận.",
    "summary": ["Khoảng 68.000 cổ đông cá nhân của SBI Global Asset Management nhận XRP trong chương trình ưu đãi cổ đông năm nay, hơn 70% số người đủ điều kiện.", "Việc phân phối hoàn tất chậm nhất ngày 16/11 và kết quả được công bố ngày 8/12; người nhận phải mở và xác minh tài khoản trên sàn SBI VC Trade.", "Mức thưởng từ 2.500 đến 12.000 yen tiền XRP tùy số cổ phiếu và thời gian nắm giữ; SBI đã dùng XRP làm quà cổ đông nhiều năm nay."],
    "body": [
      {
        "p": [
          "Ở Nhật, hàng chục nghìn cổ đông của một công ty niêm yết đã nhận XRP thật như một phần quà ưu đãi cổ đông.",
          "SBI Global Asset Management, công ty quản lý tài sản thuộc tập đoàn SBI, cho biết khoảng 68.000 cổ đông cá nhân đã nhận phần thưởng XRP trong chương trình ưu đãi cổ đông năm nay, chiếm hơn 70% số người đủ điều kiện. Chương trình áp dụng cho cổ đông chốt danh sách ngày 31/3/2026; việc phân phối hoàn tất chậm nhất ngày 16/11, và kết quả được công bố ngày 8/12.",
          "XRP không tự rơi vào tài khoản chứng khoán. Muốn nhận, cổ đông phải mở tài khoản trên SBI VC Trade, sàn crypto do một công ty con khác của SBI vận hành, và hoàn tất xác minh danh tính. Mức thưởng dao động từ 2.500 yen (100–499 cổ phiếu) đến 12.000 yen (từ 500 cổ phiếu, giữ trên một năm); riêng đợt kỷ niệm 25 năm, cổ đông dài hạn từ 1.000 cổ phiếu nhận tối đa 15.000 yen. Lượng XRP tính theo giá 17:00 ngày 31/3/2026. Gói ưu đãi còn có chứng chỉ quỹ Hifumi Crossover Pro và thực phẩm chức năng của một công ty khác trong tập đoàn.",
          "Nhà đầu tư Pumpius đăng trên X gọi đây là bước tiến lớn cho việc phổ cập XRP tại Nhật, nhấn mạnh việc cổ đông nhận \"XRP thật\". Tuy vậy, đây không phải lần đầu: SBI đã đưa XRP vào quà cổ đông nhiều năm, theo truyền thống kabunushi yutai của Nhật, nơi công ty niêm yết tặng ưu đãi cho người nắm giữ cổ phiếu."
        ]
      }
    ],
    "tags": ["SBI", "Nhật Bản", "XRP"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (10/12/2026)", "url": "https://timestabloid.com/japan-just-took-xrp-adoption-to-an-entirely-new-level-find-out-what-just-happened/" }
  },
  {
    "slug": "lummis-de-xuat-hold-act-bao-ve-nha-dau-tu-etf-khi-bitcoin-hard-fork",
    "image": "/thumbs/lummis-de-xuat-hold-act-bao-ve-nha-dau-tu-etf-khi-bitcoin-hard-fork.jpg",
    "locale": "vi",
    "date": "2026-12-10",
    "kind": "news",
    "title": "Thượng nghị sĩ Lummis đề xuất \"HOLD Act\"…ETF Bitcoin không được tự ý bỏ coin mới nếu mạng hard fork",
    "excerpt": "Dự luật mới của Thượng nghị sĩ Cynthia Lummis buộc quỹ ETF crypto giao ngay công bố trước chuỗi nào được coi là chuẩn khi mạng tách đôi, và giữ coin sinh ra từ hard fork ít nhất 180 ngày.",
    "summary": ["Ngày 9/12 (giờ Mỹ), Thượng nghị sĩ Cynthia Lummis đề xuất Hard Fork Oversight and Limited Disposition Act (HOLD Act).", "Đơn vị quản lý ETF phải công bố trước tiêu chí chọn chuỗi chuẩn, giữ tài sản mới từ hard fork 180 ngày và không được bán khi chưa có SEC chấp thuận.", "Lummis nêu khả năng Bitcoin tách mạng trong quá trình chuyển sang mật mã kháng lượng tử làm lý do đưa ra dự luật."],
    "body": [
      {
        "p": [
          "Nếu Bitcoin tách đôi vì cuộc chuyển đổi sang mật mã kháng lượng tử, ai quyết định nhà đầu tư ETF được gì? Một dự luật mới ở Thượng viện Mỹ muốn trả lời trước câu hỏi đó.",
          "Ngày 9/12 (giờ Mỹ), Thượng nghị sĩ Cộng hòa Cynthia Lummis đề xuất Hard Fork Oversight and Limited Disposition Act, gọi tắt là HOLD Act. Dự luật sửa Luật Chứng khoán 1933 để đặt chuẩn xử lý hard fork cho các sản phẩm giao dịch trên sàn (ETP) nắm giữ trực tiếp tài sản số. Hard fork là nâng cấp làm thay đổi luật chơi của blockchain theo cách không tương thích với phiên bản cũ; nếu cộng đồng không thống nhất, mạng có thể tách thành hai chuỗi chung lịch sử giao dịch với hai đồng coin riêng, như Bitcoin Cash (BCH) tách khỏi Bitcoin năm 2017.",
          "Theo dự luật, đơn vị quản lý ETF phải đặt sẵn tiêu chí khách quan, đo đếm được để chọn chuỗi nào làm chuẩn khi mạng tách, và ghi rõ trong bản đăng ký chứng khoán lẫn báo cáo thường niên. Coin và quyền lợi mới từ hard fork phải được giữ 180 ngày kể từ khi tách; muốn bán hay từ bỏ trong thời gian này, quỹ cần SEC chấp thuận rõ ràng. Nếu vốn hóa của coin mới duy trì từ 10% vốn hóa chuỗi chuẩn trở lên trong 30 phiên liên tiếp, vụ tách được xếp vào loại \"hard fork quan trọng\" (Significant Fork), và khi đó quỹ vẫn cần SEC chấp thuận mới được bán, kể cả sau 180 ngày hay khi tỷ lệ vốn hóa đã tụt dưới 10%.",
          "Mũi nhọn được cho là nhắm vào cách các nhà quản lý lớn như BlackRock đang vận hành. Theo hồ sơ công bố của iShares Bitcoin Trust (IBIT), khi xảy ra hard fork, đơn vị quản lý có quyền chọn mạng nào được coi là Bitcoin và từ bỏ quyền với tài sản trên mạng còn lại, nghĩa là nhà đầu tư ETF có thể mất phần lợi ích từ coin mới.",
          "Lummis nói thẳng bối cảnh: trong lúc các nhà phát triển xây dựng hệ thống bảo mật kháng lượng tử, khả năng mạng bị chia tách cần được tính đến nghiêm túc, và quyết định kinh doanh của một tổ chức lớn không nên định hướng cả thị trường. Cộng đồng Bitcoin hiện vẫn tranh luận về việc thay hệ mật mã dễ bị máy tính lượng tử tấn công, và có nên đóng băng các ví lâu năm không di chuyển hay không. Nếu được thông qua, các điều khoản chính có hiệu lực 180 ngày sau khi luật được ban hành và áp dụng cả với các ETF giao ngay một tài sản số đã niêm yết."
        ]
      }
    ],
    "tags": ["Chính sách", "ETF", "Hard fork"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (10/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1177348" }
  },
  {
    "slug": "google-quantum-ai-can-13-may-luong-tu-de-pha-khoa-bitcoin-trong-21-giay",
    "image": "/thumbs/google-quantum-ai-can-13-may-luong-tu-de-pha-khoa-bitcoin-trong-21-giay.jpg",
    "locale": "vi",
    "date": "2026-12-10",
    "kind": "news",
    "title": "Google Quantum AI: phá một khóa riêng Bitcoin trong 21 giây cần tới 13 máy lượng tử nối mạng…loại máy chưa tồn tại",
    "excerpt": "Nghiên cứu lý thuyết của Google Quantum AI và Viện Công nghệ Hoàng gia Thụy Điển (KTH) ước tính phần cứng cần để phá chữ ký secp256k1 của Bitcoin. Sau công bố, BTC hồi khoảng 6%, cổ phiếu Coinbase và Strategy tăng gần 9%.",
    "summary": ["Theo nghiên cứu công bố ngày 9/12 (giờ Mỹ), cần tối đa 13 máy lượng tử siêu dẫn nối qua mạng lượng tử, hoặc 37 máy nối qua mạng thông thường, để phá một khóa riêng Bitcoin trong khoảng 21 giây.", "Đây là ước tính lý thuyết với thiết bị và công nghệ mạng chưa có; Bitcoin Security Consortium nói an ninh Bitcoin hiện \"không có gì thay đổi\".", "Sau công bố, Bitcoin hồi khoảng 6%; Coinbase và Strategy đóng cửa tăng gần 9%, Strive và Robinhood tăng hơn 7%."],
    "body": [
      {
        "p": [
          "Muốn phá khóa Bitcoin bằng máy tính lượng tử thì cần bao nhiêu máy? Nhóm nghiên cứu của Google Quantum AI và KTH vừa đưa ra con số: tối đa 13.",
          "Theo báo cáo công bố ngày 9/12 (giờ Mỹ) của Google Quantum AI và Viện Công nghệ Hoàng gia Thụy Điển (KTH), để giải một khóa riêng Bitcoin trong khoảng 21 giây cần tối đa 13 máy lượng tử siêu dẫn tốc độ cao chạy đồng thời và nối với nhau qua mạng lượng tử; nếu nối bằng mạng truyền thông thông thường thì cần tối đa 37 máy. Nhóm tác giả tính toán cho secp256k1, hệ mật mã đường cong elliptic dùng cho chữ ký điện tử của Bitcoin và nhiều tài sản số lớn. Cả loại máy lẫn công nghệ mạng được giả định đều chưa tồn tại.",
          "Nói cách khác, không có khóa nào bị phá thật. Bitcoin Security Consortium (BSC) nhấn mạnh trên X rằng bài báo chỉ ước tính tài nguyên cần thiết về mặt lý thuyết, không có thiết bị hay kết quả thí nghiệm mới, và \"an ninh của Bitcoin hiện không có gì thay đổi\". Về lâu dài, nhóm này đề xuất chữ ký kháng lượng tử dựa trên hàm băm (hash-based), loại không bị ảnh hưởng bởi kiểu tấn công nêu trong nghiên cứu. CEO Strive Matt Cole cũng cho rằng tấn công lý thuyết này đòi hỏi phần cứng vượt xa những gì đã được chứng minh, và cho biết bản thiết kế ban đầu cho công nghệ kháng lượng tử của Bitcoin đã được công bố, các nhà phát triển dự kiến có dự thảo đề xuất cải tiến trước cuối tháng 1 năm sau.",
          "Thị trường đón tin theo hướng tích cực. Bitcoin hồi khoảng 6% sau công bố. Trên sàn New York, Coinbase (COIN) và Strategy (MSTR) cùng đóng cửa tăng gần 9%, Strive (ASST) và Robinhood (HOOD) tăng hơn 7%. Trên StockTwits, tâm lý nhà đầu tư nhỏ lẻ với Bitcoin chuyển từ \"giảm\" sang \"trung lập\" trong 24 giờ.",
          "Bối cảnh là tuần trước NSA cùng hai cơ quan liên bang khác cảnh báo việc thu thập dữ liệu trước để chờ giải mã bằng máy lượng tử tương lai đã diễn ra, và hối thúc doanh nghiệp chuyển sang mật mã kháng lượng tử (PQC). Tuy vậy, nhà phân tích Michaël van de Poppe cho rằng chính đợt giảm giá đã khuếch đại nỗi sợ lượng tử, và mối liên hệ trực tiếp giữa đà giảm của Bitcoin với các tin về lượng tử có lẽ không lớn."
        ]
      }
    ],
    "tags": ["Lượng tử", "Google", "Bitcoin"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (10/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1177273" }
  },
  {
    "slug": "fed-tang-lai-suat-len-4-25-bitcoin-mat-lai-moc-50000-usd",
    "image": "/thumbs/fed-tang-lai-suat-len-4-25-bitcoin-mat-lai-moc-50000-usd.jpg",
    "locale": "vi",
    "date": "2026-12-10",
    "kind": "news",
    "title": "Fed tăng lãi suất lên 4,00–4,25%, báo hiệu thêm 2 lần tăng năm sau…Bitcoin lại rơi khỏi 50.000 USD",
    "excerpt": "Fed nâng lãi suất 0,25 điểm và báo hiệu có thể tăng thêm hai lần trong năm tới. Bitcoin chạm 50.000 USD rồi trượt về quanh 48.900 USD khi hợp đồng tương lai chỉ số Mỹ giảm mạnh.",
    "summary": ["Fed nâng lãi suất cơ bản 0,25 điểm lên 4,00–4,25% và báo hiệu có thể tăng thêm hai lần năm 2027; Chủ tịch Kevin Warsh nói chính sách thắt chặt sẽ làm giảm khẩu vị rủi ro.", "Lúc 11:58 sáng 10/12 giờ Hàn Quốc, BTC ở khoảng 48.912 USD, vẫn tăng 4,1% trong 24 giờ, sau khi rơi khỏi mốc 50.000 USD.", "Thị trường chờ CPI tháng 11 của Mỹ công bố ngày 10/12, dự báo tăng 3,7% so với cùng kỳ."],
    "body": [
      {
        "p": [
          "Fed tiếp tục nâng lãi suất, và tín hiệu thắt chặt thêm trong năm sau đang đè nặng lên tâm lý với tài sản rủi ro.",
          "Một ngày trước đó (9/12), Fed nâng lãi suất cơ bản thêm 0,25 điểm, đưa vùng lãi suất lên 4,00–4,25%, và để ngỏ khả năng tăng thêm hai lần trong năm tới. Chủ tịch Kevin Warsh nói chính sách tiền tệ thắt chặt sẽ làm giảm mức sẵn sàng chấp nhận rủi ro của nhà đầu tư.",
          "Bitcoin có lúc lấy lại 50.000 USD trong sáng 10/12 (giờ Hàn Quốc), nhưng không giữ được. Theo TradingView, lúc 11:58 giờ Hàn Quốc, BTC giao dịch quanh 48.912 USD, vẫn cao hơn 4,1% so với 24 giờ trước. Cùng thời điểm, ETH tăng 4,80% lên khoảng 1.491 USD, XRP tăng 2,40% lên khoảng 0,807 USD. Lực kéo xuống đến từ chứng khoán: hợp đồng tương lai Nasdaq 100 giảm 1,68%, S&P 500 giảm khoảng 1,03%, Dow giảm khoảng 0,91%; trong giao dịch ngoài giờ, AMD mất 3,57%, Micron mất 2,97%.",
          "Đòn bẩy trên thị trường phái sinh vẫn cao. Theo CoinGlass, khoảng 620 triệu USD vị thế bị thanh lý trong 24 giờ tính đến sáng 10/12, phe bán khống chịu thiệt nặng khi giá bật lên; hợp đồng mở Bitcoin tăng 2,19%. Theo CryptoQuant, chỉ báo NUPL (lãi/lỗ chưa thực hiện ròng) của Bitcoin đã xuống vùng âm lần đầu kể từ 2023, nhưng đường trung bình động hàm mũ 100 ngày của chỉ báo này, vốn từng rơi xuống dưới 0 khi các đáy thị trường giá xuống trước đây hình thành, hiện vẫn chưa xuống dưới 0.",
          "Mốc tiếp theo là số liệu lạm phát CPI tháng 11 của Mỹ, công bố ngày 10/12; Phố Wall dự báo tăng 3,7% so với cùng kỳ. Nếu lạm phát cao hơn dự báo, lo ngại thắt chặt thêm có thể kéo Bitcoin giảm sâu hơn."
        ]
      }
    ],
    "tags": ["Fed", "Lãi suất", "Bitcoin"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (10/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1177319" }
  },
  {
    "slug": "47-co-phieu-token-hoa-apple-nvidia-tesla-len-xrp-ledger-qua-sodax",
    "image": "/thumbs/47-co-phieu-token-hoa-apple-nvidia-tesla-len-xrp-ledger-qua-sodax.jpg",
    "locale": "vi",
    "date": "2026-12-10",
    "kind": "news",
    "title": "47 cổ phiếu token hóa, gồm Apple, NVIDIA, Tesla, lên XRP Ledger qua SODAX…validator: \"Giờ chúng ta đã có cổ phiếu token hóa trên XRP\"",
    "excerpt": "SODAX đưa 47 token cổ phiếu và quỹ, bản bắc cầu từ chứng khoán do Robinhood phát hành, vào giao dịch hoán đổi trên XRP Ledger. Một validator XRPL xem đây là dấu hiệu mạng làm được nhiều hơn thanh toán.",
    "summary": ["SODAX mở hoán đổi 47 token cổ phiếu và quỹ trên XRP Ledger qua API, trong đó có AAPL, NVDA, TSLA, SPY, GLD.", "Token được đúc trên XRPL tương ứng với token gốc bị khóa trên Robinhood Chain; SODAX nói token do chính SODAX phát hành, không phải Robinhood.", "Lúc ra mắt chưa có sổ lệnh hay pool AMM trên sàn gốc của XRPL; cổ phiếu Robinhood token hóa trước đó đã có trên Hedera, Stellar và Sonic."],
    "body": [
      {
        "p": [
          "XRP Ledger vừa có thêm một lớp tài sản mới: cổ phiếu Mỹ dạng token.",
          "Qua API của SODAX, người dùng giờ có thể hoán đổi (swap) 47 token trên XRP Ledger, từ AAPL (Apple), NVDA (NVIDIA), TSLA (Tesla) đến hai quỹ SPY và GLD. Cơ chế là bắc cầu: chứng khoán dạng token do Robinhood phát hành được khóa trên Robinhood Chain, và một token tương ứng được đúc ra trên XRPL. Người phát hành bản trên XRPL là SODAX, chứ không phải Robinhood hay công ty có cổ phiếu gốc, nền tảng này lưu ý.",
          "Vet (@Vet_X0), một validator trên XRP Ledger, đã lên tiếng về thông báo này. \"Giờ chúng ta đã có cổ phiếu token hóa trên XRP\", anh viết, đồng thời kêu gọi nhà phát triển đọc tài liệu, tích hợp API để người dùng XRP tiếp cận các thị trường này 24/7. Theo Vet, phí ổn định, dễ đoán và tốc độ quyết toán nhanh là lý do XRPL hợp với loại tài sản này. Khi một người hỏi có thể giữ token trong ví riêng không, Vet trả lời là có; token tồn tại trên XRPL dưới dạng IOU (giấy nhận nợ).",
          "Dù vậy, hạ tầng giao dịch còn mỏng. Lúc ra mắt, cả 47 token đều chưa có sổ lệnh hay pool AMM trên sàn phi tập trung gốc của XRPL; việc hoán đổi chỉ chạy qua API của SODAX bên trong các ứng dụng đã tích hợp. SODAX cũng cho phép truy cập các token này trên 27 mạng blockchain.",
          "Cộng đồng cũng lên tiếng. Wietse Wind (@WietseWind), nhà sáng lập ví Xaman, đề nghị làm rõ các địa chỉ để có thể tích hợp API mà tránh được kẻ lừa đảo; Panos Mekras bày tỏ mong có thêm những thông báo kiểu này. Với XRPL, đây là phép thử khả năng mang tài sản thực ở quy mô lớn, trong cuộc đua với các mạng đã có cổ phiếu Robinhood token hóa từ trước như Hedera (HBAR), Stellar (XLM) và Sonic."
        ]
      }
    ],
    "tags": ["Token hóa", "XRPL", "Cổ phiếu"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (9/12/2026)", "url": "https://timestabloid.com/latest-xrp-news-from-apple-nvidia-and-tesla-things-tokenized-on-xrp/" }
  },
  {
    "slug": "cfo-coinbase-hon-nua-tai-san-luu-ky-da-khang-luong-tu",
    "image": "/thumbs/cfo-coinbase-hon-nua-tai-san-luu-ky-da-khang-luong-tu.jpg",
    "locale": "vi",
    "date": "2026-12-10",
    "kind": "news",
    "title": "CFO Coinbase: Hơn nửa tài sản lưu ký đã kháng lượng tử…cổ phiếu COIN bật 8,8%",
    "excerpt": "Giám đốc tài chính Coinbase Alesia Haas cho rằng nỗi lo máy tính lượng tử đang bị thổi phồng: công nghệ chống lượng tử đã có, phần còn lại chỉ là triển khai.",
    "summary": ["Alesia Haas, CFO Coinbase, nói tại một hội nghị nhà đầu tư của Nasdaq rằng mật mã kháng lượng tử đã được biết đến, \"giờ chỉ còn là chuyện thực thi\".", "Bà cho biết hơn một nửa tài sản số Coinbase lưu ký đã kháng được tấn công lượng tử, nhưng không công bố chi tiết kỹ thuật.", "Theo Haas, cú sập vừa qua đến từ tâm lý sợ hãi và thanh lý dây chuyền hơn là từ mối đe dọa thật; cổ phiếu Coinbase tăng 8,8% trong ngày."],
    "body": [
      {
        "p": [
          "Coinbase lên tiếng: nỗi sợ lượng tử đang lớn hơn mức cần thiết.",
          "Theo MarketWatch ngày 9/12 (giờ Mỹ), Giám đốc tài chính (CFO) Alesia Haas phát biểu tại một hội nghị nhà đầu tư của Nasdaq rằng các kỹ thuật mã hóa và bảo mật kháng lượng tử \"đã được biết đến\", và \"giờ chỉ còn là chuyện thực thi\". Trong ngày phát biểu của bà được đưa tin, cổ phiếu Coinbase tăng 8,8%.",
          "Với Haas, rủi ro này đáng coi trọng hơn trước nhưng không phải điều mới; Coinbase vốn đã ghi máy tính lượng tử vào danh mục rủi ro từ trước khi lên sàn Nasdaq tháng 4/2021. Bà thừa nhận mốc nguy hiểm đã gần hơn so với ước tính của năm ngoái, kể cả của tháng trước. Nhưng theo bà, khoảng cách vẫn tính bằng tháng hoặc năm, còn triển khai biện pháp phòng thủ chỉ mất vài tuần đến vài tháng.",
          "Điểm đáng chú ý nhất: theo Haas, hơn một nửa tài sản số Coinbase đang lưu ký đã có khả năng kháng tấn công lượng tử. Phần lớn tài sản Coinbase lưu ký là Bitcoin. Bà không nói rõ dùng công nghệ nào hay tiêu chí để xem là \"kháng lượng tử\".",
          "Về cú sập đầu tháng, sau khi NSA và một số công ty công nghệ lớn cảnh báo rủi ro với hệ mật mã, Bitcoin mất hơn 23% trong hai ngày, còn cổ phiếu Coinbase giảm 15,5%. Haas cho rằng nguyên nhân chính là tâm lý sợ hãi của nhà đầu tư và làn sóng thanh lý dây chuyền khi tài sản thế chấp mất giá, và cú giảm bị kích hoạt bởi tiêu đề báo chí nhiều hơn là bởi mối đe dọa thật. Với Coinbase, biến động lớn cũng có mặt lợi: bà nói biến động tăng kéo theo khối lượng giao dịch tăng, và gần đây khối lượng thực tế đã tăng."
        ]
      }
    ],
    "tags": ["Coinbase", "Lượng tử", "Bitcoin"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (10/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1177224" }
  },
  {
    "slug": "bitcoin-tang-gan-9-phan-tram-lay-lai-moc-50000-usd-truoc-quyet-dinh-lai-suat",
    "image": "/thumbs/bitcoin-tang-gan-9-phan-tram-lay-lai-moc-50000-usd-truoc-quyet-dinh-lai-suat.jpg",
    "locale": "vi",
    "date": "2026-12-10",
    "kind": "news",
    "title": "Bitcoin bật gần 9%, lấy lại mốc 50.000 USD ngay trước quyết định lãi suất của Fed…hơn 290 triệu USD lệnh bán khống bị thanh lý",
    "excerpt": "Bitcoin tăng 8,93% lên khoảng 50.781 USD ngày 9/12 (giờ Mỹ), nhờ làn sóng thanh lý vị thế bán khống và dòng tiền quay lại ETF. Giới phân tích vẫn chưa coi đây là đảo chiều xu hướng.",
    "summary": ["Bitcoin tăng 8,93% trong 24 giờ lên khoảng 50.781 USD; tổng vốn hóa crypto lên 1.810 tỷ USD.", "Thanh lý phái sinh 24 giờ khoảng 522 triệu USD, trong đó vị thế bán khống chiếm khoảng 290 triệu USD; ETF Bitcoin hút ròng 632 triệu USD trong ngày 7–8/12.", "Thị trường gần như chắc chắn Fed tăng 0,25 điểm phần trăm; theo giới phân tích, rủi ro lớn hơn nằm ở lộ trình lãi suất năm sau."],
    "body": [
      {
        "p": [
          "Theo dữ liệu CoinMarketCap, ngày 9/12 (giờ Mỹ) BTC tăng 8,93% trong 24 giờ lên khoảng 50.781 USD, trở lại trên mốc 50.000 USD. Tuần trước, nỗi lo máy tính lượng tử phá mật mã từng gây ra làn sóng bán tháo mạnh.",
          "Cả thị trường đi lên theo. Tổng vốn hóa crypto tăng 5,98% lên 1.810 tỷ USD. ETH tăng 7,13% lên khoảng 1.509 USD, BNB tăng 5,37% lên khoảng 462 USD, XRP tăng 3,84% lên khoảng 0,813 USD, TRX tăng 2,10%. Lượng thanh lý phái sinh trong 24 giờ vào khoảng 522 triệu USD, trong đó khoảng 290 triệu USD là vị thế bán khống, tức phe đặt cược giá giảm bị ép đóng lệnh khi giá vọt lên.",
          "Dòng tiền ETF là lực đẩy thứ hai. Theo SoSoValue, các quỹ ETF Bitcoin spot ở Mỹ hút ròng 632 triệu USD trong hai ngày 7–8/12; Glassnode cho biết đây là lần đầu có hai ngày vào ròng liên tiếp kể từ cuối tháng 10. Tuy vậy, riêng quỹ của Fidelity đã nhận khoảng 639 triệu USD, còn các quỹ còn lại cộng lại vẫn bị rút. Một số ý kiến cho rằng đây có thể là giao dịch hoán đổi quỹ cuối năm để tối ưu thuế hơn là nhu cầu mới.",
          "Về lãi suất, công cụ FedWatch của CME cho thấy khả năng Fed nâng lãi suất thêm 0,25 điểm (về vùng 4,00–4,25%) vào khoảng 95%. Gideon Hyams, đồng sáng lập kiêm chủ tịch STS Digital, nhận định việc tăng lãi suất đã nằm trong giá; rủi ro thật nằm ở định hướng lãi suất năm sau và cuộc họp báo của Chủ tịch Fed Kevin Warsh. Theo ông, nỗi sợ lượng tử tuần trước là quá mức. Biến động kỳ vọng trên thị trường quyền chọn đã giảm từ khoảng 140% cuối tuần xuống quanh 70%, và ông cho rằng biến động ngắn hạn sẽ còn dịu thêm nếu không có thay đổi chính sách bất ngờ.",
          "Chưa ai vội gọi đây là đảo chiều. Nhà giao dịch Killa (@KillaXBT) cảnh báo nếu BTC đóng cửa dưới 48.800 USD, giá có thể lùi về vùng 44.000–46.000 USD, dù anh cũng không khuyến khích mở vị thế bán khống quá mạnh. Một phân tích đặt mốc 51.120 USD là ngưỡng then chốt để xác nhận xu hướng. Chỉ số sợ hãi và tham lam của CoinMarketCap vẫn ở mức 5, tức \"sợ hãi tột độ\", dù giá đã bật mạnh."
        ]
      }
    ],
    "tags": ["Bitcoin", "Fed", "ETF"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (9/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1177059" }
  },
  {
    "slug": "gamestop-ban-sach-bitcoin-lo-khoang-20-phan-tram",
    "image": "/thumbs/gamestop-ban-sach-bitcoin-lo-khoang-20-phan-tram.jpg",
    "locale": "vi",
    "date": "2026-12-10",
    "kind": "news",
    "title": "GameStop rút hẳn khỏi Bitcoin…bán 3.858 BTC thấp hơn giá mua khoảng 20%",
    "excerpt": "GameStop cho biết đã rút khỏi khoản đầu tư Bitcoin khoảng 500 triệu USD với mức lỗ đáng kể. Bảng cân đối của công ty không còn BTC nào.",
    "summary": ["Trong quý kết thúc 31/10, GameStop bán 3.858 BTC thu về 328,7 triệu USD, giá bán bình quân thấp hơn giá mua khoảng 20%.", "864 BTC còn lại được dùng để thanh toán hợp đồng covered call (bán quyền chọn mua trên BTC đang nắm giữ); công ty không còn nắm Bitcoin.", "Ionic Digital, Empery Digital, Smarter Web cũng bán BTC trong vài tuần gần đây; 10 công ty dự trữ crypto lớn nhất lỗ chưa thực hiện khoảng 36 tỷ USD."],
    "body": [
      {
        "p": [
          "Thêm một doanh nghiệp từng gom Bitcoin vào bảng cân đối đã quay đầu, và lần này là một cái tên quen thuộc với giới đầu tư nhỏ lẻ.",
          "GameStop, cổ phiếu \"meme\" nổi tiếng, cho biết ngày 8/12 rằng đã rút khỏi khoản đầu tư Bitcoin khoảng 500 triệu USD với mức lỗ đáng kể. Số liệu công ty đưa ra cho thấy trong quý kết thúc 31/10, GameStop đã bán 3.858 BTC lấy 328,7 triệu USD, với giá bình quân thấp hơn giá vốn khoảng 20%. Phần còn lại, 864 BTC, được dùng để tất toán các hợp đồng covered call (bán quyền chọn mua trên tài sản đang nắm), nên bảng cân đối của GameStop giờ không còn Bitcoin.",
          "GameStop không đơn độc. Ionic Digital, Empery Digital và Smarter Web cũng đã bán Bitcoin trong vài tuần gần đây, tổng cộng vài trăm triệu USD. Theo Bloomberg, khi giá giảm kéo dài, các công ty mua BTC làm tài sản dự trữ đang bị dồn vào thế phải bán. Theo Glassnode, tính đến 28/11, 10 công ty dự trữ tài sản số (DAT) lớn nhất đang lỗ chưa thực hiện khoảng 36 tỷ USD.",
          "Áp lực bán từ doanh nghiệp xuất hiện đúng lúc Bitcoin hồi lại. Ngày 9/12 giá có lúc tăng 5,2% lên trên 49.800 USD, sau khi tuần trước rơi dưới 41.000 USD, thấp nhất khoảng 3 năm. Alex Kuptsikevich, chuyên gia phân tích thị trường cấp cao của FxPro, cho rằng nhịp tăng này giống việc phe bán khống dần đóng lệnh hơn là phục hồi thật; theo ông, giá có thể đi ngang quanh vùng đáy nhiều tuần như nửa cuối 2022, hoặc lập đáy mới."
        ]
      }
    ],
    "tags": ["GameStop", "Bitcoin", "Doanh nghiệp"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (9/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1176973" }
  },
  {
    "slug": "anh-cong-bo-lo-trinh-token-hoa-18-cam-ket-fca-ngan-hang-trung-uong-anh",
    "image": "/thumbs/anh-cong-bo-lo-trinh-token-hoa-18-cam-ket-fca-ngan-hang-trung-uong-anh.jpg",
    "locale": "vi",
    "date": "2026-12-10",
    "kind": "news",
    "title": "Anh công bố lộ trình token hóa 18 cam kết…chứng khoán token hóa dự kiến có khung pháp lý cố định vào giữa 2028",
    "excerpt": "Cơ quan Quản lý Tài chính Anh (FCA) và Ngân hàng Trung ương Anh công bố lộ trình chung gồm 18 cam kết, nhằm đưa nước này dẫn đầu thị trường tài chính bán buôn token hóa.",
    "summary": ["FCA và Ngân hàng Trung ương Anh đưa ra lộ trình 18 cam kết, bao trùm phát hành, sử dụng, thanh toán và quyết toán tài sản token hóa.", "Khung pháp lý cố định cho phát hành và quyết toán chứng khoán token hóa dự kiến có vào giữa 2028; kết nối đầy đủ với tiền ngân hàng trung ương cũng nhắm năm 2028.", "Một tài khoản trong cộng đồng XRP gọi đây là tín hiệu cho XRP tại London; đó là nhận định riêng, không phải nội dung chính thức của lộ trình."],
    "body": [
      {
        "p": [
          "Anh vừa đưa ra mốc thời gian cụ thể cho thị trường tài sản token hóa.",
          "Cơ quan Quản lý Tài chính Anh (FCA) và Ngân hàng Trung ương Anh (BoE) đã công bố lộ trình chung gồm 18 cam kết, bao trùm toàn bộ vòng đời giao dịch: phát hành, sử dụng, thanh toán và quyết toán. Mục tiêu là đưa Anh lên hàng đầu thị trường tài chính bán buôn toàn cầu nhờ token hóa. Lộ trình tiếp nối định hướng mà hai cơ quan đưa ra hồi tháng 5/2026 và 123 ý kiến phản hồi được tổng hợp trong Báo cáo phản hồi (Feedback Statement) công bố tháng 9/2026.",
          "Mốc quan trọng nhất là giữa năm 2028: khi đó chứng khoán token hóa dự kiến có khung pháp lý cố định cho khâu phát hành và quyết toán. Cùng năm, BoE dự kiến nối hoàn toàn hoạt động token hóa với tiền ngân hàng trung ương qua Dịch vụ đồng bộ hóa (Synchronisation Service). Doanh nghiệp không phải chờ đến lúc đó: cơ chế thử nghiệm Digital Securities Sandbox vẫn cho phép phát hành, giao dịch và quyết toán chứng khoán số ngay bây giờ.",
          "\"Token hóa có thể giúp việc phát hành, giao dịch và quyết toán chứng khoán, tài sản nhanh hơn và rẻ hơn\", Tổng giám đốc FCA Nikhil Rathi nói. Thống đốc BoE Andrew Bailey thì cho rằng lộ trình cho thấy nhà chức trách sẽ làm việc với ngành để đổi mới có thể mở rộng an toàn, dựa trên quy định chặt chẽ và quyết toán an toàn. Một báo cáo của PwC và Barclays ước tính token hóa có thể đóng góp khoảng 33 tỷ bảng mỗi năm vào GDP Anh vào năm 2035, hai phần ba trong đó nằm ngoài ngành tài chính.",
          "Trong cộng đồng XRP, tài khoản Wave of Innovation (@wave_of_innov) ngày 7/12 gom ba tin liên tiếp: Lloyds vào danh sách đăng ký tài sản mã hóa của FCA, Lloyds ra mắt ví tài sản số, và lộ trình token hóa nói trên, rồi viết: \"London, hãy sẵn sàng. XRP đang đến.\" Đây là kỳ vọng của người hâm mộ XRP, không phải nội dung của lộ trình do FCA và BoE công bố."
        ]
      }
    ],
    "tags": ["Token hóa", "Anh", "FCA"],
    "coins": [],
    "author": "market",
    "source": { "name": "Times Tabloid (9/12/2026)", "url": "https://timestabloid.com/london-get-ready-xrp-is-coming-heres-the-latest/" }
  },
  {
    "slug": "ripple-du-kien-doanh-thu-san-pham-900-trieu-usd-nam-2026",
    "image": "/thumbs/ripple-du-kien-doanh-thu-san-pham-900-trieu-usd-nam-2026.jpg",
    "locale": "vi",
    "date": "2026-12-09",
    "kind": "news",
    "title": "Chủ tịch Ripple: doanh thu sản phẩm quy năm dự kiến khoảng 900 triệu USD cuối 2026…khách dùng nhiều sản phẩm tăng gấp 3",
    "excerpt": "Trong podcast ICE House, được Sở Giao dịch Chứng khoán New York (NYSE) giới thiệu trên X, Chủ tịch (President) Ripple Monica Long cho biết công ty dự kiến khép lại năm 2026 với doanh thu sản phẩm quy năm khoảng 900 triệu USD.",
    "summary": ["Monica Long, Chủ tịch Ripple, cho biết công ty dự kiến kết thúc 2026 với doanh thu sản phẩm quy năm khoảng 900 triệu USD.", "Số khách hàng dùng nhiều sản phẩm Ripple cùng lúc đã tăng gấp 3 trong một năm.", "Quan hệ với BNY mở rộng từ lưu ký dự trữ RLUSD sang lưu ký XRP, RLUSD và cho khách hàng BNY tiếp cận trực tiếp RLUSD."],
    "body": [
      {
        "p": [
          "Ripple dự kiến khép lại năm 2026 với doanh thu sản phẩm quy năm (annualized run rate) khoảng 900 triệu USD, theo Chủ tịch Monica Long.",
          "Long chia sẻ con số này trong tập podcast ICE House được ghi tại hội nghị Swell của Ripple; Sở Giao dịch Chứng khoán New York (NYSE) giới thiệu tập podcast trên X ngày 7/12. Sau 5 thương vụ mua lại, trong đó G Treasury và Hidden Road nay hoạt động dưới tên Ripple Treasury và Ripple Prime, Ripple tập trung nối các dịch vụ mới với sản phẩm sẵn có. Khách hàng Ripple Prime có thể dùng stablecoin RLUSD làm tài sản đảm bảo thay cho đô la Mỹ; khách doanh nghiệp của Ripple Treasury có thể dùng RLUSD cho nghiệp vụ ngân quỹ. Theo Long, số khách dùng nhiều sản phẩm Ripple cùng lúc đã tăng gấp 3 trong một năm.",
          "Quan hệ với BNY là ví dụ được Long nhắc đến. Quan hệ bắt đầu khi BNY làm đơn vị lưu ký dự trữ cho RLUSD; nay hợp tác mở rộng sang lưu ký tài sản số cho XRP và RLUSD, và cho khách hàng BNY tiếp cận trực tiếp RLUSD. Một dự án chung giữa BNY và C2FO kết hợp token hóa bằng RLUSD với dịch vụ thanh toán tiền mặt của BNY để doanh nghiệp nhận tiền nhanh hơn. Long cho rằng sức hút của RLUSD với tổ chức đến từ mạng lưới phân phối, vị thế pháp lý và uy tín của đơn vị phát hành; stablecoin này chịu giám sát của Sở Dịch vụ Tài chính New York (NYDFS) và Văn phòng Kiểm soát Tiền tệ Mỹ (OCC).",
          "Long nhớ lại Ripple lập ra hội nghị Swell năm 2017 vì không thuê được gian hàng ở Sibos, hội nghị lớn của ngành ngân hàng. Theo bà, giới ngân hàng nay đã qua giai đoạn tìm hiểu, và các mảng được tổ chức quan tâm thật sự là thanh toán bằng stablecoin, quỹ thị trường tiền tệ token hóa và cổ phiếu token hóa. Bà coi hạ tầng tài chính chạy 24/7 là mục tiêu quan trọng của ngành, giúp tài sản đảm bảo, giao dịch và thanh toán trên thị trường vốn luân chuyển tốt hơn; Ripple đặt tham vọng trở thành nhà cung cấp hạ tầng tài sản số trọn gói cho doanh nghiệp và tổ chức tài chính."
        ]
      }
    ],
    "tags": ["Ripple", "RLUSD", "BNY"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (9/12/2026)", "url": "https://timestabloid.com/nyse-drops-bombshell-on-banks-building-on-ripple-xrp/" }
  },
  {
    "slug": "rothschild-investment-nam-6300-co-phieu-etf-xrp-cua-bitwise",
    "image": "/thumbs/rothschild-investment-nam-6300-co-phieu-etf-xrp-cua-bitwise.jpg",
    "locale": "vi",
    "date": "2026-12-09",
    "kind": "news",
    "title": "Rothschild Investment công bố nắm 6.300 cổ phiếu ETF XRP của Bitwise…khoảng 105.000 USD trong danh mục 2,69 tỷ USD",
    "excerpt": "Theo hồ sơ 13F nộp SEC ngày 10/11, Rothschild Investment LLC nắm 6.300 cổ phiếu Bitwise XRP ETF, trị giá 104.769 USD tại ngày 30/9. Khoản này rất nhỏ so với danh mục 2,69 tỷ USD.",
    "summary": ["Hồ sơ 13F-HR nộp SEC ngày 10/11 cho thấy Rothschild Investment LLC nắm 6.300 cổ phiếu Bitwise XRP ETF, trị giá 104.769 USD tại 30/9.", "Vị thế này chưa có trong hồ sơ quý trước, nghĩa là được mua trong quý 3/2026.", "So với danh mục 2,69 tỷ USD gồm 3.644 khoản đầu tư, đây là phần rất nhỏ; vị thế Bitcoin và Ethereum của công ty lớn hơn nhiều."],
    "body": [
      {
        "p": [
          "Thêm một tổ chức đầu tư xuất hiện trong danh sách nắm giữ quỹ ETF XRP, dù với quy mô rất nhỏ.",
          "Theo hồ sơ 13F-HR mà Rothschild Investment LLC gửi SEC ngày 10/11 cho quý kết thúc 30/9, công ty nắm 6.300 cổ phiếu Bitwise XRP ETF, trị giá 104.769 USD tại ngày 30/9. Khoản này không có trong hồ sơ quý trước, nghĩa là được mua trong quý 3/2026. Thông tin này lan nhanh trên mạng xã hội crypto; ngày 8/12, nhà phân tích Steph Is Crypto đăng trên X rằng công ty đã công bố một vị thế XRP \"lớn\".",
          "Thực tế con số khá khiêm tốn. Danh mục của Rothschild Investment trị giá 2,69 tỷ USD, gồm 3.644 khoản đầu tư; phần ETF XRP chỉ là một mảnh rất nhỏ, và vị thế Bitcoin, Ethereum của công ty lớn hơn nhiều. Dưới bài đăng, một số người dùng tỏ ra hoài nghi, có người cho rằng việc thổi phồng liên tục gây hại nhiều hơn lợi.",
          "Rothschild Investment không phải trường hợp duy nhất. Đầu năm nay, Wells Fargo công bố khoảng 9,18 triệu USD vị thế ETF XRP. Jane Street cũng có tên trong danh sách nắm giữ; vì đây là nhà tạo lập thị trường chứ không phải nhà đầu tư phân bổ vốn thông thường, vị thế của họ chủ yếu phản ánh vai trò hỗ trợ thanh khoản cho các quỹ này. Goldman Sachs hiện có vị thế được công bố lớn nhất, chia ra ở ETF XRP của 5 đơn vị phát hành khác nhau."
        ]
      }
    ],
    "tags": ["ETF", "13F", "Bitwise"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (9/12/2026)", "url": "https://timestabloid.com/rothschild-investment-huge-xrp-disclosure-stuns-xrp-army/" }
  },
  {
    "slug": "strategy-dong-thuan-chong-luong-tu-vai-tuan-chuyen-doi-den-quy-2-2027",
    "image": "/thumbs/strategy-dong-thuan-chong-luong-tu-vai-tuan-chuyen-doi-den-quy-2-2027.jpg",
    "locale": "vi",
    "date": "2026-12-09",
    "kind": "news",
    "title": "Strategy: nếu mối đe dọa lượng tử trở nên cấp bách, đồng thuận cho Bitcoin có thể đạt trong vài tuần…chuyển đổi toàn hệ sinh thái cần tới quý 2/2027",
    "excerpt": "Theo báo cáo của Mizuho dựa trên cuộc gọi với ban lãnh đạo Strategy, nhà phát triển Bitcoin có thể đồng thuận trong vài tuần nếu mối đe dọa lượng tử trở nên cấp bách, nhưng sàn, ví và phần cứng cần ít nhất tới cuối quý 2/2027.",
    "summary": ["Theo báo cáo của Mizuho, Strategy cho rằng nhà phát triển Bitcoin có thể đồng thuận về bảo mật chống lượng tử trong vài tuần nếu mối đe dọa trở nên cấp bách.", "Chuyển đổi toàn hệ sinh thái gồm sàn, ví và phần cứng được dự báo cần ít nhất tới cuối quý 2/2027, kể cả trong kịch bản lạc quan nhất.", "Theo Mizuho, CEO Phong Le nói đại ý rằng điều đáng lo là câu chuyện thị trường kể về mối đe dọa lượng tử, hơn là rủi ro của chính các địa chỉ."],
    "body": [
      {
        "p": [
          "Strategy, công ty nắm giữ nhiều Bitcoin (BTC) nhất thế giới, cho rằng việc các nhà phát triển thống nhất phương án chống lượng tử có thể diễn ra nhanh nếu cần, nhưng cả hệ sinh thái chuyển đổi xong thì cần lâu hơn nhiều.",
          "Mizuho Securities công bố báo cáo ngày 8/12 (giờ địa phương) sau cuộc gọi với ban lãnh đạo Strategy. Theo đó, Strategy tin rằng khi mối đe dọa lượng tử trở nên cấp bách, giới phát triển Bitcoin chỉ cần vài tuần để chốt phương thức bảo mật mới. Phần chậm nằm ở bên ngoài: CEO Phong Le cho rằng việc buộc sàn, ví phần mềm, ví phần cứng và hãng làm mô-đun bảo mật phần cứng (HSM) cùng hỗ trợ chữ ký mới sẽ là nút thắt lớn nhất. Mizuho gọi mốc hoàn tất di chuyển trong 3 tháng là đầy tham vọng và dự báo, ngay cả khi mọi việc suôn sẻ nhất, toàn hệ sinh thái cũng phải tới cuối quý 2/2027 mới chuyển xong.",
          "Strategy không coi máy tính lượng tử là rủi ro vận hành tức thời với lượng Bitcoin của mình. Theo Mizuho, Le nói đại ý rằng ban lãnh đạo không mất ngủ vì rủi ro của bản thân các địa chỉ, nhưng câu chuyện thị trường kể về mối đe dọa đó mới là vấn đề. Công ty cho biết Bitcoin được lưu ký phân tán tại nhiều đơn vị như Fidelity, Coinbase và Anchorage, không dùng lại địa chỉ và không công khai địa chỉ của mình.",
          "Bài toán khó hơn là những đồng Bitcoin lâu không di chuyển. Strategy nghiêng về cách đưa tùy chọn bảo mật chống lượng tử lên mạng trước, rồi mới chuyển coin, nhưng coin bị mất khóa riêng hoặc nằm yên nhiều năm khó tự chuyển sang địa chỉ mới. Mizuho nêu một kịch bản: sau soft fork, các sàn như Coinbase hay Binance có thể hạn chế nhận Bitcoin từ địa chỉ cũ chưa chuyển đổi. Đây chỉ là dự đoán của Mizuho; chưa sàn nào công bố chính sách như vậy.",
          "Về phía kỹ thuật, nhóm 9 nhà phát triển gồm Antoine Poinsot, Matt Corallo, Pieter Wuille và những người khác cho biết sẽ ưu tiên hàng đầu cho chữ ký chống lượng tử, với bản dự thảo trước cuối tháng 1/2027 bao gồm phương thức chữ ký, cách đưa vào Bitcoin Script và một kiểu đầu ra (output type) mới. Đây mới là đề xuất; muốn áp dụng còn phải qua rà soát công khai và được người dùng Bitcoin chấp nhận."
        ]
      }
    ],
    "tags": ["Strategy", "lượng tử", "Mizuho"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (9/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1176710" }
  },
  {
    "slug": "bitgo-treo-thuong-100-btc-ai-luong-tu-van-chua-lay-duoc",
    "image": "/thumbs/bitgo-treo-thuong-100-btc-ai-luong-tu-van-chua-lay-duoc.jpg",
    "locale": "vi",
    "date": "2026-12-09",
    "kind": "news",
    "title": "Ví treo thưởng 100 BTC của CEO BitGo vẫn nguyên…\"AI và máy tính lượng tử chưa thể di chuyển Bitcoin của bạn\"",
    "excerpt": "CEO BitGo Mike Belshe vẫn giữ lời thách: ai dùng AI hoặc máy tính lượng tử lấy được Bitcoin trong ví công khai của ông thì được giữ 100 BTC. Ví chưa có giao dịch rút nào.",
    "summary": ["Ví công khai của CEO BitGo Mike Belshe vẫn giữ khoảng 100,0002 BTC tính đến 7/12, chưa có giao dịch rút nào.", "Ví dùng định dạng P2WSH, có thể che khóa công khai bằng hàm băm, nên việc chưa bị lấy không chứng minh được toàn bộ hệ mật mã Bitcoin an toàn.", "Theo ChainQuery, khoảng 7.185.508 BTC, 35,7% lượng lưu hành, đã lộ khóa công khai."],
    "body": [
      {
        "p": [
          "Lời treo thưởng 100 Bitcoin (BTC) của CEO công ty lưu ký BitGo Mike Belshe được nhắc lại giữa lúc thị trường lo AI và máy tính lượng tử có thể phá mã Bitcoin.",
          "Ai dùng AI hay máy tính lượng tử lấy được Bitcoin trong ví mà Belshe công khai thì được giữ số coin đó, và theo Bitcoin Magazine ngày 9/12, lời thách vẫn còn hiệu lực. \"Máy tính lượng tử và AI vẫn chưa thể di chuyển Bitcoin của bạn. 100 Bitcoin vẫn nằm nguyên ở địa chỉ công khai đó\", BitGo cho biết. Belshe công bố địa chỉ ví ngày 1/8, khi đặt câu hỏi về khả năng tấn công của một mô hình AI do Anthropic giới thiệu, với ý mời chứng minh thực tế thay vì chỉ quảng bá.",
          "Theo dữ liệu on-chain, tính đến 7/12, ví vẫn giữ khoảng 100,0002 BTC, trị giá khoảng 4,76 triệu USD theo giá lúc đó, chưa có giao dịch rút nào. Hiện chưa xác nhận được Anthropic có thực sự thử tấn công ví này hay không.",
          "Kết quả này cũng có giới hạn. Ví của Belshe dùng định dạng P2WSH, ra đời cùng nâng cấp SegWit năm 2017, cho phép che điều kiện chi tiêu, kể cả khóa công khai, bằng giá trị băm. Vì vậy nó chống chịu tương đối tốt hơn trước kiểu tấn công giải khóa công khai về lâu dài so với P2PK, định dạng thường thấy ở phần thưởng đào thời đầu, hay Taproot (P2TR), vốn để lộ khóa công khai. Việc ví này chưa bị lấy không đủ để kết luận toàn bộ hệ mật mã Bitcoin an toàn. Theo nền tảng phân tích ChainQuery, tính đến 6/12, khoảng 7.185.508 BTC, tương đương 35,7% lượng lưu hành, đã lộ khóa công khai.",
          "Bản thân BitGo cũng phòng xa dù khẳng định chưa có bằng chứng công khai nào về việc mã hóa Bitcoin bị phá: từ tháng 7, khách hàng tổ chức của công ty đã có công cụ đo mức lộ khóa công khai, và BitGo đang nghiên cứu cả hai hướng mật mã chống lượng tử là lưới (lattice) và hàm băm."
        ]
      }
    ],
    "tags": ["BitGo", "lượng tử", "bảo mật"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (9/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1176773" }
  },
  {
    "slug": "tai-san-gia-dinh-trump-giam-700-trieu-usd-trump-media-the-chap-bitcoin",
    "image": "/thumbs/tai-san-gia-dinh-trump-giam-700-trieu-usd-trump-media-the-chap-bitcoin.jpg",
    "locale": "vi",
    "date": "2026-12-09",
    "kind": "news",
    "title": "Tài sản gia đình Trump giảm khoảng 700 triệu USD từ đầu năm…Trump Media được ước tính đã thế chấp khoảng 80% lượng Bitcoin",
    "excerpt": "Theo Bloomberg Billionaires Index, tài sản ròng của gia đình Tổng thống Donald Trump còn 6,1 tỷ USD. Cổ phiếu Trump Media xuống thấp kỷ lục, token WLFI giảm 98% từ đỉnh.",
    "summary": ["Theo Bloomberg Billionaires Index, tài sản ròng gia đình Trump còn 6,1 tỷ USD ngày 8/12, giảm hơn 100 triệu USD trong ngày và khoảng 700 triệu USD so với đầu năm.", "Nhà nghiên cứu Molly White ước tính Trump Media đã thế chấp hơn 12.300 BTC cho hai khoản vay, tương đương khoảng 80% lượng Bitcoin công ty nắm giữ cuối tháng 9.", "Token WLFI giao dịch ở 0,0072 USD, giảm 98% từ đỉnh; lượng stablecoin USD1 lưu hành còn khoảng 2,1 tỷ USD."],
    "body": [
      {
        "p": [
          "Đà giảm của thị trường tài sản số và cổ phiếu liên quan đã kéo tài sản của gia đình Tổng thống Mỹ Donald Trump xuống mức thấp nhất năm nay.",
          "Theo Bloomberg Billionaires Index, ngày 8/12 (giờ Mỹ), tài sản ròng của gia đình Trump là 6,1 tỷ USD, giảm hơn 100 triệu USD chỉ trong một ngày và khoảng 700 triệu USD so với đầu năm. Nguyên nhân lớn nhất là cổ phiếu Trump Media & Technology Group, công ty vận hành mạng xã hội Truth Social, xuống mức thấp kỷ lục. Phần 41% cổ phần của ông Trump hiện trị giá chưa tới 400 triệu USD, giảm hơn 93% so với mức trên 6 tỷ USD hồi tháng 5/2024.",
          "Khoản vay thế chấp Bitcoin (BTC) cũng thành gánh nặng. Tuần trước, Trump Media ký hai hợp đồng vay thế chấp tài sản số với Coinbase và Blockchain.com, tổng 450 triệu USD. Khi giá Bitcoin lao dốc do lo ngại về lỗ hổng bảo mật của các hệ mật mã hiện hành, giá trị tài sản thế chấp giảm theo và công ty phải bổ sung thêm Bitcoin làm tài sản thế chấp. Theo phân tích của nhà nghiên cứu tài sản số Molly White, Trump Media đã chuyển thêm 1.774 BTC, khoảng 84 triệu USD, để bổ sung thế chấp cho khoản vay ở Blockchain.com. Tính cả khoản vay ở Coinbase, White ước tính công ty đã thế chấp hơn 12.300 BTC, khoảng 80% lượng Bitcoin nắm giữ tính đến cuối tháng 9.",
          "Các dự án tài sản số khác gắn với gia đình Trump cũng đi xuống. Token của World Liberty Financial (WLFI), dự án do gia đình Trump và gia đình Witkoff tham gia sáng lập, giao dịch ở 0,0072 USD, sát mức thấp kỷ lục 0,0069 USD ngày 5/12 và thấp hơn 98% so với đỉnh. Memecoin Official Trump (TRUMP) cũng quanh mức thấp nhất mọi thời đại. Lượng stablecoin USD1 do World Liberty phát hành đang lưu hành còn khoảng 2,1 tỷ USD, giảm hơn 60% so với đỉnh tháng 2.",
          "Ước tính của Bloomberg không tính các khoản lãi hay tiền bán tài sản mà ông Trump thu được từ mảng tài sản số trong năm nay. Ông Trump từng khai báo đã thu ít nhất 1,4 tỷ USD từ các hoạt động kinh doanh liên quan tài sản số trong năm ngoái. Trump Organization không trả lời đề nghị bình luận của Bloomberg."
        ]
      }
    ],
    "tags": ["Donald Trump", "Trump Media", "WLFI"],
    "coins": [],
    "author": "market",
    "source": { "name": "Blockmedia (9/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1176575" }
  },
  {
    "slug": "swift-va-stablecoin-euro-eur-cv-tren-xrp-ledger-stellar",
    "image": "/thumbs/swift-va-stablecoin-euro-eur-cv-tren-xrp-ledger-stellar.jpg",
    "locale": "vi",
    "date": "2026-12-09",
    "kind": "news",
    "title": "Nhà nghiên cứu crypto: SWIFT đang tích hợp stablecoin euro EUR-CV…đồng tiền phát hành trên cả XRP Ledger và Stellar",
    "excerpt": "Stablecoin euro EUR CoinVertible của Société Générale – FORGE, phát hành trên XRP Ledger, Stellar, Ethereum và Solana, từng được dùng trong một dự án thí điểm thanh toán blockchain của SWIFT.",
    "summary": ["Nhà nghiên cứu SMQKE cho biết SWIFT đang tích hợp EUR CoinVertible (EUR-CV), stablecoin euro phát hành trên XRP Ledger và Stellar.", "EUR-CV do Société Générale – FORGE phát hành trên 4 mạng: Ethereum, Solana, Stellar và XRP Ledger; tuân thủ quy định MiCA của châu Âu.", "EUR-CV từng được dùng làm đồng tiền thanh toán cho giao dịch trái phiếu token hóa trong một dự án thí điểm của SWIFT."],
    "body": [
      {
        "p": [
          "Một nhà nghiên cứu crypto cho rằng SWIFT, mạng nhắn tin tài chính mà hàng nghìn tổ chức trên thế giới đang dùng, đang tích hợp một stablecoin euro phát hành trên XRP Ledger (XRPL) và Stellar (XLM). SWIFT chưa đưa ra xác nhận chính thức.",
          "Ngày 7/12, nhà nghiên cứu crypto SMQKE (@SMQKEDQG) đăng trên X rằng SWIFT đang tích hợp một stablecoin euro phát hành trên XRPL và Stellar, kèm dữ liệu on-chain cho thấy đồng tiền này có mặt trên cả hai mạng. Đồng tiền đó là EUR CoinVertible (EUR-CV) của Société Générale – FORGE, công ty con chuyên tài sản số của tập đoàn ngân hàng Pháp Société Générale. Mỗi token tương ứng 1 euro và được phát hành trên 4 blockchain: Ethereum, Solana, Stellar và XRPL.",
          "Địa chỉ phát hành EUR-CV trên XRPL và trên Stellar đều công khai, ai cũng có thể tự kiểm tra. Đồng tiền tuân thủ Quy định thị trường tài sản mã hóa (MiCA) của châu Âu; cư dân Khu vực Kinh tế châu Âu đủ điều kiện có quyền đổi lại theo mệnh giá, 1 token lấy 1 euro, qua Société Générale – FORGE.",
          "Trong các dự án thí điểm thanh toán blockchain của SWIFT với ngân hàng thương mại, EUR-CV từng đóng vai trò đồng tiền thanh toán cho giao dịch trái phiếu token hóa, để các tổ chức tham gia thử thanh toán theo thời gian thực. SWIFT cũng đã nêu kế hoạch hỗ trợ tiền gửi ngân hàng token hóa cho thanh toán quốc tế.",
          "Các tổ chức tài chính lớn khác cũng đang thử blockchain công khai: JPMorgan đưa đồng tiền số của mình lên Base, mạng lớp 2 của Ethereum do Coinbase phát triển; UBS tham gia mạng thử nghiệm Tempo để thử thanh toán và đối soát. Với XRPL và Stellar, việc EUR-CV có mặt trên cả hai mạng đặt chúng cạnh nhau trong cùng một hướng đi: nối blockchain công khai với nghiệp vụ ngân hàng truyền thống. SWIFT chưa công bố chi tiết hay lịch triển khai cụ thể với EUR-CV."
        ]
      }
    ],
    "tags": ["SWIFT", "stablecoin", "Société Générale"],
    "coins": ["XRP", "XLM"],
    "author": "market",
    "source": { "name": "Times Tabloid (8/12/2026)", "url": "https://timestabloid.com/major-swift-news-for-xrp-and-stellar-xlm/" }
  },
  {
    "slug": "luong-bitcoin-tren-san-tang-ve-muc-2024-truoc-quyet-dinh-cua-fed",
    "image": "/thumbs/luong-bitcoin-tren-san-tang-ve-muc-2024-truoc-quyet-dinh-cua-fed.jpg",
    "locale": "vi",
    "date": "2026-12-09",
    "kind": "news",
    "title": "Lượng Bitcoin trên Binance lên 697.600 BTC, gần mức ngày 14/8/2024…Coinbase thì xuống thấp nhất từ tháng 3/2024",
    "excerpt": "Trước quyết định lãi suất của Fed, lượng Bitcoin trên Binance, Bitfinex, OKX và Kraken tăng lên mức của năm 2024; riêng Coinbase giảm xuống thấp nhất từ tháng 3/2024.",
    "summary": ["Lượng Bitcoin trên Binance lên 697.600 BTC, gần mức 704.144 BTC ngày 14/8/2024.", "Bitfinex (442.183 BTC) và OKX (185.761 BTC) cao nhất từ tháng 3/2024; Kraken (201.913 BTC) cao nhất từ tháng 7/2024.", "Coinbase giảm xuống 824.388 BTC, thấp nhất từ tháng 3/2024."],
    "body": [
      {
        "p": [
          "Lượng Bitcoin (BTC) trên nhiều sàn giao dịch lớn đã tăng lên mức của năm 2024, ngay trước quyết định lãi suất của Fed.",
          "Theo dữ liệu on-chain của Amr Taha, cây bút trên nền tảng CryptoQuant, được công bố ngày 8/12, lượng Bitcoin trên Binance là 697.600 BTC, sát mức 704.144 BTC ghi nhận ngày 14/8/2024.",
          "Không chỉ Binance. Tính đến 7/12, Bitfinex giữ 442.183 BTC và OKX 185.761 BTC, cả hai cao nhất kể từ tháng 3/2024; Kraken giữ 201.913 BTC, cao nhất từ tháng 7/2024. Coinbase đi ngược lại: 824.388 BTC, thấp nhất từ tháng 3/2024. Lượng Ethereum (ETH) trên Binance cũng tăng từ 3,653 triệu ETH ngày 19/9 lên 3,665 triệu ETH.",
          "\"Trước đây, lượng coin trên sàn tăng đôi khi đi cùng áp lực bán lớn hơn và giá giảm\", Taha nói. Nếu số coin này thực sự được bán ra và lấn át nhu cầu, rủi ro giảm giá có thể tăng.",
          "Bitcoin đã hồi lên quanh 47.000 USD sau khi xuống gần 40.000 USD cuối tuần, nhưng theo CoinGecko vẫn giảm 21% trong một tuần và khoảng 38% trong một tháng. Thị trường dự kiến Fed tăng lãi suất 0,25 điểm phần trăm lên 4,00–4,25% ngày 9/12; chỉ số giá tiêu dùng (CPI) của Mỹ công bố ngày 10/12 cũng là biến số được theo dõi."
        ]
      }
    ],
    "tags": ["on-chain", "sàn giao dịch", "Fed"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (9/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1176434" }
  },
  {
    "slug": "bny-huong-toi-dung-xrp-ledger-cho-dich-vu-dai-ly-chuyen-nhuong-so",
    "image": "/thumbs/bny-huong-toi-dung-xrp-ledger-cho-dich-vu-dai-ly-chuyen-nhuong-so.jpg",
    "locale": "vi",
    "date": "2026-12-08",
    "kind": "news",
    "title": "BNY hướng tới dùng XRP Ledger cho dịch vụ đại lý chuyển nhượng số…gồm cả quỹ thị trường tiền tệ",
    "excerpt": "Tại hội nghị dịch vụ tài chính của Goldman Sachs, Carolyn Weinberg của BNY cho biết ngân hàng 242 năm tuổi đang hướng tới dùng XRP Ledger cho dịch vụ đại lý chuyển nhượng số, bao gồm quỹ thị trường tiền tệ.",
    "summary": ["Carolyn Weinberg của BNY nói ngân hàng đang hướng tới dùng XRP Ledger cho dịch vụ đại lý chuyển nhượng số (digital transfer agency), gồm cả quỹ thị trường tiền tệ.", "Phát biểu được đưa ra tại phiên thảo luận có đại diện BNY, Ripple và Zerohash ở hội nghị dịch vụ tài chính của Goldman Sachs.", "Phát biểu chưa nêu thời điểm hay quy mô triển khai."],
    "body": [
      {
        "p": [
          "BNY, ngân hàng 242 năm tuổi của Mỹ, đang hướng tới dùng XRP Ledger (XRPL) cho một phần dịch vụ ngân hàng.",
          "Theo nhà báo Eleanor Terrett, người đưa tin về phiên thảo luận \"Institutionalizing Digital Assets\" tại hội nghị dịch vụ tài chính của Goldman Sachs, Carolyn Weinberg của BNY cho biết ngân hàng đang làm việc để dùng XRPL cho dịch vụ đại lý chuyển nhượng số (digital transfer agency), bao gồm cả quỹ thị trường tiền tệ. Phiên thảo luận có lãnh đạo của BNY, Ripple và Zerohash cùng tham gia.",
          "Đại lý chuyển nhượng là đơn vị ghi chép ai đang sở hữu bao nhiêu chứng chỉ quỹ hay cổ phần và xử lý việc đăng ký mua, mua lại và chuyển nhượng. Khi phần việc này được đưa lên blockchain, việc ghi nhận và cập nhật quyền sở hữu chứng chỉ quỹ có thể được thực hiện trên sổ cái; BNY chưa nêu chi tiết cách triển khai.",
          "Ngày 7/12, Vet (@Vet_X0), một người vận hành validator XRPL, bình luận trên X rằng khi tích hợp XRPL, BNY cũng chấp nhận vai trò đặc biệt của XRP trên sổ cái này với tư cách một loại hàng hóa (commodity). Ông liệt kê các lý do: truy cập toàn cầu 24/7, mã nguồn mở, chống kiểm duyệt, chi phí thấp, tốc độ nhanh và khả năng thanh toán chống lượng tử sắp tới. Đây là nhận định riêng của Vet. Thông tin được đưa ra chưa nêu thời điểm, quy mô triển khai, cũng như việc ngân hàng có dùng XRP hay không."
        ]
      }
    ],
    "tags": ["BNY", "XRPL", "token hóa"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (8/12/2026)", "url": "https://timestabloid.com/this-242-year-old-bank-of-new-york-is-integrating-xrp-ledger/" }
  },
  {
    "slug": "vi-lon-giam-220000-btc-trong-5-tuan-bitfinex-canh-bao-36000-usd",
    "image": "/thumbs/vi-lon-giam-220000-btc-trong-5-tuan-bitfinex-canh-bao-36000-usd.jpg",
    "locale": "vi",
    "date": "2026-12-08",
    "kind": "news",
    "title": "Ví lớn giảm khoảng 220.000 BTC trong 5 tuần…Bitfinex nêu vùng 36.000–40.000 USD",
    "excerpt": "Theo Santiment, các ví giữ 10–10.000 BTC đã giảm khoảng 220.000 BTC trong 5 tuần. Bitfinex nêu vùng giảm tiếp có thể là 36.000–40.000 USD.",
    "summary": ["Ví giữ 10–10.000 BTC giảm khoảng 220.000 BTC (khoảng 10,4 tỷ USD) trong 5 tuần, theo Santiment.", "Bitfinex nêu vùng giảm tiếp có thể là 36.000–40.000 USD; vị thế mở hợp đồng tương lai tăng lên 803.000 BTC, cao nhất một năm.", "Wintermute muốn thấy giá đóng cửa trên 50.000 USD và dòng tiền ETF hằng tuần chuyển sang vào ròng trước khi bớt thận trọng."],
    "body": [
      {
        "p": [
          "Bitcoin (BTC) đã hồi lên quanh 47.000 USD, nhưng một số phân tích mới vẫn nghiêng về khả năng giảm tiếp.",
          "Dữ liệu của công ty phân tích on-chain Santiment cho thấy trong 5 tuần qua, khi giá Bitcoin mất khoảng 38%, nhóm ví nắm từ 10 đến 10.000 BTC đã bớt khoảng 220.000 BTC (khoảng 10,4 tỷ USD theo giá hiện tại). Phần nguồn cung do nhóm này nắm giữ vì thế lùi từ 68,29% xuống 67,17%.",
          "Sàn Bitfinex, trong báo cáo thị trường ngày 8/12, nêu vùng giảm tiếp có thể là 36.000–40.000 USD; mức đáy vùng này thấp hơn giá hiện tại khoảng 47.300 USD chừng 24%. Bitfinex ước tính thị trường quyền chọn đáo hạn ngày 11/12 đang định giá biên độ 38.000–50.000 USD và cho rằng rủi ro giảm lớn hơn rủi ro tăng. Theo Bitfinex, hợp đồng tương lai Bitcoin còn mở (tính bằng BTC) tăng từ 713.000 BTC ngày 2/12 lên 803.000 BTC ngày 6/12, cao nhất trong một năm. Vị thế mở tăng dù giá giảm mạnh có thể là dấu hiệu thị trường vẫn còn nhiều đòn bẩy.",
          "Đợt hồi gần đây cũng được cho là đến chủ yếu từ việc đóng lệnh bán khống. Theo nhà tạo lập thị trường Wintermute, trong 592 triệu USD bị thanh lý trong 24 giờ khi giá hồi ngày 7/12, 64% là vị thế bán khống. Quỹ ETF Bitcoin giao ngay ở Mỹ có phiên hút ròng 214 triệu USD, nhưng 30 phiên gần nhất vẫn bị rút ròng tổng cộng 7,57 tỷ USD, theo Coin365.",
          "Wintermute cho rằng cần thận trọng cho đến khi Bitcoin đóng cửa trên 50.000 USD và dòng tiền ETF hằng tuần chuyển sang vào ròng; nếu giá đóng cửa dưới đáy gần nhất quanh 41.000 USD, đà giảm có thể kéo dài. Quyết định lãi suất của FOMC ngày 9/12 và chỉ số CPI ngày 10/12 cũng có thể làm biến động mạnh hơn trong ngắn hạn."
        ]
      }
    ],
    "tags": ["on-chain", "Santiment", "Bitfinex"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (8/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1176247" }
  },
  {
    "slug": "coinbase-tai-tro-1-trieu-usd-nghien-cuu-bitcoin-chong-luong-tu",
    "image": "/thumbs/coinbase-tai-tro-1-trieu-usd-nghien-cuu-bitcoin-chong-luong-tu.jpg",
    "locale": "vi",
    "date": "2026-12-08",
    "kind": "news",
    "title": "Coinbase tài trợ 1 triệu USD cho nghiên cứu Bitcoin chống lượng tử…BlackRock, Fidelity cũng ủng hộ",
    "excerpt": "Coinbase tặng 1 triệu USD cho Localhost Research và cử kỹ sư hỗ trợ chuyển Bitcoin sang chữ ký chống lượng tử. Liên minh Bitcoin Security Consortium gồm 9 công ty chính thức ủng hộ kế hoạch của các nhà phát triển.",
    "summary": ["Coinbase tặng 1 triệu USD cho tổ chức phi lợi nhuận Localhost Research và cử kỹ sư, chuyên gia mật mã hỗ trợ.", "Bitcoin Security Consortium (9 công ty, gồm BlackRock, Fidelity Digital Assets, Strategy) chính thức ủng hộ kế hoạch chữ ký chống lượng tử của các nhà phát triển.", "Khoản hỗ trợ không có nghĩa là đóng băng hay ép chuyển Bitcoin hiện có; thời điểm áp dụng chưa được xác định."],
    "body": [
      {
        "p": [
          "Coinbase, sàn tài sản số lớn nhất nước Mỹ, góp tiền và nhân lực để giúp Bitcoin (BTC) chuyển sang mật mã chống lượng tử (PQC).",
          "Ngày 7/12 (giờ Mỹ), Coinbase cho biết sẽ tặng 1 triệu USD cho Localhost Research, tổ chức nghiên cứu Bitcoin phi lợi nhuận ở Thung lũng Silicon ra đời tháng 10/2024. Công ty cũng cử kỹ sư và chuyên gia mật mã của mình, đồng thời hỗ trợ dò lỗ hổng liên tục bằng các mô hình bảo mật AI mới nhất.",
          "\"Tương lai chống lượng tử của Bitcoin sẽ được xây bằng mã nguồn mở, do chính những người tin vào nó viết ra\", Jeff Lunglhofer, giám đốc bảo mật (CSO) của Coinbase, viết trên X. Ông cho biết chuyên gia mật mã Yehuda Lindell cùng nhân sự Coinbase sẽ trực tiếp tham gia, và phần lớn công việc đã bắt đầu từ nhiều tháng trước khi các cảnh báo xuất hiện. Localhost Research đã lập nhóm nghiên cứu mật mã chống lượng tử với giáo sư Dan Boneh của Đại học Stanford hồi tháng 4, công bố kỹ thuật chữ ký ngưỡng dựa trên hàm băm PRAWNS hồi tháng 9 và đề xuất phương thức chữ ký NAEST hồi tháng trước.",
          "Cùng ngày, Bitcoin Security Consortium, liên minh mà Coinbase là thành viên sáng lập, chính thức ủng hộ kế hoạch của các nhà phát triển Bitcoin, vốn đặt việc áp dụng chữ ký chống lượng tử làm ưu tiên hàng đầu. Liên minh ra đời tháng 7, gồm 9 công ty: Coinbase, BlackRock, ARK Invest, Fidelity Digital Assets, Strategy, Galaxy, Block, Blockstream và Anchorage Digital, đã cam kết chi tổng cộng 15 triệu USD cho nghiên cứu bảo mật Bitcoin trong 3 năm. Liên minh sẽ tài trợ, rà soát kỹ thuật và thử nghiệm các đề xuất, đồng thời tôn trọng tính độc lập của nhà phát triển.",
          "Ngày 3/12, 9 nhà phát triển Bitcoin đã đặt chữ ký chống lượng tử làm ưu tiên số một và hẹn có bản dự thảo đề xuất trước cuối tháng 1. Khoản hỗ trợ lần này chỉ nhằm phát triển và áp dụng chữ ký mới, không có nghĩa là đóng băng hay ép chuyển Bitcoin hiện có, kể cả lượng coin được cho là của Satoshi Nakamoto. Hệ mật mã cụ thể và thời điểm áp dụng lên mạng vẫn chưa được xác định."
        ]
      }
    ],
    "tags": ["Coinbase", "lượng tử", "Bitcoin Core"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (8/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1176187" }
  },
  {
    "slug": "etf-bitcoin-giao-ngay-hut-rong-214-trieu-usd-fidelity-dan-dau",
    "image": "/thumbs/etf-bitcoin-giao-ngay-hut-rong-214-trieu-usd-fidelity-dan-dau.jpg",
    "locale": "vi",
    "date": "2026-12-08",
    "kind": "news",
    "title": "ETF Bitcoin giao ngay hút ròng 214 triệu USD sau 2 phiên rút…Fidelity dẫn đầu, IBIT của BlackRock vẫn bị rút vốn",
    "excerpt": "Nhóm ETF Bitcoin giao ngay niêm yết ở Mỹ hút ròng 214 triệu USD ngày 7/12, chấm dứt hai phiên rút vốn. FBTC của Fidelity nhận 340,4 triệu USD, IBIT của BlackRock bị rút 119,6 triệu USD.",
    "summary": ["Nhóm ETF Bitcoin giao ngay ở Mỹ hút ròng 214 triệu USD ngày 7/12 (số liệu tạm tính), sau hai phiên 3–4/12 bị rút tổng cộng 1,2513 tỷ USD.", "FBTC của Fidelity nhận 340,4 triệu USD; IBIT của BlackRock bị rút 119,6 triệu USD, tổng 1,0684 tỷ USD trong 3 phiên gần nhất.", "ETF Ethereum giao ngay tiếp tục bị rút ròng 33,6 triệu USD."],
    "body": [
      {
        "p": [
          "Nhóm quỹ ETF Bitcoin (BTC) giao ngay niêm yết ở Mỹ có dòng tiền vào trở lại sau hai phiên bị rút mạnh.",
          "Theo số liệu tạm tính của Farside Investors, phiên 7/12 (giờ Mỹ), nhóm quỹ này hút ròng 214 triệu USD. Hai phiên 3/12 và 4/12 trước đó lần lượt bị rút ròng 715,6 triệu USD và 535,7 triệu USD, tổng cộng 1,2513 tỷ USD. Có phân tích cho rằng một phần dòng tiền có thể đến từ lực mua giá thấp sau đợt rút mạnh, nhưng lượng tiền vào phiên này chỉ bằng khoảng 17% số đã rút trong hai phiên trước.",
          "Fidelity chiếm phần lớn dòng tiền vào. FBTC của Fidelity nhận 340,4 triệu USD, chiếm 91,1% tổng tiền vào của các quỹ có dòng vào trong ngày và là phiên hút ròng lớn thứ 10 của quỹ này từ khi ra mắt, theo Coin365. ARKB của ARK Invest và 21Shares nhận 30 triệu USD, HODL của VanEck nhận 3,4 triệu USD.",
          "Chiều ngược lại, IBIT của BlackRock bị rút 119,6 triệu USD. Cộng với 420,4 triệu USD ngày 3/12 và 528,4 triệu USD ngày 4/12, quỹ này mất 1,0684 tỷ USD trong 3 phiên. MSBT của Morgan Stanley bị rút 40,2 triệu USD, mức rút trong ngày lớn nhất từ khi ra mắt hồi tháng 4.",
          "ETF Ethereum (ETH) giao ngay vẫn chưa thoát cảnh rút vốn: phiên này bị rút ròng 33,6 triệu USD, ít hơn khoảng 52% so với 70 triệu USD phiên 4/12. Tổng tiền vào các quỹ có dòng vào là 48,6 triệu USD, trong khi tổng tiền ra ở các quỹ bị rút là 82,2 triệu USD."
        ]
      }
    ],
    "tags": ["ETF", "Fidelity", "BlackRock"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (8/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1176188" }
  },
  {
    "slug": "adam-back-bitcoin-co-the-dung-chu-ky-chong-luong-tu-nam-2028",
    "image": "/thumbs/adam-back-bitcoin-co-the-dung-chu-ky-chong-luong-tu-nam-2028.jpg",
    "locale": "vi",
    "date": "2026-12-08",
    "kind": "news",
    "title": "Adam Back: Bitcoin có thể dùng chữ ký chống lượng tử từ 2028 qua Taproot v2…chỉ trích việc dùng nỗi sợ lượng tử để bán altcoin",
    "excerpt": "CEO Blockstream Adam Back nêu ý tưởng đưa chữ ký dựa trên hàm băm SHRINCS vào Bitcoin qua nâng cấp Taproot v2, có thể từ năm 2028. Ông cũng chỉ trích các dự án altcoin lấy mối đe dọa lượng tử để tiếp thị.",
    "summary": ["Adam Back cho rằng Bitcoin có thể áp dụng chữ ký chống lượng tử SHRINCS qua nâng cấp Taproot v2 vào năm 2028.", "Chuyển đổi theo kiểu tự chọn (opt-in): người dùng muốn bảo mật hơn thì chuyển coin sang địa chỉ mới; năm 2028 chưa phải lịch đã chốt.", "Trên X, ông chỉ trích các dự án altcoin dùng rủi ro lượng tử và AI để kêu gọi mua coin của mình."],
    "body": [
      {
        "p": [
          "Adam Back, CEO Blockstream, đưa ra ý tưởng áp dụng chữ ký điện tử chống lượng tử cho Bitcoin (BTC) vào năm 2028.",
          "Theo Back, chữ ký chống lượng tử SHRINCS có thể được đưa vào qua nâng cấp thế hệ tiếp theo mang tên Taproot v2. Chữ ký Bitcoin hiện dựa trên mật mã đường cong elliptic (ECC); SHRINCS tạo chữ ký bằng hàm băm, nhằm có sẵn phương án bảo vệ tài sản nếu ECC bị máy tính lượng tử vô hiệu hóa. Ông đặt Taproot v2 nối tiếp ba lần nâng cấp lớn trước đó của Bitcoin: P2SH năm 2012, SegWit năm 2017, chữ ký Schnorr và Taproot năm 2021. Nghiên cứu được đẩy mạnh từ mùa hè năm ngoái, và đội ngũ Blockstream đã thử giao dịch dùng SHRINCS trên Liquid, sidechain của Bitcoin.",
          "Người nắm giữ sẽ không bị buộc chuyển tài sản. Back đề xuất chuyển đổi theo kiểu tự chọn (opt-in): ai muốn giữ địa chỉ cũ vẫn giữ, ai muốn bảo mật hơn thì chuyển Bitcoin sang địa chỉ mới hỗ trợ chữ ký chống lượng tử. Ông dự đoán nếu chữ ký mới được áp dụng, các tổ chức lưu ký toàn cầu và nhà phát hành ETF giao ngay sẽ chủ động chuyển tài sản sang địa chỉ chống lượng tử. Năm 2028 chỉ là đề xuất của Back, chưa phải lịch đã chốt cho mạng chính; việc áp dụng còn cần kiểm chứng kỹ thuật và sự đồng thuận của mạng lưới.",
          "Ngày 7/12 (giờ Mỹ), Back cũng lên tiếng trên X về các dự án khác. \"Làm ơn đừng làm trò ngớ ngẩn 'rủi ro lượng tử/AI, hãy mua shitcoin của tôi'\", ông viết, cho rằng Bitcoin đang xử lý theo cách thận trọng và đúng lúc, và thật ngớ ngẩn khi công kích cách làm đó trong lúc bản thân lại ở trong một altcoin đầy rủi ro mật mã khó hiểu. Back không nêu tên dự án nào. Gần đây, Starknet (STRK), mạng lớp 2 của Ethereum, công bố kế hoạch lập blockchain lớp 1 riêng dùng chữ ký dựa trên hàm băm, nhắm ra mạng chính trong quý 1 năm sau; Algorand (ALGO) đã đưa chữ ký Falcon-1024 lên mạng chính hồi tháng 8, nhưng tài khoản cũ không tự chuyển sang chữ ký mới."
        ]
      }
    ],
    "tags": ["Adam Back", "lượng tử", "Taproot"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (8/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1176121" }
  },
  {
    "slug": "strategy-mua-them-500-bitcoin-nam-giu-853000-btc",
    "image": "/thumbs/strategy-mua-them-500-bitcoin-nam-giu-853000-btc.jpg",
    "locale": "vi",
    "date": "2026-12-08",
    "kind": "news",
    "title": "Strategy mua thêm 500 Bitcoin giữa lúc lỗ chưa thực hiện 24,4 tỷ USD…nắm 853.000 BTC",
    "excerpt": "Strategy mua 500 BTC với 24,1 triệu USD trong tuần 30/11–6/12, giá bình quân 48.270 USD, nâng tổng lượng nắm giữ lên 853.000 BTC.",
    "summary": ["Strategy mua 500 BTC với 24,1 triệu USD từ 30/11 đến 6/12, giá bình quân 48.270 USD.", "Tổng nắm giữ lên 853.000 BTC; công ty bán cổ phiếu phổ thông thu 319,7 triệu USD và mua lại cổ phiếu ưu đãi STRC.", "Michael Saylor nói \"Bitcoin hiện an toàn\", không có bằng chứng công khai AI hay máy tính lượng tử phá được mã hóa của Bitcoin."],
    "body": [
      {
        "p": [
          "Strategy (MSTR) tiếp tục mua Bitcoin (BTC) dù đang chịu khoản lỗ chưa thực hiện khoảng 24,4 tỷ USD.",
          "Theo hồ sơ nộp Ủy ban Chứng khoán Mỹ (SEC), từ 30/11 đến 6/12, công ty mua 500 BTC với tổng 24,1 triệu USD, giá bình quân 48.270 USD. Lượng nắm giữ tăng lên 853.000 BTC, tổng chi phí mua khoảng 64,3 tỷ USD, giá bình quân 75.409 USD mỗi BTC.",
          "Tiền mua đến từ cổ phiếu. Qua chương trình bán cổ phiếu theo giá thị trường (ATM), Strategy bán 4.371.371 cổ phiếu phổ thông, thu 319,7 triệu USD; chương trình này còn dư địa 17,57 tỷ USD. Công ty dùng khoảng 292,7 triệu USD mua lại 3.033.157 cổ phiếu ưu đãi STRC và rút 17,2 triệu USD từ quỹ dự trữ đô la để trả cổ tức ưu đãi. Trên X, Strategy cho biết tài sản bằng đô la hiện là 4,5 tỷ USD.",
          "Tuần trước, Bitcoin giảm 22,6%, tuần giảm thứ 9 liên tiếp, có lúc xuống dưới 41.000 USD vì lo ngại AI phá mã. Theo Blockmetric, ít nhất 4,3 tỷ USD vị thế phái sinh Bitcoin bị thanh lý trong quá trình này. Cổ phiếu MSTR giảm 9,2% trong tuần, đóng cửa ở 64,40 USD; từ đầu năm, cổ phiếu mất hơn 58%, nhiều hơn mức giảm 41% của Bitcoin.",
          "Michael Saylor, đồng sáng lập kiêm chủ tịch Strategy, nói một ngày trước đó rằng \"Bitcoin hiện an toàn\" và chưa có bằng chứng công khai nào cho thấy AI hay máy tính lượng tử phá được công nghệ mã hóa dùng để duyệt giao dịch Bitcoin. Ông ủng hộ phát triển bảo mật chống lượng tử, nhưng không đồng ý với một số thay đổi giao thức cụ thể hay việc đóng băng Bitcoin hiện có. Nhóm phân tích của Bernstein cũng đánh giá một cuộc tấn công quy mô lớn bằng AI khó xảy ra trên thực tế, xét về chi phí và điều kiện thực hiện."
        ]
      }
    ],
    "tags": ["Strategy", "Michael Saylor"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (8/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175792" }
  },
  {
    "slug": "fed-gan-chac-tang-lai-suat-ngay-9-12-xac-suat-94-6",
    "image": "/thumbs/fed-gan-chac-tang-lai-suat-ngay-9-12-xac-suat-94-6.jpg",
    "locale": "vi",
    "date": "2026-12-08",
    "kind": "news",
    "title": "Xác suất Fed tăng lãi suất ngày 9/12 ở mức 94,6%…thị trường lo chủ tịch Warsh im lặng",
    "excerpt": "Theo CME FedWatch, xác suất Fed tăng lãi suất 0,25 điểm phần trăm lên 4,00–4,25% ngày 9/12 là 94,6%. Chủ tịch Kevin Warsh ngừng đưa tín hiệu chính sách.",
    "summary": ["Theo CME FedWatch, xác suất Fed tăng lãi suất 0,25 điểm phần trăm lên 4,00–4,25% ngày 9/12 là 94,6%; tăng 0,5 điểm là 5,4%.", "Chủ tịch Fed Kevin Warsh ngừng định hướng chính sách trước (forward guidance), các thành viên Fed bất đồng về các lần tăng tiếp theo.", "Mỹ công bố chỉ số giá tiêu dùng (CPI) tháng 11 vào ngày 10/12."],
    "body": [
      {
        "p": [
          "Thị trường gần như chắc chắn Cục Dự trữ Liên bang Mỹ (Fed) sẽ tăng lãi suất trong tháng 12. Sự chú ý của nhà đầu tư chuyển sang Chủ tịch Kevin Warsh, người đang hạn chế đưa tín hiệu về bước tiếp theo.",
          "Theo công cụ CME FedWatch, xác suất Fed tăng lãi suất 0,25 điểm phần trăm, lên 4,00–4,25%/năm, tại cuộc họp ngày 9/12 là 94,6%. Xác suất tăng 0,5 điểm là 5,4%. Với cuộc họp ngày 27/1 năm sau, xác suất tăng tiếp là 64,8%, giữ nguyên là 31,8%.",
          "Warsh đã ngừng định hướng chính sách trước (forward guidance) và không đưa dự báo của mình vào biểu đồ chấm (dot plot) của các thành viên Fed. Bất đồng trong Fed vì thế lộ rõ: Chủ tịch Fed chi nhánh Dallas Lorie Logan cho rằng cần thêm ít nhất hai lần tăng 0,25 điểm; Thống đốc Christopher Waller muốn tăng 0,5 điểm ngay kỳ này nếu không có tín hiệu rõ cho tháng 1. Sau cuộc họp đầu tiên của Warsh hồi tháng 6, xác suất tăng lãi suất tháng 9 đã nhảy từ khoảng 30% lên hơn 50% chỉ trong một ngày.",
          "Một số ngân hàng lớn cho rằng áp lực đang dịu bớt. Nhóm chiến lược của Morgan Stanley do Michael Wilson dẫn dắt coi kỳ họp này là sự kiện cuối cùng giúp gỡ bỏ bất định cho thị trường cổ phiếu năm nay. Theo nhóm này, Mỹ mất 6.000 việc làm trong tháng 11 và lợi suất trái phiếu 10 năm vượt 5% ba phiên liền tuần trước, nên thị trường đã phản ánh tác động của thắt chặt. Goldman Sachs cũng dự báo lạm phát năm sau giảm mạnh khi áp lực từ thuế quan, cú sốc năng lượng và AI dịu bớt, dù chỉ số giá Fed ưa dùng tháng 10 vẫn tăng 3,8%, cao hơn nhiều mục tiêu 2%.",
          "Bitcoin (BTC) giao dịch quanh 47.400 USD, giảm 19,59% trong 7 ngày. Thắt chặt thêm có thể làm tăng chi phí cơ hội của việc giữ những tài sản không sinh lãi như Bitcoin và vàng. Mỹ sẽ công bố chỉ số giá tiêu dùng (CPI) tháng 11 vào ngày 10/12; J.P. Morgan Wealth Management cho rằng khi Warsh không đưa tín hiệu rõ ràng, biểu đồ chấm sẽ là căn cứ chính để đoán hướng chính sách tháng 1."
        ]
      }
    ],
    "tags": ["Fed", "lãi suất", "FOMC"],
    "coins": [],
    "author": "market",
    "source": { "name": "Blockmedia (8/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175900" }
  },
  {
    "slug": "xrpl-thu-chu-ky-uov-ripple-dua-muc-tieu-luong-tu-len-2027",
    "image": "/thumbs/xrpl-thu-chu-ky-uov-ripple-dua-muc-tieu-luong-tu-len-2027.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "XRP Ledger thử thêm chữ ký chống lượng tử UOV không dừng mạng…Ripple kéo mục tiêu lên 2027",
    "excerpt": "Quỹ XRP Ledger thay khóa ký của 6 validator trên AlphaNet sang thuật toán UOV trong khi mạng vẫn chạy liên tục. Ripple đưa mục tiêu sẵn sàng trước máy tính lượng tử từ 2028 lên 2027.",
    "summary": ["Ngày 5/12, Quỹ XRP Ledger thay khóa ký của 6 validator trên mạng thử nghiệm AlphaNet sang thuật toán UOV, sổ cái vẫn chạy liên tục.", "Chữ ký UOV chỉ 135 byte, khoảng 1/18 so với ML-DSA-44, nhưng khóa công khai lên tới 46.591 byte.", "Brad Garlinghouse đưa mục tiêu bảo mật lượng tử của Ripple từ 2028 lên 2027; thuật toán cho mạng chính chưa được chọn."],
    "body": [
      {
        "p": [
          "XRP Ledger (XRPL) hoàn tất thử nghiệm thứ hai về chữ ký chống lượng tử mà không phải dừng mạng.",
          "Ngày 5/12, Quỹ XRP Ledger lần lượt thay khóa ký của 6 nút xác thực (validator) trên mạng thử nghiệm AlphaNet sang thuật toán UOV (Unbalanced Oil and Vinegar), một loại chữ ký dựa trên đa thức nhiều biến. Sổ cái không ngừng hoạt động trong suốt quá trình, và giao dịch chuyển XRP thử nghiệm từ tài khoản dùng chữ ký mới được xử lý bình thường. Trước đó, ngày 3/12, quỹ đã thử chuyển sang ML-DSA-44, thuật toán dựa trên Dilithium do NIST chuẩn hóa.",
          "Điểm mạnh của UOV là chữ ký nhỏ: 135 byte, chỉ khoảng 1/18 so với 2.420 byte của ML-DSA-44, giúp giảm dữ liệu phải truyền khi xử lý giao dịch. Đổi lại, khóa công khai UOV dài 46.591 byte, gấp khoảng 35,5 lần ML-DSA-44 (1.312 byte). Quỹ đề xuất đăng ký khóa công khai lên sổ cái một lần rồi các giao dịch sau chỉ dẫn chiếu bằng một mã định danh ngắn. Thuật toán được thử tiếp theo là Falcon-512, vốn cân bằng hơn giữa kích thước khóa và chữ ký. Mã nguồn liên quan đã được công bố.",
          "Phía Ripple cũng tăng tốc. CEO Brad Garlinghouse đưa mục tiêu sẵn sàng trước máy tính lượng tử từ năm 2028 lên năm 2027, sau khuyến nghị mới của NSA về việc chuyển đổi hệ mật mã. Ông cho biết tài khoản XRPL hiện đã có thể đổi khóa ký mà vẫn giữ nguyên địa chỉ ví, và Ripple sẽ công bố lộ trình trước cuối năm 2026.",
          "Để lên mạng chính, công nghệ này còn phải qua thêm kiểm chứng và bỏ phiếu: mọi sửa đổi giao thức XRPL cần hơn 80% validator tin cậy ủng hộ, duy trì liên tục 2 tuần. Theo tài liệu kỹ thuật của Quỹ XRP Ledger, các thuật toán đang thử vẫn ở giai đoạn thí nghiệm và chưa có lựa chọn nào cho XRPL."
        ]
      }
    ],
    "tags": ["lượng tử", "XRPL", "Ripple"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Blockmedia (7/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175628" }
  },
  {
    "slug": "giao-dich-trung-binh-tren-xrp-ledger-tang-len-35-xrp",
    "image": "/thumbs/giao-dich-trung-binh-tren-xrp-ledger-tang-len-35-xrp.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "Giao dịch trung bình trên XRP Ledger tăng gần 6 lần trong một năm…từ 6 lên 35 XRP",
    "excerpt": "Theo số liệu của Evernorth, quy mô giao dịch trung bình trên XRP Ledger quý 3/2026 khoảng 35 XRP, so với 6 XRP cùng kỳ năm 2025.",
    "summary": ["Quy mô giao dịch trung bình trên XRP Ledger quý 3/2026 khoảng 35 XRP, tăng gần 6 lần so với 6 XRP quý 3/2025.", "Số liệu đến từ Evernorth, công ty nắm giữ XRP làm tài sản dự trữ, được BSCN chia sẻ trên X ngày 5/12.", "Con số trung bình chưa cho biết ai đứng sau mức tăng; câu hỏi về vai trò của tổ chức vẫn còn mở."],
    "body": [
      {
        "p": [
          "Mỗi giao dịch trên XRP Ledger (XRPL) đang chuyển lượng XRP lớn hơn nhiều so với một năm trước.",
          "Ngày 5/12, trang tin BSCN (@BSCNews) đăng trên X số liệu của Evernorth, một công ty nắm giữ XRP làm tài sản dự trữ (XRP treasury). Theo đó, quy mô giao dịch trung bình trên XRPL trong quý 3/2026 vào khoảng 35 XRP, trong khi cùng kỳ năm 2025 chỉ là 6 XRP. Mức tăng gần 6 lần trong một năm.",
          "BSCN đặt câu hỏi liệu các tổ chức tài chính có đang chiếm phần lớn hơn trong hoạt động của mạng hay không. Tổ chức thường chuyển lượng tiền lớn hơn nhiều so với nhà đầu tư cá nhân, nên sự tham gia của họ có thể kéo quy mô giao dịch trung bình lên.",
          "Dù vậy, mức trung bình chỉ phản ánh mỗi giao dịch chuyển bao nhiêu XRP chứ không nói ai đứng sau. Để kết luận tổ chức là động lực chính, cần đối chiếu thêm khối lượng giao dịch, cơ cấu ví và số người dùng hoạt động.",
          "Trong cộng đồng XRP, tài khoản Carola Boys cho rằng các tổ chức trước đây ngần ngại vì vụ kiện giữa Ripple và Ủy ban Chứng khoán Mỹ (SEC) làm tình trạng pháp lý của XRP chưa rõ. Người này cho rằng nhà đầu tư cá nhân đã vào trước, và một số có thể bán XRP trước khi các tổ chức lớn tăng vị thế."
        ]
      }
    ],
    "tags": ["XRPL", "on-chain", "Evernorth"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (7/12/2026)", "url": "https://timestabloid.com/xrp-ledger-transactions-are-getting-bigger-heres-what-is-happening/" }
  },
  {
    "slug": "bitcoin-lo-thuc-hien-18-ty-usd-trong-3-ngay-lon-nhat-lich-su",
    "image": "/thumbs/bitcoin-lo-thuc-hien-18-ty-usd-trong-3-ngay-lon-nhat-lich-su.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "Bitcoin ghi nhận khoản lỗ thực hiện ròng 18 tỷ USD trong 3 ngày…lớn nhất lịch sử",
    "excerpt": "Theo CryptoQuant, lỗ thực hiện ròng của Bitcoin trong 3 ngày lên 18 tỷ USD, cao nhất từ trước đến nay. 61,16% nguồn cung đang ở vùng lỗ, mức cao nhất kể từ tháng 8/2015.",
    "summary": ["Lỗ thực hiện ròng của Bitcoin trong 3 ngày gần nhất đạt 18 tỷ USD, lớn nhất trong lịch sử, theo CryptoQuant.", "Ngày 5/12, người nắm giữ dài hạn chiếm khoảng 30% trong 7,08 tỷ USD lỗ thực hiện; 61,16% nguồn cung nằm trong vùng lỗ.", "Nhu cầu Bitcoin 30 ngày ước tính âm 331.000 BTC; lượng BTC trong ETF giao ngay Mỹ giảm 89.700 BTC từ đầu năm."],
    "body": [
      {
        "p": [
          "Đợt Bitcoin (BTC) rơi xuống mức thấp của vùng 40.000 USD đã tạo ra khoản lỗ thực hiện lớn nhất trong lịch sử của đồng tiền này.",
          "Theo công ty phân tích on-chain CryptoQuant ngày 7/12, lỗ thực hiện ròng của Bitcoin trong 3 ngày gần nhất lên tới 18 tỷ USD. Chỉ số lãi/lỗ thực hiện ròng (NRPL) tính chênh lệch giữa giá lúc coin được chuyển trên chuỗi và giá lần chuyển trước đó. Chỉ số này phản ánh lượng coin thực sự di chuyển, nhưng có thể gồm cả việc chuyển tài sản giữa các ví, nên không phải toàn bộ là lỗ do bán.",
          "Người nắm giữ dài hạn cũng chốt lỗ. Theo Glassnode, ngày 5/12, tổng lỗ thực hiện của Bitcoin là 7,08 tỷ USD, trong đó khoảng 2,12 tỷ USD (30%) đến từ nhóm nắm giữ dài hạn. Cũng ngày này, theo CryptoQuant, 61,16% tổng nguồn cung Bitcoin ở trong vùng lỗ, mức cao nhất kể từ tháng 8/2015, vượt cả các đợt thị trường giá xuống năm 2018 và 2022.",
          "Lực mua mới lại yếu. Báo cáo tuần của CryptoQuant ước tính nhu cầu Bitcoin tính theo 30 ngày ở mức âm 331.000 BTC. Lượng Bitcoin trong các quỹ ETF giao ngay tại Mỹ đã giảm 89.700 BTC từ đầu năm.",
          "Một số ý kiến coi đây là giai đoạn đầu hàng (capitulation); trong các đợt giá xuống trước, đã có trường hợp đáy hình thành sau khi lực bán cạn kiệt qua những đợt chốt lỗ cực lớn. Nhưng cũng có nhận định rằng chỉ lực bán giảm thì chưa đủ cho một đợt hồi bền vững, khi lo ngại về an toàn kỹ thuật của Bitcoin chưa được giải tỏa và lượng BTC trong ETF giao ngay vẫn giảm. Glassnode cho biết trong đợt hồi gần đây, nhà đầu tư giao ngay mua ở vùng thấp trước và bên phái sinh theo sau, và để hồi phục bền vững thì thị trường giao ngay phải dẫn dắt lực mua."
        ]
      }
    ],
    "tags": ["on-chain", "CryptoQuant", "Glassnode"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (7/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175621" }
  },
  {
    "slug": "17950-bitcoin-dao-dau-lan-dau-di-chuyen-sau-16-nam",
    "image": "/thumbs/17950-bitcoin-dao-dau-lan-dau-di-chuyen-sau-16-nam.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "17.950 Bitcoin đào từ thời đầu lần đầu di chuyển trong năm nay…một thợ đào chuyển 14.650 BTC",
    "excerpt": "Theo Strive, 17.950 BTC đào trong giai đoạn mẫu Patoshi và cuối năm 2010 đã di chuyển lần đầu trong năm nay, 15.100 BTC trong số đó chỉ trong một tuần qua.",
    "summary": ["Strive cho biết 17.950 BTC đào thời đầu đã di chuyển lần đầu trong năm nay; 15.100 BTC (84%) trong tuần qua, 4.100 BTC trong 24 giờ.", "Một thợ đào hoạt động từ cuối 2009 đến đầu 2010 đã chuyển tổng cộng 14.650 BTC, khoảng 681 triệu USD.", "Trong 38.955 BTC 'ngủ' trên 7 năm di chuyển tuần qua, chỉ 2% vào sàn, theo CryptoQuant."],
    "body": [
      {
        "p": [
          "Lượng Bitcoin (BTC) đào từ những năm đầu tiên đang lần lượt di chuyển sau khoảng 16 năm nằm yên.",
          "Ngày 7/12, Strive, công ty dùng Bitcoin làm tài sản dự trữ, cho biết 17.950 BTC đào trong giai đoạn có mẫu Patoshi và cuối năm 2010 đã di chuyển lần đầu trong năm nay. Trong đó, 15.100 BTC (84%) di chuyển trong một tuần qua, riêng 24 giờ gần nhất là 4.100 BTC. Patoshi là mẫu đào thời đầu được cho là của Satoshi Nakamoto, nhưng việc coin từ giai đoạn này di chuyển không có nghĩa là Satoshi chuyển tài sản.",
          "Theo nhà phân tích on-chain Ember, một thợ đào hoạt động từ cuối 2009 đến đầu 2010 đến nay đã chuyển tổng cộng 14.650 BTC, khoảng 681 triệu USD, gấp hơn 4 lần con số 3.250 BTC ghi nhận ngày 4/12.",
          "Thị trường chú ý nhiều hơn đến khả năng đây là chuyển ví để tăng bảo mật, thay vì bán ra. Theo CryptoQuant, tuần qua 11.485 BTC đào từ hơn 15 năm trước đã di chuyển; tổng lượng coin 'ngủ' trên 7 năm di chuyển là 38.955 BTC, nhưng chỉ 2% vào sàn giao dịch. Theo Galaxy Research, Binance gần đây cũng chuyển khoảng 340.000 BTC, trị giá khoảng 15 tỷ USD, sang địa chỉ SegWit mới chưa lộ khóa công khai.",
          "Lý do được nhắc đến là máy tính lượng tử. Phần thưởng đào thời đầu chủ yếu nằm ở dạng địa chỉ P2PK, để lộ khóa công khai trực tiếp trên blockchain; về lý thuyết, máy tính lượng tử đủ mạnh có thể suy ra khóa riêng từ khóa công khai. Strive cho rằng coin lâu không giao dịch không có nghĩa là đã mất vĩnh viễn, và dự báo khi nâng cấp chống lượng tử tiến triển, sẽ có thêm coin thời đầu di chuyển."
        ]
      }
    ],
    "tags": ["on-chain", "lượng tử", "Patoshi"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (7/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175492" }
  },
  {
    "slug": "etf-bitcoin-giao-ngay-my-rut-rong-1-8-ty-usd-mot-tuan",
    "image": "/thumbs/etf-bitcoin-giao-ngay-my-rut-rong-1-8-ty-usd-mot-tuan.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "ETF Bitcoin giao ngay tại Mỹ bị rút ròng 1,8 tỷ USD trong một tuần…lớn thứ hai từ khi ra mắt",
    "excerpt": "Từ 30/11 đến 4/12, các quỹ ETF Bitcoin giao ngay tại Mỹ bị rút ròng 1,799 tỷ USD. ETF Ethereum giao ngay bị rút ròng tuần thứ 10 liên tiếp.",
    "summary": ["Các quỹ ETF Bitcoin giao ngay tại Mỹ bị rút ròng 1,799 tỷ USD trong tuần 30/11–4/12, mức tuần lớn thứ hai từ khi ra mắt.", "ETF Ethereum giao ngay bị rút ròng 365 triệu USD, tuần thứ 10 liên tiếp.", "Thị trường chờ cuộc họp FOMC của Fed ngày 8–9/12."],
    "body": [
      {
        "p": [
          "Dòng tiền rời các quỹ ETF Bitcoin giao ngay tại Mỹ trong tuần qua đạt mức lớn thứ hai kể từ khi loại quỹ này ra mắt.",
          "Theo SoSoValue và một số nguồn dữ liệu khác, từ 30/11 đến 4/12 (giờ Mỹ), các quỹ ETF Bitcoin giao ngay bị rút ròng tổng cộng 1,799 tỷ USD. Đây là tuần rút ròng lớn thứ hai trong lịch sử của nhóm quỹ này.",
          "Ethereum cũng không khá hơn. Cùng kỳ, ETF Ethereum giao ngay tại Mỹ bị rút ròng 365 triệu USD, kéo dài chuỗi rút ròng lên 10 tuần liên tiếp. Cộng cả hai, khoảng 2,164 tỷ USD đã rời các quỹ ETF Bitcoin và Ethereum chỉ trong một tuần.",
          "Đợt rút vốn diễn ra khi giá Bitcoin giảm mạnh. Lo ngại AI có thể phá mã cùng bất ổn kinh tế vĩ mô được cho là đã khiến nhà đầu tư tránh tài sản rủi ro. Kênh từng đưa vốn từ Phố Wall vào crypto giờ chạy theo chiều ngược lại: tiền rút khỏi quỹ biến thành lệnh bán Bitcoin, Ethereum trên thị trường.",
          "Cuộc họp của Ủy ban Thị trường Mở Liên bang (FOMC) ngày 8–9/12 đang được theo dõi sát. Theo một số chuyên gia, dòng tiền có thể tiếp tục rời ETF nếu Fed giữ giọng điệu thắt chặt trong khi lo ngại về bảo mật tài sản số chưa lắng xuống."
        ]
      }
    ],
    "tags": ["ETF", "FOMC"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (7/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175588" }
  },
  {
    "slug": "elon-musk-bitcoin-tang-so-bit-ma-hoa-khong-can-so",
    "image": "/thumbs/elon-musk-bitcoin-tang-so-bit-ma-hoa-khong-can-so.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "Elon Musk: \"Bitcoin vẫn còn đủ thời gian\"…tăng số bit mã hóa thì siêu trí tuệ cũng khó phá",
    "excerpt": "Elon Musk nói không cần lo về bảo mật Bitcoin: nâng hệ mã hóa từ 256 bit lên 448 bit là đủ để AI siêu trí tuệ không phá được trong thời gian rất dài.",
    "summary": ["Elon Musk nói trên Tim Pool Show rằng \"Bitcoin vẫn còn đủ thời gian\" trước lo ngại AI phá mã.", "Ông thừa nhận mã hóa dựa trên phân tích thừa số và đường cong elliptic đã yếu hơn trước, nhưng cho rằng tăng số bit là cách khắc phục.", "Theo Musk, nâng từ 256 bit lên 448 bit đủ để siêu trí tuệ AI không giải được trong thời gian rất dài."],
    "body": [
      {
        "p": [
          "Elon Musk tiếp tục nói rằng không cần lo lắng về bảo mật của Bitcoin (BTC), giữa lúc thị trường lo AI có thể phá mã.",
          "Trong tập Tim Pool Show phát trên YouTube ngày 7/12, khi người dẫn chương trình nhắc đến tin đồn đã phát hiện lỗ hổng mã hóa giữa lúc giá Bitcoin giảm và cho rằng tin này không chính xác, Musk trả lời: \"Bitcoin vẫn còn đủ thời gian.\"",
          "Musk thừa nhận các phương pháp mã hóa dựa trên phân tích thừa số hoặc đường cong elliptic (elliptic curve) nay đã dễ tổn thương hơn trước. Nhưng theo ông, có thể xử lý bất cứ lúc nào bằng một cách đơn giản là tăng số bit mã hóa. Ông nêu ví dụ: chỉ cần nâng hệ 256 bit lên 448 bit thì ngay cả siêu trí tuệ AI cũng không giải được trong thời gian rất dài.",
          "Ông cho rằng khó khăn thực sự của mật mã học không nằm ở việc phá mã, mà ở chi phí đi kèm: dữ liệu truyền tải nặng hơn, băng thông tăng và lượng tính toán để mã hóa, giải mã lớn hơn. Musk nói mình lên tiếng không phải vì ủng hộ Bitcoin, mà vì thật sự không có lý do để lo, và mọi người không cần hoảng sợ quá mức.",
          "Ở phần khác của cuộc trò chuyện, Musk nói siêu trí tuệ AI đã xuất hiện. Ông dẫn khả năng giải toán của AI, cho rằng AI đã đạt đến mức giải được những bài toán khó như giả thuyết Riemann, và tập hợp bài toán AI chưa giải được nay nhỏ hơn nhiều so với tập AI giải được."
        ]
      }
    ],
    "tags": ["Elon Musk", "bảo mật", "lượng tử"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (7/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175597" }
  },
  {
    "slug": "saylor-strategy-co-the-ban-bitcoin-quan-ly-von-thuc-dung",
    "image": "/thumbs/saylor-strategy-co-the-ban-bitcoin-quan-ly-von-thuc-dung.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "Saylor: Strategy có thể bán Bitcoin…đã bán 6.948 BTC trong năm nay",
    "excerpt": "Michael Saylor nói Strategy sẵn sàng bán Bitcoin khi cần, chuyển sang quản lý vốn thực dụng. Từ cuối tháng 5 đến đầu tháng 8, công ty đã bán 6.948 BTC.",
    "summary": ["Michael Saylor nói thị trường cần thấy Strategy sẵn sàng bán Bitcoin, không chỉ giữ mãi.", "Từ cuối tháng 5 đến đầu tháng 8, Strategy đã bán 6.948 BTC, thu khoảng 431,8 triệu USD để trả cổ tức cổ phiếu ưu đãi và mua lại STRC.", "Strategy hiện nắm 852.500 BTC, giá mua bình quân 75.424 USD."],
    "body": [
      {
        "p": [
          "Strategy, công ty từ lâu coi Bitcoin (BTC) gần như tài sản giữ vĩnh viễn, nói rõ lại rằng có thể bán Bitcoin tùy tình hình thị trường.",
          "Trong cuộc phỏng vấn với Risk Reversal Media ngày 6/12 (giờ Mỹ), chủ tịch Michael Saylor nêu một bài học từ đợt thị trường giá xuống: \"Thị trường cần thấy chúng tôi sẵn sàng chuyển Bitcoin thành tiền mặt, không chỉ giữ mãi.\" Ông nói tháng 7/2025, công ty còn theo đường lối tối đa hóa Bitcoin, chưa có quỹ tiền mặt, chưa trả cổ tức hằng ngày, chưa có chương trình mua lại. \"Giờ chúng tôi thực dụng hơn nhiều. Chúng tôi có thể mua bán đô la, mua bán Bitcoin, mua bán cổ phiếu và sản phẩm tín dụng\", Saylor nói.",
          "Phát biểu được đưa ra sau hai cú sốc. MSCI đã loại cổ phiếu Strategy khỏi chỉ số MSCI ACWI IMI, hiệu lực từ 1/12, khi lần đầu áp dụng tiêu chí \"công ty không hoạt động kinh doanh\" (non-operating company); Metaplanet cũng bị loại. Cuối tuần qua, Bitcoin xuống quanh 40.000 USD. Cổ phiếu MSTR đóng cửa ở 64,40 USD, thấp nhất khoảng ba năm, và khoản lỗ chưa thực hiện trên Bitcoin của công ty lúc đó lên khoảng 23 tỷ USD.",
          "Strategy hiện nắm 852.500 BTC, tổng chi phí mua khoảng 64,299 tỷ USD, giá bình quân 75.424 USD mỗi BTC.",
          "Việc bán đã diễn ra từ trước. Từ cuối tháng 5 đến đầu tháng 8 năm nay, công ty bán tổng cộng 6.948 BTC, thu khoảng 431,8 triệu USD, dùng để trả cổ tức cổ phiếu ưu đãi và mua lại STRC. Lần bán đầu tiên vào 26–31/5 chỉ gồm 32 BTC, giá bình quân 77.135 USD. Các đợt lớn hơn theo sau: 1.363 BTC cuối tháng 6, 2.225 BTC đầu tháng 7, 1.638 BTC cuối tháng 7 và 1.690 BTC đầu tháng 8.",
          "Phát biểu của Saylor có thể được hiểu là thông điệp rằng Strategy vẫn trả được cổ tức, lãi và mua lại chứng khoán của mình ngay cả khi giá Bitcoin và cổ phiếu MSTR cùng giảm mạnh."
        ]
      }
    ],
    "tags": ["Strategy", "Michael Saylor", "MSCI"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (7/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175566" }
  },
  {
    "slug": "von-chu-so-huu-tether-co-the-giam-75-galaxy-khong-thay-ban-btc",
    "image": "/thumbs/von-chu-so-huu-tether-co-the-giam-75-galaxy-khong-thay-ban-btc.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "Vốn chủ sở hữu của Tether ước giảm tới 75%…Galaxy: không thấy dấu hiệu bán BTC",
    "excerpt": "Galaxy Research ước tính vốn chủ sở hữu của Tether có thể giảm từ 7,95 tỷ USD xuống 2–3 tỷ USD sau đợt giảm giá Bitcoin, nhưng ví Bitcoin của Tether không có dấu hiệu bán ra.",
    "summary": ["Galaxy Research ước tính vốn chủ sở hữu của Tether giảm từ 7,95 tỷ USD xuống 2–3 tỷ USD, tức khoảng 62–75%.", "Các ví được xác định của Tether vẫn giữ 96.932 BTC, không đổi từ 22/10.", "Lượng USDT lưu hành chỉ giảm 270 triệu USD từ 1/12 đến 4/12, chưa có dấu hiệu rút tiền ồ ạt."],
    "body": [
      {
        "p": [
          "Đà giảm của Bitcoin (BTC) làm dấy lên lo ngại về sức khỏe tài chính của Tether, nhà phát hành stablecoin lớn nhất thế giới. Dữ liệu on-chain chưa cho thấy Tether bán Bitcoin.",
          "Ngày 5/12 (giờ Mỹ), giữa lo ngại AI và máy tính lượng tử đe dọa hệ mã hóa, Bitcoin có lúc xuống dưới 41.000 USD, thấp nhất kể từ tháng 1/2024. Matt Dines, giám đốc đầu tư của Build Markets, cho rằng Tether có thể đã bán lượng lớn Bitcoin để giảm áp lực tài chính, góp phần đẩy giá xuống.",
          "Alex Thorn, trưởng bộ phận nghiên cứu của Galaxy, phản bác trên X. Theo phân tích của ông, các ví được xác định thuộc Tether giữ 96.932 BTC, khoảng 97% trong tổng 100.060 BTC mà Tether công bố cuối tháng 9. Số dư này không đổi kể từ đợt chuyển ví định kỳ ngày 22/10.",
          "Thorn vẫn đồng ý rằng tài chính của Tether có thể đã yếu đi. Vốn chủ sở hữu 7,95 tỷ USD cuối tháng 9 có thể chỉ còn 2–3 tỷ USD nếu tính theo giá tài sản hiện nay, giảm khoảng 62–75%. Tuần trước, giá Bitcoin giảm làm giá trị dự trữ của Tether mất khoảng 1,7 tỷ USD, nhưng giá vàng hồi phục bù lại khoảng 700 triệu USD.",
          "Theo Thorn, Tether ít có lý do bán Bitcoin để đáp ứng yêu cầu rút tiền vì đang nắm khoảng 140 tỷ USD trái phiếu ngắn hạn Mỹ và hợp đồng mua lại đảo ngược (reverse repo). Từ 1/12 đến 4/12, lượng USDT lưu hành chỉ giảm 270 triệu USD, và mức chiết khấu của USDT so với đô la vẫn trong biên độ thường thấy.",
          "Thorn không loại trừ khả năng Tether đã phòng hộ trên thị trường phái sinh, hoặc giao dịch khoảng 3.000 BTC nằm ở các địa chỉ chưa được xác định thuộc Tether."
        ]
      }
    ],
    "tags": ["Tether", "USDT", "Galaxy"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (7/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175551" }
  },
  {
    "slug": "bitcoin-hoi-46000-usd-openai-anthropic-noi-lo-hong-khong-moi",
    "image": "/thumbs/bitcoin-hoi-46000-usd-openai-anthropic-noi-lo-hong-khong-moi.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "Bitcoin hồi lên 46.000 USD…OpenAI và Anthropic nói lỗ hổng mật mã không phải mối đe dọa mới",
    "excerpt": "Bitcoin tăng 7,53% lên 46.228 USD sau tuyên bố chung của OpenAI và Anthropic. Standard Chartered hạ mục tiêu cuối năm từ 100.000 xuống 60.000 USD.",
    "summary": ["Bitcoin tăng 7,53% trong 24 giờ, lên 46.228 USD trên Binance sáng 7/12 (giờ Hàn Quốc).", "OpenAI và Anthropic ra tuyên bố chung: lỗ hổng toán học được phát hiện không phải mối đe dọa mới, không ảnh hưởng tiêu chuẩn mật mã hậu lượng tử của NIST.", "Standard Chartered hạ mục tiêu giá Bitcoin cuối năm từ 100.000 USD xuống 60.000 USD."],
    "body": [
      {
        "p": [
          "Bitcoin (BTC) bật tăng trở lại sau đợt giảm vì lo ngại hệ mật mã bị phá.",
          "Lúc 8 giờ 7 phút sáng 7/12 (giờ Hàn Quốc), Bitcoin giao dịch ở 46.228 USD trên Binance, tăng 7,53% so với 24 giờ trước. Cùng lúc, Ethereum (ETH) tăng 8,62% lên 1.436 USD và XRP tăng 5,34% lên 0,77 USD. Tổng vốn hóa thị trường crypto tăng 2,25%, lên khoảng 1.720,5 tỷ USD.",
          "Trong 24 giờ, khoảng 308,75 triệu USD vị thế Bitcoin bị thanh lý, trong đó gần 65% là lệnh bán khống (short). Toàn thị trường có khoảng 516,9 triệu USD bị thanh lý.",
          "Đà hồi phục diễn ra sau tuyên bố chung của OpenAI và Anthropic ngày 6/12 (giờ Mỹ). Hai công ty cho biết lỗ hổng toán học mới được phát hiện trong một số hệ mật mã dùng cho bảo mật internet đã tồn tại từ trước, không ảnh hưởng đến tiêu chuẩn mật mã hậu lượng tử của Viện Tiêu chuẩn và Công nghệ Mỹ (NIST) và không phải mối đe dọa tức thời. Nhóm nghiên cứu của OpenAI cũng bác bỏ tin đồn máy tính thường đã giải được một số bài toán với hiệu quả ngang máy tính lượng tử. Dù vậy, hai công ty vẫn có kế hoạch đẩy nhanh việc chuyển sang chuẩn mật mã hậu lượng tử đến giữa năm sau.",
          "Trước đó, Bitcoin đã mất khoảng 30% trong bốn ngày kể từ khi lo ngại về bảo mật lan rộng, xuống gần mức thấp nhất trong ba năm.",
          "Triển vọng trung hạn vẫn bị hạ. Standard Chartered giảm mục tiêu giá Bitcoin cuối năm từ 100.000 USD xuống 60.000 USD, với lý do rủi ro bảo mật của các ví Bitcoin hiện có trước tiến bộ của AI và điện toán lượng tử. Geoffrey Kendrick, trưởng bộ phận nghiên cứu tài sản số của ngân hàng, ước tính khoảng 2 triệu bitcoin đang nằm trong các ví tự lưu ký đã lộ khóa công khai, và có thể bị đánh cắp nếu công nghệ tính toán đủ mạnh để suy ra khóa riêng. Theo ông, rủi ro này có thể vượt qua, nhưng cấu trúc phi tập trung của Bitcoin khiến việc phối hợp ứng phó trở nên khó khăn, vì từng người nắm giữ phải tự chuyển coin sang ví an toàn hơn."
        ]
      }
    ],
    "tags": ["lượng tử", "thị trường"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (7/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175415" }
  },
  {
    "slug": "quy-etf-xrp-tai-my-8-ngay-khong-rut-rong",
    "image": "/thumbs/quy-etf-xrp-tai-my-8-ngay-khong-rut-rong.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "Quỹ ETF XRP tại Mỹ 8 ngày liền không bị rút ròng…trong khi ETF Bitcoin, Ethereum bị rút vốn mạnh",
    "excerpt": "Theo Levi Rietveld, các quỹ ETF XRP niêm yết tại Mỹ không bị rút ròng 8 ngày liên tiếp. Vị thế mở hợp đồng XRP trên CME giảm 14,3%, XRPL ra phiên bản 3.5.",
    "summary": ["Các quỹ ETF XRP tại Mỹ ghi nhận 8 ngày liên tiếp không bị rút ròng, theo nhà phân tích Levi Rietveld.", "Vị thế mở hợp đồng tương lai XRP trên CME giảm 14,3% trong một tuần, theo dữ liệu CFTC.", "XRP Ledger phát hành phiên bản 3.5, tăng bảo mật và xử lý tình trạng đóng sổ cái chậm."],
    "body": [
      {
        "p": [
          "Các quỹ ETF XRP niêm yết tại Mỹ ghi nhận 8 ngày liên tiếp không bị rút ròng, theo nhà phân tích Levi Rietveld, giữa lúc quỹ ETF Bitcoin và Ethereum bị rút mạnh.",
          "Ngày 5/12, nhà phân tích Levi Rietveld (@LeviCryptoGuy) của kênh Crypto Crusaders đăng video trên X, so sánh biểu đồ giá với số liệu từ hồ sơ công bố của các tổ chức. Theo anh, ngoài chuỗi 8 ngày không rút ròng, các quỹ ETF XRP còn hút 2,83 tỷ USD vốn mới và giữ lại gần 1 tỷ USD. Rietveld gọi đây là dòng vốn \"bám trụ\", không rời đi khi thị trường bán tháo.",
          "Dữ liệu của Ủy ban Giao dịch hàng hóa tương lai Mỹ (CFTC) tuần qua cho thấy vị thế mở hợp đồng tương lai XRP trên CME giảm 14,3%. Trong khi các quỹ đòn bẩy không rời vị thế mua ròng, nhóm quản lý tài sản đang bán khống lượng tương đương 50,2 triệu XRP.",
          "Cùng thời gian, XRP Ledger phát hành phiên bản 3.5, tăng cường bảo mật mạng và xử lý tình trạng đóng sổ cái chậm.",
          "Rietveld chốt lại bằng ba yếu tố: vốn ETF bám trụ, áp lực bán khống hạ nhiệt và sổ cái lõi vững. Anh kết thúc video bằng câu hỏi người xem đang mua khi giá giảm hay hoảng loạn trước biểu đồ.",
          "Giá XRP gần đây đã xuống dưới 0,85 USD. Theo một số nhận định trên thị trường, số liệu ETF cho thấy dòng tiền tổ chức chưa đi theo đà bán của thị trường; dữ liệu dòng vốn ETF trong các phiên tới sẽ cho biết xu hướng này có giữ được không."
        ]
      }
    ],
    "tags": ["ETF", "CME"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (6/12/2026)", "url": "https://timestabloid.com/xrp-just-defied-the-market-heres-what-happened/" }
  },
  {
    "slug": "xrpl-alphanet-chu-ky-chong-luong-tu-giao-dich-dau-tien",
    "image": "/thumbs/xrpl-alphanet-chu-ky-chong-luong-tu-giao-dich-dau-tien.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "XRP Ledger thử chữ ký chống lượng tử…ví Dilithium gửi giao dịch đầu tiên",
    "excerpt": "Mạng thử nghiệm AlphaNet chuyển cả 21 khóa sang chữ ký ML-DSA-44 rồi gửi thanh toán đầu tiên bằng ví Dilithium. Chưa có ngày cho mạng chính.",
    "summary": ["Mạng thử nghiệm AlphaNet của XRP Ledger chuyển cả 21 khóa sang chữ ký chống lượng tử ML-DSA-44 (Dilithium).", "Sau đó một ví Dilithium gửi thành công giao dịch thanh toán, mạng không dừng lần nào.", "Thử nghiệm chỉ trên AlphaNet, chưa có ngày áp dụng cho mạng chính."],
    "body": [
      {
        "p": [
          "Mạng thử nghiệm AlphaNet của XRP Ledger vừa chuyển toàn bộ khóa sang chữ ký chống lượng tử và gửi giao dịch thanh toán đầu tiên bằng loại chữ ký này.",
          "Cả 21 khóa vận hành mạng giờ dùng ML-DSA-44, thuật toán chữ ký Dilithium do Viện Tiêu chuẩn và Công nghệ Mỹ (NIST) chuẩn hóa, theo Denis Angell, giám đốc công nghệ (CTO) của Quỹ XRP Ledger. Các validator được chuyển lần lượt, và mỗi bước chỉ tiếp tục khi mạng còn đồng thuận, với sổ cái mới nhất chưa quá 10 giây tuổi.",
          "Khi tất cả khóa đã chuyển xong, một ví Dilithium gửi giao dịch thanh toán thành công. Theo Angell, mạng không dừng lần nào trong suốt quá trình. Ngày 4/12, nhà bình luận Archie (@Archie_XRPL) chia sẻ tin này trên X với dòng chữ \"Quantum safe XRP just sent its first payment\".",
          "Bài thử tiếp theo là UOV, một thuật toán ứng viên của NIST. Trước đó các khóa sẽ quay về secp256k1, loại chữ ký mạng chính đang dùng, theo Angell. Điểm khác của UOV nằm ở kích thước: chữ ký chỉ 135 byte so với 2.420 byte của ML-DSA-44, đổi lại khóa công khai nặng 46.591 byte. Khóa này chỉ cần gửi một lần; về sau mỗi giao dịch dẫn chiếu đến nó bằng mã nhận diện 21 hoặc 33 byte.",
          "Thử nghiệm diễn ra sau khi CEO Ripple Brad Garlinghouse đưa mục tiêu sẵn sàng trước máy tính lượng tử lên năm 2027, sớm hơn mục tiêu 2028 trước đó, và gọi đây là yêu cầu tối thiểu với mọi bên trong crypto. Khuyến cáo gần đây của NSA về mật mã hậu lượng tử từng kéo XRP xuống dưới 0,85 USD.",
          "Angell xác nhận thử nghiệm chỉ giới hạn trong AlphaNet và chưa có ngày đưa lên mạng chính. Sự đánh đổi giữa các loại chữ ký này đang được cộng đồng validator xem xét kỹ hơn."
        ]
      }
    ],
    "tags": ["lượng tử", "XRPL"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (6/12/2026)", "url": "https://timestabloid.com/quantum-safe-xrp-just-sent-its-first-payment-you-need-to-see-this/" }
  },
  {
    "slug": "bank-of-america-bang-sang-che-co-xrp-ledger",
    "image": "/thumbs/bank-of-america-bang-sang-che-co-xrp-ledger.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "Bank of America được cấp bằng sáng chế có XRP Ledger…ghi thẳng trong yêu cầu bảo hộ",
    "excerpt": "Bằng sáng chế US 12,818,334 B1 của Bank of America nêu XRP Ledger trong yêu cầu bảo hộ chính; theo người phát hiện, tài liệu còn nhắc thuật toán đồng thuận RPCA. Không có dấu hiệu về sản phẩm hay việc mua XRP.",
    "summary": ["Bank of America được cấp bằng sáng chế Mỹ US 12,818,334 B1 ngày 1/12/2026.", "XRP Ledger được nêu trong yêu cầu bảo hộ số 1; theo Moonstrong, yêu cầu số 9 nhắc thuật toán RPCA.", "Tài liệu không cho thấy ngân hàng đã triển khai sản phẩm, hợp tác với Ripple hay mua XRP."],
    "body": [
      {
        "p": [
          "Bank of America vừa được cấp một bằng sáng chế tại Mỹ có ghi tên XRP Ledger trong phần yêu cầu bảo hộ chính.",
          "Bằng sáng chế số US 12,818,334 B1 được nộp ngày 2/12/2025 và cấp ngày 1/12/2026, với Bank of America Corporation là bên nộp đơn và chủ sở hữu. Ngày 5/12, người dùng X Neil Moonstrong (@NeilMoonstrong) đưa tài liệu này ra cộng đồng XRP và nhấn mạnh XRP Ledger không chỉ xuất hiện như một ví dụ về blockchain.",
          "Bằng sáng chế mô tả hệ thống phân bổ tài nguyên dùng trí tuệ nhân tạo trong môi trường thực tế hỗn hợp (mixed reality), được bảo mật bằng blockchain. Yêu cầu bảo hộ số 1 nêu XRP Ledger là một thành phần của hệ thống, cùng một NFT ghi trên XRPL làm lớp xác thực thứ hai. Tài liệu cũng quy định XRPL chuyển tài sản số giữa hai bên trong chưa đầy 30 giây.",
          "Theo Moonstrong, yêu cầu bảo hộ số 9 còn nêu Ripple Protocol Consensus Algorithm (RPCA), thuật toán đồng thuận của XRP Ledger, là cơ chế để sổ cái thống nhất dữ liệu.",
          "Bình luận dưới bài đăng chia hai hướng. Một người dùng tên Donna cho biết tin này giúp yên tâm hơn khi mua XRP lúc giá giảm. Người dùng badbagel thừa nhận bằng sáng chế là thật nhưng lưu ý tài liệu không nhắc đến token XRP hay sản phẩm nào cho khách hàng, và ngân hàng có thể giữ bằng sáng chế để bảo vệ sở hữu trí tuệ.",
          "Việc sở hữu bằng sáng chế khác với việc đưa vào sử dụng: tài liệu không cho thấy Bank of America hợp tác với Ripple, mua XRP hay sắp ra dịch vụ thanh toán. Điểm mới là một ngân hàng lớn của Mỹ đã gọi đích danh XRP Ledger trong công nghệ được bảo hộ của mình."
        ]
      }
    ],
    "tags": ["bằng sáng chế", "ngân hàng"],
    "coins": ["XRP"],
    "author": "market",
    "source": { "name": "Times Tabloid (6/12/2026)", "url": "https://timestabloid.com/bank-of-americas-newly-filed-patent-mentions-xrp-ledger-find-out-why/" }
  },
  {
    "slug": "9-nha-phat-trien-bitcoin-core-chu-ky-chong-luong-tu-du-thao-thang-1",
    "image": "/thumbs/9-nha-phat-trien-bitcoin-core-chu-ky-chong-luong-tu-du-thao-thang-1.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "9 nhà phát triển Bitcoin Core đặt chữ ký chống lượng tử lên hàng đầu…dự thảo trước cuối tháng 1",
    "excerpt": "Ngày 3/12, 9 nhà phát triển Bitcoin Core ra tuyên bố chung về chữ ký chống lượng tử, dự kiến có dự thảo trước cuối tháng 1/2027. Chưa có cuộc tấn công cụ thể nào được ghi nhận.",
    "summary": ["Ngày 3/12, 9 nhà phát triển Bitcoin Core ra tuyên bố chung đặt chữ ký chống lượng tử thành ưu tiên hàng đầu.", "Dự thảo đề xuất dự kiến xong trước cuối tháng 1/2027 rồi đưa ra xem xét công khai.", "Họ nhấn mạnh chưa có cuộc tấn công cụ thể nào đe dọa Bitcoin."],
    "body": [
      {
        "p": [
          "Các nhà phát triển Bitcoin Core bắt đầu xây dựng hệ chữ ký mới để đối phó nguy cơ từ máy tính lượng tử.",
          "Ngày 3/12, 9 nhà phát triển cốt lõi của Bitcoin Core ra tuyên bố chung, xác định việc đưa chữ ký chống lượng tử vào giao thức là ưu tiên hàng đầu. Danh sách có Pieter Wuille, Matt Corallo, Antoine Poinsot, Jonas Nick và Tim Ruffing. Họ nói rõ tham gia với tư cách cá nhân, không đại diện cho toàn bộ Bitcoin Core.",
          "Tuyên bố đưa ra một ngày sau khi Văn phòng Giám đốc An ninh mạng Quốc gia (ONCD), Cơ quan An ninh Quốc gia (NSA) và Cơ quan An ninh mạng và Cơ sở hạ tầng (CISA) của Mỹ cảnh báo rủi ro với các hệ mật mã hiện nay khi công nghệ AI phát triển.",
          "Kế hoạch là thêm một loại chữ ký chống lượng tử vào Bitcoin Script, phần mã quy định điều kiện chi tiêu bitcoin, cùng ít nhất một kiểu đầu ra giao dịch mới. Công việc dựa trên các đề xuất đã có: BIP-360 đưa ra kiểu đầu ra P2MR (Pay-to-Merkle-Root), BIP-361 bàn về việc loại bỏ dần chữ ký cũ.",
        "Các nhà phát triển nhấn mạnh đến nay chưa ghi nhận cuộc tấn công cụ thể nào đe dọa Bitcoin hay hệ mật mã nền tảng; mục tiêu là chuẩn bị trước khi mối đe dọa thành hiện thực.",
          "Nếu nâng cấp được áp dụng, người nắm giữ có thể phải chuyển bitcoin sang địa chỉ kiểu mới, còn sàn và ví phải cập nhật hệ thống. Điểm dễ gây tranh cãi là số bitcoin bị mất khóa hoặc lâu năm không di chuyển: khi chữ ký cũ bị loại bỏ dần, số coin chưa chuyển có thể bị hạn chế sử dụng.",
          "Hạn chót cho dự thảo là cuối tháng 1/2027. Bitcoin không có bên nào đơn phương sửa được luật mạng, nên dự thảo còn phải qua xem xét công khai và được cộng đồng chấp nhận. Loại chữ ký và hạn chót chuyển coin cũ đều chưa có."
        ]
      }
    ],
    "tags": ["lượng tử", "Bitcoin Core"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (7/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175376" }
  },
  {
    "slug": "chi-so-so-hai-tham-lam-crypto-xuong-8-thap-hon-thoi-ftx",
    "image": "/thumbs/chi-so-so-hai-tham-lam-crypto-xuong-8-thap-hon-thoi-ftx.jpg",
    "locale": "vi",
    "date": "2026-12-07",
    "kind": "news",
    "title": "Chỉ số sợ hãi crypto xuống 8…thấp hơn cả thời FTX sụp đổ",
    "excerpt": "Chỉ số Sợ hãi & Tham lam ở mức 8/100, thấp hơn đáy 20 thời FTX phá sản. Willy Woo bán 80% bitcoin, Robert Kiyosaki được cho là đã bán hết.",
    "summary": ["Ngày 6/12, chỉ số Sợ hãi & Tham lam của thị trường crypto ở mức 8/100.", "Mức này thấp hơn nhiều so với đáy 20 khi FTX phá sản tháng 11/2022.", "Willy Woo đã bán 80% bitcoin; Robert Kiyosaki được cho là đã bán hết tài sản số."],
    "body": [
      {
        "p": [
          "Tâm lý nhà đầu tư Bitcoin (BTC) đang tệ hơn cả thời điểm sàn FTX phá sản năm 2022.",
          "Ngày 6/12, chỉ số Sợ hãi & Tham lam của thị trường crypto ở mức 8 trên thang 100. Khi FTX phá sản tháng 11/2022, mức thấp nhất của chỉ số này là 20. Chỉ số đã nằm trong vùng sợ hãi cực độ, dưới 25 điểm, từ ngày 13/11, tức hơn ba tuần liên tiếp.",
          "Chỉ số tổng hợp biến động giá, khối lượng giao dịch, hoạt động mạng xã hội và lượng tìm kiếm Google; càng gần 0, nỗi sợ càng lớn. Darkfost, chuyên gia phân tích của CryptoQuant, cho rằng hiếm có lúc nào trong lịch sử Bitcoin mà tâm lý bi quan lan rộng như hiện nay.",
          "Bitcoin đã giảm 23% trong tháng 11. Đầu tháng 12, khuyến cáo của NSA về mật mã chống lượng tử làm dấy lên lo ngại về an toàn của Bitcoin. Khi Bitcoin mất mốc 50.000 USD ngày 4/12, chỉ số rơi từ 13 xuống 6 chỉ trong một ngày.",
          "Một số người từng ủng hộ Bitcoin lâu năm cũng đã bán. Nhà phân tích on-chain Willy Woo đã bán 80% số bitcoin đang giữ, còn Robert Kiyosaki, tác giả cuốn \"Cha giàu, cha nghèo\", được cho là đã bán toàn bộ tài sản số.",
          "Lịch sử cho hai kết quả khác nhau. Cuối tháng 11/2022, ngay sau vụ FTX, Bitcoin ở quanh 16.300 USD và một năm sau lên 37.500 USD, tăng khoảng 130%. Nhưng tháng 2 năm nay, khi chỉ số xuống mức thấp kỷ lục 5, Bitcoin ở quanh 65.000 USD và sau đó vẫn giảm tiếp, đến tháng 12 thủng cả mốc 42.000 USD. Tâm lý chạm đáy chưa đủ để kết luận giá đã chạm đáy."
        ]
      }
    ],
    "tags": ["tâm lý thị trường", "Fear & Greed"],
    "coins": ["BTC"],
    "author": "market",
    "source": { "name": "Blockmedia (7/12/2026)", "url": "https://www.blockmedia.co.kr/archives/1175373" }
  },
  {
    "slug": "xrp-0-775-usd-vung-thanh-ly-day-that-hay-con-giam",
    "image": "/thumbs/xrp-0-775-usd-vung-thanh-ly-day-that-hay-con-giam.jpg",
    "locale": "vi",
    "date": "2026-12-06",
    "kind": "news",
    "title": "XRP thủng 0,8 USD…chạm lại mốc thanh lý 0,775 USD",
    "excerpt": "XRP rơi xuống 0,775 USD trên Binance và Coinbase, trùng đáy của đợt thanh lý 10/10/2025. Zach Rector cho biết đang chuẩn bị tiền để mua thêm.",
    "summary": ["XRP rơi xuống 0,775 USD trên Binance và Coinbase, thủng mốc 0,8 USD.", "Mức này trùng với đáy của đợt thanh lý ngày 10/10/2025, khi đó chỉ Binance chạm tới.", "Nhà bình luận Zach Rector cho biết đang tìm thêm tiền để mua khi giá còn dưới 0,8 USD."],
    "body": [
      {
        "p": [
          "Giá XRP rơi xuống 0,775 USD trên cả Binance lẫn Coinbase, thủng mốc 0,8 USD.",
          "Ngày 4/12, nhà bình luận crypto Zach Rector (@ZachRector7) đăng lên X: \"Is this the XRP bottom?\" (Đây có phải đáy của XRP?), kèm một video phân tích mức giá này.",
          "Mức 0,775 USD trùng với đáy của đợt thanh lý hàng loạt ngày 10/10/2025. Khi đó XRP cắm râu nến xuống khoảng 0,77 USD, nhưng trong các sàn lớn chỉ Binance ghi nhận mức này. Trên Coinbase và nhiều sàn khác, giá không xuống dưới 1 USD.",
          "Rector cho rằng Binance là sàn lớn nhất nên mức đáy cũ trên Binance là mốc tham chiếu đáng theo dõi. Anh cũng nhắc đến các nhà tạo lập thị trường phía sau sàn khi giải thích vì sao cú giảm không làm anh bất ngờ. Rector nói đang tìm thêm tiền mặt để mua XRP khi giá còn dưới 0,8 USD, nhưng thừa nhận giá có thể giảm tiếp và anh không muốn quá tham khi cố bắt đúng đáy.",
          "Bình luận dưới bài đăng chia thành nhiều hướng. Jake và Double A cho biết đã mua thêm ở 0,77 USD. Joe tỏ ra chán những dự đoán đáy, đỉnh lặp đi lặp lại và đặt câu hỏi về quan hệ giữa Ripple với người giữ XRP. Brian đưa ra kịch bản thị trường bị bán thêm một nhịp sau khi Đạo luật CLARITY, dự luật cấu trúc thị trường tài sản số của Mỹ, được thông qua, rồi mới tăng mạnh.",
          "Khác với năm ngoái, mốc 0,77 USD lần này là giá giao dịch thật trên hai sàn lớn, không chỉ là một cây râu nến trên một sàn. Giá đóng nến ngày trên hay dưới vùng này sẽ cho biết đây là đáy hay chỉ là điểm dừng."
        ]
      }
    ],
    "tags": ["thanh lý", "CLARITY"],
    "coins": ["XRP"],
    "author": "market",
    "source": {
      "name": "Times Tabloid (6/12/2026)",
      "url": "https://timestabloid.com/is-this-the-xrp-bottom-expert-explains/"
    }
  },
  {
    slug: "bitcoin-giam-duoi-53000-usd-lo-ngai-luong-tu",
    locale: "vi",
    date: "2026-12-04",
    kind: "news",
    "title": "Bitcoin rơi dưới 53.000 USD…thấp nhất khoảng hai năm",
    "excerpt": "Ngày 3/12, Bitcoin giảm hơn 10% trong một phiên. Khuyến cáo lượng tử của NSA, 6,2 tỷ USD rút khỏi ETF và kỳ vọng Fed tăng lãi suất cùng tác động.",
    "summary": ["Ngày 3/12, Bitcoin giảm hơn 10% trong một phiên, có lúc xuống dưới 53.000 USD.", "Khuyến cáo mật mã hậu lượng tử của NSA, dòng tiền rút khỏi ETF và kỳ vọng Fed tăng lãi suất cùng tác động.", "Khoảng 1,8 tỷ USD lệnh bị thanh lý trên toàn thị trường."],
    "body": [
      {
        "p": [
          "Bitcoin (BTC) giảm hơn 10% trong một phiên, về vùng giá thấp nhất khoảng hai năm.",
          "Ngày 3/12/2026, giá Bitcoin có lúc xuống dưới 53.000 USD. Một số nguồn dữ liệu ghi nhận đáy phiên gần 51.000 USD, thấp hơn một nửa so với đỉnh khoảng 126.000 USD hồi tháng 10/2025. Cú giảm kích hoạt khoảng 1,8 tỷ USD lệnh bị thanh lý trên toàn thị trường.",
          "Lực bán đầu tiên đến từ khuyến cáo an ninh mạng của Cơ quan An ninh Quốc gia Mỹ (NSA), kêu gọi các tổ chức sớm chuyển sang mật mã hậu lượng tử, loại mã hóa được thiết kế để máy tính lượng tử không phá được. Thị trường lo chữ ký giao dịch của Bitcoin cũng sẽ phải nâng cấp. Các cơ quan Mỹ không nói chữ ký của Bitcoin đã bị phá, và một số sàn lớn cho biết chưa có bằng chứng mật mã Bitcoin bị bẻ khóa.",
          "Theo CoinDesk, các nhà phát triển Bitcoin Core cam kết sớm đưa ra đề xuất xử lý vấn đề lượng tử. Giá hồi lên khỏi vùng đáy sau thông tin này.",
          "Dòng tiền tổ chức cũng đang rút ra. Các quỹ ETF Bitcoin giao ngay tại Mỹ bị rút ròng khoảng 6,2 tỷ USD trong tháng 11, mức tệ nhất từ trước đến nay, và dòng rút vẫn tiếp tục trong những ngày đầu tháng 12. Cùng lúc, giới giao dịch ngày càng tin Cục Dự trữ Liên bang Mỹ (Fed) có thể tăng lãi suất ở cuộc họp tới.",
          "Lãi suất và dòng tiền ETF thường đổi chiều theo chính sách, còn vấn đề lượng tử phụ thuộc vào tốc độ nâng cấp của mạng lưới. Cuộc họp tới của Fed và đề xuất của các nhà phát triển Bitcoin Core là hai mốc gần nhất cho thấy các lực kéo này còn kéo dài bao lâu."
        ]
      }
    ],
    "tags": ["lượng tử", "ETF", "Fed"],
    "coins": ["BTC"],
    "author": "market",
    source: { name: "FXStreet, CoinDesk, IG (3/12/2026)", url: "https://www.fxstreet.com/cryptocurrencies/news/breaking-bitcoin-breaks-below-55-000-amid-rate-hike-and-quantum-jitters-202612030939" },
  },
  {
    slug: "tu-1-12-dich-vu-tai-san-ma-hoa-vao-dien-phong-chong-rua-tien",
    locale: "vi",
    date: "2026-12-04",
    kind: "news",
    "title": "Dịch vụ tài sản mã hóa phải báo cáo giao dịch đáng ngờ từ 1/12…15 dấu hiệu nhận diện",
    "excerpt": "Luật Phòng, chống rửa tiền sửa đổi có hiệu lực từ 1/12/2026, lần đầu đưa dịch vụ tài sản mã hóa vào diện phải báo cáo, kèm 15 dấu hiệu đáng ngờ.",
    "summary": ["Luật Phòng, chống rửa tiền sửa đổi có hiệu lực từ 1/12/2026.", "Dịch vụ tài sản mã hóa lần đầu thuộc nhóm phải báo cáo giao dịch đáng ngờ.", "Luật nêu 15 dấu hiệu riêng, từ chia nhỏ giao dịch đến dùng dịch vụ trộn coin."],
    "body": [
      {
        "p": [
          "Dịch vụ tài sản mã hóa tại Việt Nam phải báo cáo giao dịch đáng ngờ từ ngày 1/12/2026.",
          "Luật sửa đổi, bổ sung một số điều của Luật Phòng, chống rửa tiền được Quốc hội thông qua ngày 24/8 và có hiệu lực từ 1/12. \"Dịch vụ tài sản mã hóa\" lần đầu được đưa vào nhóm đối tượng phải báo cáo, kèm 15 dấu hiệu nhận diện riêng cho lĩnh vực này.",
          "Các dấu hiệu tập trung vào cách giao dịch. Chia một khoản lớn thành nhiều khoản nhỏ để thấp hơn ngưỡng xác minh khách hàng hoặc ngưỡng báo cáo là một dấu hiệu. Nạp, giao dịch rồi rút liên tục trong thời gian ngắn, không khớp với hồ sơ khách hàng, cũng nằm trong danh sách.",
          "Luật còn nêu việc dùng coin tăng cường ẩn danh hoặc dịch vụ trộn giao dịch (mixer), chuyển tài sản đến nhà cung cấp ở nơi rủi ro cao hoặc chưa được đăng ký, cấp phép, và giao dịch với ví hay nhà cung cấp từng bị cảnh báo liên quan lừa đảo, cờ bạc trực tuyến, tống tiền hoặc tài sản bị đánh cắp.",
          "Một giao dịch có dấu hiệu đáng ngờ không có nghĩa là đã rửa tiền. Đây là tín hiệu để nhà cung cấp dịch vụ xem xét và báo cáo, không phải kết luận vi phạm.",
          "Việt Nam đang cấp phép sàn thí điểm trước rồi đưa dòng tiền vào khung phòng, chống rửa tiền, theo trình tự các thị trường crypto lớn đã đi qua. Khi các sàn được cấp phép bắt đầu hoạt động, họ sẽ là bên phải báo cáo, và lịch sử nạp rút của người dùng là thứ được xem xét đầu tiên."
        ]
      }
    ],
    "tags": ["phòng chống rửa tiền", "pháp lý"],
    "coins": [],
    "author": "vn",
    source: { name: "VnExpress", url: "https://vnexpress.net/nhung-dau-hieu-nao-bi-coi-la-dang-ngo-trong-giao-dich-tai-san-ma-hoa-5112657.html" },
  },
  {
    slug: "thong-tu-165-cong-bo-thong-tin-tai-san-ma-hoa-tu-18-12",
    locale: "vi",
    date: "2026-12-04",
    kind: "news",
    "title": "Sàn tài sản mã hóa phải báo trước 7 ngày khi niêm yết coin mới…Thông tư 165 có hiệu lực từ 18/12",
    "excerpt": "Thông tư 165/2026/TT-BTC: công bố song ngữ, dữ liệu giao dịch hằng ngày, báo cáo sự cố trong 24 giờ, và quy tắc 7 ngày trước khi niêm yết coin mới.",
    "summary": ["Bộ Tài chính ban hành Thông tư 165/2026/TT-BTC, hiệu lực từ 18/12/2026.", "Sàn phải công bố ít nhất 7 ngày trước khi đưa tài sản mã hóa mới vào giao dịch.", "Thông tin công bố phải song ngữ Việt – Anh; sự cố công nghệ phải báo cáo trong 24 giờ."],
    "body": [
      {
        "p": [
          "Các sàn tài sản mã hóa thí điểm tại Việt Nam phải công bố thông tin ít nhất 7 ngày trước khi đưa một đồng coin mới vào giao dịch.",
          "Bộ Tài chính ban hành Thông tư 165/2026/TT-BTC ngày 31/10/2026, có hiệu lực từ 18/12/2026. Thông tư hướng dẫn việc báo cáo và công bố thông tin trên thị trường tài sản mã hóa thí điểm theo Nghị quyết 05/2025/NQ-CP.",
          "Theo thông tư, thông tin công bố phải bằng tiếng Việt và tiếng Anh, chính xác, kịp thời và không gây hiểu nhầm. Mỗi ngày, sàn phải công bố số loại tài sản được giao dịch, biến động giá, số lệnh và khối lượng mua bán của ngày trước đó. Sự cố công nghệ ảnh hưởng đến khách hàng phải được báo cáo trong 24 giờ, còn báo cáo và tài liệu công bố phải lưu ít nhất 10 năm.",
          "Tổ chức phát hành phải công bố sách trắng (white paper), tài liệu mô tả dự án và token, trước khi chào bán. Mọi thay đổi sau đó phải được công bố trong 24 giờ.",
          "Quy tắc 7 ngày khác với cách nhiều sàn quốc tế đang làm. Ở đó, coin mới thường được niêm yết gần như bất ngờ, giá tăng mạnh trong thời gian ngắn và người mua sau dễ mua ở vùng đỉnh. Thời gian báo trước một tuần cho người dùng cơ hội đọc sách trắng trước khi quyết định."
        ]
      }
    ],
    "tags": ["Thông tư 165", "pháp lý", "niêm yết"],
    "coins": [],
    "author": "vn",
    source: { name: "LuatVietnam", url: "https://luatvietnam.vn/tin-van-ban-moi/thong-tu-165-2026-tt-btc-tu-18-12-2026-dua-tai-san-ma-hoa-vao-giao-dich-phai-cong-bo-thong-tin-truoc-it-nhat-7-ngay-186-115055-article.html" },
  },
  {
    slug: "vi-nong-va-vi-lanh",
    locale: "vi",
    date: "2026-12-04",
    kind: "guide",
    title: "Ví nóng và ví lạnh khác nhau thế nào? Chọn ví nào để giữ crypto",
    excerpt: "Ví nóng tiện cho giao dịch hằng ngày, ví lạnh an toàn hơn cho khoản giữ lâu dài. Điều quan trọng nhất là cụm từ khôi phục.",
    body: [
      {
        p: [
          "Ví crypto không thực sự chứa đồng coin. Coin nằm trên blockchain, còn ví giữ khóa riêng, tức là quyền sử dụng số coin đó. Ai nắm khóa riêng thì người đó kiểm soát tài sản.",
        ],
      },
      {
        h: "Ví nóng",
        p: [
          "Ví nóng là ví luôn kết nối internet, ví dụ ứng dụng ví trên điện thoại, tiện ích trên trình duyệt hoặc ví trên sàn giao dịch.",
          "Ưu điểm là nhanh và tiện để gửi, nhận, giao dịch hằng ngày. Nhược điểm là dễ bị tấn công hơn vì luôn trực tuyến: mã độc, trang web giả mạo hoặc điện thoại bị mất đều có thể gây mất tiền.",
        ],
      },
      {
        h: "Ví lạnh",
        p: [
          "Ví lạnh giữ khóa riêng ngoài internet, phổ biến nhất là ví cứng (một thiết bị nhỏ như USB). Mỗi giao dịch phải được xác nhận trực tiếp trên thiết bị.",
          "Ví lạnh phù hợp với khoản tiền lớn hoặc giữ lâu dài. Đổi lại, nó tốn tiền mua thiết bị và thao tác chậm hơn.",
        ],
      },
      {
        h: "Cụm từ khôi phục là quan trọng nhất",
        p: [
          "Khi tạo ví, bạn nhận một cụm 12 hoặc 24 từ. Đây là chìa khóa cuối cùng: mất thiết bị vẫn khôi phục được ví bằng cụm từ này, nhưng ai có cụm từ này cũng lấy được toàn bộ tài sản.",
          "Hãy viết ra giấy và cất ở nơi an toàn. Không chụp ảnh, không lưu trên điện thoại hay đám mây, và không bao giờ nhập cụm từ này vào trang web hay gửi cho bất kỳ ai, kể cả người tự xưng là nhân viên hỗ trợ.",
        ],
      },
      {
        h: "Nên chọn thế nào",
        p: [
          "Cách phổ biến là chia hai: một khoản nhỏ trong ví nóng để dùng hằng ngày, phần lớn trong ví lạnh. Nếu để tiền trên sàn, hãy nhớ rằng sàn đang giữ khóa thay bạn.",
        ],
      },
    ],
  },
  {
    slug: "the-crypto-hoat-dong-the-nao",
    locale: "vi",
    date: "2026-12-03",
    kind: "guide",
    title: "Thẻ crypto hoạt động thế nào? Những khoản phí cần xem trước khi mở thẻ",
    excerpt: "Thẻ crypto đổi coin sang tiền pháp định ngay lúc bạn thanh toán. Hoàn tiền hấp dẫn, nhưng phí chuyển đổi và phí ngoại tệ có thể ăn mất phần lợi.",
    body: [
      {
        p: [
          "Thẻ crypto trông giống thẻ Visa hoặc Mastercard thông thường. Khác biệt là số dư của bạn ở dạng crypto, thường là USDT hoặc USDC. Khi bạn quẹt thẻ, nhà phát hành bán một phần crypto và thanh toán cho cửa hàng bằng tiền pháp định.",
        ],
      },
      {
        h: "Các khoản phí thường gặp",
        p: [
          "Phí chuyển đổi: chênh lệch khi đổi crypto sang tiền pháp định, thường được tính vào tỷ giá chứ không ghi riêng.",
          "Phí giao dịch ngoại tệ: nếu thẻ thanh toán bằng USD hoặc EUR mà bạn mua hàng bằng VND, có thể phát sinh thêm phí đổi tiền.",
          "Phí phát hành, phí thường niên, phí nạp và phí rút ATM: mỗi thẻ một khác, hãy đọc bảng phí trước khi đăng ký.",
        ],
      },
      {
        h: "Hoàn tiền: nhìn kỹ điều kiện",
        p: [
          "Nhiều thẻ hoàn tiền 1–8%, nhưng mức cao thường đi kèm điều kiện như phải khóa (stake) một lượng token của sàn, hoặc hoàn bằng chính token đó. Giá token giảm thì phần hoàn tiền cũng giảm theo.",
        ],
      },
      {
        h: "Trước khi đăng ký",
        p: [
          "Kiểm tra thẻ có hỗ trợ người dùng ở Việt Nam hay không, cần xác minh danh tính (KYC) những gì, và tổng chi phí thực tế cho một lần mua hàng điển hình của bạn.",
        ],
      },
    ],
  },
  {
    slug: "usdt-la-gi",
    locale: "vi",
    date: "2026-12-02",
    kind: "guide",
    title: "USDT là gì? 4 điều cần biết trước khi mua và chuyển USDT",
    excerpt: "USDT là đồng stablecoin bám theo giá đô la Mỹ. Chọn sai mạng khi chuyển có thể mất tiền, và stablecoin không phải tiền gửi ngân hàng.",
    body: [
      {
        p: [
          "USDT (Tether) là stablecoin, một loại crypto được thiết kế để giữ giá gần 1 đô la Mỹ. Công ty phát hành Tether nói rằng mỗi USDT được bảo đảm bằng tài sản dự trữ như tiền mặt và trái phiếu ngắn hạn của Mỹ.",
        ],
      },
      {
        h: "1. USDT chạy trên nhiều mạng",
        p: [
          "Cùng là USDT nhưng có thể nằm trên Tron (TRC20), Ethereum (ERC20), BNB Chain và nhiều mạng khác. Phí chuyển trên mỗi mạng rất khác nhau: Ethereum thường đắt hơn, Tron và BNB Chain thường rẻ hơn.",
        ],
      },
      {
        h: "2. Chọn sai mạng có thể mất tiền",
        p: [
          "Khi rút USDT từ sàn, mạng bạn chọn phải trùng với mạng của địa chỉ nhận. Gửi sang sai mạng có thể khiến tiền bị kẹt hoặc mất hẳn. Với số tiền lớn, hãy gửi thử một khoản nhỏ trước.",
        ],
      },
      {
        h: "3. Stablecoin không phải tiền gửi ngân hàng",
        p: [
          "USDT không được bảo hiểm như tiền gửi ngân hàng. Giá có thể lệch khỏi 1 đô la trong lúc thị trường hoảng loạn, và tài sản có thể bị đóng băng nếu bị liên quan đến địa chỉ vi phạm.",
        ],
      },
      {
        h: "4. Kiểm tra quy định nơi bạn sống",
        p: [
          "Khung pháp lý về tài sản số tại Việt Nam đang được xây dựng và hoàn thiện. Hãy theo dõi thông báo chính thức của cơ quan nhà nước và chỉ dùng dịch vụ hợp pháp tại nơi bạn sinh sống.",
        ],
      },
    ],
  },
];

export const articlesFor = (locale: Locale) =>
  ARTICLES.filter((a) => a.locale === locale).sort((a, b) => b.date.localeCompare(a.date));

export const findArticle = (locale: Locale, slug: string) =>
  ARTICLES.find((a) => a.locale === locale && a.slug === slug);

// 코인 섹션(XRP·SHIB·XLM·포트폴리오10)용: coins 배열에 그 티커가 있는 기사만.
export const articlesWithCoins = (locale: Locale, tickers: string[]) =>
  articlesFor(locale).filter((a) => (a.coins ?? []).some((c) => tickers.includes(c)));

// 2026-12-04 → 04/12/2026 (vi), 2026年12月4日 (ja), 2026/12/04 (zh-tw)
export function formatDate(locale: Locale, iso: string) {
  const [y, m, d] = iso.split("-");
  if (locale === "ja") return `${y}年${Number(m)}月${Number(d)}日`;
  if (locale === "zh-tw") return `${y}/${m}/${d}`;
  return `${d}/${m}/${y}`;
}
