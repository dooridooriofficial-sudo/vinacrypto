import type { Locale } from "./regions";

// 머리말·꼬리말 문구와 안내 페이지(소개, 문의, 면책) 내용. {email} 자리는 lib/site.ts 의 이메일로 바뀝니다.

export type InfoPage = "about-us" | "contact-us" | "disclaimer";
export const INFO_PAGES: InfoPage[] = ["about-us", "contact-us", "disclaimer"];
export const isInfoPage = (v: string): v is InfoPage => (INFO_PAGES as string[]).includes(v);

type Section = { h?: string; p: string };

type Content = {
  tagline: string;
  home: string;
  navOffers: string;
  latest: string;
  pages: Record<InfoPage, { title: string; sections: Section[] }>;
  footer: { aboutH: string; about: string; catsH: string; companyH: string; contact: string; rights: string };
};

export const CONTENT: Record<Locale, Content> = {
  vi: {
    tagline: "Ưu đãi crypto cho châu Á",
    home: "Trang chủ",
    navOffers: "Ưu đãi",
    latest: "Ưu đãi mới nhất",
    pages: {
      "about-us": {
        title: "Giới thiệu",
        sections: [
          { p: "VinaCrypto tổng hợp và so sánh ưu đãi thẻ crypto, sàn giao dịch và ví dành cho người dùng tại Việt Nam, Nhật Bản và Đài Loan." },
          { p: "Chúng tôi nhận hoa hồng từ một số đối tác khi bạn đăng ký qua liên kết trên trang. Điều này không làm thay đổi chi phí của bạn." },
        ],
      },
      "contact-us": {
        title: "Liên hệ",
        sections: [
          { h: "Hợp tác và quảng cáo", p: "Nếu bạn muốn đăng ưu đãi, hợp tác tiếp thị liên kết hoặc quảng cáo trên VinaCrypto, vui lòng liên hệ qua {email}." },
          { h: "Báo lỗi thông tin", p: "Điều kiện ưu đãi có thể thay đổi. Nếu bạn thấy thông tin chưa chính xác hoặc đã hết hạn, hãy cho chúng tôi biết qua cùng địa chỉ email." },
          { h: "Bản quyền", p: "Nếu bạn là chủ sở hữu bản quyền và cho rằng nội dung trên trang vi phạm quyền của mình, vui lòng liên hệ để chúng tôi xử lý." },
        ],
      },
      disclaimer: {
        title: "Miễn trừ trách nhiệm",
        sections: [
          { p: "Nội dung trên VinaCrypto chỉ nhằm mục đích cung cấp thông tin và không phải là lời khuyên đầu tư, tài chính hay pháp lý." },
          { p: "Tài sản mã hóa có rủi ro cao. Hãy tự tìm hiểu và kiểm tra điều kiện trên trang chính thức của nhà cung cấp trước khi đăng ký." },
          { p: "Trang này có chứa liên kết tiếp thị. Chúng tôi có thể nhận hoa hồng khi bạn đăng ký qua các liên kết đó." },
        ],
      },
    },
    footer: {
      aboutH: "Về chúng tôi",
      about: "VinaCrypto tổng hợp và so sánh ưu đãi thẻ crypto, sàn giao dịch và ví dành cho người dùng tại Việt Nam, Nhật Bản và Đài Loan.",
      catsH: "Danh mục",
      companyH: "Công ty",
      contact: "Liên hệ:",
      rights: "Bảo lưu mọi quyền.",
    },
  },
  ja: {
    tagline: "アジア向け暗号資産オファー",
    home: "ホーム",
    navOffers: "オファー",
    latest: "最新のオファー",
    pages: {
      "about-us": {
        title: "運営者情報",
        sections: [
          { p: "VinaCryptoは、ベトナム・日本・台湾のユーザー向けに、暗号資産カード・取引所・ウォレットのキャンペーンを比較・紹介するサイトです。" },
          { p: "当サイトは、掲載リンク経由でお申し込みがあった場合に、提携先から報酬を受け取ることがあります。これによりお客様の費用が変わることはありません。" },
        ],
      },
      "contact-us": {
        title: "お問い合わせ",
        sections: [
          { h: "提携・広告掲載について", p: "オファーの掲載、アフィリエイト提携、広告掲載をご希望の方は {email} までご連絡ください。" },
          { h: "掲載情報の誤りについて", p: "キャンペーンの条件は変更される場合があります。情報に誤りや期限切れがありましたら、同じメールアドレスまでお知らせください。" },
          { h: "著作権について", p: "著作権者の方で、当サイトの内容が権利を侵害しているとお考えの場合は、ご連絡いただければ速やかに対応いたします。" },
        ],
      },
      disclaimer: {
        title: "免責事項",
        sections: [
          { p: "当サイトの内容は情報提供のみを目的としており、投資・金融・法律に関する助言ではありません。" },
          { p: "暗号資産は価格変動リスクの高い資産です。お申し込みの前に、必ず各事業者の公式サイトで最新の条件をご確認ください。" },
          { p: "当サイトにはアフィリエイト広告が含まれます。リンク経由のお申し込みにより、当サイトが報酬を受け取る場合があります。" },
        ],
      },
    },
    footer: {
      aboutH: "当サイトについて",
      about: "VinaCryptoは、ベトナム・日本・台湾のユーザー向けに、暗号資産カード・取引所・ウォレットのキャンペーンを比較・紹介するサイトです。",
      catsH: "カテゴリ",
      companyH: "サイト情報",
      contact: "お問い合わせ:",
      rights: "All Rights Reserved.",
    },
  },
  "zh-tw": {
    tagline: "亞洲加密貨幣優惠",
    home: "首頁",
    navOffers: "優惠",
    latest: "最新優惠",
    pages: {
      "about-us": {
        title: "關於我們",
        sections: [
          { p: "VinaCrypto 為越南、日本與台灣的用戶整理並比較加密貨幣卡片、交易所與錢包的優惠活動。" },
          { p: "當您透過本站連結完成申請時，我們可能會從合作夥伴獲得佣金，這不會增加您的費用。" },
        ],
      },
      "contact-us": {
        title: "聯絡我們",
        sections: [
          { h: "合作與廣告", p: "如需刊登優惠、洽談聯盟行銷合作或廣告，請來信 {email}。" },
          { h: "資訊更正", p: "優惠條件可能隨時變動。若您發現資訊有誤或已過期，請透過同一信箱告訴我們。" },
          { h: "著作權", p: "若您是著作權人，並認為本站內容侵害您的權利，請與我們聯絡，我們將儘速處理。" },
        ],
      },
      disclaimer: {
        title: "免責聲明",
        sections: [
          { p: "本站內容僅供資訊參考，不構成投資、財務或法律建議。" },
          { p: "加密資產風險較高。申請前請務必至各業者官方網站確認最新條件。" },
          { p: "本站包含合作連結。當您透過這些連結申請時，我們可能會獲得佣金。" },
        ],
      },
    },
    footer: {
      aboutH: "關於我們",
      about: "VinaCrypto 為越南、日本與台灣的用戶整理並比較加密貨幣卡片、交易所與錢包的優惠活動。",
      catsH: "分類",
      companyH: "網站資訊",
      contact: "聯絡信箱：",
      rights: "版權所有。",
    },
  },
};
