"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MotionFadeIn, MotionItem } from "./MotionWrapper";
import {
  ShieldAlert,
  Monitor,
  AlertTriangle,
  RotateCcw,
  Mail,
  CheckCircle2,
  Lock,
  Layers,
  ArrowRight,
  MessageSquare,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function RulesAndGuidelinesSection() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"desktop" | "safety" | "replacement" | "blocked">("desktop");

  const whatsappBlockedUrl = getWhatsAppUrl(siteConfig.whatsappMessages.accountBlockedHelp);

  return (
    <section className="py-24 bg-[#F4F1EB] relative overflow-hidden border-b border-[#E2DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <MotionFadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#C9795A]/15 text-[#A65F43] text-xs font-bold uppercase tracking-wider mb-3 border border-[#C9795A]/30">
            <ShieldAlert className="w-3.5 h-3.5 text-[#C9795A]" />
            {language === "hi" ? "कम्युनिटी नियम और सुरक्षा" : "Community Guidelines & Safety"}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
            {language === "hi" ? (
              <>
                अनिवार्य नियम एवं <span className="text-gold-gradient font-serif italic">सुरक्षा मानक</span>
              </>
            ) : language === "hn" ? (
              <>
                Essential Rules & <span className="text-gold-gradient font-serif italic">Safety Standards</span>
              </>
            ) : (
              <>
                Essential Rules & <span className="text-gold-gradient font-serif italic">Safety Standards</span>
              </>
            )}
          </h2>
          <p className="text-[#6B726C] text-base sm:text-lg leading-relaxed">
            {language === "hi"
              ? "कृपया इन सभी गाइडलाइन्स को ध्यान से पढ़ें, खासकर अगर आप नए हैं। यह आपको रिफंड बिना किसी परेशानी के पाने में मदद करेगा।"
              : language === "hn"
              ? "Please read these guidelines carefully, especially if you are new. In rules se refund smoothly process hota hai."
              : "Please read these guidelines carefully, especially if you are new. Following these guidelines ensures smooth and timely refund processing."}
          </p>

          {/* Quick Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setActiveTab("desktop")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === "desktop"
                  ? "bg-[#1A3C34] text-white shadow-md"
                  : "bg-white text-[#6B726C] hover:text-[#1A3C34] border border-[#E2DCD2]"
              }`}
            >
              💻 {language === "hi" ? "Desktop Mode नियम" : "Desktop Mode Rule"}
            </button>
            <button
              onClick={() => setActiveTab("safety")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === "safety"
                  ? "bg-[#1A3C34] text-white shadow-md"
                  : "bg-white text-[#6B726C] hover:text-[#1A3C34] border border-[#E2DCD2]"
              }`}
            >
              🔐 {language === "hi" ? "रिव्यू लिमिट्स (सुरक्षा)" : "Account Safety Limits"}
            </button>
            <button
              onClick={() => setActiveTab("replacement")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === "replacement"
                  ? "bg-[#1A3C34] text-white shadow-md"
                  : "bg-white text-[#6B726C] hover:text-[#1A3C34] border border-[#E2DCD2]"
              }`}
            >
              🔁 {language === "hi" ? "रिटर्न और रिप्लेसमेंट" : "Returns & Replacement"}
            </button>
            <button
              onClick={() => setActiveTab("blocked")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === "blocked"
                  ? "bg-[#1A3C34] text-white shadow-md"
                  : "bg-white text-[#6B726C] hover:text-[#1A3C34] border border-[#E2DCD2]"
              }`}
            >
              ⚠️ {language === "hi" ? "अकाउंट ब्लॉक समाधान" : "Account Blocked Fix"}
            </button>
          </div>
        </MotionFadeIn>

        {/* 4 CORE RULE CARDS (GRID) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* RULE 1: DESKTOP MODE REQUIREMENT */}
          <MotionItem>
            <div
              className={`h-full p-8 sm:p-9 rounded-4xl bg-white border-2 transition-all duration-300 shadow-card flex flex-col justify-between ${
                activeTab === "desktop" ? "border-[#1A3C34] ring-4 ring-[#1A3C34]/10" : "border-[#E2DCD2]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#8FA27A]/20 flex items-center justify-center text-[#1A3C34] shadow-xs">
                    <Monitor className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#EDF2E8] text-[#1A3C34] border border-[#8FA27A]/40">
                    {language === "hi" ? "अनिवार्य नियम" : "Mandatory Rule"}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-black text-[#1A3C34] mb-2">
                  {language === "hi"
                    ? "Desktop Mode क्या है और क्यों ज़रूरी है?"
                    : "What is Desktop Mode & Why Required?"}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B726C] leading-relaxed mb-6">
                  {language === "hi"
                    ? "रेटिंग सिर्फ Desktop Mode में ही करनी होगी। कुछ स्क्रीनशॉट (रिव्यू, डिलीवर्ड, कपड़ों की डील्स) भी Desktop Mode में आवश्यक हैं।"
                    : "Rating must be done strictly in Desktop Mode. Screenshots (review, delivered, clothing deals) must also be captured in desktop mode."}
                </p>

                <div className="space-y-3 p-4 rounded-2xl bg-[#F4F1EB] border border-[#E2DCD2] text-xs">
                  <div className="flex items-start gap-2 text-[#242824]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      {language === "hi"
                        ? "Desktop Mode में पूरा नाम और डिटेल्स दिखते हैं, जिससे फ्रॉड से बचाव होता है।"
                        : "Desktop mode shows your full buyer name, which prevents fraud and confirms verification."}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-[#242824]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      {language === "hi"
                        ? "आप मोबाइल ब्राउज़र (Chrome/Safari) में 'Desktop Site' ऑन करके इस्तेमाल कर सकते हैं।"
                        : "You CAN use a mobile browser (Chrome/Safari) by switching on 'Desktop Site'."}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-rose-700 font-bold">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>
                      {language === "hi"
                        ? "Amazon App से दी गई रेटिंग सख्त अमान्य है। कृपया अमेज़न ऐप का उपयोग न करें।"
                        : "Ratings submitted through the Amazon mobile app are strictly REJECTED."}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2DCD2] text-xs font-bold text-[#1A3C34]">
                ✓ {language === "hi" ? "मान्य: पीसी या मोबाइल ब्राउज़र डेस्कटॉप मोड" : "Valid: PC browser OR Mobile Chrome/Safari with Desktop Mode enabled."}
              </div>
            </div>
          </MotionItem>

          {/* RULE 2: ACCOUNT SAFETY LIMITS */}
          <MotionItem>
            <div
              className={`h-full p-8 sm:p-9 rounded-4xl bg-white border-2 transition-all duration-300 shadow-card flex flex-col justify-between ${
                activeTab === "safety" ? "border-[#C69A2E] ring-4 ring-[#C69A2E]/10" : "border-[#E2DCD2]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#FAF4E6] flex items-center justify-center text-[#C69A2E] shadow-xs">
                    <Lock className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FAF4E6] text-[#9E7B24] border border-[#C69A2E]/40">
                    {language === "hi" ? "अकाउंट सुरक्षा" : "Account Protection"}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-black text-[#1A3C34] mb-2">
                  {language === "hi" ? "अकाउंट सेफ्टी के लिए रिव्यू लिमिट" : "Review Limits for Account Safety"}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B726C] leading-relaxed mb-6">
                  {language === "hi"
                    ? "अमेज़न एल्गोरिदम रिव्यू पैटर्न को ट्रैक करता है। अपने अकाउंट को ब्लॉक होने से बचाने के लिए इन सीमाओं का पालन करें।"
                    : "Amazon algorithms monitor reviewing behavior closely. Follow these limits strictly to protect your shopping account from being blocked."}
                </p>

                <div className="space-y-3 p-4 rounded-2xl bg-[#F4F1EB] border border-[#E2DCD2] text-xs">
                  <div className="flex items-start gap-2 text-[#242824]">
                    <CheckCircle2 className="w-4 h-4 text-[#C69A2E] shrink-0 mt-0.5" />
                    <span>
                      {language === "hi" ? (
                        <><strong>प्रतिदिन केवल 1 रिव्यू:</strong> एक मोबाइल फोन से दिन में केवल 1 रिव्यू दें।</>
                      ) : (
                        <><strong>1 Review Per Day:</strong> Never submit more than 1 review per mobile device per 24 hours.</>
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-[#242824]">
                    <CheckCircle2 className="w-4 h-4 text-[#C69A2E] shrink-0 mt-0.5" />
                    <span>
                      {language === "hi" ? (
                        <><strong>महीने में 5–8 रिव्यू:</strong> एक अकाउंट से महीने में अधिकतम 5–8 रिव्यू ही पोस्ट करें।</>
                      ) : (
                        <><strong>5–8 Reviews Per Month:</strong> Keep monthly reviews capped between 5 to 8 per shopping account.</>
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-[#242824]">
                    <CheckCircle2 className="w-4 h-4 text-[#C69A2E] shrink-0 mt-0.5" />
                    <span>
                      {language === "hi" ? (
                        <><strong>नैचुरल रखें:</strong> अकाउंट को स्वाभाविक बनाए रखने के लिए अपने पर्सनल ऑर्डर्स पर कभी-कभी सामान्य रिव्यू भी दें।</>
                      ) : (
                        <><strong>Keep It Natural:</strong> Post occasional natural reviews on your personal everyday purchases.</>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2DCD2] text-xs font-bold text-[#9E7B24]">
                🛡️ {language === "hi" ? "यह आपके अकाउंट को ब्लॉक होने से 100% सुरक्षित रखता है।" : "Prevents algorithmic review bans and keeps your profile in good standing."}
              </div>
            </div>
          </MotionItem>

          {/* RULE 3: RETURNS & REPLACEMENT NOTICE */}
          <MotionItem>
            <div
              className={`h-full p-8 sm:p-9 rounded-4xl bg-white border-2 transition-all duration-300 shadow-card flex flex-col justify-between ${
                activeTab === "replacement" ? "border-[#C9795A] ring-4 ring-[#C9795A]/10" : "border-[#E2DCD2]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#FDF1EC] flex items-center justify-center text-[#C9795A] shadow-xs">
                    <RotateCcw className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FDF1EC] text-[#A65F43] border border-[#C9795A]/40">
                    {language === "hi" ? "Admin अप्रूवल अनिवार्य" : "Admin Approval Required"}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-black text-[#1A3C34] mb-2">
                  {language === "hi" ? "रिटर्न और रिप्लेसमेंट पॉलिसी" : "Returns & Replacement Policy"}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B726C] leading-relaxed mb-6">
                  {language === "hi" ? (
                    <>क्या खराब प्रोडक्ट को रिटर्न या रिप्लेस कर सकते हैं? <strong>Admin की अनुमति के बिना बिल्कुल नहीं!</strong></>
                  ) : (
                    <>Can I return or replace a faulty product? <strong>NO, not without Admin approval.</strong></>
                  )}
                </p>

                <div className="space-y-3 p-4 rounded-2xl bg-[#F4F1EB] border border-[#E2DCD2] text-xs">
                  <div className="text-xs font-bold text-[#A65F43]">
                    {language === "hi" ? "रिप्लेसमेंट केवल इन मामलों में मान्य है:" : "Replacement Allowed Only For:"}
                  </div>
                  <div className="space-y-1 text-[#242824]">
                    <div>• {language === "hi" ? "डैमेज प्रोडक्ट प्राप्त होना" : "Damaged product received"}</div>
                    <div>• {language === "hi" ? "डिफेक्टिव / खराब प्रोडक्ट" : "Defective / malfunctioning product"}</div>
                    <div>• {language === "hi" ? "गलत प्रोडक्ट या गलत साइज मिलना" : "Incorrect product or size delivered"}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-bold text-[11px]">
                    {language === "hi" ? (
                      <>⚠️ महत्वपूर्ण: रिप्लेसमेंट के बाद Refund Form में पुराना (Original) Order ID ही भरें। नया ID डालने पर रिफंड अमान्य हो जाएगा!</>
                    ) : (
                      <>CRITICAL: If a product is replaced with Admin approval, the Refund Form MUST be filled with the ORIGINAL (Old) Order ID only!</>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2DCD2] text-xs font-bold text-[#A65F43]">
                ⚠️ {language === "hi" ? "अनावश्यक रिटर्न सेलर को भारी नुकसान पहुंचाते हैं।" : "Submitting the new replacement Order ID makes refund processing impossible."}
              </div>
            </div>
          </MotionItem>

          {/* RULE 4: ACCOUNT BLOCKED SOLUTIONS */}
          <MotionItem>
            <div
              className={`h-full p-8 sm:p-9 rounded-4xl bg-white border-2 transition-all duration-300 shadow-card flex flex-col justify-between ${
                activeTab === "blocked" ? "border-emerald-600 ring-4 ring-emerald-600/10" : "border-[#E2DCD2]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-700 shadow-xs">
                    <ShieldAlert className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300">
                    {language === "hi" ? "99% सिद्ध समाधान" : "99% Proven Solution"}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-black text-[#1A3C34] mb-2">
                  {language === "hi" ? "रिव्यू के लिए अकाउंट ब्लॉक हो जाए तो?" : "Account Blocked for Reviews?"}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B726C] leading-relaxed mb-6">
                  {language === "hi"
                    ? "यदि आपका अमेज़न अकाउंट रिव्यू देने से ब्लॉक हो जाता है तो घबराएँ नहीं! हमारे पास 99% मामलों में काम करने वाला समाधान है।"
                    : "If your Amazon account gets blocked from posting reviews, don't panic! We have proven solutions that resolve 99% of cases smoothly."}
                </p>

                <div className="space-y-3 p-4 rounded-2xl bg-[#F4F1EB] border border-[#E2DCD2] text-xs">
                  <div className="font-bold text-emerald-800">
                    {language === "hi" ? "कॉमन समाधान (99% मामलों में):" : "Common Working Solution:"}
                  </div>
                  <div className="space-y-1.5 text-[#242824]">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        {language === "hi" ? (
                          <>किसी दूसरे Amazon अकाउंट (फैमिली/दोस्त) से <strong>Unverified Review</strong> दें (उसी प्रोडक्ट का या बराबर कीमत वाला)।</>
                        ) : (
                          <>Post an <strong>unverified review</strong> from another Amazon account (family/secondary) on the same product or item of equivalent value.</>
                        )}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        {language === "hi" ? (
                          <>यदि Unverified Review भी स्वीकार नहीं होता, तो Admin को सूचित करके प्रोडक्ट रिटर्न करें।</>
                        ) : (
                          <>If unverified review is not accepted by the seller, you will be allowed to return the item after informing the Admin.</>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2DCD2] flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-800">
                  {language === "hi" ? "Admin से तुरंत संपर्क करें" : "Contact Admin Immediately"}
                </span>
                <a
                  href={whatsappBlockedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A3C34] hover:underline"
                >
                  <span>WhatsApp Admin</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </MotionItem>
        </div>

        {/* EMAIL RESPONSE RETENTION NOTICE */}
        <div className="p-6 sm:p-8 rounded-4xl bg-white border-2 border-[#1A3C34] shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#1A3C34] text-white flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-[#C69A2E]" />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-serif font-black text-[#1A3C34]">
                {language === "hi" ? "📧 महत्वपूर्ण ईमेल निर्देश" : "Important Email Response Instructions"}
              </h4>
              <p className="text-xs sm:text-sm text-[#6B726C] leading-relaxed">
                {language === "hi"
                  ? "भुगतान मिलने तक Order या Refund Form का ईमेल कभी डिलीट न करें। अगर रिस्पॉन्स कॉपी डिलीट हो गई, तो होल्ड में पड़े रिफंड की जिम्मेदारी हमारी नहीं होगी!"
                  : "Do NOT delete the Order or Refund Form email response until you have received the payment. If your email response copy is deleted, DirectDeal will not be responsible for any refund placed on hold."}
              </p>
            </div>
          </div>

          <a
            href="/learn#screenshots"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1A3C34] hover:bg-[#122B25] text-white text-xs font-bold uppercase tracking-wider transition-all shrink-0 shadow-sm"
          >
            <span>{language === "hi" ? "सैंपल स्क्रीनशॉट देखें" : "View Sample Screenshots"}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
