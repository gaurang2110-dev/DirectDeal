export interface SiteConfig {
  name: string;
  tagline: string;
  taglineHinglish: string;
  taglineHindi: string;
  description: string;
  url: string;
  adminName: string;
  contact: {
    whatsappNumber: string; // Indian mobile number without special characters
    whatsappDisplay: string;
    email: string;
    supportHours: string;
    instagramUrl: string;
    adminInstagramUrl: string;
    adminStorefrontUrl: string;
    telegramUrl: string;
    whatsappChannelUrl: string;
    sampleScreenshotsUrl: string;
    officialDocUrl: string;
  };
  googleForms: {
    partnerApplication: string;
    selfManagedPrefill: string;
    networkPartnerPrefill: string;
  };
  whatsappMessages: {
    customerInquiry: string;
    selfManagedPartner: string;
    networkPartner: string;
    generalQuestion: string;
    dealAssistance: string;
    orderLinkRequest: string;
    accountBlockedHelp: string;
  };
  videoGuides: {
    title: string;
    platform: string;
    category: string;
    youtubeUrl: string;
    youtubeId: string;
    description: string;
  }[];
}

export const siteConfig: SiteConfig = {
  name: "DirectDeal",
  tagline: "DirectDeal · Reviews & Ratings Shopping Community",
  taglineHinglish: "DirectDeal · Reviews & Ratings Shopping Community",
  taglineHindi: "DirectDeal · रिव्यू और रेटिंग शॉपिंग कम्युनिटी",
  description:
    "DirectDeal is a WhatsApp shopping community for Amazon, Flipkart, Nykaa, Myntra, Meesho, Blinkit, Ajio & FirstCry deals with clear step-by-step guidance.",
  url: "https://directdeal.in",
  adminName: "Khushi-DirectDeal",
  contact: {
    whatsappNumber: "919429793092", // Direct WhatsApp route (number hidden from UI per preference)
    whatsappDisplay: "Contact DirectDeal",
    email: "support@directdeal.in",
    supportHours: "10:00 AM – 7:30 PM (Mon – Sat)",
    instagramUrl: "https://www.instagram.com/directdeal.shop/",
    adminInstagramUrl: "https://www.instagram.com/directdeal.shop/",
    adminStorefrontUrl: "https://www.amazon.in/shop/varchasva_mishra",
    telegramUrl: "https://t.me/directdeal_offers",
    whatsappChannelUrl: "/join",
    sampleScreenshotsUrl:
      "https://drive.google.com/drive/folders/1Q_WWgsZrTkAZEgzN8InzcoY3eMoOsidt",
    officialDocUrl:
      "https://docs.google.com/document/d/1nR98vp9icgbZMK_Ci84thBi6O3moxA3K_XnJeONAh9s/edit?tab=t.0",
  },
  googleForms: {
    partnerApplication: "https://forms.gle/directdeal-partner-application",
    selfManagedPrefill:
      "https://forms.gle/directdeal-partner-application?usp=pp_url&entry.1=Self-Managed+Partner",
    networkPartnerPrefill:
      "https://forms.gle/directdeal-partner-application?usp=pp_url&entry.1=Network+Partner",
  },
  whatsappMessages: {
    customerInquiry:
      "Hello Khushi-DirectDeal, I want to understand how the DirectDeal community process works.",
    orderLinkRequest:
      "Hello Khushi-DirectDeal, I liked a deal posted in the group and want the order link.",
    accountBlockedHelp:
      "Hello Khushi-DirectDeal, my Amazon account is blocked from reviewing. Please guide me with the next steps.",
    selfManagedPartner:
      "Hello DirectDeal, I am interested in joining as a Self-Managed Partner.",
    networkPartner:
      "Hello DirectDeal, I am interested in joining as a Network Partner.",
    generalQuestion:
      "Hello Khushi-DirectDeal, I have a question regarding an order or refund process.",
    dealAssistance:
      "Hello Khushi-DirectDeal, I need help verifying deal conditions or Desktop Mode guidelines.",
  },
  videoGuides: [
    {
      title: "How to Copy Amazon Review Link",
      platform: "Amazon",
      category: "Link Copy",
      youtubeUrl: "https://youtube.com/shorts/zINN-XJuU9E",
      youtubeId: "zINN-XJuU9E",
      description:
        "Step-by-step guide to locate your published Amazon review and copy its direct permalink.",
    },
    {
      title: "How to Give Seller Feedback on Amazon",
      platform: "Amazon",
      category: "Seller Feedback",
      youtubeUrl: "https://youtube.com/shorts/pzkCjVy_0q8",
      youtubeId: "pzkCjVy_0q8",
      description:
        "How to navigate to Order History and submit seller feedback separately from product reviews.",
    },
    {
      title: "How to Give Rating on Amazon Desktop Mode",
      platform: "Amazon",
      category: "Desktop Mode",
      youtubeUrl: "https://youtube.com/shorts/WHsON-LDbZY",
      youtubeId: "WHsON-LDbZY",
      description:
        "Switch your mobile browser into Desktop Site mode so buyer details remain visible for verification.",
    },
    {
      title: "How to Copy Flipkart Perma Review Link",
      platform: "Flipkart",
      category: "Link Copy",
      youtubeUrl: "https://youtube.com/shorts/bs55zc6Vl04",
      youtubeId: "bs55zc6Vl04",
      description:
        "Open Flipkart in browser mode and copy the exact permanent URL to your published entry.",
    },
    {
      title: "Amazon Login Without OTP on Mobile",
      platform: "Amazon",
      category: "Account Access",
      youtubeUrl: "https://youtube.com/shorts/In_DBehmh8c",
      youtubeId: "In_DBehmh8c",
      description:
        "Keep your mobile desktop browser signed in smoothly without repeated OTP prompts.",
    },
    {
      title: "How to Post Unverified Review on Amazon",
      platform: "Amazon",
      category: "Troubleshooting",
      youtubeUrl: "https://youtube.com/shorts/z5IJSN958Ss",
      youtubeId: "z5IJSN958Ss",
      description:
        "Troubleshooting walkthrough from the official guide—check with Admin before using any alternate method.",
    },
  ],
};

export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message || siteConfig.whatsappMessages.customerInquiry
  );
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
