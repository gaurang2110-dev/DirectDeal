"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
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
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function ScrollJourneyLine() {
  const { language } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  // Measure scroll progress through this specific journey container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 20%", "end 80%"],
  });

  // Smooth spring physics for drawing the SVG path
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 35,
    restDelta: 0.001,
  });

  const steps = [
    {
      stepNum: "01",
      icon: Compass,
      titleEn: "1. Check Deals Posted in Group",
      titleHi: "१. ग्रुप में पोस्ट की गई डील्स देखें",
      titleHn: "1. Group Mein Posted Deals Check Karein",
      badge: "Step 01",
      descEn:
        "Browse the handpicked product offers shared daily across Amazon, Flipkart, Nykaa, Myntra, Meesho, Blinkit, and other supported platforms.",
      descHi:
        "ग्रुप में प्रतिदिन शेयर की जाने वाली अमेज़न, फ्लिपकार्ट, मीशो, नायका आदि की चुनिंदा डील्स और ऑफर्स देखें।",
      descHn:
        "Daily group mein aane wale verified product deals dekhein jo Amazon, Flipkart, Nykaa, Meesho par available hain.",
      tip: "Check available slots before selecting a product.",
    },
    {
      stepNum: "02",
      icon: MessageCircle,
      titleEn: "2. DM Admin with Product Name / Screenshot",
      titleHi: "२. पसंद आने पर Admin को स्क्रीनशॉट भेजें",
      titleHn: "2. Admin Ko DM Karke Link Praapt Karein",
      badge: "WhatsApp DM",
      descEn:
        "If you like a product, Contact DirectDeal (Khushi-DirectDeal) on WhatsApp with the product name or screenshot to get the approved order link.",
      descHi:
        "जो प्रोडक्ट पसंद आए, उसका नाम या स्क्रीनशॉट लेकर DirectDeal (Khushi-DirectDeal) को भेजें और सही ऑर्डर लिंक प्राप्त करें।",
      descHn:
        "Product pasand aane par DirectDeal (Khushi-DirectDeal) ko product ka screenshot DM karein taaki verified order link mil sake.",
      tip: "Contact DirectDeal",
    },
    {
      stepNum: "03",
      icon: ShoppingCart,
      titleEn: "3. Read Instructions & Order on Platform",
      titleHi: "३. सभी निर्देश ध्यान से पढ़ें और ऑर्डर करें",
      titleHn: "3. Instructions Padhein & Direct Order Karein",
      badge: "Marketplace Order",
      descEn:
        "Carefully read all product-specific conditions (seller name, review type, Less margin) and place the order directly on the shopping platform using the provided link.",
      descHi:
        "ऑर्डर करने से पहले सभी निर्देश और शर्तें ध्यान से पढ़ें। दिए गए लिंक से ही सीधे शॉपिंग प्लेटफॉर्म पर ऑर्डर करें।",
      descHn:
        "Order karne se pehle di gayi terms aur seller name dhyan se check karein aur diye gaye link se seedhe order place karein.",
      tip: "Pay securely on the platform. Never pay DirectDeal directly.",
    },
    {
      stepNum: "04",
      icon: Send,
      titleEn: "4. Fill Order Form Immediately After Ordering",
      titleHi: "४. ऑर्डर के तुरंत बाद Order Form भरें",
      titleHn: "4. Order Ke Turant Baad Order Form Bharein",
      badge: "Mandatory Form",
      descEn:
        "Fill out the official DirectDeal Order Form right after checkout. Submit your correct Order ID and confirmation screenshot to secure your slot.",
      descHi:
        "ऑर्डर प्लेस होते ही तुरंत आधिकारिक Order Form भरें। सही Order ID और स्क्रीनशॉट सबमिट करना अनिवार्य है।",
      descHn:
        "Order hote hi turant Order Form fill karein. Apni correct Order ID aur screenshot submit karke slot lock karein.",
      tip: "Do NOT delay filling the order form or your slot may expire.",
    },
    {
      stepNum: "05",
      icon: Monitor,
      titleEn: "5. Submit 5-Star Review or Desktop Rating (3–5 Days)",
      titleHi: "५. डिलीवरी के बाद ३–५ दिन में 5-स्टार रिव्यू/रेटिंग दें",
      titleHn: "5. Delivery Ke Baad 5-Star Review / Desktop Rating",
      badge: "Desktop Mode for Rating",
      descEn:
        "Review Deals: Write 70+ words (1–2 lines min) with 5 stars and wait for email. Rating Deals: Submit 5-star rating strictly in Desktop Mode (Amazon app is NOT accepted!).",
      descHi:
        "रिव्यू डील में 70+ शब्द लिखें और 5 स्टार दें। रेटिंग डील में बिना टेक्स्ट लिखे सिर्फ 5 स्टार रेटिंग Desktop Mode में ही दें (Amazon App मान्य नहीं है)।",
      descHn:
        "Review deals mein 70+ words likhein. Rating deals strictly browser Desktop Mode mein hi karein (Amazon app rating reject hoti hai).",
      tip: "Account Safety: Only 1 review/day/phone & 5–8 reviews/month.",
    },
    {
      stepNum: "06",
      icon: FileCheck2,
      titleEn: "6. Once Live, Fill Refund Form (25–30 Days Deadline)",
      titleHi: "६. रिव्यू लाइव होने पर Refund Form भरें",
      titleHn: "6. Live Hone Par Refund Form Bharein (25 Days Limit)",
      badge: "Strict Deadline",
      descEn:
        "Once your review/rating is published, fill the Refund Form. If requested, wait until the return window closes and upload the Return Window Closed screenshot. Form closes in 25–30 days!",
      descHi:
        "रिव्यू/रेटिंग लाइव होने पर Refund Form भरें। यदि Return Window Closed का स्क्रीनशॉट मांगा है, तो विंडो बंद होने पर अपलोड करें। फॉर्म २५–३० दिन में बंद हो जाता है!",
      descHn:
        "Review live hote hi Refund Form bharein. Return window closed screenshot attach karein. Form order date ke 25–30 din baad close ho jata hai.",
      tip: "Never delete your form email response copy before receiving payment!",
    },
    {
      stepNum: "07",
      icon: Gift,
      titleEn: "7. Verified Payout via UPI or Bank Account",
      titleHi: "७. UPI या बैंक खाते में रिफंड की प्राप्ति",
      titleHn: "7. UPI / Bank Account Mein Direct Refund",
      badge: "Full or LESS Refund",
      descEn:
        "Admin verifies all details and tags you in WhatsApp DM. Share required payment details within 7 days. Full refunds return 100%; Partial (LESS) refunds deduct the nominal agreed amount.",
      descHi:
        "एडमिन सभी जानकारियों का सत्यापन करके आपको WhatsApp DM में टैग करेगी। तय समयावधि में आपका रिफंड सीधे UPI या बैंक खाते में ट्रांसफर कर दिया जाएगा।",
      descHn:
        "Verification pass hone ke baad admin WhatsApp DM mein tag karke UPI/Bank se payout bhej degi. Full refund mein 100% aur LESS refund mein agreed Less deduct hota hai.",
      tip: "Processed via direct UPI or Bank transfer without hidden cuts.",
    },
  ];

  const getStepTitle = (step: typeof steps[0]) => {
    if (language === "hi") return step.titleHi;
    if (language === "hn") return step.titleHn;
    return step.titleEn;
  };

  const getStepDesc = (step: typeof steps[0]) => {
    if (language === "hi") return step.descHi;
    if (language === "hn") return step.descHn;
    return step.descEn;
  };

  return (
    <section ref={containerRef} className="py-24 bg-white relative overflow-hidden border-b border-[#E2DCD2]">
      {/* Background Ambience */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#8FA27A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#C69A2E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A3C34]/10 text-[#1A3C34] text-xs font-bold uppercase tracking-wider mb-3 border border-[#1A3C34]/20 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C69A2E]" />
            How to Participate
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
            The Complete Member <span className="text-gold-gradient font-serif italic">Participation Roadmap</span>
          </h2>
          <p className="text-[#6B726C] text-base sm:text-lg leading-relaxed">
            Please read these guidelines carefully, especially if you are new. The interactive SVG line draws forward as you scroll down through each step!
          </p>

          <div className="inline-flex items-center gap-2 mt-6 px-4 py-1.5 rounded-full bg-[#F4F1EB] border border-[#E2DCD2] text-xs font-semibold text-[#1A3C34]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Interactive Scroll-Drawn Journey Line</span>
          </div>
        </div>

        {/* JOURNEY CONTAINER WITH SVG DRAWING CONNECTOR LINE */}
        <div className="relative">
          {/* THE ANIMATED SVG CONNECTOR LINE (Desktop / Tablet view) */}
          <div className="hidden md:block absolute left-8 lg:left-1/2 top-4 bottom-4 w-1 -translate-x-1/2 pointer-events-none">
            <svg
              className="w-8 h-full -ml-3.5 overflow-visible"
              viewBox="0 0 32 1000"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="journeyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#C69A2E" />
                  <stop offset="50%" stopColor="#8FA27A" />
                  <stop offset="100%" stopColor="#1A3C34" />
                </linearGradient>
                <filter id="journeyGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Background Guide Line (Dashed Track) */}
              <line
                x1="16"
                y1="0"
                x2="16"
                y2="1000"
                stroke="#E2DCD2"
                strokeWidth="4"
                strokeDasharray="8 8"
                strokeLinecap="round"
              />

              {/* Animated Drawing Path Driven by Scroll Percentage */}
              <motion.line
                x1="16"
                y1="0"
                x2="16"
                y2="1000"
                stroke="url(#journeyGradient)"
                strokeWidth="5"
                strokeLinecap="round"
                style={{
                  pathLength: pathLength,
                }}
                filter="url(#journeyGlow)"
              />
            </svg>
          </div>

          {/* 7 STEPS LIST */}
          <div className="space-y-12 sm:space-y-16">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={step.stepNum}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Step Card (Half Width on Desktop) */}
                  <div className="w-full md:w-[calc(50%-48px)]">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className={`p-7 sm:p-8 rounded-4xl bg-[#F4F1EB] border-2 transition-all duration-300 shadow-card hover:shadow-elevation hover:border-[#8FA27A] ${
                        idx === 3 || idx === 4 || idx === 5
                          ? "border-[#C69A2E] ring-4 ring-[#C69A2E]/10"
                          : "border-[#E2DCD2]"
                      }`}
                    >
                      {/* Header */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="text-3xl font-serif font-black text-[#1A3C34]/20">
                          {step.stepNum}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                            idx === 4
                              ? "bg-[#FAF4E6] text-[#9E7B24] border border-[#C69A2E]/40"
                              : "bg-[#EDF2E8] text-[#1A3C34] border border-[#8FA27A]/30"
                          }`}
                        >
                          {step.badge}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl sm:text-2xl font-serif font-black text-[#1A3C34] mb-3 leading-snug">
                        {getStepTitle(step)}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-[#242824]/85 leading-relaxed mb-4 font-medium">
                        {getStepDesc(step)}
                      </p>

                      {/* Tip Box */}
                      <div className="p-3.5 rounded-2xl bg-white border border-[#E2DCD2] flex items-center gap-2 text-xs font-semibold text-[#1A3C34]">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>💡 Tip: {step.tip}</span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Central Node Orb */}
                  <div className="relative z-20 flex items-center justify-center w-14 h-14 rounded-full bg-[#1A3C34] text-white shadow-xl border-4 border-white shrink-0 group">
                    <Icon className="w-6 h-6 text-[#C69A2E] transition-transform duration-300 group-hover:scale-110" />
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#C69A2E] text-[#1A3C34] text-[10px] font-black flex items-center justify-center border border-white">
                      {idx + 1}
                    </span>
                  </div>

                  {/* Empty Spacer Column for Alternating Layout */}
                  <div className="hidden md:block w-full md:w-[calc(50%-48px)]" />
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM ACTION BAR */}
        <div className="mt-20 p-8 sm:p-10 rounded-4xl bg-gradient-to-r from-[#1A3C34] via-[#15332C] to-[#0E231E] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-elevation">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E8BC55]">
              Direct Admin Line
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-black">
              Ready to Order a Product from DirectDeal?
            </h3>
            <p className="text-xs sm:text-sm text-white/75">
              Contact DirectDeal ({siteConfig.adminName}) on WhatsApp to receive active product links.
            </p>
          </div>

          <a
            href={getWhatsAppUrl(siteConfig.whatsappMessages.orderLinkRequest)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C69A2E] hover:bg-[#9E7B24] text-[#1A3C34] hover:text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md shrink-0"
          >
            <span>DM Admin for Deals</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
