import type { UILanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/config/site";

export interface PreviewStep {
  step: 1 | 2 | 3 | 4;
  tabLabel: Record<UILanguage, string>;
  mobileTabLabel: Record<UILanguage, string>;
  teamMessage: Record<UILanguage, string>;
  memberMessage: Record<UILanguage, string>;
}

export interface ProcessStepItem {
  number: string;
  icon: string;
  title: Record<UILanguage, string>;
  description: Record<UILanguage, string>;
  details?: Record<UILanguage, string[]>;
}

export interface SampleScreenshotItem {
  id: string;
  platform: string;
  badge: Record<UILanguage, string>;
  title: Record<UILanguage, string>;
  caption: Record<UILanguage, string>;
  image: string;
  stepTag: "order" | "feedback" | "refund";
}

export interface TutorialItem {
  id: string;
  platform: "Amazon" | "Flipkart" | "All Platforms";
  category: string;
  categoryHi: string;
  badge: Record<UILanguage, string>;
  duration: string;
  youtubeUrl: string;
  youtubeId: string;
  image: string;
  icon: string;
  featured?: boolean;
  screenshotIds?: string[];
  title: Record<UILanguage, string>;
  summary: Record<UILanguage, string>;
  description: Record<UILanguage, string>;
  steps: Record<UILanguage, string[]>;
}

export interface FaqEntry {
  id: string;
  category: "guidelines" | "customer" | "partner";
  question: Record<UILanguage, string>;
  answer: Record<UILanguage, string>;
  featuredOnHome?: boolean;
  screenshotIds?: string[];
}

export const sampleScreenshots: SampleScreenshotItem[] = [
  {
    id: "amazon-desktop-rating",
    platform: "Amazon",
    badge: { en: "Desktop Mode", hi: "Desktop Mode" },
    title: {
      en: "Amazon Desktop Mode Rating Screenshot",
      hi: "Amazon Desktop Mode रेटिंग स्क्रीनशॉट",
    },
    caption: {
      en: "Shows full buyer name in browser Desktop Site mode (Amazon mobile app is not accepted).",
      hi: "मोबाइल ब्राउज़र के Desktop Mode में पूरा बायर नाम साफ दिखना चाहिए।",
    },
    image: "/images/samples/04_AMZN_DESKTOP_MODE_RATING_SAMPLE_SS_Image.jpg",
    stepTag: "feedback",
  },
  {
    id: "amazon-seller-feedback",
    platform: "Amazon",
    badge: { en: "Seller Feedback", hi: "सेलर फीडबैक" },
    title: {
      en: "Amazon Seller Feedback Sample",
      hi: "Amazon Seller Feedback सैंपल",
    },
    caption: {
      en: "Required screenshot format when a deal specifies Seller Feedback.",
      hi: "जब किसी डील में Seller Feedback मांगा जाए तो इस तरह का स्क्रीनशॉट भेजें।",
    },
    image: "/images/samples/06_AMZN_SELLER_FEEDBACK_SAMPLE_SS_Image.jpg",
    stepTag: "feedback",
  },
  {
    id: "flipkart-review-link",
    platform: "Flipkart",
    badge: { en: "Review Link", hi: "रिव्यू लिंक" },
    title: {
      en: "Flipkart Perma Review Link Sample",
      hi: "Flipkart रिव्यू लिंक सैंपल",
    },
    caption: {
      en: "Capture the published Flipkart review clearly alongside your permalink.",
      hi: "Flipkart के लाइव रिव्यू और उसके स्थायी लिंक का सही उदाहरण।",
    },
    image: "/images/samples/01_FLIPKART_REVIEW_LINK_SAMPLE_SS_Image.jpg",
    stepTag: "feedback",
  },
  {
    id: "amazon-return-closed",
    platform: "Amazon",
    badge: { en: "Return Window Closed", hi: "रिटर्न विंडो बंद" },
    title: {
      en: "Amazon Return Window Closed Delivered SS (Desktop Mode)",
      hi: "Amazon Return Window Closed डिलीवरी सैंपल (Desktop Mode)",
    },
    caption: {
      en: "Wait until Amazon's return window closes, then capture in Desktop Mode for the Refund Form.",
      hi: "रिटर्न विंडो बंद होने के बाद Desktop Mode में लिया गया डिलीवर्ड स्क्रीनशॉट।",
    },
    image: "/images/samples/09_AMZN_Return_window_closed_Delivered_SS_DESKTOP_MODE_Image.jpg",
    stepTag: "refund",
  },
  {
    id: "flipkart-return-closed",
    platform: "Flipkart",
    badge: { en: "Return Window Closed", hi: "रिटर्न विंडो बंद" },
    title: {
      en: "Flipkart Delivered SS in Desktop Mode (After Return Window)",
      hi: "Flipkart डिलीवर्ड सैंपल (रिटर्न विंडो बंद होने के बाद)",
    },
    caption: {
      en: "Flipkart Desktop Mode delivered proof showing closed return window for refund approval.",
      hi: "रिटर्न विंडो बंद होने के बाद Flipkart Desktop Mode डिलीवरी प्रमाण।",
    },
    image: "/images/samples/10_FLIPKART_DELIVERED_SAMPLE_SS_ON_DESKTOP_MODE_AFTER_RETURN_WINDOW_CLOSED_Image.jpg",
    stepTag: "refund",
  },
  {
    id: "nykaa-delivered",
    platform: "Nykaa",
    badge: { en: "Delivered SS", hi: "डिलीवर्ड सैंपल" },
    title: {
      en: "Nykaa Delivered Screenshot Sample",
      hi: "Nykaa डिलीवर्ड स्क्रीनशॉट सैंपल",
    },
    caption: {
      en: "Clean delivered order screenshot example for Only Order or non-review uploads.",
      hi: "Only Order या डिलीवरी प्रमाण के लिए साफ डिलीवर्ड स्क्रीनशॉट उदाहरण।",
    },
    image: "/images/samples/07_nykaa_delivered_SS_Image.jpg",
    stepTag: "order",
  },
  {
    id: "nykaa-review",
    platform: "Nykaa",
    badge: { en: "Other App Review", hi: "अन्य ऐप रिव्यू" },
    title: {
      en: "Nykaa Review Screenshot Sample",
      hi: "Nykaa रिव्यू स्क्रीनशॉट सैंपल",
    },
    caption: {
      en: "For Nykaa, write 'Nykaa Deal' in link field and upload cropped review proof.",
      hi: "Nykaa के लिए फॉर्म में 'Nykaa Deal' लिखें और ऐसा साफ स्क्रीनशॉट अपलोड करें।",
    },
    image: "/images/samples/02_nykaa_review_sample_ss_Image.jpg",
    stepTag: "feedback",
  },
  {
    id: "meesho-review",
    platform: "Meesho",
    badge: { en: "Other App Review", hi: "अन्य ऐप रिव्यू" },
    title: {
      en: "Meesho Review Screenshot Sample",
      hi: "Meesho रिव्यू स्क्रीनशॉट सैंपल",
    },
    caption: {
      en: "Crop/highlight your Meesho entry clearly before uploading to the Refund Form.",
      hi: "Meesho प्रोडक्ट पेज से अपना रिव्यू साफ क्रॉप/हाईलाइट करके अपलोड करें।",
    },
    image: "/images/samples/03_Meesho_Review_sample_SS_Image.jpg",
    stepTag: "feedback",
  },
  {
    id: "myntra-review",
    platform: "Myntra",
    badge: { en: "Other App Review", hi: "अन्य ऐप रिव्यू" },
    title: {
      en: "Myntra Review Screenshot Sample",
      hi: "Myntra रिव्यू स्क्रीनशॉट सैंपल",
    },
    caption: {
      en: "Write 'Myntra Deal' in Refund Form link field and attach this clear screenshot.",
      hi: "Myntra डील के लिए लिंक फील्ड में 'Myntra Deal' लिखें और यह स्क्रीनशॉट लगाएं।",
    },
    image: "/images/samples/08_Myntra_Review_SAMPLE_SS_Image.jpg",
    stepTag: "feedback",
  },
  {
    id: "blinkit-review",
    platform: "Blinkit",
    badge: { en: "Other App Review", hi: "अन्य ऐप रिव्यू" },
    title: {
      en: "Blinkit Review Screenshot Sample",
      hi: "Blinkit रिव्यू स्क्रीनशॉट सैंपल",
    },
    caption: {
      en: "Sample Blinkit screenshot format — highlight only your own entry clearly.",
      hi: "Blinkit सैंपल स्क्रीनशॉट — केवल अपनी प्रविष्टि को साफ हाईलाइट करें।",
    },
    image: "/images/samples/05_Blinkit_review_sample_SS_Image.jpg",
    stepTag: "feedback",
  },
];

export interface ProofLinkItem {
  id: string;
  icon: string;
  badge: Record<UILanguage, string>;
  title: Record<UILanguage, string>;
  subtitle: Record<UILanguage, string>;
  url: string;
  cta: Record<UILanguage, string>;
}

export const officialProofLinks: ProofLinkItem[] = [
  {
    id: "sample-screenshots",
    icon: "photo_library",
    badge: { en: "In-App Proofs", hi: "सैंपल प्रमाण" },
    title: {
      en: "10 Sample Screenshots Gallery",
      hi: "10 असली सैंपल स्क्रीनशॉट देखें",
    },
    subtitle: {
      en: "View exact Desktop Mode, Seller Feedback, Nykaa, Meesho, Myntra & Return Window Closed screenshots right inside this site.",
      hi: "Desktop Mode, Seller Feedback, Nykaa, Meesho, Myntra और Return Window Closed के असली स्क्रीनशॉट यहीं वेबसाइट पर देखें।",
    },
    url: "/learn#screenshots",
    cta: { en: "View Screenshots Here", hi: "यहीं स्क्रीनशॉट देखें" },
  },
  {
    id: "whatsapp-group",
    icon: "forum",
    badge: { en: "Active Group", hi: "सक्रिय ग्रुप" },
    title: {
      en: "Direct WhatsApp Group",
      hi: "डायरेक्ट WhatsApp ग्रुप",
    },
    subtitle: {
      en: "Join our active WhatsApp deals community directly for daily offers, form links, and real-time updates.",
      hi: "रोज़ाना डील्स, फॉर्म लिंक्स और ताज़ा अपडेट्स के लिए सीधे हमारे सक्रिय WhatsApp ग्रुप से जुड़ें।",
    },
    url: "/join",
    cta: { en: "Join WhatsApp Group", hi: "WhatsApp ग्रुप से जुड़ें" },
  },
  {
    id: "official-instagram",
    icon: "photo_camera",
    badge: { en: "Community Proof", hi: "कम्युनिटी पेज" },
    title: {
      en: "Official Instagram (@directdeal.shop)",
      hi: "आधिकारिक Instagram (@directdeal.shop)",
    },
    subtitle: {
      en: "Visit our official Instagram handle @directdeal.shop for community highlights and deal announcements.",
      hi: "कम्युनिटी अपडेट्स और डील हाइलाइट्स के लिए हमारा आधिकारिक Instagram (@directdeal.shop) देखें।",
    },
    url: siteConfig.contact.instagramUrl,
    cta: { en: "Visit @directdeal.shop", hi: "@directdeal.shop देखें" },
  },
  {
    id: "admin-storefront",
    icon: "storefront",
    badge: { en: "Verified Admin", hi: "सत्यापित एडमिन" },
    title: {
      en: "Admin Profile & Amazon Storefront",
      hi: "एडमिन प्रोफाइल और Amazon स्टोरफ्रंट",
    },
    subtitle: {
      en: `Admin ${siteConfig.adminName} — Contact DirectDeal or view public verified creator storefront.`,
      hi: `Admin ${siteConfig.adminName} — DirectDeal से संपर्क करें या सार्वजनिक स्टोरफ्रंट देखें।`,
    },
    url: siteConfig.contact.adminStorefrontUrl,
    cta: { en: "View Amazon Storefront", hi: "Amazon स्टोरफ्रंट देखें" },
  },
];

export const homeContent = {
  nav: {
    home: { en: "Home", hi: "होम" },
    howItWorks: { en: "Process", hi: "प्रक्रिया" },
    learn: { en: "Videos & Proofs", hi: "वीडियो और प्रमाण" },
    faqs: { en: "FAQs", hi: "सवाल-जवाब" },
    joinCta: { en: "Join WhatsApp Group", hi: "WhatsApp ग्रुप से जुड़ें" },
    joinMobileShort: { en: "Join WhatsApp", hi: "WhatsApp से जुड़ें" },
    whatsappSupport: { en: "Contact DirectDeal", hi: "DirectDeal से संपर्क करें" },
  },
  hero: {
    badge: {
      en: "DirectDeal · Official WhatsApp Community",
      hi: "DirectDeal · आधिकारिक WhatsApp कम्युनिटी",
    },
    titleBefore: {
      en: "Shop Today.",
      hi: "आज खरीदें।",
    },
    titleHighlight: {
      en: "Get Your Money Back.",
      hi: "पैसे वापस पाएं।",
    },
    titleAfter: {
      en: "Keep Your Product!",
      hi: "प्रोडक्ट अपने पास रखें!",
    },
    subtitle: {
      en: "Discover selected shopping deals on WhatsApp. Shop eligible products, share your honest feedback, and get refunds as per offer terms.",
      hi: "WhatsApp पर चुनिंदा शॉपिंग डील्स खोजें। पात्र प्रोडक्ट्स ऑर्डर करें, अपना ईमानदार फीडबैक दें, और ऑफर शर्तों के अनुसार रिफंड पाएं।",
    },
    subNote: {
      en: "Selected offers • Simple process • Transparent rules",
      hi: "चुनिंदा ऑफर्स • आसान प्रक्रिया • पारदर्शी नियम",
    },
    primaryCta: { en: "Join WhatsApp Group", hi: "WhatsApp ग्रुप से जुड़ें" },
    secondaryCta: { en: "See How Process Works", hi: "प्रक्रिया समझें" },
    chatHeaderTitle: { en: "DirectDeal Community", hi: "DirectDeal कम्युनिटी" },
    chatHeaderSubtitle: {
      en: `Admin: ${siteConfig.adminName} · Contact DirectDeal`,
      hi: `एडमिन: ${siteConfig.adminName} · DirectDeal संपर्क`,
    },
    livePreview: { en: "Real Flow", hi: "असली प्रक्रिया" },
    teamName: { en: "DirectDeal Guide", hi: "DirectDeal गाइड" },
    trustPills: [
      {
        icon: "photo_library",
        tone: "primary" as const,
        label: { en: "10 Sample Screenshots", hi: "10 सैंपल स्क्रीनशॉट" },
        href: "/learn#screenshots",
      },
      {
        icon: "play_circle",
        tone: "secondary" as const,
        label: { en: "6 YouTube Guides", hi: "6 YouTube वीडियो गाइड" },
        href: "/learn",
      },
      {
        icon: "forum",
        tone: "secondary" as const,
        label: { en: "Direct WhatsApp Group", hi: "डायरेक्ट WhatsApp ग्रुप" },
        href: "/join",
      },
      {
        icon: "article",
        tone: "primary" as const,
        label: { en: "Official Handbook Doc", hi: "आधिकारिक गाइड डॉक" },
        href: siteConfig.contact.officialDocUrl,
      },
    ],
  },
  previewSteps: [
    {
      step: 1,
      tabLabel: { en: "1 · Join & Pick", hi: "1 · जुड़ें और चुनें" },
      mobileTabLabel: { en: "1·Join", hi: "1·जुड़ें" },
      teamMessage: {
        en: "Tap 'Join WhatsApp Group' to enter our community. Daily deals for Amazon, Flipkart, Nykaa, Myntra, Meesho & Blinkit are shared there.",
        hi: "'WhatsApp ग्रुप से जुड़ें' पर टैप करें। ग्रुप में Amazon, Flipkart, Nykaa, Myntra, Meesho और Blinkit की डील्स रोज़ शेयर होती हैं।",
      },
      memberMessage: {
        en: "Great! How do I get the product link?",
        hi: "बढ़िया! मुझे प्रोडक्ट का लिंक कैसे मिलेगा?",
      },
    },
    {
      step: 2,
      tabLabel: { en: "2 · DM Admin & Order", hi: "2 · Admin DM और ऑर्डर" },
      mobileTabLabel: { en: "2·Order", hi: "2·ऑर्डर" },
      teamMessage: {
        en: `Send the product name or screenshot to ${siteConfig.adminName} (Contact DirectDeal) to get the link. Order on the marketplace & fill the Order Form right away!`,
        hi: `लिंक के लिए ${siteConfig.adminName} (DirectDeal पर संपर्क करें) को प्रोडक्ट स्क्रीनशॉट भेजें। लिंक से ऑर्डर करें और तुरंत Order Form भरें!`,
      },
      memberMessage: {
        en: "Got it—never delete the Order Form confirmation email!",
        hi: "समझ गया—Order Form का ईमेल कन्फर्मेशन डिलीट नहीं करना है!",
      },
    },
    {
      step: 3,
      tabLabel: { en: "3 · Delivery & Proof", hi: "3 · डिलीवरी और प्रमाण" },
      mobileTabLabel: { en: "3·Proof", hi: "3·प्रमाण" },
      teamMessage: {
        en: "Within 2–5 days after delivery, follow your deal's instructions honestly (Desktop Mode if required) and check our Google Drive Sample Screenshots before submitting.",
        hi: "डिलीवरी के 2–5 दिनों में डील के निर्देश पूरे करें (आवश्यक होने पर Desktop Mode में) और सबमिट करने से पहले हमारे सैंपल स्क्रीनशॉट जरूर देखें।",
      },
      memberMessage: {
        en: "And how long do I have to fill the Refund Form?",
        hi: "और Refund Form भरने की समय-सीमा क्या है?",
      },
    },
    {
      step: 4,
      tabLabel: { en: "4 · Refund Form & UPI", hi: "4 · रिफंड और UPI" },
      mobileTabLabel: { en: "4·UPI", hi: "4·UPI" },
      teamMessage: {
        en: "Submit the Refund Form within 25–30 days (before it closes). After verification, Admin tags you on WhatsApp—share your UPI/Bank details within 7 days!",
        hi: "25–30 दिनों के अंदर Refund Form भरें। सत्यापन के बाद Admin WhatsApp पर टैग करेंगी—7 दिनों में UPI/बैंक डिटेल्स शेयर करें!",
      },
      memberMessage: {
        en: "Everything is clear—Full (100%) or LESS refund straight to UPI!",
        hi: "सब साफ है—Full (100%) या LESS रिफंड सीधे UPI में!",
      },
    },
  ] satisfies PreviewStep[],
  howItWorks: {
    eyebrow: { en: "HOW THE PROCESS WORKS", hi: "प्रक्रिया कैसे काम करती है" },
    title: {
      en: "4 clear steps from joining to payout.",
      hi: "जुड़ने से लेकर रिफंड तक 4 सरल चरण।",
    },
    subtitle: {
      en: "Based directly on the official DirectDeal handbook. No login, no website catalog—everything happens transparently via WhatsApp and Google Forms.",
      hi: "सीधे आधिकारिक DirectDeal गाइड पर आधारित। कोई लॉगिन या वेबसाइट कैटलॉग नहीं—सब कुछ WhatsApp और फॉर्म के ज़रिए पारदर्शी तरीके से होता है।",
    },
    fullGuideCta: { en: "See detailed 7-step rules", hi: "विस्तृत 7-स्टेप नियम देखें" },
    cards: [
      {
        number: "01",
        icon: "group_add",
        tone: "primary" as const,
        title: {
          en: "Join WhatsApp Group & Pick a Deal",
          hi: "WhatsApp ग्रुप से जुड़ें और डील चुनें",
        },
        description: {
          en: "Enter via /join, browse deals posted for Amazon, Flipkart, Nykaa, Myntra, Meesho & Blinkit, and DM Admin with the product screenshot for the order link.",
          hi: "/join से जुड़ें, Amazon, Flipkart, Nykaa, Myntra, Meesho और Blinkit डील्स देखें, और लिंक के लिए Admin को स्क्रीनशॉट DM करें।",
        },
      },
      {
        number: "02",
        icon: "assignment",
        tone: "secondary" as const,
        title: {
          en: "Order on Marketplace & Fill Order Form",
          hi: "प्लेटफॉर्म पर ऑर्डर करें और Order Form भरें",
        },
        description: {
          en: "Read all instructions & size chart first, place the order directly on the shopping app/site, and immediately fill the Order Form (keep the email copy!).",
          hi: "पहले निर्देश और साइज चार्ट जांचें, सीधे प्लेटफॉर्म पर ऑर्डर करें, और तुरंत Order Form भरें (ईमेल कॉपी सुरक्षित रखें!)।",
        },
      },
      {
        number: "03",
        icon: "desktop_windows",
        tone: "primary" as const,
        title: {
          en: "Complete Post-Delivery Steps (2–5 Days)",
          hi: "डिलीवरी के बाद के चरण पूरे करें (2–5 दिन)",
        },
        description: {
          en: "Follow your deal type honestly (Only Order, Written Feedback, or Desktop Mode browser verification). Check our Sample Screenshots folder if unsure.",
          hi: "अपनी डील के प्रकार (Only Order, लिखित फीडबैक, या Desktop Mode ब्राउज़र सत्यापन) के अनुसार नियम पूरे करें। जरूरत हो तो सैंपल स्क्रीनशॉट देखें।",
        },
      },
      {
        number: "04",
        icon: "payments",
        tone: "secondary" as const,
        title: {
          en: "Submit Refund Form (Within 25–30 Days)",
          hi: "Refund Form भरें (25–30 दिनों के भीतर)",
        },
        description: {
          en: "Attach your proof (and Return Window Closed screenshot if asked) before the 25–30 day deadline. When tagged on WhatsApp, share UPI within 7 days.",
          hi: "25–30 दिन की अंतिम तिथि से पहले प्रमाण (और Return Window Closed स्क्रीनशॉट, यदि मांगा जाए) अपलोड करें। WhatsApp टैग के 7 दिनों में UPI दें।",
        },
      },
    ],
    quickRules: [
      {
        label: { en: "Full vs LESS Example", hi: "Full बनाम LESS उदाहरण" },
        value: {
          en: "₹100 item, ₹20 LESS → ₹80 UPI refund (net cost ₹20)",
          hi: "₹100 सामान, ₹20 LESS → ₹80 UPI रिफंड (लागत ₹20)",
        },
      },
      {
        label: { en: "Desktop Mode Rule", hi: "Desktop Mode नियम" },
        value: {
          en: "Use Chrome/Safari 'Desktop Site' where required (not mobile app)",
          hi: "जहाँ आवश्यक हो, ऐप की जगह ब्राउज़र में 'Desktop Site' चुनें",
        },
      },
      {
        label: { en: "Replacement Rule", hi: "रिप्लेसमेंट नियम" },
        value: {
          en: "Ask Admin before returning; always submit ORIGINAL Order ID",
          hi: "रिटर्न से पहले Admin से पूछें; हमेशा पुराना Order ID ही भरें",
        },
      },
      {
        label: { en: "Email Receipt Proof", hi: "ईमेल रसीद प्रमाण" },
        value: {
          en: "Never delete Order/Refund Form email copies before payment",
          hi: "भुगतान मिलने तक Order/Refund Form ईमेल कभी डिलीट न करें",
        },
      },
    ],
  },
  proofSection: {
    eyebrow: { en: "PROOFS & OFFICIAL CHANNELS", hi: "प्रमाण और आधिकारिक लिंक्स" },
    title: {
      en: "Verify everything before you start.",
      hi: "शुरू करने से पहले सब कुछ स्वयं जांचें।",
    },
    subtitle: {
      en: "Direct links to our Sample Screenshots gallery, direct WhatsApp Group, Instagram (@directdeal.shop), and Khushi-DirectDeal's storefront.",
      hi: "हमारे असली सैंपल स्क्रीनशॉट, डायरेक्ट WhatsApp ग्रुप, Instagram (@directdeal.shop) और Khushi-DirectDeal के स्टोरफ्रंट के सीधे लिंक्स।",
    },
    docBtn: { en: "Read Original Google Doc", hi: "मूल Google Doc पढ़ें" },
  },
  learnSection: {
    eyebrow: { en: "VIDEO GUIDES (YOUTUBE SHORTS)", hi: "वीडियो गाइड्स (YOUTUBE SHORTS)" },
    title: {
      en: "Watch quick step-by-step videos.",
      hi: "कम समय में आसान वीडियो गाइड देखें।",
    },
    allTutorialsCta: {
      en: "View all 6 YouTube guides & platform tips",
      hi: "सभी 6 YouTube वीडियो और प्लेटफॉर्म टिप्स देखें",
    },
  },
  faqsSection: {
    eyebrow: { en: "QUICK ANSWERS", hi: "त्वरित उत्तर" },
    title: {
      en: "Common questions from new members",
      hi: "नए सदस्यों के आम सवाल",
    },
    viewAllCta: { en: "Search all FAQs & Rules", hi: "सभी सवाल और नियम खोजें" },
    stillHaveQuestions: { en: "Need direct help?", hi: "सीधी मदद चाहिए?" },
    chatWhatsApp: {
      en: `DM Admin (${siteConfig.adminName})`,
      hi: `Admin (${siteConfig.adminName}) को DM करें`,
    },
  },
  finalCta: {
    title: {
      en: "Ready to Join the DirectDeal Community?",
      hi: "DirectDeal कम्युनिटी से जुड़ने के लिए तैयार हैं?",
    },
    subtitle: {
      en: "You've seen how the process works and checked our proofs. Tap below to open WhatsApp and join an active community group.",
      hi: "आपने पूरी प्रक्रिया और प्रमाण देख लिए हैं। सक्रिय WhatsApp कम्युनिटी ग्रुप से जुड़ने के लिए नीचे टैप करें।",
    },
    button: { en: "Join WhatsApp Group Now", hi: "अभी WhatsApp ग्रुप से जुड़ें" },
  },
  footer: {
    tagline: {
      en: "DirectDeal is a WhatsApp community guide, not an online store.",
      hi: "DirectDeal एक WhatsApp कम्युनिटी गाइड है, कोई ऑनलाइन स्टोर नहीं।",
    },
    disclaimer: {
      en: "Disclaimer: DirectDeal is an independent community. We are not affiliated with Amazon, Flipkart, Nykaa, Myntra, Meesho, Blinkit, Ajio, or FirstCry. All purchases occur directly on those platforms under their own terms.",
      hi: "अस्वीकरण: DirectDeal एक स्वतंत्र कम्युनिटी है। हम Amazon, Flipkart, Nykaa, Myntra, Meesho, Blinkit, Ajio या FirstCry से संबद्ध नहीं हैं। सभी खरीदारी सीधे उन्हीं प्लेटफॉर्म्स पर होती है।",
    },
  },
};

export const fullProcessSteps: ProcessStepItem[] = [
  {
    number: "01",
    icon: "forum",
    title: {
      en: "Join the WhatsApp Group",
      hi: "WhatsApp ग्रुप से जुड़ें",
    },
    description: {
      en: "Enter our official community via /join. Deals across Amazon, Flipkart, Nykaa, Myntra, Meesho, Blinkit, Ajio & FirstCry are posted inside.",
      hi: "/join से हमारी आधिकारिक कम्युनिटी में जुड़ें। Amazon, Flipkart, Nykaa, Myntra, Meesho, Blinkit, Ajio और FirstCry की डील्स ग्रुप में शेयर होती हैं।",
    },
    details: {
      en: [
        "New browsers are automatically routed to an open group (Group 1 or Group 2).",
        "All deals, offer updates, and participation forms are shared directly inside the WhatsApp group.",
      ],
      hi: [
        "/join आपको अपने आप उपलब्ध सक्रिय ग्रुप (Group 1 या Group 2) पर भेजता है।",
        "सभी डील्स, अपडेट्स और फॉर्म लिंक्स सीधे WhatsApp ग्रुप में ही शेयर किए जाते हैं।",
      ],
    },
  },
  {
    number: "02",
    icon: "chat",
    title: {
      en: "DM Admin With Product Screenshot",
      hi: "प्रोडक्ट स्क्रीनशॉट के साथ Admin को DM करें",
    },
    description: {
      en: `Like a deal? Message ${siteConfig.adminName} (Contact DirectDeal) with the product name or screenshot to get the approved order link and rules.`,
      hi: `कोई डील पसंद आई? लिंक और नियम पाने के लिए ${siteConfig.adminName} (DirectDeal पर संपर्क करें) को प्रोडक्ट का नाम या स्क्रीनशॉट भेजें।`,
    },
    details: {
      en: [
        "Always check Full vs Partial (LESS) terms and available slots before ordering.",
        "Only orders placed through the provided link qualify.",
      ],
      hi: [
        "ऑर्डर करने से पहले Full बनाम Partial (LESS) शर्तें और स्लॉट जरूर जांच लें।",
        "केवल दिए गए लिंक से किए गए ऑर्डर ही मान्य होते हैं।",
      ],
    },
  },
  {
    number: "03",
    icon: "shopping_bag",
    title: {
      en: "Order on the Shopping Platform",
      hi: "सीधे शॉपिंग प्लेटफॉर्म पर ऑर्डर करें",
    },
    description: {
      en: "Check size charts and product details carefully, then order and pay directly on Amazon, Flipkart, etc. DirectDeal never collects product payments.",
      hi: "साइज चार्ट और विवरण जांचें, फिर सीधे Amazon/Flipkart आदि पर ऑर्डर और भुगतान करें। DirectDeal कोई पेमेंट नहीं लेता।",
    },
    details: {
      en: [
        "Unnecessary returns or replacements cause extra seller costs and are not permitted without Admin approval.",
      ],
      hi: [
        "अनावश्यक रिटर्न या रिप्लेसमेंट से सेलर को अतिरिक्त खर्च होता है, इसलिए बिना Admin अनुमति रिटर्न मना है।",
      ],
    },
  },
  {
    number: "04",
    icon: "assignment",
    title: {
      en: "Fill the Order Form Immediately",
      hi: "ऑर्डर के तुरंत बाद Order Form भरें",
    },
    description: {
      en: "Submit the campaign Order Form right after placing your order, and NEVER delete your confirmation email copy until payment is received.",
      hi: "ऑर्डर करने के तुरंत बाद Order Form भरें, और भुगतान मिलने तक कन्फर्मेशन ईमेल कॉपी कभी डिलीट न करें।",
    },
    details: {
      en: [
        "If your email response copy is deleted, held refunds cannot be verified.",
      ],
      hi: [
        "अगर ईमेल रिस्पॉन्स कॉपी डिलीट हो गई, तो होल्ड में पड़े रिफंड की पुष्टि नहीं हो सकेगी।",
      ],
    },
  },
  {
    number: "05",
    icon: "desktop_windows",
    title: {
      en: "Complete Post-Delivery Instructions (2–5 Days)",
      hi: "डिलीवरी के बाद के चरण पूरे करें (2–5 दिन)",
    },
    description: {
      en: "After delivery, follow your deal type accurately (Only Order, Written Review 70+ words, or Desktop Mode verification) within 2–5 days.",
      hi: "डिलीवरी के 2–5 दिनों में डील प्रकार के अनुसार (Only Order, 70+ शब्द रिव्यू, या Desktop Mode सत्यापन) प्रक्रिया ईमानदारी से पूरी करें।",
    },
    details: {
      en: [
        "Desktop Mode: Use PC or mobile browser 'Desktop Site' (mobile app does not show full buyer profile name).",
        "Genuine feedback only: DirectDeal never forces positive-only ratings.",
        "Limits for account safety: Max 1 review/day/phone and 5–8/month per account.",
      ],
      hi: [
        "Desktop Mode: मोबाइल ब्राउज़र में 'Desktop Site' या पीसी का उपयोग करें (मोबाइल ऐप में पूरा बायर नाम नहीं दिखता)।",
        "केवल वास्तविक फीडबैक: DirectDeal कभी केवल पॉजिटिव रेटिंग का दबाव नहीं डालता।",
        "अकाउंट सुरक्षा: प्रति फोन दिन में अधिकतम 1 और प्रति अकाउंट महीने में 5–8 रिव्यू की सीमा रखें।",
      ],
    },
  },
  {
    number: "06",
    icon: "verified",
    title: {
      en: "Fill Refund Form Before 25–30 Day Deadline",
      hi: "25–30 दिन की समय-सीमा से पहले Refund Form भरें",
    },
    description: {
      en: "Once live/complete, submit the Refund Form within 25–30 days from your Order Form date. Upload Return Window Closed screenshot if requested.",
      hi: "लाइव/पूर्ण होने पर Order Form की तारीख से 25–30 दिनों में Refund Form भरें। यदि मांगा जाए तो Return Window Closed स्क्रीनशॉट लगाएं।",
    },
    details: {
      en: [
        "Only Order Deals: Write 'Only Order Deal' in review link field and upload delivered screenshot.",
        "Meesho/Ajio/Nykaa/Myntra/FirstCry/Blinkit: Write platform name (e.g., 'Meesho Deal') and upload cropped screenshot.",
        "Approved Replacement: ALWAYS enter your ORIGINAL Order ID—replacement Order IDs cannot be processed.",
      ],
      hi: [
        "Only Order Deals: लिंक फील्ड में 'Only Order Deal' लिखें और डिलीवरी स्क्रीनशॉट लगाएं।",
        "Meesho/Ajio/Nykaa/Myntra/FirstCry/Blinkit: प्लेटफॉर्म का नाम (जैसे 'Meesho Deal') लिखें और क्रॉप किया स्क्रीनशॉट अपलोड करें।",
        "अप्रूव्ड रिप्लेसमेंट: हमेशा पुराना (Original) Order ID भरें—नया ID प्रोसेस नहीं हो सकता।",
      ],
    },
  },
  {
    number: "07",
    icon: "payments",
    title: {
      en: "WhatsApp DM Tagging & UPI / Bank Payout",
      hi: "WhatsApp DM टैग और UPI / बैंक रिफंड",
    },
    description: {
      en: "When Admin tags you in WhatsApp DM, share your delivered/return-window-closed/LESS screenshots and UPI ID within 7 days to receive your payout.",
      hi: "जब Admin आपको WhatsApp DM में टैग करें, तो 7 दिनों के भीतर डिलीवर्ड/रिटर्न विंडो क्लोज्ड स्क्रीनशॉट और UPI ID भेजें और भुगतान प्राप्त करें।",
    },
    details: {
      en: [
        "Full Refund = 100% paid amount returned.",
        "Partial (LESS) Refund = Small stated deduction (e.g., ₹100 item, ₹20 LESS → ₹80 refund, ₹20 net cost).",
      ],
      hi: [
        "Full Refund = भुगतान की गई पूरी 100% राशि वापस।",
        "Partial (LESS) = तय छोटी राशि घटाकर शेष रिफंड (उदा: ₹100 प्रोडक्ट, ₹20 LESS → ₹80 रिफंड, लागत ₹20)।",
      ],
    },
  },
];

export const tutorialsData: TutorialItem[] = [
  {
    id: "copy-amazon-review-link",
    platform: "Amazon",
    category: "Link Copy",
    categoryHi: "लिंक कॉपी",
    badge: { en: "YouTube Short", hi: "YouTube वीडियो" },
    duration: "YouTube Short",
    youtubeUrl: "https://youtube.com/shorts/zINN-XJuU9E",
    youtubeId: "zINN-XJuU9E",
    image: "/images/logo.jpeg",
    icon: "link",
    featured: true,
    screenshotIds: ["amazon-desktop-rating"],
    title: {
      en: "How to Copy Amazon Review Link",
      hi: "Amazon Review Link कैसे कॉपी करें",
    },
    summary: {
      en: "Locate your live Amazon review and copy its permanent link for the Refund Form.",
      hi: "अपना लाइव Amazon रिव्यू ढूंढें और Refund Form के लिए स्थायी लिंक कॉपी करें।",
    },
    description: {
      en: "Official short video showing how to find your published Amazon review and copy the exact permalink required in the Refund Form.",
      hi: "आधिकारिक शॉर्ट वीडियो जिसमें दिखाया गया है कि अपना लाइव Amazon रिव्यू कैसे खोजें और Refund Form के लिए सही लिंक कैसे कॉपी करें।",
    },
    steps: {
      en: [
        "Wait for Amazon's confirmation email that your review is live.",
        "Open your review page, tap Share / Permalink, and copy the full URL.",
        "Paste that URL into the DirectDeal Refund Form along with your screenshot.",
      ],
      hi: [
        "रिव्यू लाइव होने के Amazon कन्फर्मेशन ईमेल का इंतज़ार करें।",
        "अपने रिव्यू पेज पर जाकर Share / परमानेंट लिंक से पूरा URL कॉपी करें।",
        "स्क्रीनशॉट के साथ उस URL को DirectDeal Refund Form में पेस्ट करें।",
      ],
    },
  },
  {
    id: "desktop-mode-rating",
    platform: "Amazon",
    category: "Desktop Mode",
    categoryHi: "Desktop Mode",
    badge: { en: "Mandatory Rule", hi: "अनिवार्य नियम" },
    duration: "YouTube Short",
    youtubeUrl: "https://youtube.com/shorts/WHsON-LDbZY",
    youtubeId: "WHsON-LDbZY",
    image: "/images/joingroup.png",
    icon: "desktop_windows",
    featured: true,
    screenshotIds: ["amazon-desktop-rating", "amazon-return-closed"],
    title: {
      en: "How to Use Amazon Desktop Mode on Mobile",
      hi: "मोबाइल पर Amazon Desktop Mode कैसे उपयोग करें",
    },
    summary: {
      en: "Switch Chrome/Safari to Desktop Site so buyer verification details are visible.",
      hi: "Chrome/Safari में 'Desktop Site' ऑन करें ताकि सत्यापन विवरण साफ दिखें।",
    },
    description: {
      en: "Desktop Mode shows your full buyer name for verification and prevents fraud. Mobile app ratings/screenshots are not accepted where Desktop Mode is required.",
      hi: "Desktop Mode में पूरा बायर नाम दिखाई देता है जिससे फ्रॉड से बचाव होता है। जहाँ Desktop Mode अनिवार्य हो, वहाँ मोबाइल ऐप मान्य नहीं होता।",
    },
    steps: {
      en: [
        "Open Chrome or Safari on your mobile phone (do not use the Amazon app).",
        "Tap browser menu (⋮ or aA) and enable 'Desktop Site'.",
        "Complete the rating/screenshot step with your full buyer name visible.",
      ],
      hi: [
        "फोन में Chrome या Safari खोलें (Amazon ऐप का उपयोग न करें)।",
        "ब्राउज़र मेन्यू (⋮ या aA) में 'Desktop Site' चालू करें।",
        "पूरे नाम के साथ रेटिंग या स्क्रीनशॉट पूरा करें।",
      ],
    },
  },
  {
    id: "copy-flipkart-review-link",
    platform: "Flipkart",
    category: "Link Copy",
    categoryHi: "लिंक कॉपी",
    badge: { en: "Flipkart Guide", hi: "Flipkart गाइड" },
    duration: "YouTube Short",
    youtubeUrl: "https://youtube.com/shorts/bs55zc6Vl04",
    youtubeId: "bs55zc6Vl04",
    image: "/images/fav.webp",
    icon: "link",
    featured: true,
    screenshotIds: ["flipkart-review-link", "flipkart-return-closed"],
    title: {
      en: "How to Copy Flipkart Perma Review Link",
      hi: "Flipkart Perma Review Link कैसे कॉपी करें",
    },
    summary: {
      en: "Extract the permanent review URL from Flipkart in browser mode for smooth refunds.",
      hi: "आसान रिफंड प्रोसेसिंग के लिए Flipkart से स्थायी रिव्यू लिंक कॉपी करें।",
    },
    description: {
      en: "Both a proper Review Link and a clear Review Screenshot are required for Amazon & Flipkart deals. Watch this short guide for Flipkart.",
      hi: "Amazon और Flipkart डील्स के लिए सही Review Link और स्क्रीनशॉट दोनों अनिवार्य हैं। Flipkart के लिए यह गाइड देखें।",
    },
    steps: {
      en: [
        "Open Flipkart in your mobile browser (Desktop mode recommended).",
        "Navigate to your published review and copy its permanent link.",
        "Attach both the link and screenshot in the Refund Form.",
      ],
      hi: [
        "मोबाइल ब्राउज़र में Flipkart खोलें।",
        "अपने पब्लिश हुए रिव्यू पर जाकर उसका परमानेंट URL कॉपी करें।",
        "Refund Form में लिंक और स्क्रीनशॉट दोनों अपलोड करें।",
      ],
    },
  },
  {
    id: "seller-feedback-amazon",
    platform: "Amazon",
    category: "Seller Feedback",
    categoryHi: "सेलर फीडबैक",
    badge: { en: "Amazon", hi: "Amazon" },
    duration: "YouTube Short",
    youtubeUrl: "https://youtube.com/shorts/pzkCjVy_0q8",
    youtubeId: "pzkCjVy_0q8",
    image: "/images/logo.jpeg",
    icon: "verified_user",
    screenshotIds: ["amazon-seller-feedback"],
    title: {
      en: "How to Give Seller Feedback on Amazon",
      hi: "Amazon पर Seller Feedback कैसे दें",
    },
    summary: {
      en: "Find 'Leave Seller Feedback' under Order History when requested by a campaign.",
      hi: "आर्डर हिस्ट्री में 'Leave Seller Feedback' विकल्प का उपयोग करना सीखें।",
    },
    description: {
      en: "Step-by-step short guide showing where Seller Feedback lives in Amazon Order History, separate from product reviews.",
      hi: "Amazon Order History के भीतर Seller Feedback देने का सही तरीका देखें।",
    },
    steps: {
      en: [
        "Open Your Orders in Amazon and select the delivered order.",
        "Choose 'Leave Seller Feedback' (separate from 'Write a Product Review').",
        "Share your honest delivery/seller experience and save confirmation screenshot.",
      ],
      hi: [
        "Amazon में Your Orders खोलकर संबंधित ऑर्डर चुनें।",
        "'Leave Seller Feedback' चुनें (यह प्रोडक्ट रिव्यू से अलग होता है)।",
        "अपना ईमानदार अनुभव सबमिट करें और स्क्रीनशॉट सेव करें।",
      ],
    },
  },
  {
    id: "amazon-login-without-otp",
    platform: "Amazon",
    category: "Browser Access",
    categoryHi: "ब्राउज़र एक्सेस",
    badge: { en: "Pro Tip", hi: "प्रो टिप" },
    duration: "YouTube Short",
    youtubeUrl: "https://youtube.com/shorts/In_DBehmh8c",
    youtubeId: "In_DBehmh8c",
    image: "/images/fav.webp",
    icon: "smartphone",
    title: {
      en: "Amazon Login Without Repeated OTP on Mobile",
      hi: "मोबाइल ब्राउज़र में बिना बार-बार OTP के Amazon लॉगिन",
    },
    summary: {
      en: "Stay logged into Amazon in mobile Desktop Site mode without repeated OTP prompts.",
      hi: "मोबाइल Desktop Site ब्राउज़र में लॉगिन सेशन सुरक्षित रखने का आसान तरीका।",
    },
    description: {
      en: "Quick video showing how to keep your mobile browser signed in smoothly so you can access Desktop Mode anytime.",
      hi: "बार-बार OTP सत्यापन से बचने और मोबाइल ब्राउज़र में Desktop Mode आसानी से उपयोग करने की टिप।",
    },
    steps: {
      en: [
        "Sign in once inside Chrome/Safari and enable 'Keep me signed in'.",
        "Avoid clearing site cookies between Desktop Mode tasks.",
      ],
      hi: [
        "Chrome/Safari में एक बार 'Keep me signed in' के साथ लॉगिन करें।",
        "Desktop Mode टास्क के बीच ब्राउज़र कुकीज़ क्लियर न करें।",
      ],
    },
  },
  {
    id: "unverified-review-troubleshooting",
    platform: "Amazon",
    category: "Troubleshooting",
    categoryHi: "समस्या समाधान",
    badge: { en: "Ask Admin First", hi: "पहले Admin से पूछें" },
    duration: "YouTube Short",
    youtubeUrl: "https://youtube.com/shorts/z5IJSN958Ss",
    youtubeId: "z5IJSN958Ss",
    image: "/images/joingroup.png",
    icon: "support_agent",
    title: {
      en: "Account Blocked Help & Unverified Walkthrough",
      hi: "अकाउंट ब्लॉक सहायता और समस्या समाधान",
    },
    summary: {
      en: "What to do if your Amazon account is review-blocked—always confirm with Admin first.",
      hi: "यदि आपका Amazon अकाउंट रिव्यू से ब्लॉक है तो Admin से बात करके सही विकल्प चुनें।",
    },
    description: {
      en: "Reference video from the DirectDeal handbook. If your account is restricted, contact Khushi-DirectDeal first to confirm whether an alternate option or approved return applies.",
      hi: "DirectDeal गाइड का रेफरेंस वीडियो। यदि अकाउंट ब्लॉक है, तो पहले Khushi-DirectDeal से संपर्क करके सही समाधान या अप्रूव्ड रिटर्न की पुष्टि करें।",
    },
    steps: {
      en: [
        "Contact Admin immediately if your account cannot submit feedback.",
        "Confirm with Admin whether an unverified option is accepted or if an approved return applies.",
        "Always comply with platform rules and keep participation limits natural (1/day, 5–8/month).",
      ],
      hi: [
        "अकाउंट ब्लॉक होने पर तुरंत Admin से संपर्क करें।",
        "Admin से पुष्टि करें कि क्या वैकल्पिक विकल्प मान्य है या अप्रूव्ड रिटर्न करना होगा।",
        "प्लेटफॉर्म नियमों का सम्मान करें और प्रति दिन 1 / प्रति माह 5–8 की सीमा बनाए रखें।",
      ],
    },
  },
];

export const faqsData: FaqEntry[] = [
  {
    id: "is-store",
    category: "customer",
    featuredOnHome: true,
    question: {
      en: "Is DirectDeal an online store?",
      hi: "क्या DirectDeal एक ऑनलाइन स्टोर है?",
    },
    answer: {
      en: "No. DirectDeal is a WhatsApp community that shares selected deals across Amazon, Flipkart, Nykaa, Myntra, Meesho, Blinkit, Ajio & FirstCry. You place orders and pay directly on those shopping platforms.",
      hi: "नहीं। DirectDeal एक WhatsApp कम्युनिटी है जो Amazon, Flipkart, Nykaa, Myntra, Meesho, Blinkit, Ajio और FirstCry की चुनिंदा डील्स शेयर करती है। आप ऑर्डर और पेमेंट सीधे उन्हीं प्लेटफॉर्म्स पर करते हैं।",
    },
  },
  {
    id: "how-to-join",
    category: "customer",
    featuredOnHome: true,
    question: {
      en: "How do I join and get a deal link?",
      hi: "मैं कम्युनिटी से कैसे जुड़ूं और डील लिंक कैसे पाऊं?",
    },
    answer: {
      en: `Click "Join WhatsApp Group" (/join) to enter our group. When you like a posted product, Contact DirectDeal (${siteConfig.adminName}) with the product name or screenshot to get the order link and fill the Order Form right after ordering.`,
      hi: `"WhatsApp ग्रुप से जुड़ें" (/join) पर क्लिक करें। जब कोई डील पसंद आए, तो ${siteConfig.adminName} (DirectDeal) को स्क्रीनशॉट DM करें, लिंक से ऑर्डर करें और तुरंत Order Form भरें।`,
    },
  },
  {
    id: "refund-deadline",
    category: "guidelines",
    featuredOnHome: true,
    screenshotIds: ["amazon-return-closed", "flipkart-return-closed"],
    question: {
      en: "What is the Refund Form deadline and how do I get paid?",
      hi: "Refund Form की अंतिम तिथि क्या है और भुगतान कैसे मिलता है?",
    },
    answer: {
      en: "The Refund Form closes automatically 25–30 days from your Order Form date—do not delay. Once verified, Admin tags you on WhatsApp DM; share your UPI ID and requested screenshots (Delivered / Return Window Closed) within 7 days.",
      hi: "Refund Form Order Form की तारीख से 25–30 दिनों में अपने-आप बंद हो जाता है। सत्यापन के बाद Admin WhatsApp DM में टैग करती हैं—7 दिनों के भीतर UPI ID और मांगे गए स्क्रीनशॉट शेयर करें।",
    },
  },
  {
    id: "positive-review",
    category: "guidelines",
    featuredOnHome: true,
    question: {
      en: "Do I have to give a positive-only review?",
      hi: "क्या मुझे केवल पॉजिटिव रिव्यू ही देना होता है?",
    },
    answer: {
      en: "No. We encourage genuine, honest product feedback only, and benefits never depend on fake or forced positive ratings.",
      hi: "नहीं। हम केवल वास्तविक और ईमानदार उत्पाद अनुभव को प्रोत्साहित करते हैं, और कोई भी लाभ नकली या जबरन पॉजिटिव रेटिंग पर निर्भर नहीं होता।",
    },
  },
  {
    id: "desktop-mode",
    category: "guidelines",
    featuredOnHome: true,
    screenshotIds: ["amazon-desktop-rating", "amazon-return-closed", "flipkart-return-closed"],
    question: {
      en: "What is Desktop Mode and why is it required?",
      hi: "Desktop Mode क्या है और यह क्यों जरूरी है?",
    },
    answer: {
      en: "Desktop Mode means opening the marketplace in a computer browser or enabling 'Desktop Site' in mobile Chrome/Safari. It shows your full buyer name to prevent fraud—mobile app screenshots/ratings are not accepted where Desktop Mode is specified.",
      hi: "Desktop Mode का अर्थ कंप्यूटर ब्राउज़र या मोबाइल Chrome/Safari में 'Desktop Site' ऑन करना है। इसमें पूरा बायर नाम दिखता है जिससे फ्रॉड रुकता है—जहाँ Desktop Mode जरूरी हो, वहां मोबाइल ऐप मान्य नहीं होता।",
    },
  },
  {
    id: "full-vs-less",
    category: "customer",
    question: {
      en: "What is Full Refund vs Partial (LESS) Refund?",
      hi: "Full Refund और Partial (LESS) Refund में क्या अंतर है?",
    },
    answer: {
      en: "Full Refund returns 100% of your paid price. Partial (LESS) deducts a small stated amount—for example, a ₹100 product with ₹20 LESS gives an ₹80 refund, so the item costs you ₹20 net.",
      hi: "Full Refund में 100% भुगतान वापस मिलता है। Partial (LESS) में तय छोटी राशि घटाई जाती है—जैसे ₹100 के प्रोडक्ट पर ₹20 LESS = ₹80 रिफंड, यानी प्रोडक्ट सिर्फ ₹20 में पड़ता है।",
    },
  },
  {
    id: "only-order-deals",
    category: "customer",
    screenshotIds: ["nykaa-delivered"],
    question: {
      en: "What are Only Order Deals?",
      hi: "Only Order Deals क्या होते हैं?",
    },
    answer: {
      en: "Rare deals where you only place the order—no review or rating required. In the Refund Form link field, write 'Only Order Deal' and upload your delivered screenshot.",
      hi: "ये दुर्लभ डील्स होती हैं जिनमें सिर्फ ऑर्डर करना होता है—कोई रिव्यू या रेटिंग नहीं। Refund Form में लिंक की जगह 'Only Order Deal' लिखें और डिलीवरी स्क्रीनशॉट अपलोड करें।",
    },
  },
  {
    id: "other-platforms",
    category: "guidelines",
    screenshotIds: ["nykaa-review", "meesho-review", "myntra-review", "blinkit-review"],
    question: {
      en: "How do submissions work for Meesho, Ajio, Nykaa, Myntra, FirstCry & Blinkit?",
      hi: "Meesho, Ajio, Nykaa, Myntra, FirstCry और Blinkit के लिए प्रक्रिया क्या है?",
    },
    answer: {
      en: "Write the platform name in the Refund Form link field (e.g., 'Meesho Deal') and upload a clear screenshot from the product page cropped/highlighted to show only your entry. For Amazon & Flipkart, both Review Link and Screenshot are mandatory.",
      hi: "Refund Form के लिंक फील्ड में प्लेटफॉर्म का नाम (जैसे 'Meesho Deal') लिखें और प्रोडक्ट पेज से क्रॉप किया हुआ साफ स्क्रीनशॉट अपलोड करें। Amazon व Flipkart के लिए लिंक और स्क्रीनशॉट दोनों अनिवार्य हैं।",
    },
  },
  {
    id: "returns-original-id",
    category: "guidelines",
    question: {
      en: "Can I return or replace a faulty item, and which Order ID goes in the Refund Form?",
      hi: "क्या खराब प्रोडक्ट को रिटर्न/रिप्लेस कर सकते हैं, और Refund Form में कौन-सा Order ID भरें?",
    },
    answer: {
      en: "Never return or replace without Admin approval. Replacement is only allowed for damaged, defective, or wrong item/size after sending order screenshot and clear photos to Admin. If replaced, ALWAYS fill the Refund Form with your ORIGINAL Order ID—a new replacement Order ID cannot be processed.",
      hi: "Admin की अनुमति के बिना रिटर्न/रिप्लेस सख्त मना है। डैमेज, डिफेक्टिव या गलत आइटम/साइज मिलने पर Admin को ऑर्डर स्क्रीनशॉट और फोटो भेजकर अप्रूवल लें। रिप्लेसमेंट के बाद Refund Form में हमेशा पुराना (Original) Order ID ही भरें।",
    },
  },
  {
    id: "email-retention",
    category: "guidelines",
    question: {
      en: "Why must I keep Order and Refund Form confirmation emails?",
      hi: "Order और Refund Form के ईमेल रिस्पॉन्स संभालकर रखना क्यों जरूरी है?",
    },
    answer: {
      en: "Do not delete your Order or Refund Form email confirmation until payment is received. If deleted, DirectDeal cannot verify held refunds.",
      hi: "भुगतान मिलने तक Order या Refund Form की ईमेल कॉपी कभी डिलीट न करें। डिलीट होने पर होल्ड रिफंड की जिम्मेदारी हमारी नहीं होगी।",
    },
  },
  {
    id: "account-limits",
    category: "guidelines",
    question: {
      en: "What are the daily/monthly limits to keep my shopping account safe?",
      hi: "अकाउंट को सुरक्षित रखने के लिए दैनिक और मासिक सीमाएँ क्या हैं?",
    },
    answer: {
      en: "Keep activity natural: maximum 1 review per day per mobile phone, maximum 5–8 per month per account, and post normal feedback on your everyday personal orders.",
      hi: "एक मोबाइल फोन से दिन में अधिकतम 1, एक अकाउंट से महीने में अधिकतम 5–8, और अपने सामान्य पर्सनल ऑर्डर्स पर भी स्वाभाविक फीडबैक दें।",
    },
  },
  {
    id: "review-and-seller-ss",
    category: "customer",
    screenshotIds: ["flipkart-review-link", "amazon-seller-feedback"],
    question: {
      en: "How should Flipkart Review Link & Amazon Seller Feedback screenshots look?",
      hi: "Flipkart रिव्यू लिंक और Amazon Seller Feedback के स्क्रीनशॉट कैसे दिखने चाहिए?",
    },
    answer: {
      en: "Capture clearly so your live entry or seller feedback is readable alongside your permanent link where required. Check the real sample images below before submitting.",
      hi: "स्क्रीनशॉट हमेशा साफ लें ताकि आपका लाइव रिव्यू या सेलर फीडबैक स्पष्ट दिखे। सबमिट करने से पहले नीचे दिए गए असली उदाहरण देखें।",
    },
  },
  {
    id: "less-extra-offers",
    category: "customer",
    question: {
      en: "How can I save extra on LESS deals or earn commission?",
      hi: "LESS डील्स पर अतिरिक्त छूट कैसे पाएं या रेफर करके कमीशन कैसे कमाएं?",
    },
    answer: {
      en: "On eligible LESS deals: (1) Tag @directdeal.shop on Instagram for ₹10 Extra Off (Story), ₹20 Extra Off (Post), or ₹30 Extra Off (Reel). (2) Add 5 members to our WhatsApp group for ₹5 LESS per member (₹25 extra savings; add more to save more). Or (3) instead of adding group members, refer your friends or family and earn commission whenever they order!",
      hi: "पात्र LESS डील्स पर: (1) Instagram पर @directdeal.shop टैग करें — स्टोरी ₹10, पोस्ट ₹20, रील ₹30 एक्स्ट्रा ऑफ। (2) WhatsApp ग्रुप में सदस्य जोड़ें — प्रति सदस्य ₹5 LESS (5 सदस्य = ₹25 बचत)। या (3) सदस्य जोड़ने की बजाय दोस्तों/परिवार को रेफर करें और उनके हर ऑर्डर पर कमीशन कमाएं!",
    },
  },
  {
    id: "partner-options",
    category: "partner",
    question: {
      en: "Can I work with DirectDeal as a Partner?",
      hi: "क्या मैं DirectDeal के साथ पार्टनर के रूप में काम कर सकता हूँ?",
    },
    answer: {
      en: "Yes—explore our Self-Managed Partner and Network Partner models on the Earn With Us page or message Admin directly on WhatsApp.",
      hi: "हाँ—आप हमारे Earn With Us पेज पर Self-Managed या Network Partner विकल्प देख सकते हैं या WhatsApp पर Admin से संपर्क कर सकते हैं।",
    },
  },
];
