"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MotionFadeIn } from "./MotionWrapper";
import { RatingVsReviewSection } from "./RatingVsReviewSection";
import { RefundCalculator } from "./RefundCalculator";
import { RulesAndGuidelinesSection } from "./RulesAndGuidelinesSection";
import { DealJourneySimulator } from "./DealJourneySimulator";
import { OfficialDocumentViewer } from "./OfficialDocumentViewer";
import {
  Calculator,
  Scale,
  ShieldAlert,
  Smartphone,
  BookOpen,
  Sparkles,
  ChevronRight,
  Layers,
} from "lucide-react";

export function InteractiveToolsHub() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"calc" | "rating-review" | "safety" | "simulator" | "doc">("calc");

  const tabs = [
    {
      id: "calc",
      labelEn: "🧮 Refund Calculator",
      labelHi: "🧮 रिफंड कैलकुलेटर",
      labelHn: "🧮 Refund Calculator",
      desc: "Full vs LESS Payout Math",
    },
    {
      id: "rating-review",
      labelEn: "⚖️ Rating vs Review",
      labelHi: "⚖️ रेटिंग बनाम रिव्यू",
      labelHn: "⚖️ Rating vs Review",
      desc: "70+ Words vs Desktop Mode",
    },
    {
      id: "safety",
      labelEn: "🛡️ Safety & Rules",
      labelHi: "🛡️ सुरक्षा एवं नियम",
      labelHn: "🛡️ Safety & 99% Fix",
      desc: "Account Limits & Original Order ID",
    },
    {
      id: "simulator",
      labelEn: "📱 Smartphone Simulator",
      labelHi: "📱 फोन सिम्युलेटर",
      labelHn: "📱 Phone Simulator",
      desc: "Live 6-Step Visual Demo",
    },
    {
      id: "doc",
      labelEn: "📖 Official Handbook",
      labelHi: "📖 सम्पूर्ण गाइड (Doc)",
      labelHn: "📖 Official Guidelines",
      desc: "Verbatim Document in EN / HI / HN",
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-white relative border-b border-[#E2DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A3C34]/10 text-[#1A3C34] text-xs font-bold uppercase tracking-wider mb-3 border border-[#1A3C34]/20 shadow-2xs">
            <Layers className="w-3.5 h-3.5 text-[#C69A2E]" />
            {language === "hi" ? "इंटरैक्टिव टूल्स एवं गाइड हब" : "DirectDeal Interactive Tools Hub"}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
            {language === "hi" ? (
              <>
                सभी टूल्स और नियम <span className="text-gold-gradient font-serif italic">एक ही जगह</span>
              </>
            ) : (
              <>
                Explore Tools & Rules <span className="text-gold-gradient font-serif italic">In One Clean Hub</span>
              </>
            )}
          </h2>
          <p className="text-sm sm:text-base text-[#6B726C] max-w-2xl mx-auto font-medium leading-relaxed">
            {language === "hi"
              ? "बिना लंबे स्क्रॉल के किसी भी टूल, कैलकुलेटर या नियम को तुरंत एक क्लिक में देखें।"
              : "Switch instantly between our live payout calculator, Desktop Mode rules, phone simulator, and full document without endless scrolling."}
          </p>

          {/* Clean Segmented Tab Buttons Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-8">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const label = language === "hi" ? tab.labelHi : language === "hn" ? tab.labelHn : tab.labelEn;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`px-4 sm:px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all flex flex-col items-center sm:items-start text-left shadow-2xs ${
                    isActive
                      ? "bg-[#1A3C34] text-white shadow-md scale-102 ring-2 ring-[#C69A2E]/50"
                      : "bg-[#F4F1EB] text-[#242824]/80 hover:bg-[#EAE5DA] hover:text-[#1A3C34] border border-[#E2DCD2]"
                  }`}
                >
                  <span className="font-extrabold">{label}</span>
                  <span className={`text-[10px] hidden sm:block font-medium ${isActive ? "text-[#C69A2E]" : "text-[#777F78]"}`}>
                    {tab.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Panels */}
        <div className="mt-8 transition-all duration-300">
          {/* TAB 1: REFUND CALCULATOR */}
          {activeTab === "calc" && (
            <div className="max-w-5xl mx-auto animate-fadeIn">
              <RefundCalculator />
            </div>
          )}

          {/* TAB 2: RATING VS REVIEW */}
          {activeTab === "rating-review" && (
            <div className="max-w-6xl mx-auto animate-fadeIn">
              <RatingVsReviewSection />
            </div>
          )}

          {/* TAB 3: SAFETY & RULES */}
          {activeTab === "safety" && (
            <div className="max-w-6xl mx-auto animate-fadeIn">
              <RulesAndGuidelinesSection />
            </div>
          )}

          {/* TAB 4: SMARTPHONE SIMULATOR */}
          {activeTab === "simulator" && (
            <div className="max-w-6xl mx-auto p-6 sm:p-10 rounded-4xl bg-[#F4F1EB] border border-[#E2DCD2] shadow-card animate-fadeIn">
              <DealJourneySimulator />
            </div>
          )}

          {/* TAB 5: OFFICIAL DOCUMENT VIEWER */}
          {activeTab === "doc" && (
            <div className="max-w-6xl mx-auto animate-fadeIn">
              <OfficialDocumentViewer />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

