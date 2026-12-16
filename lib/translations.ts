export type Language = "en" | "hi" | "hn"; // English | Hindi | Hinglish

export interface Translations {
  nav: {
    home: string;
    howItWorks: string;
    dealTypes: string;
    refundFeedback: string;
    earnWithUs: string;
    faqs: string;
    contact: string;
    joinPartner: string;
    whatsappHelp: string;
    menu: string;
    close: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    supporting: string;
    customerCardTitle: string;
    customerCardDesc: string;
    customerCardBtn: string;
    partnerCardTitle: string;
    partnerCardDesc: string;
    partnerCardBtn: string;
  };
  whatIs: {
    tag: string;
    title: string;
    desc1: string;
    desc2: string;
    desc3: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
  };
  howSteps: {
    tag: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    step5Title: string;
    step5Desc: string;
    step6Title: string;
    step6Desc: string;
    cautionNote: string;
  };
  dealTypes: {
    tag: string;
    title: string;
    subtitle: string;
    type1Title: string;
    type1Badge: string;
    type1Desc: string;
    type1Points: string[];
    type2Title: string;
    type2Badge: string;
    type2Desc: string;
    type2Points: string[];
    type3Title: string;
    type3Badge: string;
    type3Desc: string;
    type3Points: string[];
    type4Title: string;
    type4Badge: string;
    type4Desc: string;
    type4Points: string[];
    notSureCTA: string;
    notSureBtn: string;
  };
  refundPage: {
    tag: string;
    title: string;
    intro: string;
    secATitle: string;
    secADesc: string;
    secBTitle: string;
    secBDesc: string;
    secCTitle: string;
    secCDesc: string;
    secDTitle: string;
    secDDesc: string;
    importantBoxTitle: string;
    importantBoxDesc: string;
    whatsappCta: string;
  };
  earnPage: {
    tag: string;
    title: string;
    subtitle: string;
    intro: string;
    option1Title: string;
    option1Badge: string;
    option1Headline: string;
    option1Desc: string;
    option1Steps: string[];
    option1FormulaTitle: string;
    option1FormulaDesc: string;
    option1Btn: string;
    option2Title: string;
    option2Badge: string;
    option2Headline: string;
    option2Desc: string;
    option2Steps: string[];
    option2PartnerRespTitle: string;
    option2PartnerResp: string[];
    option2DdRespTitle: string;
    option2DdResp: string[];
    option2Btn: string;
    noGuaranteeNote: string;
  };
  partnerFlow: {
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    googleFormBannerTitle: string;
    googleFormBannerDesc: string;
    openGoogleFormBtn: string;
  };
  faqsPage: {
    tag: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allTab: string;
    customerTab: string;
    partnerTab: string;
    needMoreHelp: string;
  };
  contactPage: {
    tag: string;
    title: string;
    subtitle: string;
    whatsappCardTitle: string;
    whatsappCardDesc: string;
    chatNow: string;
    emailCardTitle: string;
    hoursCardTitle: string;
    responseGuarantee: string;
  };
  footer: {
    brandDesc: string;
    quickLinks: string;
    policies: string;
    connect: string;
    disclaimer: string;
    rights: string;
  };
  mobileSticky: {
    understandDeals: string;
    earnWithUs: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      howItWorks: "How It Works",
      dealTypes: "Deal Types",
      refundFeedback: "Refund & Feedback",
      earnWithUs: "Earn With Us",
      faqs: "FAQs",
      contact: "Contact",
      joinPartner: "Join as Partner",
      whatsappHelp: "WhatsApp Support",
      menu: "Menu",
      close: "Close",
    },
    hero: {
      badge: "Transparent E-Commerce Deal Community",
      title: "Smart Deals. Clear Process. Better Shopping.",
      subtitle:
        "Discover selected product deals across popular online shopping platforms. Understand the process, check offer conditions and shop with total clarity.",
      supporting:
        "New to DirectDeal? Don't worry. We explain every single step clearly so you know exactly how deals, refunds, and partner earnings operate.",
      customerCardTitle: "I'm a Customer",
      customerCardDesc:
        "Understand product deals, ordering guidelines, refund terms, and the complete step-by-step process.",
      customerCardBtn: "Understand How It Works",
      partnerCardTitle: "I Want to Earn",
      partnerCardDesc:
        "Have your own customer network or WhatsApp group? Explore our transparent partner opportunities.",
      partnerCardBtn: "Explore Partner Program",
    },
    whatIs: {
      tag: "About DirectDeal",
      title: "What is DirectDeal?",
      desc1:
        "DirectDeal is an independent product-deal community that helps shoppers discover handpicked product offers from trusted shopping platforms including Amazon, Flipkart, Meesho, and other supported marketplaces.",
      desc2:
        "Our team shares product details, applicable offer discounts, available slots, and clear conditions for participation before you ever make a purchase.",
      desc3:
        "Customers can thoroughly understand each offer beforehand, and our dedicated team is always ready to guide you on WhatsApp.",
      card1Title: "Selected Product Deals",
      card1Desc:
        "Curated daily offers with verified conditions, clear timelines, and explicit slot counts.",
      card2Title: "Clear Order Instructions",
      card2Desc:
        "No hidden fine print. Know the exact steps, required proof, and refund terms before ordering.",
      card3Title: "Dedicated Team Support",
      card3Desc:
        "Real human assistance over WhatsApp to answer queries and verify eligible submissions.",
    },
    howSteps: {
      tag: "Step-by-Step Guidance",
      title: "Shopping with DirectDeal is Simple",
      subtitle:
        "Follow this clear 6-step roadmap to participate in verified product offers without confusion.",
      step1Title: "Discover the Deal",
      step1Desc:
        "Receive product information, live offer details, and the platform purchase link from the DirectDeal team.",
      step2Title: "Understand Conditions",
      step2Desc:
        "Check the offer price, eligibility rules, available slots, feedback scope, and product-specific refund terms.",
      step3Title: "Place Your Order",
      step3Desc:
        "Place your order directly through the specified shopping marketplace (e.g., Amazon, Flipkart, Meesho).",
      step4Title: "Submit Information",
      step4Desc:
        "Fill out the specific DirectDeal form shared for that deal with accurate order ID and details.",
      step5Title: "Order Verification",
      step5Desc:
        "Our team checks the submitted order details against campaign terms and confirms eligibility.",
      step6Title: "Completion & Benefit",
      step6Desc:
        "If the offer qualifies for a refund or benefit, it will be processed according to the stated conditions and timeline.",
      cautionNote:
        "Important: Every product offer may have distinct terms and timelines. Always read the product-specific instructions before placing an order.",
    },
    dealTypes: {
      tag: "Deal Classifications",
      title: "Understand Our Different Deal Types",
      subtitle:
        "We categorize campaigns clearly so you always know what is expected and what benefits apply.",
      type1Title: "Type 1: Order-Only Deal",
      type1Badge: "Standard Purchase",
      type1Desc:
        "Requires customers to place an order on the marketplace and submit the required order information for verification.",
      type1Points: [
        "Direct purchase on marketplace",
        "Submit order confirmation details",
        "Team verifies order validity",
        "Applicable benefits processed per offer terms",
      ],
      type2Title: "Type 2: Genuine Feedback Deal",
      type2Badge: "Experience Sharing",
      type2Desc:
        "Invites customers to share their genuine, honest product experience. Feedback is always voluntary, truthful, and independent.",
      type2Points: [
        "Order and experience the physical product",
        "Share honest opinions only if requested and permitted",
        "Never pressured into positive claims",
        "Respects platform community standards",
      ],
      type3Title: "Type 3: Rating / Review Information",
      type3Badge: "Strict Platform Compliance",
      type3Desc:
        "Ratings and reviews are governed strictly by marketplace policies. DirectDeal does not require positive ratings or fabricated reviews in exchange for refunds or commissions.",
      type3Points: [
        "100% voluntary user reviews",
        "No forced 5-star demands",
        "No fake or misleading endorsements",
        "Full compliance with marketplace terms",
      ],
      type4Title: "Type 4: Special / Mixed Campaigns",
      type4Badge: "Custom Offer",
      type4Desc:
        "Offers with unique brand requirements combining order verification and permitted activities. All terms are shared upfront.",
      type4Points: [
        "Explicit pre-order instructions provided",
        "Clear slot limits and timelines",
        "Dedicated verification checklist",
        "Transparent benefit calculation",
      ],
      notSureCTA: "Not Sure Which Deal You Have?",
      notSureBtn: "Ask Our Team on WhatsApp",
    },
    refundPage: {
      tag: "Clear Policies",
      title: "Refund & Feedback – Understand the Process",
      intro:
        "At DirectDeal, we believe transparency comes first. Refund eligibility, verification criteria, and processing schedules differ by campaign. Here is everything you need to know.",
      secATitle: "A. Order Verification",
      secADesc:
        "After placing your marketplace order, submit your details using the form shared by the DirectDeal team. We verify that the order was placed within the active campaign window and meets slot availability.",
      secBTitle: "B. Refund Eligibility",
      secBDesc:
        "Refunds are strictly subject to individual offer terms, successful order verification, delivery confirmation, and adherence to platform return/cancellation rules.",
      secCTitle: "C. Realistic Refund Timeline",
      secCDesc:
        "There is no one-size-fits-all refund timeline. Each campaign states an expected schedule (e.g., post-delivery inspection window). The specific timeframe is always communicated in the offer brief.",
      secDTitle: "D. Genuine Feedback & Review Rules",
      secDDesc:
        "DirectDeal strictly respects consumer protection and shopping marketplace guidelines. Feedback must always be honest, independent, and voluntary. We never trade refunds for artificial 5-star ratings.",
      importantBoxTitle: "Golden Rule for DirectDeal Shoppers",
      importantBoxDesc:
        "Never place an order without first reading and confirming the specific offer conditions. If you are ever unsure, contact our WhatsApp support team before checking out.",
      whatsappCta: "Need Help With Your Offer? Chat on WhatsApp",
    },
    earnPage: {
      tag: "Partner Program",
      title: "Have a Network? Earn With DirectDeal!",
      subtitle:
        "Whether you want to manage your own customer relations or simply have an active WhatsApp group, choose the model that fits your schedule.",
      intro:
        "DirectDeal provides two structured, transparent ways to participate in our partner ecosystem. No fake earnings promises — just clear, margin-backed commissions.",
      option1Title: "Option 1: Self-Managed Partner",
      option1Badge: "Full Control & Higher Margin",
      option1Headline: "Manage Your Customers. Choose Your Earning.",
      option1Desc:
        "Best suited for individuals with time to share deals, communicate directly with buyers, and coordinate order submissions.",
      option1Steps: [
        "Register as a Self-Managed Partner via our Google Form.",
        "Receive approved product details and curated links from DirectDeal.",
        "Select your per-order commission within the approved product margin.",
        "Share the offer with your personal buyers or network.",
        "Customers place orders directly on the shopping marketplace.",
        "Submit required order details to DirectDeal for verification.",
        "DirectDeal verifies eligible orders with the brand.",
        "Receive your approved commission per the agreed payout schedule.",
      ],
      option1FormulaTitle: "How Earnings Work (Illustrative Example)",
      option1FormulaDesc:
        "Formula: Customer Final LESS = Base LESS + Partner Earning.\nExample: If Base LESS is ₹30 and you choose ₹40 partner earning, the customer receives ₹70 total LESS. You earn ₹40 per verified eligible order.",
      option1Btn: "Apply as Self-Managed Partner",
      option2Title: "Option 2: Network Partner",
      option2Badge: "Hands-Off Operations",
      option2Headline: "Just Grow Your Network. We Manage the Rest.",
      option2Desc:
        "Best suited for community owners, WhatsApp/Telegram group admins, and influencers who have audience reach but no time to manage daily customer queries.",
      option2Steps: [
        "Register your interest with DirectDeal via our Google Form.",
        "Create or connect your WhatsApp customer group or audience.",
        "Discuss your agreed per-order commission with our partnerships team.",
        "DirectDeal provides pre-formatted product links, offer copies, and slot updates.",
        "DirectDeal handles customer queries, order assistance, and refund coordination.",
        "Your referred orders are tracked with your unique identifier.",
        "DirectDeal disburses your agreed commission after successful order verification.",
      ],
      option2PartnerRespTitle: "Partner Responsibilities",
      option2PartnerResp: [
        "Create and nurture your genuine customer group",
        "Bring authentic, active buyers",
        "Share approved group announcements",
        "Maintain respectful community standards",
      ],
      option2DdRespTitle: "DirectDeal Responsibilities",
      option2DdResp: [
        "Product curation and verified offer links",
        "Slot tracking and live deal updates",
        "Customer support and query handling",
        "Order verification and refund coordination",
        "Transparent partner commission calculation",
      ],
      option2Btn: "Apply as Network Partner",
      noGuaranteeNote:
        "Compliance Notice: Commission rates depend on approved product margins and mutual agreement. DirectDeal makes no guarantees of minimum or unlimited income.",
    },
    partnerFlow: {
      step1Title: "1. Choose Your Model",
      step1Desc: "Select Option 1 (Self-Managed) or Option 2 (Network Partner) based on your available time.",
      step2Title: "2. Review Requirements",
      step2Desc: "Read the operational scope, responsibilities, and payout process.",
      step3Title: "3. Complete Google Form",
      step3Desc: "Click 'Apply Now' to submit your official application via Google Forms.",
      step4Title: "4. DirectDeal Team Contact",
      step4Desc: "Our partnership desk reviews your submission and connects with you on WhatsApp within 24 hours.",
      googleFormBannerTitle: "Official Google Form Registration",
      googleFormBannerDesc:
        "We collect all partner inquiries via a standardized Google Form to ensure fair evaluation and rapid WhatsApp onboarding. No login or dashboard needed.",
      openGoogleFormBtn: "Open Official Google Form",
    },
    faqsPage: {
      tag: "Knowledge Base",
      title: "Frequently Asked Questions",
      subtitle:
        "Clear, honest answers to the most common questions from customers and prospective partners.",
      searchPlaceholder: "Search questions (e.g. refund, slots, partner, margin)...",
      allTab: "All Questions",
      customerTab: "For Customers",
      partnerTab: "For Partners",
      needMoreHelp: "Still have questions? Chat with our team directly on WhatsApp.",
    },
    contactPage: {
      tag: "Get in Touch",
      title: "Need Help? We're Here for You.",
      subtitle:
        "Have a question about a deal, need help verifying conditions, or want to partner with us? Reach out directly.",
      whatsappCardTitle: "Official WhatsApp Support",
      whatsappCardDesc: "Fastest response for deal questions, eligibility checks, and partner onboarding.",
      chatNow: "Chat on WhatsApp",
      emailCardTitle: "Email Desk",
      hoursCardTitle: "Operating Hours",
      responseGuarantee: "Typical WhatsApp response time: Within 15 to 30 minutes during business hours.",
    },
    footer: {
      brandDesc:
        "DirectDeal is an independent product-deal discovery and referral community helping shoppers discover verified offers with complete transparency.",
      quickLinks: "Quick Navigation",
      policies: "Policies & Standards",
      connect: "Connect With Us",
      disclaimer:
        "Disclaimer: DirectDeal is an independent deal community. We are not affiliated with, endorsed by, or officially partnered with Amazon, Flipkart, Meesho, or other shopping platforms. All purchases occur directly on the respective platforms subject to their individual terms and conditions.",
      rights: "All rights reserved. Built for clarity and trust.",
    },
    mobileSticky: {
      understandDeals: "Understand Deals",
      earnWithUs: "Earn With Us",
    },
  },
  hi: {
    nav: {
      home: "होम",
      howItWorks: "प्रक्रिया कैसे काम करती है",
      dealTypes: "डील्स के प्रकार",
      refundFeedback: "रिफंड एवं फीडबैक",
      earnWithUs: "हमारे साथ कमाएं",
      faqs: "अक्सर पूछे जाने वाले सवाल",
      contact: "संपर्क करें",
      joinPartner: "पार्टनर बनें",
      whatsappHelp: "व्हाट्सएप सहायता",
      menu: "मेन्यू",
      close: "बंद करें",
    },
    hero: {
      badge: "पारदर्शी ई-कॉमर्स डील कम्युनिटी",
      title: "स्मार्ट डील्स। स्पष्ट प्रक्रिया। बेहतर खरीदारी।",
      subtitle:
        "लोकप्रिय ऑनलाइन शॉपिंग प्लेटफॉर्म्स के चुनिंदा ऑफर्स को समझें। ऑफर की शर्तों को जानें और पूरी स्पष्टता के साथ खरीदारी करें।",
      supporting:
        "डायरेक्टडील पर नए हैं? चिंता न करें। हम हर कदम को विस्तार से समझाते हैं ताकि आपको पता रहे कि डील्स, रिफंड और पार्टनर इनकम कैसे काम करती है।",
      customerCardTitle: "मैं एक ग्राहक हूँ",
      customerCardDesc:
        "प्रोडक्ट डील्स, ऑर्डर करने के नियम, रिफंड की शर्तें और पूरी प्रक्रिया को समझें।",
      customerCardBtn: "प्रक्रिया को समझें",
      partnerCardTitle: "मैं कमाना चाहता हूँ",
      partnerCardDesc:
        "क्या आपका अपना कस्टमर नेटवर्क या व्हाट्सएप ग्रुप है? हमारे पार्टनर प्रोग्राम से जुड़ें।",
      partnerCardBtn: "पार्टनर प्रोग्राम देखें",
    },
    whatIs: {
      tag: "डायरेक्टडील के बारे में",
      title: "डायरेक्टडील क्या है?",
      desc1:
        "डायरेक्टडील एक स्वतंत्र प्रोडक्ट-डील कम्युनिटी है जो अमेज़न, फ्लिपकार्ट, मीशो जैसे प्लेटफॉर्म्स से चुनिंदा ऑफर्स की जानकारी ग्राहकों तक पहुँचाती है।",
      desc2:
        "हमारी टीम प्रोडक्ट की जानकारी, ऑफर प्राइस, उपलब्ध स्लॉट्स और भागीदारी की नियम-शर्तें पहले ही स्पष्ट करती है।",
      desc3:
        "ग्राहक ऑर्डर करने से पहले सभी शर्तें आसानी से समझ सकते हैं और हमारी टीम से व्हाट्सएप पर मदद ले सकते हैं।",
      card1Title: "चुनिंदा प्रोडक्ट डील्स",
      card1Desc: "सत्यापित शर्तों, सीमित स्लॉट्स और स्पष्ट समय-सीमा के साथ दैनिक ऑफर्स।",
      card2Title: "स्पष्ट ऑर्डर निर्देश",
      card2Desc: "कोई छुपी हुई शर्तें नहीं। ऑर्डर करने से पहले पूरे नियम जानें।",
      card3Title: "समर्पित व्हाट्सएप सपोर्ट",
      card3Desc: "व्हाट्सएप पर मानवीय सहायता, ताकि आपके हर सवाल का तुरंत समाधान हो सके।",
    },
    howSteps: {
      tag: "कदम दर कदम मार्गदर्शन",
      title: "डायरेक्टडील के साथ खरीदारी आसान है",
      subtitle: "बिना किसी संशय के ऑफर्स का लाभ उठाने के लिए इन 6 चरणों का पालन करें।",
      step1Title: "१. डील की जानकारी प्राप्त करें",
      step1Desc: "डायरेक्टडील टीम से प्रोडक्ट विवरण और प्लेटफॉर्म का ऑफिशियल लिंक प्राप्त करें।",
      step2Title: "२. नियमों और शर्तों को समझें",
      step2Desc: "ऑफर प्राइस, स्लॉट उपलब्धता, फीडबैक नियम और रिफंड की शर्तें ध्यानपूर्वक पढ़ें।",
      step3Title: "३. अपना ऑर्डर करें",
      step3Desc: "निर्दिष्ट शॉपिंग प्लेटफॉर्म (जैसे अमेज़न, फ्लिपकार्ट) पर जाकर स्वयं ऑर्डर करें।",
      step4Title: "४. ऑर्डर विवरण सबमिट करें",
      step4Desc: "उस डील के लिए साझा किए गए डायरेक्टडील फॉर्म में सही ऑर्डर आईडी दर्ज करें।",
      step5Title: "५. विवरण का सत्यापन",
      step5Desc: "हमारी टीम आपके द्वारा भरे गए विवरण और अभियान की शर्तों की पुष्टि करती है।",
      step6Title: "६. रिफंड अथवा लाभ की प्राप्ति",
      step6Desc: "सत्यापन सफल होने पर नियमानुसार तय समय सीमा में रिफंड/लाभ प्रोसेस किया जाता है।",
      cautionNote:
        "महत्वपूर्ण: प्रत्येक प्रोडक्ट ऑफर की शर्तें अलग हो सकती हैं। ऑर्डर करने से पहले हमेशा निर्देश पढ़ें।",
    },
    dealTypes: {
      tag: "डील्स का वर्गीकरण",
      title: "विभिन्न प्रकार की डील्स को समझें",
      subtitle: "हम हर डील को स्पष्ट रूप से वर्गीकृत करते हैं ताकि आप हमेशा जागरूक रहें।",
      type1Title: "प्रकार १: केवल ऑर्डर आधारित डील (Order-Only)",
      type1Badge: "मानक खरीद",
      type1Desc:
        "इसमें ग्राहक को केवल प्लेटफॉर्म पर ऑर्डर करना होता है और सत्यापन हेतु विवरण भेजना होता है।",
      type1Points: [
        "प्लेटफॉर्म पर सीधी खरीदारी",
        "ऑर्डर फॉर्म में विवरण सबमिट करना",
        "टीम द्वारा सत्यापन",
        "शर्तों के अनुसार लाभ प्रोसेसिंग",
      ],
      type2Title: "प्रकार २: वास्तविक फीडबैक डील (Genuine Feedback)",
      type2Badge: "अनुभव साझा करना",
      type2Desc:
        "ग्राहक से उत्पाद का वास्तविक और स्वतंत्र अनुभव साझा करने का आग्रह किया जा सकता है। यह पूर्णतः स्वैच्छिक और निष्पक्ष होता है।",
      type2Points: [
        "उत्पाद प्राप्त कर वास्तविक उपयोग करें",
        "केवल अनुमति होने पर ईमानदार राय दें",
        "सकारात्मक समीक्षा का कोई दबाव नहीं",
        "प्लेटफॉर्म नियमों का पूर्ण सम्मान",
      ],
      type3Title: "प्रकार ३: रेटिंग एवं समीक्षा नीति (Marketplace Policy)",
      type3Badge: "सख्त अनुपालन",
      type3Desc:
        "रेटिंग्स और रिव्यूज पूरी तरह शॉपिंग प्लेटफॉर्म की नीतियों द्वारा संचालित होते हैं। डायरेक्टडील कभी भी 5-स्टार या फर्जी रिव्यू के बदले रिफंड नहीं देता।",
      type3Points: [
        "100% स्वैच्छिक समीक्षा",
        "सकारात्मक रेटिंग की कोई अनिवार्यता नहीं",
        "भ्रामक रिव्यू सख्त वर्जित",
        "उपभोक्ता संरक्षण नियमों का पालन",
      ],
      type4Title: "प्रकार ४: विशेष / मिश्रित अभियान (Special Campaigns)",
      type4Badge: "विशेष शर्तें",
      type4Desc:
        "कुछ ऑफर्स में ब्रांड की विशेष आवश्यकताएं होती हैं। इनकी सभी शर्तें पहले ही स्पष्ट रूप से साझा की जाती हैं।",
      type4Points: [
        "ऑर्डर से पहले स्पष्ट निर्देश",
        "सीमित स्लॉट्स और निश्चित समय-सीमा",
        "सत्यापन चेकलिस्ट",
        "पारदर्शी लाभ गणना",
      ],
      notSureCTA: "क्या आप अपनी डील को लेकर आश्वस्त नहीं हैं?",
      notSureBtn: "व्हाट्सएप पर हमारी टीम से पूछें",
    },
    refundPage: {
      tag: "पारदर्शी नीतियां",
      title: "रिफंड एवं फीडबैक – प्रक्रिया को समझें",
      intro:
        "डायरेक्टडील में पारदर्शिता सबसे पहले आती है। रिफंड की पात्रता, सत्यापन और समय-सीमा हर प्रोडक्ट के अनुसार भिन्न हो सकती है।",
      secATitle: "क. ऑर्डर सत्यापन",
      secADesc:
        "ऑर्डर करने के बाद डायरेक्टडील द्वारा दिए गए फॉर्म में सही जानकारी भरें। हमारी टीम समय पर स्लॉट और विवरण की जांच करती है।",
      secBTitle: "ख. रिफंड पात्रता",
      secBDesc:
        "रिफंड संबंधित ऑफर की शर्तों, सफल डिलीवरी, सत्यापन और प्लेटफॉर्म की वापसी/रद्दीकरण नियमों के अधीन होता है।",
      secCTitle: "ग. रिफंड की समय-सीमा",
      secCDesc:
        "सभी डील्स के लिए कोई एक समान समय-सीमा नहीं होती। प्रत्येक प्रोडक्ट के ऑफर में अपेक्षित दिन पहले से बताए जाते हैं।",
      secDTitle: "घ. सच्चा और स्वतंत्र फीडबैक",
      secDDesc:
        "डायरेक्टडील निष्पक्षता में विश्वास रखता है। फीडबैक हमेशा स्वैच्छिक और सच्चा होना चाहिए। फर्जी रिव्यू के बदले कभी पैसे नहीं दिए जाते।",
      importantBoxTitle: "डायरेक्टडील ग्राहकों के लिए मुख्य नियम",
      importantBoxDesc:
        "ऑफर की शर्तों को पढ़े और समझे बिना कभी भी ऑर्डर न करें। कोई भी शंका होने पर पहले हमारे व्हाट्सएप सपोर्ट से संपर्क करें।",
      whatsappCta: "मदद चाहिए? व्हाट्सएप पर चैट करें",
    },
    earnPage: {
      tag: "पार्टनर प्रोग्राम",
      title: "क्या आपका नेटवर्क है? डायरेक्टडील से कमाएं!",
      subtitle:
        "चाहे आपके पास ग्राहकों को संभालने का समय हो या केवल एक सक्रिय व्हाट्सएप ग्रुप, अपने अनुसार सही विकल्प चुनें।",
      intro:
        "डायरेक्टडील पार्टनर बनने के दो पारदर्शी तरीके प्रदान करता है। कोई झूठे वादे नहीं — केवल वास्तविक मार्जिन-आधारित कमीशन।",
      option1Title: "विकल्प १: सेल्फ-मैनेज्ड पार्टनर (Self-Managed)",
      option1Badge: "पूर्ण नियंत्रण एवं अधिक मार्जिन",
      option1Headline: "ग्राहक स्वयं संभालें। अपनी कमाई स्वयं तय करें।",
      option1Desc:
        "उन लोगों के लिए उपयुक्त जिनके पास ऑफर्स शेयर करने और ग्राहकों से सीधे बातचीत करने का समय है।",
      option1Steps: [
        "गूगल फॉर्म के माध्यम से सेल्फ-मैनेज्ड पार्टनर के रूप में आवेदन करें।",
        "डायरेक्टडील से अनुमोदित प्रोडक्ट विवरण और लिंक्स प्राप्त करें।",
        "स्वीकृत प्रोडक्ट मार्जिन के अंदर अपना प्रति-ऑर्डर कमीशन चुनें।",
        "ऑफर्स को अपने ग्राहकों या नेटवर्क में शेयर करें।",
        "ग्राहक सीधे शॉपिंग प्लेटफॉर्म पर ऑर्डर करेंगे।",
        "सत्यापन के लिए आवश्यक विवरण डायरेक्टडील को सबमिट करें।",
        "डायरेक्टडील पात्र ऑर्डर्स का सत्यापन करेगा।",
        "तय भुगतान चक्र के अनुसार अपना स्वीकृत कमीशन प्राप्त करें।",
      ],
      option1FormulaTitle: "कमाई का गणित (सरल उदाहरण)",
      option1FormulaDesc:
        "सूत्र: कस्टमर का कुल LESS = बेस LESS + पार्टनर कमाई।\nउदाहरण: यदि बेस LESS ₹30 है और आप ₹40 पार्टनर कमाई चुनते हैं, तो कस्टमर को ₹70 LESS मिलेगा और आपको प्रति सफल ऑर्डर ₹40 कमीशन मिलेगा।",
      option1Btn: "सेल्फ-मैनेज्ड पार्टनर के लिए आवेदन करें",
      option2Title: "विकल्प २: नेटवर्क पार्टनर (Network Partner)",
      option2Badge: "आसान संचालन",
      option2Headline: "केवल अपना ग्रुप बढ़ाएं। बाकी काम हम संभालेंगे।",
      option2Desc:
        "व्हाट्सएप/टेलीग्राम ग्रुप एडमिन्स और कम्युनिटी ओनर्स के लिए आदर्श, जिनके पास नेटवर्क तो है पर दैनिक ऑर्डर्स संभालने का समय नहीं है।",
      option2Steps: [
        "गूगल फॉर्म के माध्यम से नेटवर्क पार्टनर के रूप में पंजीकरण करें।",
        "अपना व्हाट्सएप कस्टमर ग्रुप बनाएं या जोड़ें।",
        "डायरेक्टडील टीम के साथ प्रति-ऑर्डर कमीशन पर चर्चा करें।",
        "डायरेक्टडील तैयार पोस्ट्स, ऑफर्स और स्लॉट अपडेट्स प्रदान करेगा।",
        "डायरेक्टडील ग्राहकों के सवालों, ऑर्डर सपोर्ट और रिफंड को संभालेगा।",
        "आपके रेफरल कोड से ऑर्डर्स ट्रैक किए जाएंगे।",
        "सफल सत्यापन के बाद डायरेक्टडील आपका कमीशन सीधे ट्रांसफर करेगा।",
      ],
      option2PartnerRespTitle: "पार्टनर की ज़िम्मेदारियां",
      option2PartnerResp: [
        "ग्राहक ग्रुप का निर्माण और देखरेख",
        "सच्चे और इच्छुक खरीदारों को जोड़ना",
        "अनुमोदित घोषणाएं साझा करना",
        "कम्युनिटी की गरिमा बनाए रखना",
      ],
      option2DdRespTitle: "डायरेक्टडील की ज़िम्मेदारियां",
      option2DdResp: [
        "प्रोडक्ट्स का चयन और लिंक्स उपलब्ध कराना",
        "स्लॉट्स और ऑफर्स के लाइव अपडेट्स",
        "कस्टमर सपोर्ट और सवालों के जवाब",
        "ऑर्डर सत्यापन और रिफंड समन्वय",
        "पारदर्शी कमीशन गणना और भुगतान",
      ],
      option2Btn: "नेटवर्क पार्टनर के लिए आवेदन करें",
      noGuaranteeNote:
        "सूचना: अंतिम कमीशन प्रोडक्ट मार्जिन और आपसी सहमति पर निर्भर करता है। हम अवास्तविक या असीमित आय का दावा नहीं करते।",
    },
    partnerFlow: {
      step1Title: "१. पार्टनर मॉडल चुनें",
      step1Desc: "अपने समय के अनुसार विकल्प १ (सेल्फ-मैनेज्ड) या विकल्प २ (नेटवर्क पार्टनर) चुनें।",
      step2Title: "२. नियम एवं ज़िम्मेदारियां पढ़ें",
      step2Desc: "दिए गए विवरण, मार्जिन और जिम्मेदारियों को ध्यान से समझें।",
      step3Title: "३. गूगल फॉर्म भरें",
      step3Desc: "'Apply Now' पर क्लिक कर आधिकारिक गूगल फॉर्म में अपनी बुनियादी जानकारी दर्ज करें।",
      step4Title: "४. डायरेक्टडील टीम संपर्क करेगी",
      step4Desc: "हमारी टीम आपके फॉर्म की समीक्षा कर २४ घंटे के अंदर व्हाट्सएप पर संपर्क करेगी।",
      googleFormBannerTitle: "आधिकारिक गूगल फॉर्म पंजीकरण",
      googleFormBannerDesc:
        "सभी पार्टनर आवेदन एक सुरक्षित गूगल फॉर्म के जरिए लिए जाते हैं ताकि किसी लॉगिन या जटिल डैशबोर्ड की आवश्यकता न पड़े।",
      openGoogleFormBtn: "आधिकारिक गूगल फॉर्म खोलें",
    },
    faqsPage: {
      tag: "सहायता केंद्र",
      title: "अक्सर पूछे जाने वाले प्रश्न (FAQs)",
      subtitle: "ग्राहकों और पार्टनर्स के आम सवालों के सरल और निष्पक्ष उत्तर।",
      searchPlaceholder: "सवाल खोजें (जैसे: रिफंड, स्लॉट्स, पार्टनर, कमीशन)...",
      allTab: "सभी प्रश्न",
      customerTab: "ग्राहकों के लिए",
      partnerTab: "पार्टनर्स के लिए",
      needMoreHelp: "कोई अन्य सवाल है? सीधे हमारी टीम से व्हाट्सएप पर बात करें।",
    },
    contactPage: {
      tag: "संपर्क सूत्र",
      title: "मदद चाहिए? हम आपके साथ हैं।",
      subtitle: "डील को समझने, शर्तों की पुष्टि करने या पार्टनर बनने के लिए सीधे संपर्क करें।",
      whatsappCardTitle: "ऑफिशियल व्हाट्सएप सपोर्ट",
      whatsappCardDesc: "ऑफर सत्यापन और पार्टनर सहायता के लिए सबसे तेज़ माध्यम।",
      chatNow: "व्हाट्सएप पर चैट करें",
      emailCardTitle: "ईमेल डेस्क",
      hoursCardTitle: "कार्य समय",
      responseGuarantee: "व्हाट्सएप पर सामान्य उत्तर समय: कार्य समय के दौरान १५ से ३० मिनट।",
    },
    footer: {
      brandDesc:
        "डायरेक्टडील एक स्वतंत्र प्रोडक्ट-डील और रेफरल कम्युनिटी है जो ग्राहकों को पूरी पारदर्शिता के साथ ऑफर्स खोजने में मदद करती है।",
      quickLinks: "त्वरित लिंक्स",
      policies: "नीतियां एवं मानक",
      connect: "हमसे जुड़ें",
      disclaimer:
        "अस्वीकरण: डायरेक्टडील एक स्वतंत्र कम्युनिटी है। हम अमेज़न, फ्लिपकार्ट, मीशो या अन्य किसी प्लेटफॉर्म से आधिकारिक रूप से संबद्ध नहीं हैं। सभी खरीद प्लेटफॉर्म्स पर उनके नियमों के अधीन होती हैं।",
      rights: "सर्वाधिकार सुरक्षित। विश्वसनीयता और पारदर्शिता के साथ निर्मित।",
    },
    mobileSticky: {
      understandDeals: "डील्स समझें",
      earnWithUs: "कमाई शुरू करें",
    },
  },
  hn: {
    nav: {
      home: "Home",
      howItWorks: "Kaise Kaam Karta Hai",
      dealTypes: "Deal Types",
      refundFeedback: "Refund & Feedback",
      earnWithUs: "Earn With Us",
      faqs: "FAQs",
      contact: "Contact Karein",
      joinPartner: "Partner Banein",
      whatsappHelp: "WhatsApp Support",
      menu: "Menu",
      close: "Band Karein",
    },
    hero: {
      badge: "Transparent E-Commerce Deal Community",
      title: "Smart Deals. Saaf Process. Behtar Shopping.",
      subtitle:
        "Amazon, Flipkart, Meesho aur popular shopping platforms ke selected product deals ko samjhein. Conditions check karein aur bina kisi confusion ke shop karein.",
      supporting:
        "DirectDeal par pehli baar aaye hain? Tension mat lijiye. Hum step-by-step sab samjhate hain taaki deal, refund aur partner earning ka process bilkul clear rahe.",
      customerCardTitle: "Main Ek Customer Hoon",
      customerCardDesc:
        "Product deals, ordering rules, refund conditions aur poora step-by-step process aasan bhasha mein samjhein.",
      customerCardBtn: "Process Samajh Lijiye",
      partnerCardTitle: "Mujhe Earning Karni Hai",
      partnerCardDesc:
        "Kya aapka WhatsApp group ya customer network hai? Hamare transparent partner program ke sath judiye.",
      partnerCardBtn: "Partner Options Dekhein",
    },
    whatIs: {
      tag: "DirectDeal Ke Baare Mein",
      title: "DirectDeal Kya Hai?",
      desc1:
        "DirectDeal ek independent product-deal community hai jo Amazon, Flipkart, Meesho aur doosre supported platforms ke handpicked offers share karti hai.",
      desc2:
        "Hamari team product details, offer price, available slots aur sabhi zaroori conditions order karne se pehle hi bata deti hai.",
      desc3:
        "Customer pehle offer ko theek se samajh sakta hai aur agar koi bhi sawal ho toh seedhe WhatsApp par pooch sakta hai.",
      card1Title: "Selected Product Deals",
      card1Desc: "Verified conditions, limited slots aur clear rules ke sath verified daily offers.",
      card2Title: "Clear Order Instructions",
      card2Desc: "Koi hidden conditions nahi. Order karne se pehle sabhi terms aur proofs clear hote hain.",
      card3Title: "Dedicated WhatsApp Support",
      card3Desc: "WhatsApp par real team guidance, taaki kisi bhi step par confusion na rahe.",
    },
    howSteps: {
      tag: "Aasan Steps",
      title: "DirectDeal Par Shopping Ka Simple Tareeka",
      subtitle:
        "Bina kisi confusion ke deals ka faayda lene ke liye ye 6 steps follow karein.",
      step1Title: "Step 1: Deal Ko Discover Karein",
      step1Desc: "DirectDeal team se product ki complete info aur shopping platform ka link praapt karein.",
      step2Title: "Step 2: Conditions Theek Se Samjhein",
      step2Desc: "Offer price, slot availability, feedback rules aur refund terms ko dhyan se padhein.",
      step3Title: "Step 3: Marketplace Par Order Karein",
      step3Desc: "Bataaye gaye shopping platform (jaise Amazon, Flipkart) par jaakar direct order place karein.",
      step4Title: "Step 4: Details Form Mein Submit Karein",
      step4Desc: "Uss deal ke liye share kiye gaye DirectDeal form mein correct order ID aur details bharein.",
      step5Title: "Step 5: Order Verification",
      step5Desc: "Hamari team aapke order details aur offer rules ko check karke verify karegi.",
      step6Title: "Step 6: Refund Ya Benefit Process",
      step6Desc: "Agar offer refund/benefit ke liye qualify karta hai, toh bataye gaye timeline mein process ho jayega.",
      cautionNote:
        "Important: Har product offer ki conditions alag ho sakti hain. Order karne se pehle product instructions zaroor padhein.",
    },
    dealTypes: {
      tag: "Deals Ke Types",
      title: "Hamare Deal Types Ko Samjhein",
      subtitle: "Har campaign ko hum alag-alag categorize karte hain taaki aapko pehle se pata ho kya expected hai.",
      type1Title: "Type 1: Order-Only Deal",
      type1Badge: "Standard Order",
      type1Desc:
        "Isme customer ko bas product order karna hota hai aur form mein order details submit karni hoti hain.",
      type1Points: [
        "Shopping platform par direct purchase",
        "Form mein order ID submit karein",
        "Team dwara order verify hoga",
        "Offer terms ke mutabiq benefit process hoga",
      ],
      type2Title: "Type 2: Genuine Feedback Deal",
      type2Badge: "Real Experience",
      type2Desc:
        "Isme customer se unka sachcha aur imaandaar product experience share karne ko kaha ja sakta hai. Ye voluntary hota hai.",
      type2Points: [
        "Product receive karein aur use karein",
        "Kewal requested hone par imaandaar review dein",
        "Positive review ka koi zabardasti nahi",
        "Platform policies ka poora palan",
      ],
      type3Title: "Type 3: Rating / Review Rules",
      type3Badge: "Strict Platform Rules",
      type3Desc:
        "Marketplace ratings shopping platform ke rules par chalti hain. DirectDeal kabhi bhi fake reviews ya 5-star rating ke badle refund nahi deta.",
      type3Points: [
        "100% voluntary user reviews",
        "Zabardasti 5-star demand bilkul nahi",
        "Fake reviews strictly prohibited",
        "E-commerce rules ka poora sammaan",
      ],
      type4Title: "Type 4: Special / Mixed Campaigns",
      type4Badge: "Custom Offers",
      type4Desc:
        "Kuch campaigns mein specific requirements hoti hain jo order se pehle customer ko detail mein bata di jaati hain.",
      type4Points: [
        "Order se pehle exact instructions di jaati hain",
        "Slots aur timeline pehle se fixed hoti hain",
        "Dedicated verification process",
        "Transparent benefit calculation",
      ],
      notSureCTA: "Apni deal ko lekar sure nahi hain?",
      notSureBtn: "WhatsApp Par Team Se Confirm Karein",
    },
    refundPage: {
      tag: "Saaf & Imandaar",
      title: "Refund & Feedback – Poora Process Samjhein",
      intro:
        "DirectDeal par transparency sabse important hai. Refund eligibility, verification aur timelines product ke mutabiq alag-alag hoti hain.",
      secATitle: "A. Order Verification",
      secADesc:
        "Order karne ke baad DirectDeal form mein details fill karein. Hamari team verify karegi ki order active slot mein hua hai ya nahi.",
      secBTitle: "B. Refund Eligibility",
      secBDesc:
        "Refund offer terms, delivery confirmation aur platform cancellation/return rules par depend karta hai.",
      secCTitle: "C. Refund Ka Realistic Timeline",
      secCDesc:
        "Sabhi products ke liye ek jaisa timeline nahi hota. Har deal post mein expected days pehle se likhe hote hain.",
      secDTitle: "D. Genuine Feedback & Policies",
      secDDesc:
        "DirectDeal platforms ki policies ka poora respect karta hai. Reviews hamesha genuine hone chahiye, kabhi paid ya fake nahi.",
      importantBoxTitle: "DirectDeal Ka Golden Rule",
      importantBoxDesc:
        "Bina offer conditions padhe aur samjhe kabhi bhi order na karein. Agar koi doubt ho, toh pehle WhatsApp par clear karein.",
      whatsappCta: "Help Chahiye? WhatsApp Par Chat Karein",
    },
    earnPage: {
      tag: "Partner Program",
      title: "Network Hai? DirectDeal Ke Sath Earn Karein!",
      subtitle:
        "Chahe aapke paas customers manage karne ka time ho, ya bas ek active WhatsApp group ho, apne mutabiq option select karein.",
      intro:
        "DirectDeal partner program mein 2 simple aur transparent options deta hai. Zero fake promises — sirf clear margin-based commission.",
      option1Title: "Option 1: Self-Managed Partner",
      option1Badge: "Full Control & More Margin",
      option1Headline: "Customers Khud Sambhalein. Earning Khud Decide Karein.",
      option1Desc:
        "Ye option un logon ke liye best hai jinke paas deals share karne aur customers se direct baat karne ka time hota hai.",
      option1Steps: [
        "Google Form bhar kar Self-Managed Partner apply karein.",
        "DirectDeal se approved products aur links praapt karein.",
        "Approved margin ke andar apna per-order earning select karein.",
        "Apne network ya buyers ke sath deal share karein.",
        "Customers direct marketplace par order place karenge.",
        "Required order details DirectDeal ko submit karein.",
        "DirectDeal team eligible orders ko verify karegi.",
        "Taye kiye gaye payout schedule ke mutabiq commission receive karein.",
      ],
      option1FormulaTitle: "Earning Ka Formula (Simple Example)",
      option1FormulaDesc:
        "Formula: Customer Final LESS = Base LESS + Partner Earning.\nExample: Agar Base LESS ₹30 hai aur aap ₹40 partner earning rakhte hain, toh customer ko ₹70 LESS milega aur aapko ₹40 per verified order commission milega.",
      option1Btn: "Self-Managed Partner Apply Karein",
      option2Title: "Option 2: Network Partner",
      option2Badge: "Zero Operational Headache",
      option2Headline: "Aap Bas Group Banayein. Baaki Sab Hum Sambhalenge.",
      option2Desc:
        "Community admins aur WhatsApp group owners ke liye best jinke paas audience hai par daily customer queries handle karne ka time nahi hai.",
      option2Steps: [
        "Google Form ke zariye Network Partner register karein.",
        "Apna WhatsApp customer group create ya connect karein.",
        "DirectDeal team ke sath per-order commission discuss karein.",
        "DirectDeal ready-made product links aur updates provide karega.",
        "DirectDeal customer queries, order support aur refunds handle karega.",
        "Aapke referral ke under aaye orders track honge.",
        "Order verification ke baad DirectDeal aapka agreed commission pay karega.",
      ],
      option2PartnerRespTitle: "Partner Ki Responsibilities",
      option2PartnerResp: [
        "Customer group create aur grow karna",
        "Genuine interested buyers ko add karna",
        "Approved updates share karna",
        "Group mein achha mahaul maintain karna",
      ],
      option2DdRespTitle: "DirectDeal Ki Responsibilities",
      option2DdResp: [
        "Verified product deals aur links provide karna",
        "Slots aur live availability track karna",
        "Customer queries aur order support sambhalna",
        "Order verification aur refund coordinate karna",
        "Transparent partner commission calculation aur payment",
      ],
      option2Btn: "Network Partner Apply Karein",
      noGuaranteeNote:
        "Important Note: Final commission product availability aur approved margin par depend karta hai. Hum kisi fixed ya unlimited income ka daawa nahi karte.",
    },
    partnerFlow: {
      step1Title: "1. Apna Partner Model Chunein",
      step1Desc: "Apne time ke anusar Option 1 (Self-Managed) ya Option 2 (Network Partner) choose karein.",
      step2Title: "2. Details Aur Rules Padhein",
      step2Desc: "Dono options ki responsibilities aur margin model ko achhe se samjhein.",
      step3Title: "3. Google Form Fill Karein",
      step3Desc: "'Apply Now' par click karke basic details official Google Form mein submit karein.",
      step4Title: "4. DirectDeal Team Contact Karegi",
      step4Desc: "Form check karke hamari team 24 hours ke andar aapse WhatsApp par connect karegi.",
      googleFormBannerTitle: "Official Google Form Ke Through Registration",
      googleFormBannerDesc:
        "Sabhi partner applications direct Google Form par collect hoti hain taaki koi complex login ya password maintain na karna pade.",
      openGoogleFormBtn: "Official Google Form Kholein",
    },
    faqsPage: {
      tag: "Aapke Sawal",
      title: "Frequently Asked Questions",
      subtitle: "Customers aur prospective partners ke har common sawal ka imaandaar aur seedha jawab.",
      searchPlaceholder: "Sawal search karein (jaise refund, slots, partner, margin)...",
      allTab: "Sabhi Sawal",
      customerTab: "Customers Ke Liye",
      partnerTab: "Partners Ke Liye",
      needMoreHelp: "Koi aur sawal hai? WhatsApp par hamari team se baat karein.",
    },
    contactPage: {
      tag: "Direct Support",
      title: "Help Chahiye? Hum Ready Hain.",
      subtitle: "Kisi deal ko confirm karna ho ya partner banna ho, bina jhijhak connect karein.",
      whatsappCardTitle: "Official WhatsApp Support",
      whatsappCardDesc: "Deal verification aur partner queries ke liye sabse fast channel.",
      chatNow: "WhatsApp Par Chat Karein",
      emailCardTitle: "Official Email Desk",
      hoursCardTitle: "Support Timings",
      responseGuarantee: "WhatsApp par average reply time: Working hours mein 15-30 minutes.",
    },
    footer: {
      brandDesc:
        "DirectDeal ek independent deal community hai jo online buyers ko verified offers aur clear process provide karti hai.",
      quickLinks: "Quick Navigation",
      policies: "Policies & Standards",
      connect: "Hamare Sath Judein",
      disclaimer:
        "Disclaimer: DirectDeal ek independent community hai. Hum Amazon, Flipkart, Meesho ya kisi bhi e-commerce company se officially affiliated nahi hain. Sabhi orders direct marketplace par place hote hain.",
      rights: "All rights reserved. Transparency ke sath banaya gaya platform.",
    },
    mobileSticky: {
      understandDeals: "Deals Samjhein",
      earnWithUs: "Earn With Us",
    },
  },
};

