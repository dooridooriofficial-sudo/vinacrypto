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
    "title": "0,775 USD: XRP quay về đúng vùng thanh lý năm ngoái — đáy thật hay còn giảm?",
    "excerpt": "XRP thủng mốc 0,8 USD, chạm 0,775 USD trên Binance và Coinbase. Zach Rector hỏi thẳng trên X: đây có phải đáy? Cộng đồng chia làm hai phe.",
    "body": [
      {
        "h": "Tóm tắt 3 dòng",
        "p": [
          "• XRP rơi dưới 0,8 USD, chạm 0,775 USD trên Binance và Coinbase.",
          "• Nhà bình luận Zach Rector (@ZachRector7) hỏi trên X: \"Is this the XRP bottom?\" và nói anh đang tìm thêm tiền để mua khi giá còn dưới 0,8 USD.",
          "• Mức khoảng 0,77 USD từng là đáy của XRP trên Binance trong đợt thanh lý ngày 10/10/2025."
        ]
      },
      {
        "p": [
          "0,775 USD. Thủng mốc 0,8 USD. Và một câu hỏi vừa được đặt ra trên X.",
          "Ngày 4/12, Zach Rector — một nhà bình luận crypto — đăng lên X đúng một dòng: \"Is this the XRP bottom? 👀📈\" (Đây có phải đáy của XRP?), kèm một video giải thích vì sao mức giá này đáng chú ý."
        ]
      },
      {
        "h": "Vì sao lại là 0,77 USD?",
        "p": [
          "Theo Rector, đây không phải con số ngẫu nhiên. Trong đợt thanh lý hàng loạt ngày 10/10/2025, XRP từng cắm một cây râu nến xuống khoảng 0,77 USD, nhưng trong các sàn lớn thì chỉ có Binance. Ở nhiều sàn khác, trong đó có Coinbase, giá khi đó không xuống dưới 1 USD.",
          "Lần này, 0,775 USD xuất hiện trên cả Binance lẫn Coinbase. Rector cho rằng vì Binance là sàn lớn nhất, mức giá cũ trên Binance là mốc tham chiếu đáng chú ý. Anh cũng nhắc đến các nhà tạo lập thị trường phía sau sàn khi giải thích vì sao cú giảm này không làm anh bất ngờ."
        ]
      },
      {
        "h": "Giải thích thuật ngữ",
        "p": [
          "Thanh lý (liquidation): khi khoản lỗ khiến tiền ký quỹ của người chơi đòn bẩy tụt dưới mức yêu cầu, sàn tự động đóng vị thế của họ. Nhiều lệnh bị thanh lý cùng lúc có thể đẩy giá rơi rất sâu chỉ trong vài phút.",
          "Râu nến (wick): phần nét mảnh của cây nến, cho thấy mức giá từng chạm tới trong phiên rồi bật lại. Khi giá quay lại đúng vùng của cây râu cũ, dân trade hay gọi là \"lấp râu\"."
        ]
      },
      {
        "h": "Phe lạc quan: gom thêm",
        "p": [
          "Rector nói anh đang tìm thêm tiền mặt để mua XRP khi giá còn dưới 0,8 USD. Ngay dưới bài đăng, Jake khoe vừa gom thêm ở 0,77 USD — với anh, đây là cơ hội hiếm có. Double A cũng vừa gom thêm ở 0,77 USD. Với anh, giá rơi tiếp cũng chẳng làm lung lay kế hoạch dài hạn."
        ]
      },
      {
        "h": "Phe thận trọng và những tiếng nói khác",
        "p": [
          "Chính Rector cũng thừa nhận XRP có thể còn giảm tiếp, và anh không muốn quá tham khi cố bắt đúng đáy.",
          "Ở một góc khác, Joe tỏ ra chán những dự đoán đáy, đỉnh lặp đi lặp lại, và đặt câu hỏi về mối quan hệ giữa Ripple với người giữ XRP. Brian đưa ra kịch bản riêng: sau khi Đạo luật CLARITY được thông qua, thị trường có thể bị bán thêm một nhịp rồi mới tăng mạnh. Anh nói rõ đây là ý kiến cá nhân."
        ]
      },
      {
        "h": "Câu hỏi cho bạn",
        "p": [
          "Bạn đang gom XRP ở vùng 0,77 USD, hay chờ thêm một nhịp giảm nữa?"
        ]
      },
      {
        "h": "Góc nhìn DooriNews",
        "p": [
          "🔥 Độ nóng: ●●●●○",
          "0,77 USD là mốc mà nhiều holder XRP còn nhớ. Giữ được vùng này thì phe gom có lý; thủng nó thì câu hỏi \"đáy ở đâu\" sẽ còn quay lại.",
          "Đây là quan điểm cá nhân của Zach Rector và những người bình luận được nhắc đến, không phải lời khuyên đầu tư. Tránh dùng đòn bẩy khi thị trường đang biến động mạnh."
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
    title: "Bitcoin rơi dưới 53.000 USD: lo ngại máy tính lượng tử, dòng tiền rút khỏi ETF và áp lực lãi suất",
    excerpt: "Ngày 3/12, Bitcoin giảm hơn 10% trong một phiên, xuống vùng thấp nhất khoảng hai năm. Ba lực kéo giá xuống cùng lúc.",
    body: [
      {
        p: [
          "Ngày 3/12/2026, giá Bitcoin giảm hơn 10% trong một phiên và có lúc xuống dưới 53.000 USD. Một số nguồn dữ liệu ghi nhận mức đáy trong phiên gần 51.000 USD. Đây là vùng giá thấp nhất trong khoảng hai năm, và Bitcoin hiện thấp hơn hơn một nửa so với đỉnh khoảng 126.000 USD hồi tháng 10/2025.",
        ],
      },
      {
        h: "Lực kéo thứ nhất: lo ngại máy tính lượng tử",
        p: [
          "Cơ quan An ninh Quốc gia Mỹ (NSA) phát hành khuyến cáo an ninh mạng, kêu gọi các tổ chức sớm chuyển sang mật mã hậu lượng tử, tức loại mã hóa chống được máy tính lượng tử trong tương lai. Thị trường lo rằng chữ ký giao dịch của Bitcoin cũng sẽ phải nâng cấp.",
          "Tuy vậy, các cơ quan Mỹ không hề nói chữ ký của Bitcoin đã bị phá. Một số sàn lớn cũng cho biết chưa có bằng chứng mật mã của Bitcoin bị bẻ khóa. Theo CoinDesk, các nhà phát triển Bitcoin Core cam kết sớm đưa ra đề xuất xử lý vấn đề lượng tử, và giá đã hồi lên khỏi vùng đáy sau thông tin này.",
        ],
      },
      {
        h: "Lực kéo thứ hai: tiền rút khỏi quỹ ETF",
        p: [
          "Các quỹ ETF Bitcoin giao ngay tại Mỹ vừa trải qua tháng 11 tệ nhất từ trước đến nay, với khoảng 6,2 tỷ USD bị rút ròng. Dòng tiền rút ra vẫn tiếp tục trong những ngày đầu tháng 12.",
        ],
      },
      {
        h: "Lực kéo thứ ba: kỳ vọng tăng lãi suất",
        p: [
          "Giới giao dịch ngày càng tin rằng Cục Dự trữ Liên bang Mỹ (Fed) có thể tăng lãi suất trong cuộc họp tới. Lãi suất cao thường khiến dòng tiền rời khỏi tài sản rủi ro như crypto. Cú giảm còn kích hoạt khoảng 1,8 tỷ USD lệnh bị thanh lý trên toàn thị trường.",
        ],
      },
      {
        h: "Góc nhìn DooriNews",
        p: [
          "Ba lực trên có bản chất khác nhau. Lãi suất và dòng tiền ETF là chuyện chu kỳ, sẽ đổi chiều khi chính sách đổi. Lượng tử là chuyện công nghệ, và câu hỏi thật sự không phải \"Bitcoin có bị phá không\" mà là \"mạng lưới nâng cấp nhanh đến đâu\". Phản ứng của các nhà phát triển trong vài tháng tới sẽ đáng theo dõi hơn giá trong vài ngày tới.",
          "Với người dùng tại Việt Nam: khi thị trường biến động mạnh, tránh dùng đòn bẩy, và kiểm tra lại tài sản đang nằm ở đâu (trên sàn hay trong ví của chính mình).",
        ],
      },
    ],
    source: { name: "FXStreet, CoinDesk, IG (3/12/2026)", url: "https://www.fxstreet.com/cryptocurrencies/news/breaking-bitcoin-breaks-below-55-000-amid-rate-hike-and-quantum-jitters-202612030939" },
  },
  {
    slug: "tu-1-12-dich-vu-tai-san-ma-hoa-vao-dien-phong-chong-rua-tien",
    locale: "vi",
    date: "2026-12-04",
    kind: "news",
    title: "Từ 1/12, dịch vụ tài sản mã hóa phải báo cáo giao dịch đáng ngờ: những hành vi nào dễ bị chú ý",
    excerpt: "Luật Phòng, chống rửa tiền sửa đổi có hiệu lực từ 1/12/2026, lần đầu đưa dịch vụ tài sản mã hóa vào diện phải báo cáo, kèm 15 dấu hiệu đáng ngờ.",
    body: [
      {
        p: [
          "Luật sửa đổi, bổ sung một số điều của Luật Phòng, chống rửa tiền được Quốc hội thông qua ngày 24/8 và có hiệu lực từ 1/12/2026. Điểm mới đáng chú ý là \"dịch vụ tài sản mã hóa\" được đưa vào nhóm đối tượng phải báo cáo giao dịch đáng ngờ, cùng với 15 dấu hiệu nhận diện dành riêng cho lĩnh vực này.",
        ],
      },
      {
        h: "Những nhóm dấu hiệu chính",
        p: [
          "Chia nhỏ giao dịch: tách một khoản lớn thành nhiều khoản nhỏ để thấp hơn ngưỡng phải xác minh khách hàng hoặc ngưỡng báo cáo.",
          "Nạp rồi rút ngay: nạp, giao dịch và rút tài sản liên tục trong thời gian ngắn, không khớp với hồ sơ của khách hàng.",
          "Che giấu nguồn gốc: dùng đồng coin tăng cường ẩn danh hoặc dịch vụ trộn giao dịch (mixer).",
          "Đối tác rủi ro: chuyển tài sản đến nhà cung cấp ở nơi rủi ro cao, hoặc qua nhà cung cấp chưa được đăng ký, cấp phép.",
          "Liên quan lừa đảo: giao dịch với ví hoặc nhà cung cấp từng bị cảnh báo liên quan lừa đảo, cờ bạc trực tuyến, tống tiền hoặc tài sản bị đánh cắp.",
        ],
      },
      {
        h: "Có dấu hiệu chưa phải là phạm tội",
        p: [
          "Các bài phân tích đều nhấn mạnh: một giao dịch có dấu hiệu đáng ngờ không có nghĩa là đã rửa tiền. Đây là tín hiệu để nhà cung cấp dịch vụ xem xét và báo cáo, không phải kết luận.",
        ],
      },
      {
        h: "Góc nhìn DooriNews",
        p: [
          "Việt Nam đang đi đúng trình tự của các thị trường crypto đã trưởng thành: cấp phép sàn trước, rồi siết dòng tiền. Với người dùng bình thường, thay đổi lớn nhất là thói quen: chia nhỏ lệnh để \"né\" hay gửi tiền qua nền tảng không phép giờ đây chính là thứ dễ bị chú ý nhất.",
          "Cách an toàn: giao dịch qua nơi hợp pháp, giữ lịch sử nạp rút rõ ràng, và tránh nhận coin từ ví lạ.",
        ],
      },
    ],
    source: { name: "VnExpress", url: "https://vnexpress.net/nhung-dau-hieu-nao-bi-coi-la-dang-ngo-trong-giao-dich-tai-san-ma-hoa-5112657.html" },
  },
  {
    slug: "thong-tu-165-cong-bo-thong-tin-tai-san-ma-hoa-tu-18-12",
    locale: "vi",
    date: "2026-12-04",
    kind: "news",
    title: "Từ 18/12, sàn tài sản mã hóa phải công bố trước 7 ngày khi đưa coin mới vào giao dịch",
    excerpt: "Thông tư 165/2026/TT-BTC quy định chế độ báo cáo và công bố thông tin trên thị trường tài sản mã hóa thí điểm: song ngữ, dữ liệu giao dịch hằng ngày, báo cáo sự cố trong 24 giờ.",
    body: [
      {
        p: [
          "Bộ Tài chính ban hành Thông tư 165/2026/TT-BTC ngày 31/10/2026, có hiệu lực từ 18/12/2026. Thông tư hướng dẫn việc báo cáo và công bố thông tin trên thị trường tài sản mã hóa thí điểm theo Nghị quyết 05/2025/NQ-CP.",
        ],
      },
      {
        h: "Những điểm chính",
        p: [
          "Công bố trước 7 ngày: trước khi đưa một tài sản mã hóa vào giao dịch, tổ chức cung cấp dịch vụ phải công bố trên trang web ít nhất 7 ngày.",
          "Song ngữ: thông tin công bố phải bằng tiếng Việt và tiếng Anh, chính xác, kịp thời và không gây hiểu nhầm.",
          "Dữ liệu giao dịch: công bố số loại tài sản được giao dịch, biến động giá, số lệnh và khối lượng mua bán của ngày giao dịch trước.",
          "Sự cố công nghệ: sự cố ảnh hưởng đến khách hàng phải báo cáo trong 24 giờ.",
          "Lưu trữ: báo cáo và tài liệu công bố phải lưu ít nhất 10 năm.",
          "Với tổ chức phát hành: sách trắng (white paper) phải công bố trước khi chào bán, và mọi thay đổi phải công bố trong 24 giờ.",
        ],
      },
      {
        h: "Góc nhìn DooriNews",
        p: [
          "Quy tắc 7 ngày đáng chú ý nhất. Ở nhiều sàn quốc tế, coin mới được niêm yết gần như bất ngờ, tạo ra những cú tăng giá chớp nhoáng mà người dùng nhỏ thường mua ở đỉnh. Thông báo trước một tuần giúp mọi người có thời gian đọc sách trắng trước khi bỏ tiền.",
          "Khi các sàn được cấp phép bắt đầu hoạt động, người dùng nên tập thói quen đọc mục công bố thông tin của sàn trước khi mua một đồng coin mới.",
        ],
      },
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
