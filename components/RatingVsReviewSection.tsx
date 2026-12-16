"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MotionFadeIn, MotionItem } from "./MotionWrapper";
import {
  FileText,
  Star,
  CheckCircle2,
  AlertTriangle,
  Monitor,
  Smartphone,
  Mail,
  Clock,
  Sparkles,
} from "lucide-react";

export function RatingVsReviewSection() {
  const { language } = useLanguage();

  return (
    <section className="py-24 bg-white border-b border-[#E2DCD2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <MotionFadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A3C34]/10 text-[#1A3C34] text-xs font-bold uppercase tracking-wider mb-3 border border-[#1A3C34]/20 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C69A2E]" />
            {language === "hi"
              ? "अत्यंत महत्वपूर्ण अंतर"
              : language === "hn"
              ? "Crucial Comparison"
              : "Crucial Comparison"}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
            {language === "hi" ? (
              <>
                रेटिंग और रिव्यू में <span className="text-gold-gradient font-serif italic">क्या अंतर है?</span>
              </>
            ) : language === "hn" ? (
              <>
                Difference Between <span className="text-gold-gradient font-serif italic">Rating and Review</span>
              </>
            ) : (
              <>
                Difference Between <span className="text-gold-gradient font-serif italic">Rating and Review</span>
              </>
            )}
          </h2>
          <p className="text-[#6B726C] text-base sm:text-lg leading-relaxed">
            {language === "hi"
              ? "बहुत से नए मेंबर्स रेटिंग और रिव्यू में भ्रमित हो जाते हैं। दोनों की शर्तें नीचे ध्यान से समझें ताकि आपका रिफंड पहली बार में ही पास हो जाए।"
              : language === "hn"
              ? "Many new members confuse Ratings and Reviews. Dono ke exact rules samajh kar submit karein taaki verification smooth rahe."
              : "Many new members confuse Ratings and Reviews. Understand the exact differences below so your submissions are approved on the first attempt."}
          </p>
        </MotionFadeIn>

        {/* 2 Big Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* CARD 1: REVIEW */}
          <MotionItem>
            <div className="h-full p-8 sm:p-10 rounded-4xl bg-[#F4F1EB] border-2 border-[#8FA27A] shadow-card hover:shadow-elevation transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-xs flex items-center justify-center text-[#1A3C34]">
                    <FileText className="w-7 h-7 text-[#1A3C34]" />
                  </div>
                  <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-[#EDF2E8] text-[#1A3C34] border border-[#8FA27A]/40">
                    ⭐ {language === "hi" ? "लिखित रिव्यू" : "Written Review"}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#1A3C34] mb-3">
                  {language === "hi" ? "प्रोडक्ट रिव्यू (Review)" : "Product Review"}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B726C] leading-relaxed mb-6 font-medium">
                  {language === "hi"
                    ? "ऑर्डर डिटेल्स में जाकर 70+ शब्दों का वास्तविक फीडबैक और 5 स्टार देना होता है।"
                    : language === "hn"
                    ? "Order details mein jakar 70+ words likhne aur 5 stars dene hote hain."
                    : "Requires written feedback (70+ words minimum) and 5 stars submitted via Order Details."}
                </p>

                {/* Checklist from Doc */}
                <div className="space-y-3.5 p-5 rounded-2xl bg-white border border-[#E2DCD2] text-xs text-[#242824]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      {language === "hi"
                        ? "Order Details → Write a Product Review पर जाएँ"
                        : "Go to Order Details → Write a Product Review"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      {language === "hi" ? (
                        <>कम से कम 1–2 लाइन (<strong>70+ शब्द अनिवार्य</strong>) लिखें</>
                      ) : (
                        <>Write 1–2 lines minimum (<strong>70+ words required</strong>)</>
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      {language === "hi"
                        ? "5-स्टार दें और Submit बटन पर क्लिक करें"
                        : "Give 5 stars and click Submit"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      {language === "hi"
                        ? "रिव्यू लाइव होने में कुछ दिन का समय लग सकता है"
                        : "Review takes a few days to go live on the platform"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#8FA27A] shrink-0 mt-0.5" />
                    <span>
                      {language === "hi" ? (
                        <>लाइव होने पर आपको <strong>ईमेल नोटिफिकेशन</strong> प्राप्त होगा</>
                      ) : (
                        <>You will receive an <strong>email confirmation</strong> once live</>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2DCD2] text-xs font-bold text-[#1A3C34] flex items-center gap-1.5">
                <span>✓ {language === "hi" ? "मोबाइल ऐप या ब्राउज़र दोनों पर मान्य" : "Works on both mobile app & browser"}</span>
              </div>
            </div>
          </MotionItem>

          {/* CARD 2: RATING */}
          <MotionItem>
            <div className="h-full p-8 sm:p-10 rounded-4xl bg-[#F4F1EB] border-2 border-[#C69A2E] shadow-card hover:shadow-elevation transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#FAF4E6] flex items-center justify-center text-[#C69A2E] shadow-xs">
                    <Star className="w-7 h-7 text-[#C69A2E]" />
                  </div>
                  <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-[#FAF4E6] text-[#9E7B24] border border-[#C69A2E]/40">
                    ⭐ {language === "hi" ? "केवल Desktop Mode" : "Desktop Mode Only"}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#1A3C34] mb-3">
                  {language === "hi" ? "प्रोडक्ट रेटिंग (Rating)" : "Product Rating"}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B726C] leading-relaxed mb-6 font-medium">
                  {language === "hi"
                    ? "बिना कोई टेक्स्ट लिखे केवल 5 स्टार रेटिंग देनी होती है। अत्यंत जरूरी: केवल Desktop Mode में ही मान्य है!"
                    : language === "hn"
                    ? "Bina koi text likhe sirf 5-star rating deni hoti hai. Strict rule: Desktop Mode only!"
                    : "Only give 5-star rating without written content. Strictly Desktop Mode; Amazon app rejected."}
                </p>

                {/* Checklist from Doc */}
                <div className="space-y-3.5 p-5 rounded-2xl bg-white border border-[#E2DCD2] text-xs text-[#242824]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C69A2E] shrink-0 mt-0.5" />
                    <span>
                      {language === "hi"
                        ? "केवल 5-स्टार रेटिंग दें (कोई लिखित कंटेंट आवश्यक नहीं)"
                        : "Only give 5-star rating (no written text required)"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Monitor className="w-4 h-4 text-[#1A3C34] shrink-0 mt-0.5" />
                    <span>
                      {language === "hi" ? (
                        <><strong>सिर्फ Desktop Mode में करना अनिवार्य</strong> (मोबाइल ब्राउज़र में Desktop Site ऑन करें)</>
                      ) : (
                        <><strong>Must be done strictly in Desktop Mode</strong> (PC or mobile browser Desktop Site)</>
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-rose-700 font-bold">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>
                      {language === "hi"
                        ? "Amazon App से दी गई रेटिंग स्वीकार नहीं की जाएगी (REJECTED)"
                        : "Rating via Amazon mobile app is strictly REJECTED"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C69A2E] shrink-0 mt-0.5" />
                    <span>
                      {language === "hi"
                        ? "Desktop Mode में खरीदार का पूरा नाम दिखता है, जिससे फ्रॉड से बचाव होता है"
                        : "Desktop Mode shows full buyer name, preventing fraudulent claims"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#C69A2E] shrink-0 mt-0.5" />
                    <span>
                      {language === "hi"
                        ? "डिलीवरी के 2–4 दिनों के अंदर रेटिंग सबमिट करें"
                        : "Submit rating within 2–4 days after delivery"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2DCD2] text-xs font-bold text-rose-700 flex items-center gap-1.5">
                <span>⚠️ {language === "hi" ? "अमेज़न ऐप रेटिंग रिफंड के लिए अमान्य है" : "Amazon App ratings cannot be verified"}</span>
              </div>
            </div>
          </MotionItem>
        </div>
      </div>
    </section>
  );
}
