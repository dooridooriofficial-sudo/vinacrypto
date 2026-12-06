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
  body: { h?: string; p: string[] }[];
  source?: { name: string; url: string }; // 뉴스 기사의 원문 출처
  image?: string; // 썸네일 (16:9). public/thumbs/<slug>.jpg 에 넣고 "/thumbs/<slug>.jpg" 로 적는다. 만드는 법은 운영/썸네일가이드.md
};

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
};

export const NEWS_TEXT: Record<Locale, NewsText> = {
  vi: {
    nav: "Tin tức",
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
    "slug": "xrp-0-775-usd-vung-thanh-ly-day-that-hay-con-giam",
    "image": "/thumbs/xrp-0-775-usd-vung-thanh-ly-day-that-hay-con-giam.jpg",
    "locale": "vi",
    "date": "2026-12-06",
    "kind": "news",
    "title": "XRP 0,775 USD: quay lại đúng mốc của đợt thanh lý 10/10 — lần này trên cả Binance lẫn Coinbase",
    "excerpt": "XRP thủng 0,8 USD, chạm 0,775 USD. Năm ngoái chỉ Binance từng xuống mức này. Zach Rector hỏi \"đáy chưa?\" — và chính anh đang gom.",
    "body": [
      {
        "p": [
          "XRP rơi xuống 0,775 USD, thủng mốc 0,8 USD. Mức giá này trùng với đáy của đợt thanh lý hàng loạt ngày 10/10/2025. Khác biệt: năm ngoái chỉ Binance chạm tới, lần này là cả Binance lẫn Coinbase."
        ]
      },
      {
        "h": "Mốc 0,77 USD đến từ đâu",
        "p": [
          "• 10/10/2025: thanh lý hàng loạt, XRP cắm râu nến xuống khoảng 0,77 USD trên Binance",
          "• Cùng ngày trên Coinbase và nhiều sàn khác: giá không xuống dưới 1 USD",
          "• Tháng 12/2026: 0,775 USD xuất hiện trên cả hai sàn",
          "• Nói dễ hiểu: thanh lý là khi sàn tự đóng lệnh của người chơi đòn bẩy vì lỗ quá mức ký quỹ. Nhiều lệnh bị đóng cùng lúc kéo giá rơi sâu trong vài phút, để lại một \"cây râu\" trên biểu đồ.",
          "→ Mức giá từng chỉ là cây râu của một sàn giờ thành giá giao dịch thật trên hai sàn lớn. Giữ được vùng này thì nó thành đáy; thủng nó thì thị trường phải tìm mốc mới."
        ]
      },
      {
        "h": "Zach Rector: hỏi \"đáy chưa\" và chuẩn bị tiền mua",
        "p": [
          "• Ngày 4/12, nhà bình luận crypto Zach Rector (@ZachRector7) đăng lên X: \"Is this the XRP bottom? 👀📈\", kèm video giải thích",
          "• Lập luận: Binance là sàn lớn nhất, nên mức đáy cũ trên Binance là mốc tham chiếu. Anh nhắc đến các nhà tạo lập thị trường phía sau sàn để giải thích vì sao cú giảm không làm anh bất ngờ",
          "• Hành động: đang tìm thêm tiền mặt để mua XRP khi giá còn dưới 0,8 USD",
          "• Giới hạn tự đặt: XRP có thể còn giảm, và anh không muốn tham khi cố bắt đúng đáy",
          "→ Người đặt câu hỏi cũng là người đang mua. Cách anh vừa gom vừa giữ tiền dự phòng cho thấy anh chưa coi 0,775 USD là đáy chắc chắn."
        ]
      },
      {
        "h": "Dưới bài đăng: ba hướng",
        "p": [
          "• Gom thêm: Jake và Double A cùng mua ở 0,77 USD, kế hoạch dài hạn không đổi dù giá có rơi tiếp",
          "• Hoài nghi: Joe chán những lời dự đoán đáy, đỉnh lặp đi lặp lại, và đặt câu hỏi về quan hệ giữa Ripple với người giữ XRP",
          "• Kịch bản luật: Brian cho rằng sau khi Đạo luật CLARITY được thông qua, thị trường có thể bị bán thêm một nhịp rồi mới tăng mạnh (anh nói rõ là ý kiến cá nhân)",
          "• Nói dễ hiểu: CLARITY là dự luật cấu trúc thị trường tài sản số của Mỹ, phân định quyền quản lý giữa SEC (Ủy ban Chứng khoán) và CFTC (Ủy ban Giao dịch hàng hóa tương lai)",
          "→ Ở vùng 0,77 USD, chuyện không còn chỉ là giá. Quan hệ Ripple – holder và tiến độ luật CLARITY tại Mỹ đang quay lại trong cùng một luồng bình luận."
        ]
      },
      {
        "h": "Mốc cần theo dõi",
        "p": [
          "• Giá đóng nến ngày quanh 0,77 USD trên Binance và Coinbase",
          "• Tiến độ Đạo luật CLARITY tại Quốc hội Mỹ",
          "→ Thị trường đang chia phe rõ ràng. Mở lệnh đòn bẩy ở vùng này là đặt cược hẳn vào một phe, và chính cú thanh lý năm ngoái đã tạo ra mốc giá này."
        ]
      }
    ],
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
    "title": "Bitcoin dưới 53.000 USD: ba lực kéo cùng lúc — lượng tử, ETF và lãi suất",
    "excerpt": "Ngày 3/12, Bitcoin mất hơn 10% trong một phiên, về vùng thấp nhất khoảng hai năm. Một khuyến cáo của NSA, 6,2 tỷ USD rút khỏi ETF và kỳ vọng Fed tăng lãi suất cùng tác động.",
    "body": [
      {
        "p": [
          "Ngày 3/12/2026, Bitcoin giảm hơn 10% trong một phiên, có lúc xuống dưới 53.000 USD. Một số nguồn dữ liệu ghi nhận đáy phiên gần 51.000 USD. Đây là vùng giá thấp nhất khoảng hai năm, thấp hơn một nửa so với đỉnh khoảng 126.000 USD tháng 10/2025."
        ]
      },
      {
        "h": "Lượng tử: khuyến cáo của NSA",
        "p": [
          "• Cơ quan An ninh Quốc gia Mỹ (NSA) phát hành khuyến cáo an ninh mạng, kêu gọi các tổ chức sớm chuyển sang mật mã hậu lượng tử",
          "• Nói dễ hiểu: mật mã hậu lượng tử là loại mã hóa được thiết kế để máy tính lượng tử trong tương lai không phá được",
          "• Thị trường lo chữ ký giao dịch của Bitcoin cũng sẽ phải nâng cấp",
          "• Các cơ quan Mỹ không nói chữ ký của Bitcoin đã bị phá. Một số sàn lớn cho biết chưa có bằng chứng mật mã Bitcoin bị bẻ khóa",
          "• Theo CoinDesk, các nhà phát triển Bitcoin Core cam kết sớm đưa ra đề xuất xử lý vấn đề lượng tử; giá hồi lên khỏi đáy sau thông tin này",
          "→ Cú bán đến từ một văn bản không nhắc tên Bitcoin. Giá hồi khi nhà phát triển lên tiếng, nên tốc độ ra đề xuất nâng cấp sẽ ảnh hưởng đến giá nhiều hơn chính khuyến cáo."
        ]
      },
      {
        "h": "ETF: tháng 11 tệ nhất từ trước đến nay",
        "p": [
          "• Các quỹ ETF Bitcoin giao ngay tại Mỹ bị rút ròng khoảng 6,2 tỷ USD trong tháng 11",
          "• Dòng tiền rút ra vẫn tiếp tục trong những ngày đầu tháng 12",
          "→ ETF từng là kênh đưa tiền tổ chức vào Bitcoin. Khi kênh này chảy ngược hai tháng liền, áp lực bán không còn chỉ đến từ nhà đầu tư nhỏ."
        ]
      },
      {
        "h": "Lãi suất: Fed có thể tăng",
        "p": [
          "• Giới giao dịch ngày càng tin Cục Dự trữ Liên bang Mỹ (Fed) có thể tăng lãi suất ở cuộc họp tới",
          "• Lãi suất cao thường kéo tiền rời khỏi tài sản rủi ro như crypto",
          "• Cú giảm kích hoạt khoảng 1,8 tỷ USD lệnh bị thanh lý trên toàn thị trường",
          "→ Lãi suất và dòng tiền ETF đổi chiều khi chính sách đổi. Cuộc họp tới của Fed là mốc gần nhất để biết hai lực này còn kéo bao lâu."
        ]
      },
      {
        "h": "Với người dùng tại Việt Nam",
        "p": [
          "• Thị trường biến động mạnh: tránh đòn bẩy",
          "• Kiểm tra tài sản đang nằm ở đâu — trên sàn hay trong ví do chính mình giữ khóa"
        ]
      }
    ],
    source: { name: "FXStreet, CoinDesk, IG (3/12/2026)", url: "https://www.fxstreet.com/cryptocurrencies/news/breaking-bitcoin-breaks-below-55-000-amid-rate-hike-and-quantum-jitters-202612030939" },
  },
  {
    slug: "tu-1-12-dich-vu-tai-san-ma-hoa-vao-dien-phong-chong-rua-tien",
    locale: "vi",
    date: "2026-12-04",
    kind: "news",
    "title": "Từ 1/12, dịch vụ tài sản mã hóa phải báo cáo giao dịch đáng ngờ: 15 dấu hiệu bị chú ý",
    "excerpt": "Luật Phòng, chống rửa tiền sửa đổi có hiệu lực từ 1/12/2026. Lần đầu dịch vụ tài sản mã hóa vào diện phải báo cáo, kèm 15 dấu hiệu đáng ngờ riêng cho lĩnh vực này.",
    "body": [
      {
        "p": [
          "Luật sửa đổi, bổ sung một số điều của Luật Phòng, chống rửa tiền được Quốc hội thông qua ngày 24/8 và có hiệu lực từ 1/12/2026. \"Dịch vụ tài sản mã hóa\" lần đầu vào nhóm phải báo cáo giao dịch đáng ngờ, kèm 15 dấu hiệu nhận diện riêng cho lĩnh vực này."
        ]
      },
      {
        "h": "Các nhóm dấu hiệu",
        "p": [
          "• 1) Chia nhỏ giao dịch: tách khoản lớn thành nhiều khoản nhỏ để thấp hơn ngưỡng xác minh khách hàng hoặc ngưỡng báo cáo",
          "• 2) Nạp rồi rút ngay: nạp, giao dịch, rút liên tục trong thời gian ngắn, không khớp với hồ sơ khách hàng",
          "• 3) Che giấu nguồn gốc: dùng coin tăng cường ẩn danh hoặc dịch vụ trộn giao dịch (mixer)",
          "• 4) Đối tác rủi ro: chuyển tài sản đến nhà cung cấp ở nơi rủi ro cao, hoặc chưa được đăng ký, cấp phép",
          "• 5) Liên quan lừa đảo: giao dịch với ví hoặc nhà cung cấp từng bị cảnh báo về lừa đảo, cờ bạc trực tuyến, tống tiền, tài sản bị đánh cắp",
          "→ Các nhóm này nhắm vào thói quen hơn là số tiền. Chia nhỏ lệnh để \"né\" và chuyển qua nền tảng không phép giờ là hai việc dễ bị chú ý nhất."
        ]
      },
      {
        "h": "Có dấu hiệu chưa phải là phạm tội",
        "p": [
          "• Một giao dịch có dấu hiệu đáng ngờ không có nghĩa là đã rửa tiền",
          "• Đó là tín hiệu để nhà cung cấp dịch vụ xem xét và báo cáo, không phải kết luận"
        ]
      },
      {
        "h": "Trình tự đang diễn ra",
        "p": [
          "• Cấp phép sàn thí điểm trước, rồi đưa dòng tiền vào khung phòng, chống rửa tiền",
          "• Các thị trường crypto đã trưởng thành cũng đi theo thứ tự này",
          "→ Khi sàn được cấp phép bắt đầu hoạt động, họ sẽ là bên phải báo cáo. Lịch sử nạp rút rõ ràng và không nhận coin từ ví lạ là cách giữ tài khoản sạch."
        ]
      }
    ],
    source: { name: "VnExpress", url: "https://vnexpress.net/nhung-dau-hieu-nao-bi-coi-la-dang-ngo-trong-giao-dich-tai-san-ma-hoa-5112657.html" },
  },
  {
    slug: "thong-tu-165-cong-bo-thong-tin-tai-san-ma-hoa-tu-18-12",
    locale: "vi",
    date: "2026-12-04",
    kind: "news",
    "title": "Từ 18/12, sàn tài sản mã hóa phải công bố trước 7 ngày khi đưa coin mới vào giao dịch",
    "excerpt": "Thông tư 165/2026/TT-BTC: công bố song ngữ, dữ liệu giao dịch hằng ngày, báo cáo sự cố trong 24 giờ, và quy tắc 7 ngày trước khi niêm yết coin mới.",
    "body": [
      {
        "p": [
          "Bộ Tài chính ban hành Thông tư 165/2026/TT-BTC ngày 31/10/2026, hiệu lực từ 18/12/2026. Thông tư hướng dẫn báo cáo và công bố thông tin trên thị trường tài sản mã hóa thí điểm theo Nghị quyết 05/2025/NQ-CP."
        ]
      },
      {
        "h": "Sàn phải làm gì",
        "p": [
          "• 1) Trước khi đưa một tài sản mã hóa vào giao dịch: công bố trên trang web ít nhất 7 ngày",
          "• 2) Ngôn ngữ: tiếng Việt và tiếng Anh, chính xác, kịp thời, không gây hiểu nhầm",
          "• 3) Mỗi ngày: số loại tài sản được giao dịch, biến động giá, số lệnh và khối lượng mua bán của ngày trước",
          "• 4) Sự cố công nghệ ảnh hưởng đến khách hàng: báo cáo trong 24 giờ",
          "• 5) Lưu trữ báo cáo và tài liệu công bố: ít nhất 10 năm"
        ]
      },
      {
        "h": "Tổ chức phát hành",
        "p": [
          "• Sách trắng (white paper) phải công bố trước khi chào bán",
          "• Mọi thay đổi phải công bố trong 24 giờ",
          "• Nói dễ hiểu: sách trắng là tài liệu dự án tự viết, nói coin dùng để làm gì, ai nắm bao nhiêu, tiền huy động dùng vào đâu"
        ]
      },
      {
        "h": "Quy tắc 7 ngày",
        "p": [
          "• Ở nhiều sàn quốc tế, coin mới được niêm yết gần như bất ngờ, giá tăng chớp nhoáng trong vài giờ đầu, người mua sau thường mua ở đỉnh",
          "• Thông báo trước một tuần cho người dùng thời gian đọc sách trắng trước khi bỏ tiền",
          "→ Khi các sàn được cấp phép hoạt động, mục công bố thông tin của sàn sẽ là nơi đầu tiên cho biết coin nào sắp lên sàn và dự án đó là gì."
        ]
      }
    ],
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

// 2026-12-04 → 04/12/2026 (vi), 2026年12月4日 (ja), 2026/12/04 (zh-tw)
export function formatDate(locale: Locale, iso: string) {
  const [y, m, d] = iso.split("-");
  if (locale === "ja") return `${y}年${Number(m)}月${Number(d)}日`;
  if (locale === "zh-tw") return `${y}/${m}/${d}`;
  return `${d}/${m}/${y}`;
}
