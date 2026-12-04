import type { Locale } from "./regions";

// 머리말·꼬리말 문구와 안내 페이지(소개, 문의, 면책) 내용. {email} 자리는 lib/site.ts 의 이메일로 바뀝니다.

export type InfoPage = "about-us" | "contact-us" | "disclaimer";
export const INFO_PAGES: InfoPage[] = ["about-us", "contact-us", "disclaimer"];
export const isInfoPage = (v: string): v is InfoPage => (INFO_PAGES as string[]).includes(v);

type Section = { h?: string; p: string };

type Content = {
  tagline: string;
  home: string;
  pages: Record<InfoPage, { title: string; sections: Section[] }>;
  footer: { aboutH: string; about: string; catsH: string; companyH: string; contact: string; rights: string };
};

export const CONTENT: Record<Locale, Content> = {
  vi: {
    tagline: "Tin crypto cho châu Á",
    home: "Trang chủ",
    pages: {
      "about-us": {
        title: "Giới thiệu",
        sections: [
          { p: "DooriNews là trang tin crypto dành cho người đọc tại Việt Nam, Nhật Bản và Đài Loan. Chúng tôi đưa tin thị trường, chính sách và công nghệ blockchain, kèm hướng dẫn dễ hiểu cho người mới." },
          { p: "Mỗi bài tin đều ghi rõ nguồn. Phần \"Góc nhìn DooriNews\" là ý kiến của ban biên tập và được tách riêng khỏi phần tin." },
        ],
      },
      "contact-us": {
        title: "Liên hệ",
        sections: [
          { h: "Gửi tin và hợp tác", p: "Nếu bạn có tin muốn chia sẻ, muốn hợp tác nội dung hoặc quảng cáo trên DooriNews, vui lòng liên hệ qua {email}." },
          { h: "Báo lỗi thông tin", p: "Nếu bạn thấy thông tin trong bài chưa chính xác, hãy cho chúng tôi biết qua cùng địa chỉ email. Chúng tôi sẽ kiểm tra và cập nhật." },
          { h: "Bản quyền", p: "Nếu bạn là chủ sở hữu bản quyền và cho rằng nội dung trên trang vi phạm quyền của mình, vui lòng liên hệ để chúng tôi xử lý." },
        ],
      },
      disclaimer: {
        title: "Miễn trừ trách nhiệm",
        sections: [
          { p: "Nội dung trên DooriNews chỉ nhằm mục đích cung cấp thông tin và không phải là lời khuyên đầu tư, tài chính hay pháp lý." },
          { p: "Tài sản mã hóa có rủi ro cao. Hãy tự tìm hiểu kỹ và chỉ sử dụng dịch vụ hợp pháp tại nơi bạn sinh sống." },
          { p: "Phần \"Góc nhìn DooriNews\" là ý kiến riêng của ban biên tập, không phải khuyến nghị mua hay bán bất kỳ tài sản nào." },
        ],
      },
    },
    footer: {
      aboutH: "Về chúng tôi",
      about: "DooriNews đưa tin crypto, chính sách và hướng dẫn dễ hiểu cho người đọc tại Việt Nam, Nhật Bản và Đài Loan.",
      catsH: "Chuyên mục",
      companyH: "Thông tin",
      contact: "Liên hệ:",
      rights: "Bảo lưu mọi quyền.",
    },
  },
  ja: {
    tagline: "アジアの暗号資産ニュース",
    home: "ホーム",
    pages: {
      "about-us": {
        title: "運営者情報",
        sections: [
          { p: "DooriNewsは、ベトナム・日本・台湾の読者向けに、暗号資産の市場・政策・技術ニュースとわかりやすいガイドを届けるサイトです。" },
          { p: "ニュース記事には必ず出典を記載します。「DooriNewsの視点」は編集部の意見であり、ニュース本文とは分けて掲載しています。" },
        ],
      },
      "contact-us": {
        title: "お問い合わせ",
        sections: [
          { h: "情報提供・提携について", p: "ニュースのご提供、コンテンツ提携、広告掲載をご希望の方は {email} までご連絡ください。" },
          { h: "掲載情報の誤りについて", p: "記事の内容に誤りがありましたら、同じメールアドレスまでお知らせください。確認のうえ更新いたします。" },
          { h: "著作権について", p: "著作権者の方で、当サイトの内容が権利を侵害しているとお考えの場合は、ご連絡いただければ速やかに対応いたします。" },
        ],
      },
      disclaimer: {
        title: "免責事項",
        sections: [
          { p: "当サイトの内容は情報提供のみを目的としており、投資・金融・法律に関する助言ではありません。" },
          { p: "暗号資産は価格変動リスクの高い資産です。ご自身で十分に調べたうえでご判断ください。" },
          { p: "「DooriNewsの視点」は編集部の意見であり、特定の資産の売買を推奨するものではありません。" },
        ],
      },
    },
    footer: {
      aboutH: "当サイトについて",
      about: "DooriNewsは、ベトナム・日本・台湾の読者向けに暗号資産ニュースとガイドを届けるサイトです。",
      catsH: "カテゴリ",
      companyH: "サイト情報",
      contact: "お問い合わせ:",
      rights: "All Rights Reserved.",
    },
  },
  "zh-tw": {
    tagline: "亞洲加密貨幣新聞",
    home: "首頁",
    pages: {
      "about-us": {
        title: "關於我們",
        sections: [
          { p: "DooriNews 為越南、日本與台灣的讀者提供加密貨幣市場、政策與技術新聞，以及易懂的入門指南。" },
          { p: "每則新聞都會註明來源。「DooriNews 觀點」為編輯部意見，與新聞內容分開呈現。" },
        ],
      },
      "contact-us": {
        title: "聯絡我們",
        sections: [
          { h: "爆料與合作", p: "如需提供新聞、洽談內容合作或廣告，請來信 {email}。" },
          { h: "資訊更正", p: "若您發現文章資訊有誤，請透過同一信箱告訴我們，我們會查證並更新。" },
          { h: "著作權", p: "若您是著作權人，並認為本站內容侵害您的權利，請與我們聯絡，我們將儘速處理。" },
        ],
      },
      disclaimer: {
        title: "免責聲明",
        sections: [
          { p: "本站內容僅供資訊參考，不構成投資、財務或法律建議。" },
          { p: "加密資產風險較高，請自行充分研究後再做決定。" },
          { p: "「DooriNews 觀點」為編輯部個人意見，並非買賣任何資產的建議。" },
        ],
      },
    },
    footer: {
      aboutH: "關於我們",
      about: "DooriNews 為越南、日本與台灣的讀者提供加密貨幣新聞與入門指南。",
      catsH: "分類",
      companyH: "網站資訊",
      contact: "聯絡信箱：",
      rights: "版權所有。",
    },
  },
};
