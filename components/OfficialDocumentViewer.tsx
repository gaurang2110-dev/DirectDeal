"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MotionFadeIn, MotionItem } from "./MotionWrapper";
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  Monitor,
  RotateCcw,
  ShieldCheck,
  ExternalLink,
  ChevronDown,
  Sparkles,
  BookOpen,
  Mail,
  Copy,
  Check,
  Phone,
  MessageSquare,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function OfficialDocumentViewer() {
  const { language, setLanguage } = useLanguage();
  const [activeLangTab, setActiveLangTab] = useState<"en" | "hi" | "hn">(language);
  const [copied, setCopied] = useState(false);

  // Sync with global language if changed
  React.useEffect(() => {
    setActiveLangTab(language);
  }, [language]);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const whatsappUrl = getWhatsAppUrl(siteConfig.whatsappMessages.customerInquiry);

  return (
    <section id="official-doc" className="py-24 bg-white relative overflow-hidden border-b border-[#E2DCD2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <MotionFadeIn className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A3C34]/10 text-[#1A3C34] text-xs font-bold uppercase tracking-wider mb-3 border border-[#1A3C34]/20 shadow-2xs">
            <BookOpen className="w-3.5 h-3.5 text-[#C69A2E]" />
            Official Member Handbook
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
            Complete Community <span className="text-gold-gradient font-serif italic">Guidelines Document</span>
          </h2>
          <p className="text-[#6B726C] text-base sm:text-lg leading-relaxed">
            Every operational rule, deadline, Desktop Mode instruction, and safety protocol from the official DirectDeal document in your preferred language.
          </p>

          {/* Language Toggle Pills */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              onClick={() => {
                setActiveLangTab("en");
                setLanguage("en");
              }}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-xs ${
                activeLangTab === "en"
                  ? "bg-[#1A3C34] text-white shadow-md scale-105"
                  : "bg-[#F4F1EB] text-[#242824]/80 hover:bg-[#EAE5DA] border border-[#E2DCD2]"
              }`}
            >
              🇬🇧 English Handbook
            </button>
            <button
              onClick={() => {
                setActiveLangTab("hi");
                setLanguage("hi");
              }}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-xs ${
                activeLangTab === "hi"
                  ? "bg-[#1A3C34] text-white shadow-md scale-105"
                  : "bg-[#F4F1EB] text-[#242824]/80 hover:bg-[#EAE5DA] border border-[#E2DCD2]"
              }`}
            >
              🇮🇳 संपूर्ण हिन्दी गाइड
            </button>
            <button
              onClick={() => {
                setActiveLangTab("hn");
                setLanguage("hn");
              }}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-xs ${
                activeLangTab === "hn"
                  ? "bg-[#1A3C34] text-white shadow-md scale-105"
                  : "bg-[#F4F1EB] text-[#242824]/80 hover:bg-[#EAE5DA] border border-[#E2DCD2]"
              }`}
            >
              💬 Simple Hinglish Guide
            </button>
          </div>
        </MotionFadeIn>

        {/* DOCUMENT CONTAINER CARD */}
        <div className="rounded-4xl border-2 border-[#1A3C34]/30 bg-[#F4F1EB]/80 p-6 sm:p-10 lg:p-12 shadow-elevation relative">
          {/* Top Doc Meta Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-[#E2DCD2] mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#1A3C34] text-white flex items-center justify-center font-serif font-black text-xl shadow-xs">
                DD
              </div>
              <div>
                <div className="text-xs font-bold text-[#8FA27A] uppercase tracking-wider">
                  Official Guidelines & Policy
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-black text-[#1A3C34]">
                  🌟 DIRECTDEAL COMMUNITY
                </h3>
                <p className="text-xs text-[#6B726C]">
                  Admin: Khushi-DirectDeal · Contact DirectDeal
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#E2DCD2] text-xs font-bold text-[#1A3C34] hover:bg-[#F4F1EB] transition-all shadow-2xs"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied Link!" : "Share Guide"}</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1A3C34] text-white text-xs font-bold hover:bg-[#122B25] transition-all shadow-xs"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span>DM Admin</span>
              </a>
            </div>
          </div>

          {/* ============================================================== */}
          {/* CONTENT: ENGLISH HANDBOOK */}
          {/* ============================================================== */}
          {activeLangTab === "en" && (
            <div className="space-y-10 text-[#242824] leading-relaxed">
              {/* Introduction */}
              <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] shadow-2xs">
                <p className="text-sm sm:text-base font-semibold text-[#1A3C34]">
                  Please read these guidelines carefully, especially if you are new. This will help you get your refunds smoothly without delays or complications.
                </p>
              </div>

              {/* 1. About the Group */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">01</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">About the DirectDeal Group</h4>
                </div>
                <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] text-sm space-y-2">
                  <p>
                    This community is dedicated to <strong>Amazon, Flipkart, Nykaa, Myntra, Meesho, Blinkit, Ajio, and FirstCry</strong> product reviews and ratings.
                  </p>
                  <p className="text-[#6B726C]">
                    Members receive selected products for <strong>free (Full Refund)</strong> or at a <strong>very low cost (Partial LESS Refund)</strong> after completing the required genuine review or Desktop Mode rating.
                  </p>
                </div>
              </div>

              {/* 2. 7-Step How to Participate */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">02</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">How to Participate (7 Step Process)</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { step: "1", title: "Check Group Deals", desc: "Browse handpicked product deals posted daily in our community." },
                    { step: "2", title: "DM Admin with Screenshot", desc: "If you like a product, Contact DirectDeal (Khushi-DirectDeal) with the name/screenshot to get the link." },
                    { step: "3", title: "Read Instructions Carefully", desc: "Check seller name, deal type, and Less margin before ordering." },
                    { step: "4", title: "Order on Platform", desc: "Order directly on Amazon/Flipkart using the provided link." },
                    { step: "5", title: "Fill Order Form Immediately", desc: "Fill the DirectDeal Order Form right after checkout to secure your slot." },
                    { step: "6", title: "Give 5-Star Review/Rating (3–5 Days)", desc: "After delivery, submit your 5-star review (70+ words) or Desktop Mode rating within 3–5 days." },
                    { step: "7", title: "Fill Refund Form Once Live", desc: "Once your review is live, fill the Refund Form. Upload Return Window Closed screenshot if requested." },
                  ].map((s) => (
                    <div key={s.step} className="p-5 rounded-2xl bg-white border border-[#E2DCD2] flex items-start gap-3 shadow-2xs">
                      <span className="w-7 h-7 rounded-full bg-[#FAF4E6] text-[#9E7B24] font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#C69A2E]/30">
                        {s.step}
                      </span>
                      <div>
                        <div className="font-bold text-[#1A3C34] text-sm">{s.title}</div>
                        <div className="text-xs text-[#6B726C] mt-0.5">{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Difference Between Rating and Review */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">03</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">Difference Between Rating and Review</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-3xl bg-white border-2 border-[#8FA27A] space-y-3">
                    <div className="font-serif font-black text-lg text-[#1A3C34] flex items-center gap-2">
                      <span>⭐ Written Review</span>
                    </div>
                    <ul className="text-xs space-y-2 text-[#242824]">
                      <li>• Go to Order Details → Write a Product Review</li>
                      <li>• Write 1–2 lines minimum (<strong>70+ words required</strong>)</li>
                      <li>• Give 5 stars and click Submit</li>
                      <li>• Review takes a few days to go live</li>
                      <li>• You will receive an Amazon email confirmation once live</li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-3xl bg-white border-2 border-[#C69A2E] space-y-3">
                    <div className="font-serif font-black text-lg text-[#1A3C34] flex items-center gap-2">
                      <span>⭐ Desktop Rating</span>
                    </div>
                    <ul className="text-xs space-y-2 text-[#242824]">
                      <li>• Only give 5-star rating (no written text required)</li>
                      <li>• <strong>Must be done strictly in Desktop Mode only</strong></li>
                      <li>• Rating via Amazon mobile app is strictly <strong>REJECTED</strong></li>
                      <li>• Desktop Mode displays buyer name, preventing fraud</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 4. Only Order & Exchange Deals */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">04</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">Only Order & Exchange Deals</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-base">📦 What Are Only Order Deals? (Rare)</div>
                    <p className="text-xs text-[#6B726C]">
                      You only place the order. No review and no rating required! In the refund form review link field, simply write: <strong>Only Order Deal</strong>, and upload the delivered screenshot in the review screenshot section.
                    </p>
                  </div>
                  <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-base">🔄 What Are Exchange Deals?</div>
                    <p className="text-xs text-[#6B726C]">
                      You order one product using the link but receive a different item (e.g., Ordered: <strong>Air Pump</strong> → Received: <strong>Dosa Tawa</strong>). You are informed in advance. You must write the review for the <strong>ORDERED item (Air Pump)</strong>.
                    </p>
                  </div>
                </div>
              </div>

              {/* 5. Refund Policy (Full vs LESS) */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">05</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">Refund Policy & Payment Calculations</h4>
                </div>
                <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                      <div className="font-bold text-emerald-900 mb-1">✅ Full Refund (100% Free)</div>
                      <p className="text-emerald-800">You receive back the complete 100% amount you paid on the platform.</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                      <div className="font-bold text-amber-900 mb-1">⚠️ Partial Refund (LESS)</div>
                      <p className="text-amber-800">A small amount is deducted as per guidelines. E.g. Product ₹100, LESS ₹20 → Refund ₹80 (Product costs ₹20!).</p>
                    </div>
                  </div>
                  <div className="text-xs text-[#6B726C] pt-2 border-t border-[#E2DCD2]">
                    💰 <strong>Payment Method:</strong> Approved refunds are sent via UPI or Bank Account after tagging in WhatsApp DM. Share your required details within 7 days of tagging.
                  </div>
                </div>
              </div>

              {/* 6. Returns, Replacements & Original Order ID Rule */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">06</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">Returns, Replacements & Order ID Notice</h4>
                </div>
                <div className="p-6 rounded-3xl bg-white border-2 border-rose-300 space-y-3 text-xs">
                  <div className="font-bold text-rose-900 text-sm">
                    Can I return or replace a faulty product? NO, not without Admin approval!
                  </div>
                  <p className="text-[#242824]">
                    Every return or replacement causes extra costs for sellers. Unnecessary returns will not be allowed. If approved for damaged/defective items:
                  </p>
                  <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 font-bold">
                    ⚠️ CRITICAL RULE: When filling out the Refund Form for a replaced product, the Order ID MUST remain the SAME as the ORIGINAL order filled in the initial order form. If you submit the new replacement Order ID, the refund CANNOT be processed.
                  </div>
                </div>
              </div>

              {/* 7. Email Retention & Account Blocked Fix */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">07</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">Account Blocked (99% Fix) & Email Retention</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-5 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-sm">🚫 Account Blocked for Reviews?</div>
                    <p className="text-[#6B726C]">
                      <strong>99% Proven Solution:</strong> Post an unverified review from another Amazon account (family/secondary) on the same product or item of equal value. If not accepted, return after informing Admin.
                    </p>
                  </div>
                  <div className="p-5 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-sm">📧 Email Retention Notice</div>
                    <p className="text-[#6B726C]">
                      <strong>Never delete</strong> the Order Form or Refund Form email response copy before payment is received. If deleted, we are not responsible for refunds placed on hold!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* CONTENT: HINDI HANDBOOK (VERBATIM FROM DOC) */}
          {/* ============================================================== */}
          {activeLangTab === "hi" && (
            <div className="space-y-10 text-[#242824] leading-relaxed">
              {/* Introduction */}
              <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] shadow-2xs">
                <p className="text-sm sm:text-base font-semibold text-[#1A3C34]">
                  कृपया इन सभी गाइडलाइन्स को ध्यान से पढ़ें, खासकर अगर आप नए हैं। यह आपको रिफंड बिना किसी परेशानी के पाने में मदद करेगा।
                </p>
              </div>

              {/* 1. ग्रुप के बारे में */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">०१</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">📌 ग्रुप के बारे में</h4>
                </div>
                <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] text-sm space-y-2">
                  <p>
                    यह ग्रुप <strong>Amazon / Flipkart / Nykaa / Myntra / Meesho / Blinkit</strong> आदि प्रोडक्ट्स के रिव्यू और रेटिंग के लिए है।
                  </p>
                  <p className="text-[#6B726C]">
                    ग्रुप के मेंबर्स को रिव्यू/रेटिंग पूरा करने के बाद प्रोडक्ट <strong>फ्री (Full Refund)</strong> या <strong>बहुत कम कीमत (Partial LESS Refund)</strong> पर मिल सकता है।
                  </p>
                </div>
              </div>

              {/* 2. कैसे भाग लें (7 स्टेप्स) */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">०२</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">🛒 कैसे भाग लें (How to Participate)</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { step: "१", title: "ग्रुप में डील्स देखें", desc: "ग्रुप में पोस्ट किए गए चुनिंदा प्रोडक्ट्स और डील्स देखें।" },
                    { step: "२", title: "Admin को DM करें", desc: "जो प्रोडक्ट पसंद आए, उसका नाम या स्क्रीनशॉट लेकर DirectDeal (Khushi-DirectDeal) को भेजें।" },
                    { step: "३", title: "निर्देश ध्यान से पढ़ें", desc: "ऑर्डर करने से पहले सभी नियम, शर्तें और सेलर नाम ध्यान से पढ़ें।" },
                    { step: "४", title: "लिंक से ऑर्डर करें", desc: "दिए गए लिंक से ही सीधे शॉपिंग प्लेटफॉर्म पर प्रोडक्ट ऑर्डर करें।" },
                    { step: "५", title: "तुरंत Order Form भरें", desc: "ऑर्डर करने के तुरंत बाद अपना Order Form भरकर स्लॉट सुरक्षित करें।" },
                    { step: "६", title: "५-स्टार रिव्यू या रेटिंग दें (३–५ दिन)", desc: "डिलीवरी के बाद ३–५ दिनों के अंदर 5-स्टार रिव्यू (70+ शब्द) या Desktop Mode रेटिंग दें।" },
                    { step: "७", title: "लाइव होने पर Refund Form भरें", desc: "रिव्यू/रेटिंग लाइव होने के बाद Refund Form भरें। आवश्यकता पड़ने पर Return Window Closed स्क्रीनशॉट लगाएं।" },
                  ].map((s) => (
                    <div key={s.step} className="p-5 rounded-2xl bg-white border border-[#E2DCD2] flex items-start gap-3 shadow-2xs">
                      <span className="w-7 h-7 rounded-full bg-[#FAF4E6] text-[#9E7B24] font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#C69A2E]/30">
                        {s.step}
                      </span>
                      <div>
                        <div className="font-bold text-[#1A3C34] text-sm">{s.title}</div>
                        <div className="text-xs text-[#6B726C] mt-0.5">{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. रेटिंग और रिव्यू में अंतर */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">०३</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">🤔 रेटिंग और रिव्यू में अंतर</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-3xl bg-white border-2 border-[#8FA27A] space-y-3">
                    <div className="font-serif font-black text-lg text-[#1A3C34]">⭐ रिव्यू (Review)</div>
                    <ul className="text-xs space-y-2 text-[#242824]">
                      <li>• Order Details → Write a Product Review पर जाएँ</li>
                      <li>• कम से कम १–२ लाइन (<strong>70+ शब्द</strong>) लिखें</li>
                      <li>• 5-स्टार दें और Submit करें</li>
                      <li>• रिव्यू लाइव होने में कुछ दिन लग सकते हैं</li>
                      <li>• लाइव होने पर आपको अमेज़न से ईमेल नोटिफिकेशन मिलेगा</li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-3xl bg-white border-2 border-[#C69A2E] space-y-3">
                    <div className="font-serif font-black text-lg text-[#1A3C34]">⭐ रेटिंग (Rating)</div>
                    <ul className="text-xs space-y-2 text-[#242824]">
                      <li>• केवल 5-स्टार रेटिंग दें (कोई लिखित कंटेंट नहीं)</li>
                      <li>• <strong>सिर्फ Desktop Mode में करना अनिवार्य है</strong></li>
                      <li>• Amazon App से दी गई रेटिंग <strong>मान्य नहीं होगी</strong></li>
                      <li>• Desktop Mode में पूरा नाम दिखता है, जिससे फ्रॉड से बचाव होता है</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 4. Only Order डील्स & एक्सचेंज डील्स */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">०४</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">📦 Only Order और एक्सचेंज डील्स</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-base">🤔 Only Order Deals क्या होते हैं?</div>
                    <p className="text-xs text-[#6B726C]">
                      आपको सिर्फ प्रोडक्ट ऑर्डर करना है, कोई रिव्यू या रेटिंग नहीं देनी है! सिर्फ Refund Form भरना होता है। Review Link में लिखें: <strong>Only Order Deal</strong> और Review Screenshot में Delivered Screenshot अपलोड करें। ⚠️ ये डील्स बहुत कम आती हैं।
                    </p>
                  </div>
                  <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-base">🔄 एक्सचेंज डील्स क्या होती हैं?</div>
                    <p className="text-xs text-[#6B726C]">
                      आप एक प्रोडक्ट ऑर्डर करते हैं लेकिन डिलीवरी में दूसरा प्रोडक्ट मिलता है (उदा: ऑर्डर: <strong>Air Pump</strong> → प्राप्त: <strong>Dosa Tawa</strong>)। आपको पहले ही सूचित कर दिया जाएगा। रिव्यू आपको <strong>ऑर्डर किए गए प्रोडक्ट (Air Pump)</strong> के लिए ही लिखना है।
                    </p>
                  </div>
                </div>
              </div>

              {/* 5. रिफंड पॉलिसी */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">०५</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">🔁 रिफंड पॉलिसी एवं पेमेंट मेथड</h4>
                </div>
                <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                      <div className="font-bold text-emerald-900 mb-1">✅ फुल रिफंड (Full Refund)</div>
                      <p className="text-emerald-800">आपने जितनी राशि का भुगतान किया है, पूरी राशि (100%) वापस की जाएगी।</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                      <div className="font-bold text-amber-900 mb-1">⚠️ पार्टियल रिफंड (LESS)</div>
                      <p className="text-amber-800">गाइडलाइन्स के अनुसार थोड़ी राशि काटी जाती है। उदा: प्रोडक्ट ₹100, LESS ₹20 → रिफंड ₹80 (प्रोडक्ट पड़ा सिर्फ ₹20 में!)।</p>
                    </div>
                  </div>
                  <div className="text-xs text-[#6B726C] pt-2 border-t border-[#E2DCD2]">
                    💰 <strong>पेमेंट मेथड:</strong> अप्रूव्ड रिफंड UPI या बैंक अकाउंट के माध्यम से किया जाएगा। WhatsApp DM में टैग होने के 7 दिनों के अंदर आवश्यक जानकारी शेयर करें।
                  </div>
                </div>
              </div>

              {/* 6. रिटर्न, रिप्लेसमेंट एवं ऑरिजिनल Order ID नियम */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">०६</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">🔁 रिटर्न और रिप्लेसमेंट पॉलिसी</h4>
                </div>
                <div className="p-6 rounded-3xl bg-white border-2 border-rose-300 space-y-3 text-xs">
                  <div className="font-bold text-rose-900 text-sm">
                    क्या खराब प्रोडक्ट को रिटर्न या रिप्लेस कर सकते हैं? Admin की अनुमति के बिना बिल्कुल नहीं!
                  </div>
                  <p className="text-[#242824]">
                    हर रिटर्न या रिप्लेसमेंट से सेलर को अतिरिक्त खर्च होता है, इसलिए अनावश्यक रिटर्न की अनुमति नहीं दी जाएगी। रिप्लेसमेंट केवल डैमेज, डिफेक्टिव, या गलत प्रोडक्ट/साइज मिलने पर ही मान्य है।
                  </p>
                  <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 font-bold">
                    ⚠️ अत्यंत महत्वपूर्ण नियम: अगर Admin की अनुमति से प्रोडक्ट रिप्लेस किया जाता है, तो Refund Form में पुराना (Original) Order ID ही भरें। रिप्लेस किए गए प्रोडक्ट का नया Order ID भरने पर रिफंड प्रोसेस नहीं किया जाएगा!
                  </div>
                </div>
              </div>

              {/* 7. अकाउंट ब्लॉक समाधान एवं ईमेल सुरक्षा */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">०७</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">🚫 अकाउंट ब्लॉक (99% समाधान) और ईमेल सुरक्षा</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-5 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-sm">🚫 रिव्यू के लिए अकाउंट ब्लॉक हो जाए तो?</div>
                    <p className="text-[#6B726C]">
                      <strong>99% मामलों में समाधान:</strong> किसी दूसरे Amazon अकाउंट (फैमिली/सेकेंडरी) से Unverified Review दें (उसी प्रोडक्ट का या बराबर कीमत वाला)। यदि स्वीकार न हो तो Admin को बताकर रिटर्न करें।
                    </p>
                  </div>
                  <div className="p-5 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-sm">📧 महत्वपूर्ण ईमेल निर्देश</div>
                    <p className="text-[#6B726C]">
                      <strong>भुगतान मिलने तक</strong> Order या Refund Form का ईमेल रिस्पॉन्स कभी डिलीट न करें। अगर रिस्पॉन्स कॉपी डिलीट हो गई, तो होल्ड में पड़े रिफंड की जिम्मेदारी हमारी नहीं होगी!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* CONTENT: HINGLISH HANDBOOK */}
          {/* ============================================================== */}
          {activeLangTab === "hn" && (
            <div className="space-y-10 text-[#242824] leading-relaxed">
              {/* Introduction */}
              <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] shadow-2xs">
                <p className="text-sm sm:text-base font-semibold text-[#1A3C34]">
                  In sabhi guidelines ko carefully read karein, specially agar aap new member hain. Isse aapko verified refund bina kisi issue ke time par mil jayega.
                </p>
              </div>

              {/* 1. Group Ke Baare Mein */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">01</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">DirectDeal Group Ke Baare Mein</h4>
                </div>
                <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] text-sm space-y-2">
                  <p>
                    Ye club <strong>Amazon, Flipkart, Nykaa, Myntra, Meesho, Blinkit</strong> aur other platforms ke product reviews aur ratings ke liye hai.
                  </p>
                  <p className="text-[#6B726C]">
                    Members genuine review ya Desktop rating dekar products <strong>Free (Full Refund)</strong> ya <strong>very low price (LESS Refund)</strong> par praapt kar sakte hain.
                  </p>
                </div>
              </div>

              {/* 2. Kaise Participate Karein */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">02</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">Kaise Participate Karein (7 Easy Steps)</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { step: "1", title: "Group Mein Deals Check Karein", desc: "Daily share hone wale verified product offers dekhein." },
                    { step: "2", title: "Admin Ko DM Karein", desc: "Product pasand aane par DirectDeal (Khushi-DirectDeal) ko screenshot bhej kar order link lein." },
                    { step: "3", title: "Instructions Padhein", desc: "Seller name, review type aur Less amount dhyan se check karein." },
                    { step: "4", title: "Link Se Order Karein", desc: "Diye gaye official link se direct shopping platform par order place karein." },
                    { step: "5", title: "Order Form Turant Bharein", desc: "Order complete hone ke turant baad Order Form bharein aur Order ID submit karein." },
                    { step: "6", title: "5-Star Review / Desktop Rating (3-5 Din)", desc: "Delivery ke 3-5 din baad 70+ words review dein ya Desktop Mode rating karein." },
                    { step: "7", title: "Live Hone Par Refund Form Bharein", desc: "Review live hote hi Refund Form bharein. Return window closed screenshot attach karein." },
                  ].map((s) => (
                    <div key={s.step} className="p-5 rounded-2xl bg-white border border-[#E2DCD2] flex items-start gap-3 shadow-2xs">
                      <span className="w-7 h-7 rounded-full bg-[#FAF4E6] text-[#9E7B24] font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#C69A2E]/30">
                        {s.step}
                      </span>
                      <div>
                        <div className="font-bold text-[#1A3C34] text-sm">{s.title}</div>
                        <div className="text-xs text-[#6B726C] mt-0.5">{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Rating vs Review Difference */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">03</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">Rating Aur Review Mein Kya Difference Hai?</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-3xl bg-white border-2 border-[#8FA27A] space-y-3">
                    <div className="font-serif font-black text-lg text-[#1A3C34]">⭐ Written Review</div>
                    <ul className="text-xs space-y-2 text-[#242824]">
                      <li>• Order Details → Write a Product Review par jayein</li>
                      <li>• Kam se kam 1-2 lines (<strong>70+ words</strong>) likhein</li>
                      <li>• 5 stars dein aur Submit karein</li>
                      <li>• Review live hone par Amazon se confirmation email aata hai</li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-3xl bg-white border-2 border-[#C69A2E] space-y-3">
                    <div className="font-serif font-black text-lg text-[#1A3C34]">⭐ Desktop Mode Rating</div>
                    <ul className="text-xs space-y-2 text-[#242824]">
                      <li>• Sirf 5-star rating deni hai (koi text nahi likhna)</li>
                      <li>• <strong>Sirf Desktop Mode mein hi valid hai</strong></li>
                      <li>• Amazon Mobile App se rating strictly <strong>REJECT</strong> hoti hai</li>
                      <li>• Mobile browser (Chrome/Safari) Desktop Site mode use karein</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 4. Only Order & Exchange Deals */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">04</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">Only Order & Exchange Deals</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-base">📦 Only Order Deals (Very Rare)</div>
                    <p className="text-xs text-[#6B726C]">
                      Aapko sirf order karna hota hai, koi review ya rating nahi deni! Refund form mein Review Link ki jagah <strong>Only Order Deal</strong> likhein aur screenshot upload karein.
                    </p>
                  </div>
                  <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-base">🔄 Exchange Deals Kya Hoti Hain?</div>
                    <p className="text-xs text-[#6B726C]">
                      Aap link se ek product order karte hain lekin deliver doosra product hota hai (Jaise: Order kiya <strong>Air Pump</strong> → Mila <strong>Dosa Tawa</strong>). Review aapko <strong>ORDERED item (Air Pump)</strong> ke liye hi likhna hota hai.
                    </p>
                  </div>
                </div>
              </div>

              {/* 5. Refund Policy */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">05</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">Refund Policy & LESS Calculation</h4>
                </div>
                <div className="p-6 rounded-3xl bg-white border border-[#E2DCD2] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                      <div className="font-bold text-emerald-900 mb-1">✅ Full Refund (100% Money Back)</div>
                      <p className="text-emerald-800">Aapko poora 100% amount UPI ya Bank Account mein wapas milta hai.</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                      <div className="font-bold text-amber-900 mb-1">⚠️ Partial Refund (LESS)</div>
                      <p className="text-amber-800">Thoda sa amount deduct hota hai. Example: ₹100 product, LESS ₹20 → Refund ₹80 (Product pada sirf ₹20 mein!).</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 6. Original Order ID Rule for Replacements */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">06</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">Returns, Replacements & Original Order ID</h4>
                </div>
                <div className="p-6 rounded-3xl bg-white border-2 border-rose-300 space-y-3 text-xs">
                  <div className="font-bold text-rose-900 text-sm">
                    Kya faulty product ko return ya replace kar sakte hain? Admin permission ke bina BILKUL NAHI!
                  </div>
                  <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 font-bold">
                    ⚠️ STRICT RULE: Agar product replace hua hai, toh Refund Form mein ORIGINAL (Purana) Order ID hi bharein! Replaced product ka new Order ID daalne par refund process nahi ho sakega.
                  </div>
                </div>
              </div>

              {/* 7. Account Blocked 99% Fix */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#1A3C34] text-white flex items-center justify-center text-xs font-bold">07</span>
                  <h4 className="text-xl font-serif font-black text-[#1A3C34]">Account Blocked (99% Solution) & Email Copy</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-5 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-sm">🚫 Account Blocked Fix</div>
                    <p className="text-[#6B726C]">
                      Kisi doosre Amazon account se <strong>Unverified Review</strong> submit karein (same product ya same value). Agar accept na ho toh Admin se baat karke return karein.
                    </p>
                  </div>
                  <div className="p-5 rounded-3xl bg-white border border-[#E2DCD2] space-y-2">
                    <div className="font-bold text-[#1A3C34] text-sm">📧 Email Copy Never Delete</div>
                    <p className="text-[#6B726C]">
                      Payment aane tak Order ya Refund form ka email response copy delete na karein. Delete hone par hold refund track nahi ho payega.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Admin Signature Strip */}
          <div className="mt-12 pt-8 border-t border-[#E2DCD2] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B726C]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Official DirectDeal Review & Rating Community Guidelines</span>
            </div>
            <div className="font-bold text-[#1A3C34]">
              Admin: Khushi-DirectDeal · Contact DirectDeal
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

