"use client";

import React, { useState, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MotionFadeIn } from "./MotionWrapper";
import { Search, ChevronDown, MessageSquare, HelpCircle, CheckCircle2, Sparkles } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

interface FaqItem {
  id: number;
  category: "guidelines" | "customer" | "partner";
  questionEn: string;
  questionHi: string;
  questionHn: string;
  answerEn: string;
  answerHi: string;
  answerHn: string;
}

const FAQ_DATA: FaqItem[] = [
  // -------------------------------------------------------------
  // DOCUMENT GUIDELINES & SAFETY QUESTIONS (NEW FROM GOOGLE DOC!)
  // -------------------------------------------------------------
  {
    id: 101,
    category: "guidelines",
    questionEn: "What is Desktop Mode and why is it strictly required for ratings?",
    questionHi: "Desktop Mode क्या है और रेटिंग के लिए यह क्यों अनिवार्य है?",
    questionHn: "Desktop Mode kya hai aur ratings ke liye kyu mandatory hai?",
    answerEn:
      "Rating deals must be done strictly in Desktop Mode on a computer or mobile browser (by checking 'Desktop Site'). Rating via the Amazon mobile app is strictly REJECTED. Desktop mode displays your full buyer profile name, which prevents fraud and confirms your order verification.",
    answerHi:
      "रेटिंग सिर्फ Desktop Mode में ही करनी होती है (मोबाइल ब्राउज़र में 'Desktop Site' ऑन करके)। Amazon App से दी गई रेटिंग स्वीकार नहीं की जाती है। Desktop Mode में खरीदार का पूरा नाम और डिटेल्स दिखते हैं, जिससे फ्रॉड से बचाव होता है।",
    answerHn:
      "Rating strictly browser Desktop Mode mein karni hoti hai. Amazon mobile app rating reject ho jati hai. Desktop mode buyer ka full name show karta hai jo fraud prevention aur order approval ke liye mandatory hai.",
  },
  {
    id: 102,
    category: "guidelines",
    questionEn: "What should I do if my Amazon account gets blocked from giving reviews?",
    questionHi: "अगर मेरा Amazon अकाउंट रिव्यू देने से ब्लॉक हो जाए तो क्या करें?",
    questionHn: "Amazon account review ke liye block ho jaye toh kya solution hai?",
    answerEn:
      "Don't worry! In 99% of cases, you can submit an unverified review from another Amazon account (family/friend) on the same product or item of equivalent value. If unverified reviews are not accepted by the seller, inform Khushi-DirectDeal (Contact DirectDeal) and you will be guided to return the product safely.",
    answerHi:
      "घबराएँ नहीं! 99% मामलों में आप किसी दूसरे Amazon अकाउंट (फैमिली/दोस्त) से उसी प्रोडक्ट या बराबर कीमत वाले आइटम पर Unverified Review दे सकते हैं। यदि सेलर इसे स्वीकार नहीं करता, तो Admin को सूचित करके प्रोडक्ट रिटर्न कर सकते हैं।",
    answerHn:
      "Common solution 99% cases mein: Family ya secondary Amazon account se usi product par unverified review post karein. Agar seller allow na kare toh Admin se baat karke item safely return kar dein.",
  },
  {
    id: 103,
    category: "guidelines",
    questionEn: "Can I return or replace a faulty product without Admin approval?",
    questionHi: "क्या मैं खराब प्रोडक्ट को Admin की अनुमति के बिना रिटर्न या रिप्लेस कर सकता हूँ?",
    questionHn: "Kya bina Admin approval ke product return ya replace kar sakte hain?",
    answerEn:
      "STRICTLY NO. Returning or replacing any item without prior Admin approval is completely prohibited, as it incurs extra shipping and penalty costs for sellers. Replacement is only allowed for damaged, defective, or incorrect size/item received after submitting order screenshots and photos to Admin.",
    answerHi:
      "बिल्कुल नहीं! Admin की अनुमति के बिना रिटर्न या रिप्लेस करना सख्त मना है क्योंकि इससे सेलर को भारी नुकसान होता है। रिप्लेसमेंट केवल डैमेज, डिफेक्टिव या गलत सामान मिलने पर Admin को फोटो और स्क्रीनशॉट भेजकर अप्रूवल लेने के बाद ही संभव है।",
    answerHn:
      "Admin approval ke bina return ya replace karna strictly prohibited hai. Sirf damaged, defective ya wrong size aane par photos bhej kar approval milne par hi replacement allow hota hai.",
  },
  {
    id: 104,
    category: "guidelines",
    questionEn: "Why MUST I use the original Order ID when a product is replaced?",
    questionHi: "प्रोडक्ट रिप्लेस होने पर Refund Form में पुराना Order ID ही क्यों भरना चाहिए?",
    questionHn: "Replaced product hone par Refund Form mein purana Order ID kyu bharna zaroori hai?",
    answerEn:
      "Our system matches your Refund Form against your initial Order Form. If you enter the replacement product's new Order ID, the system cannot match it with the merchant's approved slot, and your refund will NOT be processed. Always use the ORIGINAL Order ID.",
    answerHi:
      "हमारा सिस्टम आपके रिफंड फॉर्म का मिलान आपके मूल आर्डर फॉर्म से करता है। यदि आप रिप्लेसमेंट के बाद नया Order ID भरेंगे, तो सिस्टम इसे ट्रैक नहीं कर पाएगा और आपका रिफंड रुक जाएगा। इसलिए हमेशा पुराना (Original) Order ID ही भरें।",
    answerHn:
      "System aapka refund initial order form se match karta hai. Agar new replacement Order ID daalenge toh refund match nahi hoga aur hold ho jayega. Isliye purana original Order ID hi bharein.",
  },
  {
    id: 105,
    category: "guidelines",
    questionEn: "What are Only Order Deals?",
    questionHi: "Only Order Deals क्या होते हैं?",
    questionHn: "Only Order Deals kya hote hain?",
    answerEn:
      "In Only Order deals, you simply buy the product using the provided link. There is NO review and NO rating required! After delivery, fill the refund form writing 'Only Order Deal' in the review link field and upload your delivery screenshot. Note: These deals are very rare.",
    answerHi:
      "Only Order डील्स में आपको केवल प्रोडक्ट ऑर्डर करना होता है। कोई रिव्यू या रेटिंग नहीं देनी होती! सिर्फ Refund Form में Review Link की जगह 'Only Order Deal' लिखें और Delivered स्क्रीनशॉट अपलोड करें। ये डील्स बहुत कम आती हैं।",
    answerHn:
      "Aapko bas order karna hota hai, koi review ya rating nahi deni hoti! Refund form mein review link ki jagah 'Only Order Deal' likhein aur delivered screenshot lagayein. Ye rare deals hoti hain.",
  },
  {
    id: 106,
    category: "guidelines",
    questionEn: "What are Exchange Deals and which product should I review?",
    questionHi: "एक्सचेंज डील्स क्या होती हैं और मुझे किस प्रोडक्ट का रिव्यू लिखना है?",
    questionHn: "Exchange Deals kya hoti hain aur review kis item ka likhna hota hai?",
    answerEn:
      "In an Exchange deal, you order product A (e.g. Air Pump) but receive product B (e.g. Dosa Tawa). You will be informed in advance. After delivery, you must write your 5-star review for the ORDERED item (Air Pump), even though you received a different physical item.",
    answerHi:
      "एक्सचेंज डील में आप एक प्रोडक्ट ऑर्डर करते हैं (उदा: Air Pump) लेकिन डिलीवरी में दूसरा प्रोडक्ट (उदा: Dosa Tawa) मिलता है। आपको पहले ही सूचित किया जाता है। रिव्यू हमेशा ऑर्डर किए गए प्रोडक्ट (Air Pump) के लिए ही लिखना होता है।",
    answerHn:
      "Aap ek item order karte hain lekin deliver doosra hota hai (Jaise: Order kiya Air Pump, mila Dosa Tawa). Review aapko ORDERED product (Air Pump) ke liye hi likhna hota hai.",
  },
  {
    id: 107,
    category: "guidelines",
    questionEn: "What is the difference between Full Refund and Partial (LESS) Refund?",
    questionHi: "फुल रिफंड और पार्टियल LESS रिफंड में क्या अंतर है?",
    questionHn: "Full refund aur LESS refund mein kya difference hai?",
    answerEn:
      "In Full Refund deals, you receive 100% of the purchase price back. In Partial (LESS) deals, a small nominal amount is deducted. For example: Product price ₹100, LESS ₹20 → Refund received is ₹80, meaning the product costs you only ₹20 net!",
    answerHi:
      "फुल रिफंड में आपको 100% राशि वापस मिलती है। पार्टियल LESS रिफंड में थोड़ी राशि काटी जाती है। उदाहरण: प्रोडक्ट की कीमत ₹100, LESS ₹20 → रिफंड मिलेगा ₹80, यानी प्रोडक्ट आपको सिर्फ ₹20 में पड़ा!",
    answerHn:
      "Full refund mein 100% payment wapas milta hai. LESS deal mein thoda amount cut hota hai. Jaise ₹100 product, ₹20 LESS = ₹80 refund, product cost sirf ₹20 hui!",
  },
  {
    id: 108,
    category: "guidelines",
    questionEn: "Why is it dangerous to delete the Order/Refund Form email response?",
    questionHi: "Order या Refund Form का ईमेल रिस्पॉन्स डिलीट करना खतरनाक क्यों है?",
    questionHn: "Form ka confirmation email delete kyu nahi karna chahiye?",
    answerEn:
      "Never delete your form email responses until you have received payment! The email copy contains your submission timestamp and entry IDs. If you delete it and your refund is placed on hold, we will not be responsible as proof cannot be verified.",
    answerHi:
      "भुगतान प्राप्त होने तक कभी भी ईमेल रिस्पॉन्स डिलीट न करें! अगर रिस्पॉन्स कॉपी डिलीट हो गई, तो होल्ड में पड़े रिफंड की पुष्टि नहीं की जा सकेगी और इसकी जिम्मेदारी हमारी नहीं होगी।",
    answerHn:
      "Payment aane tak email response delete na karein. Agar verification mein koi hold lagta hai toh email copy hi official proof hoti hai.",
  },
  {
    id: 109,
    category: "guidelines",
    questionEn: "What are the account review limits to keep my profile safe?",
    questionHi: "अकाउंट सेफ रखने के लिए रिव्यू की क्या सीमाएँ हैं?",
    questionHn: "Account safe rakhne ke liye monthly aur daily review limit kya hai?",
    answerEn:
      "Follow these 3 strict rules: 1) Maximum 1 review per day per mobile phone. 2) Maximum 5 to 8 reviews per month per account. 3) Post occasional reviews on your personal everyday purchases to keep your reviewing history natural and organic.",
    answerHi:
      "इन 3 नियमों का पालन करें: 1) एक फोन से दिन में केवल 1 रिव्यू। 2) एक अकाउंट से महीने में अधिकतम 5–8 रिव्यू। 3) अकाउंट को स्वाभाविक बनाए रखने के लिए कभी-कभी पर्सनल ऑर्डर्स पर भी रिव्यू दें।",
    answerHn:
      "1) 1 phone se 1 din mein 1 review. 2) 1 account se month mein maximum 5-8 reviews. 3) Apne normal shopping orders par bhi natural reviews post karte rahein.",
  },
  {
    id: 110,
    category: "guidelines",
    questionEn: "How do refunds work for Meesho, Myntra, Nykaa, Blinkit, and Ajio?",
    questionHi: "Meesho, Myntra, Nykaa, Blinkit और Ajio के लिए रिफंड प्रोसेस क्या है?",
    questionHn: "Meesho, Myntra, Nykaa, Blinkit ke liye review aur refund kaise submit karein?",
    answerEn:
      "In the Refund Form review link field, write the platform name (e.g., 'Meesho Deal'). Upload a clear screenshot of your review from the product page, and crop or highlight the image so only your review is visible.",
    answerHi:
      "Refund Form में Review Link फील्ड में प्लेटफॉर्म का नाम लिखें (जैसे 'Meesho Deal')। प्रोडक्ट पेज से अपने रिव्यू का स्पष्ट स्क्रीनशॉट अपलोड करें और इमेज को क्रॉप करें ताकि सिर्फ आपका रिव्यू दिखे।",
    answerHn:
      "Review link field mein platform ka name likhein (Jaise 'Meesho Deal'). Product page se review ka screenshot crop karke upload karein taaki sirf aapka review clearly show ho.",
  },

  // -------------------------------------------------------------
  // CUSTOMER GENERAL QUESTIONS (1-10)
  // -------------------------------------------------------------
  {
    id: 1,
    category: "customer",
    questionEn: "What is DirectDeal?",
    questionHi: "डायरेक्टडील क्या है?",
    questionHn: "DirectDeal kya hai?",
    answerEn:
      "DirectDeal is an independent product-deal community. We discover and share selected product deals and promotional offers across major shopping platforms (like Amazon, Flipkart, Meesho). We clearly explain the offer price, conditions, and verification steps so you can shop with clarity.",
    answerHi:
      "डायरेक्टडील एक स्वतंत्र प्रोडक्ट-डील कम्युनिटी है। हम अमेज़न, फ्लिपकार्ट, मीशो जैसे प्रमुख शॉपिंग प्लेटफॉर्म्स से चुनिंदा ऑफर्स खोजकर शेयर करते हैं। हम ऑफर की शर्तें और नियम पहले ही समझा देते हैं ताकि आप बिना किसी संकोच के खरीदारी कर सकें।",
    answerHn:
      "DirectDeal ek independent deal discovery community hai. Hum Amazon, Flipkart, Meesho jaise platforms se selected offers dhoondh kar share karte hain. Conditions aur steps pehle hi clear bata diye jaate hain taaki aap clarity ke sath shopping kar sakein.",
  },
  {
    id: 2,
    category: "customer",
    questionEn: "How do I receive product offers?",
    questionHi: "मुझे प्रोडक्ट ऑफर्स कैसे मिलेंगे?",
    questionHn: "Mujhe product offers kaise milenge?",
    answerEn:
      "Product deals and purchase links are shared directly through our official WhatsApp channels and verified partner groups. We do not have a public catalog on this website to ensure slots are accurate in real-time.",
    answerHi:
      "प्रोडक्ट डील्स और उनके लिंक्स सीधे हमारे आधिकारिक व्हाट्सएप ग्रुप्स और सत्यापित पार्टनर्स द्वारा शेयर किए जाते हैं। स्लॉट की सही जानकारी के लिए वेबसाइट पर कोई सार्वजनिक कैटलॉग नहीं रखा जाता।",
    answerHn:
      "Product deals aur shopping links hamare official WhatsApp channels aur verified partner groups par share hote hain. Live slots accurate rakhne ke liye website par catalog nahi rakha gaya hai.",
  },
  {
    id: 3,
    category: "customer",
    questionEn: "Does every product have the same refund conditions?",
    questionHi: "क्या सभी प्रोडक्ट्स के लिए एक जैसी रिफंड शर्तें होती हैं?",
    questionHn: "Kya sabhi products ke liye same refund conditions hoti hain?",
    answerEn:
      "No. Every product offer is governed by its own campaign conditions, margin structure, and timeline. Always read the specific terms accompanying that product offer before placing your order.",
    answerHi:
      "नहीं। प्रत्येक प्रोडक्ट ऑफर की अपनी अलग शर्तें, मार्जिन और समय-सीमा होती है। ऑर्डर करने से पहले हमेशा उस विशेष ऑफर के साथ दिए गए निर्देशों को ध्यान से पढ़ें।",
    answerHn:
      "Nahi. Har product deal ki apni alag terms, margin aur verification rules hote hain. Order karne se pehle us particular offer ke sath di gayi instructions zaroor padhein.",
  },
  {
    id: 4,
    category: "customer",
    questionEn: "How do I place an order?",
    questionHi: "मैं ऑर्डर कैसे करूँ?",
    questionHn: "Main order kaise place karun?",
    answerEn:
      "You place the order yourself directly on the specified shopping platform (e.g., Amazon, Flipkart) using the link or instructions provided by DirectDeal. You pay the platform directly; DirectDeal never collects product payments.",
    answerHi:
      "आप डायरेक्टडील द्वारा दिए गए लिंक का उपयोग करके सीधे संबंधित शॉपिंग प्लेटफॉर्म (जैसे अमेज़न, फ्लिपकार्ट) पर अपना ऑर्डर स्वयं करते हैं। पेमेंट भी सीधे प्लेटफॉर्म पर ही होता है।",
    answerHn:
      "Aapko shopping link par click karke direct Amazon ya Flipkart par khud order place karna hota hai. Payment bhi platform par hi hota hai; DirectDeal koi direct payment nahi leta.",
  },
  {
    id: 5,
    category: "customer",
    questionEn: "When will I receive an applicable refund?",
    questionHi: "मुझे रिफंड कब प्राप्त होगा?",
    questionHn: "Mujhe applicable refund kab milega?",
    answerEn:
      "If the deal includes an eligible refund or cashback benefit, it is processed only after your order is successfully verified, delivered, and past the return/cancellation inspection window. The exact schedule is specified in the offer brief.",
    answerHi:
      "यदि ऑफर में रिफंड शामिल है, तो यह ऑर्डर की सफल डिलीवरी, सत्यापन और वापसी अवधि पूरी होने के बाद ही प्रोसेस किया जाता है। इसकी समयावधि ऑफर के विवरण में लिखी होती है।",
    answerHn:
      "Agar deal mein refund benefit hai, toh order deliver hone, verification complete hone aur return window cross hone ke baad process hota hai. Exact timeline offer post mein likha rehta hai.",
  },

  // -------------------------------------------------------------
  // PARTNER QUESTIONS (11-20)
  // -------------------------------------------------------------
  {
    id: 11,
    category: "partner",
    questionEn: "Who can become a DirectDeal partner?",
    questionHi: "डायरेक्टडील पार्टनर कौन बन सकता है?",
    questionHn: "DirectDeal partner kaun ban sakta hai?",
    answerEn:
      "Anyone who has active shopping contacts, manages a WhatsApp/Telegram community, or has an audience interested in online shopping deals can apply.",
    answerHi:
      "कोई भी व्यक्ति जिसके पास सक्रिय ग्राहक संपर्क हैं, जो व्हाट्सएप या टेलीग्राम कम्युनिटी चलाता है, या जिसके पास ऑनलाइन खरीदारों का नेटवर्क है, वह आवेदन कर सकता है।",
    answerHn:
      "Koi bhi person jiske paas WhatsApp/Telegram group hai, ya shopping karne wale doston aur customers ka active network hai, wo partner ban sakta hai.",
  },
  {
    id: 12,
    category: "partner",
    questionEn: "What is a Self-Managed Partner?",
    questionHi: "सेल्फ-मैनेज्ड पार्टनर क्या है?",
    questionHn: "Self-Managed Partner kya hota hai?",
    answerEn:
      "A Self-Managed Partner directly communicates with their customers, shares approved deals, decides their margin within approved limits, and submits verified customer orders to DirectDeal.",
    answerHi:
      "सेल्फ-मैनेज्ड पार्टनर स्वयं अपने ग्राहकों से बातचीत करता है, डील्स शेयर करता है, अपना कमीशन स्वयं तय करता है और ऑर्डर्स का विवरण डायरेक्टडील को भेजता है।",
    answerHn:
      "Self-Managed Partner khud apne customers ko manage karta hai, deals share karta hai, approved margin ke andar apna earning decide karta hai aur order details collect karta hai.",
  },
  {
    id: 13,
    category: "partner",
    questionEn: "What is a Network Partner?",
    questionHi: "नेटवर्क पार्टनर क्या है?",
    questionHn: "Network Partner kya hota hai?",
    answerEn:
      "A Network Partner creates or manages an audience group, while DirectDeal handles all the operational work — customer queries, deal posting, order verification, and refund support. You earn an agreed commission per eligible order.",
    answerHi:
      "नेटवर्क पार्टनर अपना ग्रुप बनाता है, जबकि डायरेक्टडील टीम डील्स शेयर करने, ग्राहकों के सवाल हल करने और रिफंड संभालने का सारा काम करती है। आपको प्रति ऑर्डर तय कमीशन मिलता है।",
    answerHn:
      "Network Partner bas apna group connect ya grow karta hai. DirectDeal team customer support, deal posts, order verification aur refunds handle karti hai. Aapko agreed commission milta hai.",
  },
];

export function FaqSection({ defaultCategory = "all" }: { defaultCategory?: "all" | "guidelines" | "customer" | "partner" }) {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"all" | "guidelines" | "customer" | "partner">(defaultCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [openIds, setOpenIds] = useState<number[]>([101, 102, 1]);

  const toggleFaq = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesTab = activeTab === "all" || item.category === activeTab;
      const q = language === "hi" ? item.questionHi : language === "hn" ? item.questionHn : item.questionEn;
      const a = language === "hi" ? item.answerHi : language === "hn" ? item.answerHn : item.answerEn;
      const matchesSearch =
        q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery, language]);

  const whatsappGeneralUrl = getWhatsAppUrl(siteConfig.whatsappMessages.generalQuestion);

  return (
    <section className="py-24 bg-[#F4F1EB] relative border-b border-[#E2DCD2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <MotionFadeIn className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A3C34]/10 text-[#1A3C34] text-xs font-bold uppercase tracking-wider mb-3 border border-[#1A3C34]/20 shadow-2xs">
            <HelpCircle className="w-3.5 h-3.5 text-[#C69A2E]" />
            {language === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Frequently Asked Questions"}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
            {language === "hi" ? (
              <>
                आपके हर सवाल का <span className="text-gold-gradient font-serif italic">स्पष्ट उत्तर</span>
              </>
            ) : (
              <>
                Got Questions? We Have <span className="text-gold-gradient font-serif italic">Clear Answers</span>
              </>
            )}
          </h2>
          <p className="text-[#6B726C] text-base sm:text-lg leading-relaxed">
            {language === "hi"
              ? "Desktop Mode, रिफंड डेडलाइन, अकाउंट सेफ्टी और पार्टनर प्रोग्राम से जुड़े सभी मुख्य प्रश्न।"
              : "Explore guidelines, Desktop Mode requirements, account safety tips, and partner queries."}
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search className="w-5 h-5 text-[#777F78] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === "hi" ? "सवालों में खोजें (जैसे Desktop Mode, रिफंड, ब्लॉक)..." : "Search questions (e.g., Desktop Mode, Less refund, Blocked)..."}
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white border border-[#E2DCD2] text-sm text-[#242824] placeholder-[#777F78] focus:outline-hidden focus:ring-2 focus:ring-[#1A3C34] shadow-xs"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === "all"
                  ? "bg-[#1A3C34] text-white shadow-xs"
                  : "bg-white text-[#6B726C] hover:text-[#1A3C34] border border-[#E2DCD2]"
              }`}
            >
              {language === "hi" ? "सभी सवाल" : "All FAQs"}
            </button>
            <button
              onClick={() => setActiveTab("guidelines")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === "guidelines"
                  ? "bg-[#C69A2E] text-white shadow-xs"
                  : "bg-white text-[#6B726C] hover:text-[#1A3C34] border border-[#E2DCD2]"
              }`}
            >
              ⭐ {language === "hi" ? "गाइडलाइन्स & सुरक्षा (Doc)" : "Guidelines & Safety (Doc)"}
            </button>
            <button
              onClick={() => setActiveTab("customer")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === "customer"
                  ? "bg-[#8FA27A] text-white shadow-xs"
                  : "bg-white text-[#6B726C] hover:text-[#1A3C34] border border-[#E2DCD2]"
              }`}
            >
              🛒 {language === "hi" ? "कस्टमर प्रोसेस" : "Customer Process"}
            </button>
            <button
              onClick={() => setActiveTab("partner")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === "partner"
                  ? "bg-[#C9795A] text-white shadow-xs"
                  : "bg-white text-[#6B726C] hover:text-[#1A3C34] border border-[#E2DCD2]"
              }`}
            >
              💼 {language === "hi" ? "पार्टनर प्रोग्राम" : "Partner Program"}
            </button>
          </div>
        </MotionFadeIn>

        {/* FAQs Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-[#E2DCD2]">
              <p className="text-sm text-[#777F78]">No matching questions found.</p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openIds.includes(faq.id);
              const q = language === "hi" ? faq.questionHi : language === "hn" ? faq.questionHn : faq.questionEn;
              const a = language === "hi" ? faq.answerHi : language === "hn" ? faq.answerHn : faq.answerEn;

              return (
                <div
                  key={faq.id}
                  className="rounded-3xl border border-[#E2DCD2] bg-white overflow-hidden shadow-card transition-all"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-[#F4F1EB]/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#C69A2E] shrink-0" />
                      <span className="font-serif font-black text-base sm:text-lg text-[#1A3C34]">
                        {q}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#777F78] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#1A3C34]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-[#242824]/85 leading-relaxed border-t border-[#E2DCD2]/60 bg-[#FAF9F6]">
                      <p className="font-medium">{a}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* WhatsApp Help CTA */}
        <div className="mt-12 text-center p-8 rounded-4xl bg-white border border-[#E2DCD2] shadow-card">
          <p className="text-sm text-[#6B726C] mb-4">
            {language === "hi"
              ? "क्या आपका कोई अन्य सवाल है? सीधे Khushi-DirectDeal से संपर्क करें।"
              : "Still have a question? Contact DirectDeal (Khushi-DirectDeal) directly."}
          </p>
          <a
            href={whatsappGeneralUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A3C34] hover:bg-[#122B25] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
