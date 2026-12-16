"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  Compass,
  MessageCircle,
  ShoppingCart,
  Send,
  Monitor,
  Star,
  FileCheck2,
  Gift,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  ShieldAlert,
  Coins,
  FileText,
  Mail,
  RotateCcw,
  Layers,
  ArrowRightLeft,
  ExternalLink,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function StackingCardsDeck() {
  const { language } = useLanguage();
  const whatsappOrderUrl = getWhatsAppUrl(siteConfig.whatsappMessages.orderLinkRequest);
  const whatsappBlockedUrl = getWhatsAppUrl(siteConfig.whatsappMessages.accountBlockedHelp);

  const cards = [
    {
      id: "step-1",
      stepNumber: "01",
      stepBadge: language === "hi" ? "स्टेप ०१ · शुरुआत" : "Step 01 · Community Start",
      titleEn: "Check Group Deals & DM Admin for Order Link",
      titleHi: "ग्रुप में डील्स देखें और Admin को DM करके लिंक लें",
      titleHn: "Group Mein Deals Check Karein & Admin Ko DM Karein",
      themeBg: "bg-white",
      themeBorder: "border-[#1A3C34]",
      accentText: "text-[#1A3C34]",
      badgeBg: "bg-[#1A3C34] text-white",
      icon: Compass,
      descEn:
        "Every day, verified product promotions for Amazon, Flipkart, Nykaa, Myntra, Meesho & Blinkit are shared in the group. If you like a product, send the name or screenshot directly to Khushi-DirectDeal on WhatsApp to get the approved order link.",
      descHi:
        "प्रतिदिन अमेज़न, फ्लिपकार्ट, नायका, मीशो आदि की चुनिंदा डील्स ग्रुप में पोस्ट की जाती हैं। जो प्रोडक्ट पसंद आए, उसका नाम या स्क्रीनशॉट लेकर Khushi-DirectDeal (Contact DirectDeal) को WhatsApp पर भेजें और सही ऑर्डर लिंक प्राप्त करें।",
      descHn:
        "Daily group mein aane wale verified product deals dekhein. Product pasand aane par Khushi-DirectDeal ko screenshot DM karein taaki official order link mil sake.",
      keyRules: [
        language === "hi" ? "दिए गए आधिकारिक लिंक से ही ऑर्डर मान्य होगा" : "Only orders placed via the provided link are valid",
        language === "hi" ? "ऑर्डर करने से पहले सेलर नाम और स्लॉट चेक करें" : "Verify seller name and slot availability before ordering",
        language === "hi" ? "DirectDeal से संपर्क करें" : "Contact DirectDeal",
      ],
      interactiveType: "admin-dm",
    },
    {
      id: "step-2",
      stepNumber: "02",
      stepBadge: language === "hi" ? "स्टेप ०२ · प्लेटफ़ॉर्म सुरक्षा" : "Step 02 · 100% Platform Safety",
      titleEn: "Read Instructions Carefully & Order on Marketplace",
      titleHi: "निर्देश ध्यान से पढ़ें और सीधे शॉपिंग प्लेटफॉर्म पर ऑर्डर करें",
      titleHn: "Instructions Dhyan Se Padhein & Marketplace Par Order Karein",
      themeBg: "bg-[#FDFBF7]",
      themeBorder: "border-[#8FA27A]",
      accentText: "text-[#5B6F49]",
      badgeBg: "bg-[#EDF2E8] text-[#1A3C34] border border-[#8FA27A]/40",
      icon: ShoppingCart,
      descEn:
        "Place your order directly on Amazon or Flipkart using your own marketplace account and pay the platform directly. DirectDeal NEVER collects product payments from you. Check the size chart and product details carefully — unnecessary returns cause extra seller costs.",
      descHi:
        "दिए गए लिंक से सीधे शॉपिंग प्लेटफॉर्म पर जाकर अपने अकाउंट से ऑर्डर करें। भुगतान भी सीधे अमेज़न/फ्लिपकार्ट को करें — डायरेक्टडील कभी कोई पेमेंट नहीं लेता। साइज चार्ट और विवरण ध्यान से जांचें; अनावश्यक रिटर्न सेलर को नुकसान पहुंचाते हैं।",
      descHn:
        "Diye gaye link se direct Amazon/Flipkart par khud order place karein. Payment platform par hi hoti hai; DirectDeal direct paisa nahi leta. Size chart aur details zaroor check karein.",
      keyRules: [
        language === "hi" ? "सीधे अमेज़न/फ्लिपकार्ट पर सुरक्षित पेमेंट करें" : "Pay securely directly on the e-commerce platform",
        language === "hi" ? "ऑर्डर प्लेस करने से पहले साइज व कलर चेक करें" : "Check size chart carefully to avoid unnecessary returns",
        language === "hi" ? "8+ मुख्य प्लेटफ़ॉर्म समर्थित हैं" : "Supported: Amazon, Flipkart, Myntra, Nykaa, Meesho, Blinkit",
      ],
      interactiveType: "platforms",
    },
    {
      id: "step-3",
      stepNumber: "03",
      stepBadge: language === "hi" ? "स्टेप ०३ · अनिवार्य फॉर्म" : "Step 03 · Mandatory Order Form",
      titleEn: "Fill Order Form Immediately After Checkout",
      titleHi: "ऑर्डर करने के तुरंत बाद आधिकारिक Order Form भरें",
      titleHn: "Checkout Ke Turant Baad Order Form Bharein",
      themeBg: "bg-white",
      themeBorder: "border-[#C69A2E]",
      accentText: "text-[#9E7B24]",
      badgeBg: "bg-[#FAF4E6] text-[#9E7B24] border border-[#C69A2E]/40",
      icon: Send,
      descEn:
        "Right after checkout, fill the official DirectDeal Order Form shared for that campaign. Enter your accurate Order ID and upload the order placed screenshot. Never delete your confirmation email response — it is your proof of entry!",
      descHi:
        "ऑर्डर होते ही तुरंत उस डील के लिए साझा किया गया आधिकारिक Order Form भरें। अपनी सही Order ID दर्ज करें और ऑर्डर स्क्रीनशॉट सबमिट करें। कन्फर्मेशन ईमेल रिस्पॉन्स कभी डिलीट न करें — यह आपकी एंट्री का पक्का सबूत है!",
      descHn:
        "Order complete hote hi turant official Order Form fill karein. Correct Order ID aur screenshot submit karein. Confirmation email copy payment milne tak save rakhein.",
      keyRules: [
        language === "hi" ? "ऑर्डर के 15-30 मिनट में फॉर्म भरना अनिवार्य है" : "Fill form immediately (15-30 mins) to secure slot",
        language === "hi" ? "सही 17-अंकों वाली Amazon Order ID दर्ज करें" : "Ensure 100% accurate marketplace Order ID",
        language === "hi" ? "ईमेल रिस्पॉन्स कॉपी पेमेंट मिलने तक सुरक्षित रखें" : "Keep email submission copy until refund is credited",
      ],
      interactiveType: "form-warning",
    },
    {
      id: "step-4",
      stepNumber: "04",
      stepBadge: language === "hi" ? "स्टेप ०४ · सबसे जरूरी नियम" : "Step 04 · Critical Golden Rule",
      titleEn: "Review (70+ Words) vs Desktop Mode Rating",
      titleHi: "रिव्यू (70+ शब्द) बनाम Desktop Mode रेटिंग में अंतर",
      titleHn: "Review (70+ Words) vs Desktop Mode Rating Rules",
      themeBg: "bg-[#FCFAF6]",
      themeBorder: "border-[#1A3C34]",
      accentText: "text-[#1A3C34]",
      badgeBg: "bg-[#1A3C34] text-white",
      icon: Star,
      descEn:
        "After delivery (within 3–5 days), submit feedback. REVIEW DEALS: Write 1–2 lines minimum (70+ words) with 5 stars and wait for email. RATING DEALS: Only give 5 stars in Desktop Mode (mobile app is strictly REJECTED!). Desktop mode displays buyer name to prevent fraud.",
      descHi:
        "डिलीवरी के ३–५ दिन बाद फीडबैक दें। रिव्यू डील: कम से कम १–२ लाइन (70+ शब्द) लिखें और 5 स्टार दें। रेटिंग डील: केवल 5 स्टार दें वो भी सिर्फ Desktop Mode में (Amazon मोबाइल ऐप सख्त अमान्य है!)। Desktop Mode में पूरा नाम दिखता है जिससे फ्रॉड रुकता है।",
      descHn:
        "Delivery ke 3-5 din baad feedback dein. Review Deal: 70+ words likhein aur 5 stars dein. Rating Deal: Strictly Desktop Mode mein karein (Amazon app rating reject hoti hai). Desktop mode mein buyer name show hota hai.",
      keyRules: [
        language === "hi" ? "रिव्यू डील: 70+ शब्द + 5 स्टार + अप्रूवल ईमेल" : "Review Deals: 70+ words minimum + 5 stars + live email",
        language === "hi" ? "रेटिंग डील: सिर्फ Desktop Mode (Amazon ऐप अमान्य)" : "Rating Deals: Strictly Desktop Mode (Mobile app rejected)",
        language === "hi" ? "डिलीवरी के 2–4 दिन के अंदर सबमिट करें" : "Submit feedback within 2–4 days after delivery",
      ],
      interactiveType: "rating-vs-review",
    },
    {
      id: "step-5",
      stepNumber: "05",
      stepBadge: language === "hi" ? "स्टेप ०५ · विशेष अभियान" : "Step 05 · Campaign Formats",
      titleEn: "Only Order Deals & Exchange Deals Explained",
      titleHi: "Only Order डील्स और एक्सचेंज डील्स समझें",
      titleHn: "Only Order Deals & Exchange Deals Explained",
      themeBg: "bg-white",
      themeBorder: "border-[#C9795A]",
      accentText: "text-[#A65F43]",
      badgeBg: "bg-[#FDF1EC] text-[#A65F43] border border-[#C9795A]/40",
      icon: Layers,
      descEn:
        "ONLY ORDER DEALS (Rare): Order only! No review and no rating. In refund form review link field, write 'Only Order Deal' and upload delivered screenshot. EXCHANGE DEALS: Order Air Pump, receive Dosa Tawa. You are pre-informed. Write review for the ORDERED item (Air Pump).",
      descHi:
        "Only Order डील्स (दुर्लभ): केवल ऑर्डर करना है! कोई रिव्यू या रेटिंग नहीं। Refund Form में Review Link की जगह 'Only Order Deal' लिखें। एक्सचेंज डील्स: ऑर्डर किया Air Pump, मिला Dosa Tawa। आपको पहले से पता होगा। रिव्यू हमेशा ऑर्डर किए गए प्रोडक्ट (Air Pump) का ही लिखें।",
      descHn:
        "Only Order Deals (Rare): Bas order place karein, no review no rating. Refund form mein review link 'Only Order Deal' likhein. Exchange Deals: Order Air Pump, mila Dosa Tawa. Review ORDERED product (Air Pump) ka hi likhna hai.",
      keyRules: [
        language === "hi" ? "Only Order: Review link में 'Only Order Deal' लिखें" : "Only Order Deals: Write 'Only Order Deal' in review link",
        language === "hi" ? "एक्सचेंज डील: रिव्यू ऑर्डर किए गए प्रोडक्ट के लिए लिखें" : "Exchange Deals: Write review for ORDERED product",
        language === "hi" ? "एक्सचेंज डील्स के बारे में पहले से बता दिया जाता है" : "Advance notice given before you participate in exchange deals",
      ],
      interactiveType: "exchange-demo",
    },
    {
      id: "step-6",
      stepNumber: "06",
      stepBadge: language === "hi" ? "स्टेप ०६ · अकाउंट सुरक्षा" : "Step 06 · Account Safety Matrix",
      titleEn: "Safety Limits, Original Order ID & 99% Blocked Fix",
      titleHi: "अकाउंट सुरक्षा सीमाएं, पुराना Order ID और 99% ब्लॉक समाधान",
      titleHn: "Safety Limits, Original Order ID & 99% Blocked Account Fix",
      themeBg: "bg-[#FCFAF6]",
      themeBorder: "border-[#B8860B]",
      accentText: "text-[#9E7B24]",
      badgeBg: "bg-[#FAF4E6] text-[#9E7B24] border border-[#C69A2E]/40",
      icon: ShieldAlert,
      descEn:
        "Follow account limits: Max 1 review/day/phone and 5–8 reviews/month. REPLACED PRODUCTS: In refund form, always use the ORIGINAL Order ID (new ID invalidates refund). ACCOUNT BLOCKED? 99% fix: Post an unverified review from a secondary Amazon account or return after informing Admin.",
      descHi:
        "अकाउंट सुरक्षा: दिन में अधिकतम 1 रिव्यू/फोन और महीने में 5–8 रिव्यू दें। रिप्लेसमेंट नियम: Refund Form में हमेशा पुराना (Original) Order ID ही भरें (नया ID डालने पर रिफंड रुक जाता है)। अकाउंट ब्लॉक होने पर 99% समाधान: दूसरे Amazon अकाउंट से Unverified Review दें।",
      descHn:
        "Limits: 1 review/day/phone, 5-8 reviews/month. Replaced product: Refund form mein hamesha ORIGINAL Order ID hi bharein. Account blocked? 99% solution: Secondary Amazon account se unverified review submit karein.",
      keyRules: [
        language === "hi" ? "1 रिव्यू/दिन/फोन और 5-8 रिव्यू/महीना सीमा रखें" : "1 review/day/phone & 5-8 reviews/month account limit",
        language === "hi" ? "रिप्लेसमेंट के बाद Refund Form में पुराना Order ID भरें" : "Always use ORIGINAL Order ID in refund form if replaced",
        language === "hi" ? "ब्लॉक होने पर दूसरे अकाउंट से Unverified Review दें" : "99% blocked fix: Unverified review from secondary account",
      ],
      interactiveType: "blocked-fix",
    },
    {
      id: "step-7",
      stepNumber: "07",
      stepBadge: language === "hi" ? "स्टेप ०७ · रिफंड प्राप्ति" : "Step 07 · Verified Payout",
      titleEn: "Submit Refund Form (25-30 Days Limit) & UPI Payout",
      titleHi: "Refund Form भरें (25-30 दिन की डेडलाइन) और UPI रिफंड पाएं",
      titleHn: "Refund Form Bharein (25-30 Days Limit) & UPI Payout",
      themeBg: "bg-white",
      themeBorder: "border-emerald-600",
      accentText: "text-emerald-800",
      badgeBg: "bg-emerald-50 text-emerald-800 border border-emerald-300",
      icon: Gift,
      descEn:
        "Once review is live, fill the Refund Form before it closes automatically in 25–30 days. Attach Return Window Closed screenshot + UPI ID. Khushi-DirectDeal tags you in WhatsApp DM; share details within 7 days for direct UPI / Bank transfer (Full 100% or LESS refund).",
      descHi:
        "रिव्यू लाइव होते ही Refund Form भरें। फॉर्म ऑर्डर तारीख से 25–30 दिन में बंद हो जाता है! Return Window Closed स्क्रीनशॉट और UPI ID सबमिट करें। Admin आपको WhatsApp DM में टैग करेगी; 7 दिन में डिटेल्स शेयर करें और सीधे UPI/बैंक में रिफंड पाएं।",
      descHn:
        "Review live hote hi Refund Form bharein (form 25-30 din mein close ho jata hai). Return window closed screenshot attach karein. Admin WhatsApp DM mein tag karegi; 7 din mein details share karke verified UPI refund lein.",
      keyRules: [
        language === "hi" ? "फॉर्म 25-30 दिन में बंद हो जाता है, देरी न करें" : "Refund form closes in 25-30 days from order date",
        language === "hi" ? "फुल रिफंड: 100% वापस; LESS रिफंड: तय राशि कटकर" : "Full Refund = 100% back; LESS = nominal deduction",
        language === "hi" ? "सीधे UPI या बैंक खाते में पारदर्शी ट्रांसफर" : "Direct transfer to your UPI ID or Bank account",
      ],
      interactiveType: "payout-summary",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F4F1EB] relative border-b border-[#E2DCD2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Intro Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E2DCD2] text-[#1A3C34] text-xs font-bold tracking-wide shadow-2xs mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C69A2E] animate-pulse" />
            {language === "hi"
              ? "स्मूथ कार्ड स्टैक अनुभव · 7 स्टेप्स"
              : "The 7-Step DirectDeal Deck · Scroll to Stack"}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
            {language === "hi" ? (
              <>
                डायरेक्टडील की सम्पूर्ण प्रक्रिया: <span className="text-gold-gradient font-serif italic">कार्ड डेक में</span>
              </>
            ) : (
              <>
                How DirectDeal Works: <span className="text-gold-gradient font-serif italic">The Stacking Deck</span>
              </>
            )}
          </h2>
          <p className="text-sm sm:text-base text-[#6B726C] max-w-2xl mx-auto font-medium leading-relaxed">
            {language === "hi"
              ? "नीचे स्क्रॉल करें: प्रत्येक स्टेप कार्ड ऊपर स्टिक होकर ताश के पत्तों की तरह एक के ऊपर एक स्मूथली स्लाइड होता है ताकि कोई उलझन न रहे।"
              : "Scroll down: each step card stays sticky at the top, sliding smoothly over the previous card like a luxury deck of cards."}
          </p>
        </div>

        {/* ============================================================== */}
        {/* THE STACKING CARDS DECK CONTAINER */}
        {/* ============================================================== */}
        <div className="relative space-y-12 lg:space-y-16 pb-16">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const title = language === "hi" ? card.titleHi : language === "hn" ? card.titleHn : card.titleEn;
            const desc = language === "hi" ? card.descHi : language === "hn" ? card.descHn : card.descEn;

            // Compute sticky top offset so cards layer naturally with a subtle stacked top lip
            const topOffsetPx = 80 + index * 12; // Mobile-friendly offset stack

            return (
              <div
                key={card.id}
                className="sticky transition-all duration-300"
                style={{
                  top: `${topOffsetPx}px`,
                  zIndex: index + 10,
                }}
              >
                <div
                  className={`rounded-4xl border-2 ${card.themeBorder} ${card.themeBg} p-6 sm:p-9 lg:p-11 shadow-elevation hover:shadow-2xl transition-all duration-300 relative overflow-hidden`}
                >
                  {/* Background Soft Accent Glow */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#C69A2E]/5 rounded-full blur-3xl pointer-events-none" />

                  {/* Card Header Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#E2DCD2]/70 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#1A3C34] text-white flex items-center justify-center font-serif font-black text-lg shadow-xs">
                        {card.stepNumber}
                      </div>
                      <div>
                        <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${card.badgeBg}`}>
                          {card.stepBadge}
                        </span>
                        <div className="text-[11px] text-[#777F78] font-mono mt-0.5">
                          DirectDeal Roadmap · Deck {card.stepNumber}/07
                        </div>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-[#777F78]">
                      <span>Card {index + 1} of 7</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C69A2E]" />
                    </div>
                  </div>

                  {/* Card Main Body Grid (7 cols left, 5 cols right) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Details Column */}
                    <div className="lg:col-span-7 space-y-4">
                      <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#1A3C34] leading-snug">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#242824]/85 leading-relaxed font-medium">
                        {desc}
                      </p>

                      {/* Key Rules List */}
                      <div className="space-y-2 pt-2">
                        {card.keyRules.map((rule, rIdx) => (
                          <div key={rIdx} className="flex items-start gap-2.5 text-xs text-[#242824]">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="font-semibold">{rule}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Interactive / Visual Preview Column */}
                    <div className="lg:col-span-5">
                      {/* 1. Admin DM Preview */}
                      {card.interactiveType === "admin-dm" && (
                        <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E2DCD2] space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold text-xs">
                              KD
                            </div>
                            <div>
                              <div className="text-xs font-bold text-[#1A3C34]">Khushi-DirectDeal</div>
                              <div className="text-[11px] text-emerald-700 font-mono">Contact DirectDeal</div>
                            </div>
                          </div>
                          <div className="p-3 rounded-2xl bg-white border border-[#E2DCD2] text-xs text-[#242824]/80 italic">
                            &quot;Hello Khushi-DirectDeal, I liked the product posted in DirectDeal group. Please share the approved order link.&quot;
                          </div>
                          <a
                            href={whatsappOrderUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-[#1A3C34] hover:bg-[#122B25] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
                          >
                            <MessageCircle className="w-4 h-4 text-emerald-400" />
                            <span>DM on WhatsApp</span>
                          </a>
                        </div>
                      )}

                      {/* 2. Platform Chips */}
                      {card.interactiveType === "platforms" && (
                        <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E2DCD2] space-y-3">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#1A3C34]">
                            Direct Marketplace Purchase
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs font-bold text-[#1A3C34]">
                            <span className="p-2.5 rounded-xl bg-white border border-[#E2DCD2] text-center">Amazon India</span>
                            <span className="p-2.5 rounded-xl bg-white border border-[#E2DCD2] text-center">Flipkart</span>
                            <span className="p-2.5 rounded-xl bg-white border border-[#E2DCD2] text-center">Meesho Deals</span>
                            <span className="p-2.5 rounded-xl bg-white border border-[#E2DCD2] text-center">Myntra / Nykaa</span>
                          </div>
                          <p className="text-[11px] text-[#777F78] leading-tight">
                            ✓ DirectDeal never takes advance payments. You pay the merchant directly.
                          </p>
                        </div>
                      )}

                      {/* 3. Form Warning Card */}
                      {card.interactiveType === "form-warning" && (
                        <div className="p-5 rounded-3xl bg-amber-50/80 border border-amber-200 space-y-3">
                          <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
                            <Mail className="w-4 h-4 text-amber-700" />
                            <span>Save Email Response Copy</span>
                          </div>
                          <p className="text-xs text-amber-950 font-medium leading-relaxed">
                            Every Google Form submission sends a copy to your Gmail. Do NOT delete this email until you receive payment!
                          </p>
                          <div className="p-2.5 rounded-xl bg-white/80 border border-amber-300 text-[11px] font-bold text-amber-900 text-center">
                            Official entry timestamp proof
                          </div>
                        </div>
                      )}

                      {/* 4. Rating vs Review Visual Toggle */}
                      {card.interactiveType === "rating-vs-review" && (
                        <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E2DCD2] space-y-3">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="p-3 rounded-2xl bg-white border border-emerald-300 text-center">
                              <span className="text-xs font-black text-emerald-800 block">70+ Words</span>
                              <span className="text-[10px] text-[#777F78]">Written Review</span>
                            </div>
                            <div className="p-3 rounded-2xl bg-white border border-[#C69A2E] text-center">
                              <span className="text-xs font-black text-[#9E7B24] block">Desktop Only</span>
                              <span className="text-[10px] text-[#777F78]">5★ No Text</span>
                            </div>
                          </div>
                          <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-[11px] font-bold text-center">
                            ⚠️ Amazon Mobile App ratings are REJECTED
                          </div>
                        </div>
                      )}

                      {/* 5. Exchange Deals Visual Diagram */}
                      {card.interactiveType === "exchange-demo" && (
                        <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E2DCD2] space-y-3">
                          <div className="flex items-center justify-between text-xs font-bold text-[#1A3C34] p-3 rounded-2xl bg-white border border-[#E2DCD2]">
                            <div className="text-center">
                              <span className="text-[10px] text-[#777F78] uppercase block">You Order</span>
                              <span className="text-emerald-700">📦 Air Pump</span>
                            </div>
                            <ArrowRightLeft className="w-4 h-4 text-[#C9795A]" />
                            <div className="text-center">
                              <span className="text-[10px] text-[#777F78] uppercase block">You Receive</span>
                              <span className="text-[#9E7B24]">🍳 Dosa Tawa</span>
                            </div>
                          </div>
                          <div className="p-2 rounded-xl bg-white border border-[#E2DCD2] text-center text-xs font-bold text-emerald-800">
                            ⭐ Review submitted for Air Pump
                          </div>
                        </div>
                      )}

                      {/* 6. Blocked Account 99% Fix Box */}
                      {card.interactiveType === "blocked-fix" && (
                        <div className="p-5 rounded-3xl bg-emerald-50 border border-emerald-200 space-y-3">
                          <div className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                            99% Proven Solution
                          </div>
                          <p className="text-xs text-emerald-950 font-medium leading-relaxed">
                            If blocked from reviewing: Submit an unverified review from another Amazon account (family/secondary) on the same product!
                          </p>
                          <a
                            href={whatsappBlockedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition-colors"
                          >
                            <span>WhatsApp Blocked Help</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}

                      {/* 7. UPI Payout Summary Box */}
                      {card.interactiveType === "payout-summary" && (
                        <div className="p-5 rounded-3xl bg-[#1A3C34] text-white space-y-3">
                          <div className="flex items-center justify-between text-xs font-bold text-[#C69A2E]">
                            <span>Direct UPI Payout</span>
                            <span>Verified 100%</span>
                          </div>
                          <div className="p-3 rounded-2xl bg-white/10 space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-white/75">Timeline:</span>
                              <span className="font-bold">25–30 Days from order</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-white/75">Method:</span>
                              <span className="font-bold text-emerald-300">UPI / Bank Account</span>
                            </div>
                          </div>
                          <div className="text-[11px] text-white/80 text-center font-medium">
                            Admin tags you in WhatsApp DM once approved!
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stack Completion Banner */}
        <div className="text-center pt-8">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E2DCD2] text-xs font-bold text-[#1A3C34] shadow-xs">
            <span>🎉 That&apos;s the complete 7-step process!</span>
            <span className="text-[#C69A2E]">Ready to start shopping?</span>
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 underline font-black ml-1"
            >
              DM Admin on WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

