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

export const ARTICLES: Article[] = [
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
          "Kiểm tra thẻ có hỗ trợ người dùng ở Việt Nam hay không, cần xác minh danh tính (KYC) những gì, và tổng chi phí thực tế cho một lần mua hàng điển hình của bạn. So sánh các ưu đãi đang có tại mục Thẻ của DooriNews.",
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
