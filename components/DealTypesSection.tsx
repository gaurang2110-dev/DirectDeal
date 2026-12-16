"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MotionFadeIn, MotionItem } from "./MotionWrapper";
import {
  FileText,
  Star,
  Package,
  Repeat,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Layers,
  ArrowRightLeft,
} from "lucide-react";
import Link from "next/link";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function DealTypesSection() {
  const { language } = useLanguage();

  const dealTypes = [
    {
      id: "review",
      titleEn: "1. Review Deals (70+ Words)",
      titleHi: "१. रिव्यू डील्स (70+ शब्द)",
      titleHn: "1. Review Deals (70+ Words)",
      badgeEn: "Written Review",
      badgeHi: "लिखित रिव्यू",
      icon: FileText,
      accent: "border-[#8FA27A]",
      badgeBg: "bg-[#EDF2E8] text-[#1A3C34] border border-[#8FA27A]/30",
      descEn:
        "Go to Order Details → Write a Product Review. Write a minimum of 1–2 lines (70+ words minimum), give 5 stars, and click Submit. Once it goes live, you receive an Amazon confirmation email.",
      descHi:
        "Order Details में जाकर Write a Product Review पर जाएं। कम से कम १–२ लाइन (70+ शब्द) लिखें, 5 स्टार दें और सबमिट करें। लाइव होने पर अमेज़न की तरफ से ईमेल प्राप्त होगा।",
      descHn:
        "Order Details mein jakar Write a Product Review karein. Minimum 1–2 lines (70+ words) likhein, 5 stars dein aur submit karein. Review live hone par Amazon confirmation email bhejta hai.",
      pointsEn: [
        "Minimum 70+ words authentic feedback",
        "Give 5-star rating on the product",
        "Wait for Amazon live approval email",
        "Copy live review link and take screenshot for refund",
      ],
      pointsHi: [
        "कम से कम 70+ शब्दों का वास्तविक रिव्यू",
        "प्रोडक्ट पर 5 स्टार रेटिंग दें",
        "अमेज़न लाइव अप्रूवल ईमेल का इंतज़ार करें",
        "रिफंड के लिए लाइव रिव्यू लिंक और स्क्रीनशॉट सेव करें",
      ],
      sample: "Electronics, skincare, beauty, appliances & daily home essentials.",
    },
    {
      id: "rating",
      titleEn: "2. Rating Deals (Desktop Mode Only)",
      titleHi: "२. रेटिंग डील्स (केवल Desktop Mode)",
      titleHn: "2. Rating Deals (Desktop Mode Only)",
      badgeEn: "Desktop Mode Mandatory",
      badgeHi: "केवल Desktop Mode",
      icon: Star,
      accent: "border-[#C69A2E]",
      badgeBg: "bg-[#FAF4E6] text-[#9E7B24] border border-[#C69A2E]/40",
      descEn:
        "Only give a 5-star rating without any written content. CRITICAL: This must be done strictly in Desktop Mode on PC or mobile browser. Rating via the Amazon App is NOT accepted.",
      descHi:
        "बिना कुछ लिखे केवल 5 स्टार रेटिंग देनी होती है। अत्यंत महत्वपूर्ण: यह केवल Desktop Mode में ही मान्य है। अमेज़न ऐप से दी गई रेटिंग स्वीकार नहीं की जाएगी।",
      descHn:
        "Bina koi text likhe sirf 5-star rating deni hoti hai. Strict rule: ye Desktop Mode mein hi honi chahiye. Amazon App ki rating reject ho jati hai.",
      pointsEn: [
        "Only 5-star rating required, no text",
        "Strictly Desktop Mode (Mobile Chrome/Safari 'Desktop Site' OK)",
        "Amazon mobile app ratings are strictly rejected",
        "Shows full buyer name for fraud prevention",
      ],
      pointsHi: [
        "सिर्फ 5 स्टार रेटिंग, कोई टेक्स्ट नहीं लिखना",
        "सिर्फ Desktop Mode में (मोबाइल ब्राउज़र डेस्कटॉप साइट मान्य)",
        "अमेज़न ऐप से दी गई रेटिंग सख्त अमान्य है",
        "पूरा नाम प्रदर्शित होने से तुरंत अप्रूवल मिलता है",
      ],
      sample: "Fastest turnaround deal. Rating goes live in 24–48 hours.",
    },
    {
      id: "only-order",
      titleEn: "3. Only Order Deals (Very Rare)",
      titleHi: "३. ओनली ऑर्डर डील्स (अत्यंत दुर्लभ)",
      titleHn: "3. Only Order Deals (Rare)",
      badgeEn: "No Review · No Rating",
      badgeHi: "बिना रिव्यू / बिना रेटिंग",
      icon: Package,
      accent: "border-[#1A3C34]",
      badgeBg: "bg-[#1A3C34] text-white",
      descEn:
        "You simply place the order on the shopping platform. No review and no rating required! After delivery, fill the refund form writing 'Only Order Deal' in the review link field.",
      descHi:
        "आपको केवल प्लेटफॉर्म पर ऑर्डर करना होता है। कोई रिव्यू और कोई रेटिंग नहीं देनी होती! डिलीवरी के बाद Refund Form में Review Link की जगह 'Only Order Deal' लिखें।",
      descHn:
        "Aapko bas product order karna hota hai. No review, no rating! Delivery ke baad refund form mein review link ki jagah 'Only Order Deal' likhein aur screenshot upload karein.",
      pointsEn: [
        "Place order directly through provided link",
        "Zero review or rating requirement",
        "In refund form review link field, write: 'Only Order Deal'",
        "Upload delivered screenshot in review screenshot section",
      ],
      pointsHi: [
        "दिए गए लिंक से सीधे ऑर्डर प्लेस करें",
        "कोई रिव्यू या रेटिंग की जरूरत नहीं",
        "Refund Form में Review Link की जगह 'Only Order Deal' लिखें",
        "Review Screenshot सेक्शन में Delivered स्क्रीनशॉट अपलोड करें",
      ],
      sample: "⚠️ These deals are very rare and slots fill up within minutes.",
    },
    {
      id: "exchange",
      titleEn: "4. Exchange Deals (Special Campaigns)",
      titleHi: "४. एक्सचेंज डील्स (विशेष अभियान)",
      titleHn: "4. Exchange Deals (Special)",
      badgeEn: "Informed in Advance",
      badgeHi: "पहले से सूचित",
      icon: Repeat,
      accent: "border-[#C9795A]",
      badgeBg: "bg-[#FDF1EC] text-[#A65F43] border border-[#C9795A]/30",
      descEn:
        "You order one product using the link but receive a different product (e.g. Ordered: Air Pump → Received: Dosa Tawa). You will be informed in advance. Write your 5-star review for the ORDERED item (Air Pump).",
      descHi:
        "आप लिंक से एक प्रोडक्ट ऑर्डर करते हैं लेकिन डिलीवरी में कोई दूसरा प्रोडक्ट प्राप्त होता है (उदा: ऑर्डर: Air Pump → मिला: Dosa Tawa)। आपको पहले ही सूचित किया जाता है। रिव्यू आपको ऑर्डर किए गए प्रोडक्ट (Air Pump) के लिए ही लिखना है।",
      descHn:
        "Aap ek product order karte hain lekin deliver doosra product hota hai (Jaise: Order kiya Air Pump → Mila Dosa Tawa). Aapko advance mein bataya jata hai. Review ordered product ke liye hi likhna hota hai.",
      pointsEn: [
        "Order product A from platform (e.g. Air Pump)",
        "Receive product B at home (e.g. Dosa Tawa)",
        "Pre-informed by DirectDeal team before ordering",
        "Submit 5-star review for ORDERED product A (Air Pump)",
      ],
      pointsHi: [
        "प्लेटफॉर्म से प्रोडक्ट A (Air Pump) ऑर्डर करें",
        "घर पर प्रोडक्ट B (Dosa Tawa) डिलीवर होगा",
        "ऑर्डर से पहले एडमिन द्वारा पूरी जानकारी दी जाती है",
        "रिव्यू ऑर्डर किए गए प्रोडक्ट A (Air Pump) के लिए ही लिखें",
      ],
      sample: "Special merchant clearance campaigns with high refund margins.",
    },
  ];

  const whatsappAssistanceUrl = getWhatsAppUrl(siteConfig.whatsappMessages.dealAssistance);

  return (
    <section className="py-24 bg-white relative overflow-hidden border-b border-[#E2DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <MotionFadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A3C34]/10 text-[#1A3C34] text-xs font-bold uppercase tracking-wider mb-3 border border-[#1A3C34]/20 shadow-2xs">
            <Layers className="w-3.5 h-3.5 text-[#C69A2E]" />
            {language === "hi" ? "डील्स के चार प्रकार" : "DirectDeal Classifications"}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
            {language === "hi" ? (
              <>
                विभिन्न डील्स के प्रकार <span className="text-gold-gradient font-serif italic">विस्तार से समझें</span>
              </>
            ) : language === "hn" ? (
              <>
                Understand Our <span className="text-gold-gradient font-serif italic">4 Deal Types</span>
              </>
            ) : (
              <>
                Understand Our <span className="text-gold-gradient font-serif italic">4 Real Deal Types</span>
              </>
            )}
          </h2>
          <p className="text-[#6B726C] text-base sm:text-lg leading-relaxed">
            {language === "hi"
              ? "प्रत्येक प्रोडक्ट ऑफर के नियम अलग होते हैं। ऑर्डर करने से पहले समझें कि आपकी डील रिव्यू, रेटिंग, ओनली ऑर्डर या एक्सचेंज प्रकार की है।"
              : "Every promotional campaign has clear parameters. Check the 4 deal types below from our official community guidelines."}
          </p>
        </MotionFadeIn>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {dealTypes.map((deal) => {
            const Icon = deal.icon;
            const title = language === "hi" ? deal.titleHi : language === "hn" ? deal.titleHn : deal.titleEn;
            const desc = language === "hi" ? deal.descHi : language === "hn" ? deal.descHn : deal.descEn;
            const points = language === "hi" ? deal.pointsHi : deal.pointsEn;
            const badge = language === "hi" ? deal.badgeHi : deal.badgeEn;

            return (
              <MotionItem key={deal.id}>
                <div
                  className={`h-full p-8 sm:p-9 rounded-4xl bg-[#F4F1EB] border-2 ${deal.accent} shadow-card hover:shadow-elevation transition-all flex flex-col justify-between`}
                >
                  <div>
                    {/* Top Meta */}
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-white shadow-xs flex items-center justify-center text-[#1A3C34]">
                        <Icon className="w-7 h-7 text-[#1A3C34]" />
                      </div>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${deal.badgeBg}`}>
                        {badge}
                      </span>
                    </div>

                    <h3 className="text-2xl font-serif font-black text-[#1A3C34] mb-3">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B726C] leading-relaxed mb-6 font-medium">
                      {desc}
                    </p>

                    {/* Exchange Deal Visual Illustration */}
                    {deal.id === "exchange" && (
                      <div className="mb-6 p-4 rounded-2xl bg-white border border-[#E2DCD2] flex items-center justify-between text-xs font-bold text-[#1A3C34]">
                        <div className="text-center">
                          <span className="text-[10px] text-[#777F78] uppercase block">You Order</span>
                          <span className="text-emerald-700">📦 Air Pump</span>
                        </div>
                        <ArrowRightLeft className="w-5 h-5 text-[#C9795A]" />
                        <div className="text-center">
                          <span className="text-[10px] text-[#777F78] uppercase block">You Receive</span>
                          <span className="text-[#9E7B24]">🍳 Dosa Tawa</span>
                        </div>
                        <div className="text-center pl-2 border-l border-[#E2DCD2]">
                          <span className="text-[10px] text-[#777F78] uppercase block">Review For</span>
                          <span className="text-emerald-800">⭐ Air Pump</span>
                        </div>
                      </div>
                    )}

                    {/* Bullet Points */}
                    <div className="space-y-2.5 p-4 rounded-2xl bg-white border border-[#E2DCD2] text-xs text-[#242824]">
                      {points.map((pt, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E2DCD2] text-xs font-medium text-[#777F78]">
                    {deal.sample}
                  </div>
                </div>
              </MotionItem>
            );
          })}
        </div>

        {/* Not Sure CTA Banner */}
        <div className="p-8 sm:p-10 rounded-4xl bg-white border border-[#E2DCD2] shadow-card flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-xl sm:text-2xl font-serif font-black text-[#1A3C34]">
              {language === "hi"
                ? "समझ नहीं आ रहा कि आपकी कौन-सी डील है?"
                : "Not Sure Which Deal You Have?"}
            </h4>
            <p className="text-xs sm:text-sm text-[#6B726C]">
              {language === "hi"
                ? "ऑर्डर लिंक या स्क्रीनशॉट DirectDeal (Khushi-DirectDeal) को भेजें और तुरंत स्पष्टता पाएं।"
                : "Message Khushi-DirectDeal (Contact DirectDeal) on WhatsApp to verify your exact offer rules."}
            </p>
          </div>

          <a
            href={whatsappAssistanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1A3C34] hover:bg-[#122B25] text-white text-xs font-bold uppercase tracking-wider transition-all shrink-0 shadow-sm"
          >
            <span>{language === "hi" ? "Admin से बात करें" : "Contact Our Team"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
