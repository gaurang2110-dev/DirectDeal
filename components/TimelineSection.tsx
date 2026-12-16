"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MotionFadeIn, MotionStaggerContainer, MotionItem, MotionHoverCard } from "./MotionWrapper";
import {
  Compass,
  FileText,
  ShoppingCart,
  Send,
  CheckCircle,
  Gift,
  AlertTriangle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export function TimelineSection() {
  const { t } = useLanguage();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const steps = [
    {
      num: "01",
      icon: Compass,
      title: t.howSteps.step1Title,
      desc: t.howSteps.step1Desc,
      highlight: "Start Here",
      gradient: "from-[#1A3C34]/10 to-[#8FA27A]/20",
    },
    {
      num: "02",
      icon: FileText,
      title: t.howSteps.step2Title,
      desc: t.howSteps.step2Desc,
      highlight: "Must Read",
      gradient: "from-[#C69A2E]/15 to-[#FAF4E6]",
      crucial: true,
    },
    {
      num: "03",
      icon: ShoppingCart,
      title: t.howSteps.step3Title,
      desc: t.howSteps.step3Desc,
      highlight: "Marketplace",
      gradient: "from-[#1A3C34]/10 to-[#122B25]/20",
    },
    {
      num: "04",
      icon: Send,
      title: t.howSteps.step4Title,
      desc: t.howSteps.step4Desc,
      highlight: "Proof Upload",
      gradient: "from-[#8FA27A]/15 to-white",
    },
    {
      num: "05",
      icon: CheckCircle,
      title: t.howSteps.step5Title,
      desc: t.howSteps.step5Desc,
      highlight: "Human Audit",
      gradient: "from-emerald-500/10 to-white",
    },
    {
      num: "06",
      icon: Gift,
      title: t.howSteps.step6Title,
      desc: t.howSteps.step6Desc,
      highlight: "Direct Credit",
      gradient: "from-[#C69A2E]/20 to-white",
    },
  ];

  return (
      <section className="py-24 bg-[#F4F1EB] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
              <MotionFadeIn className="text-center max-w-3xl mx-auto mb-20">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#8FA27A]/20 text-[#1A3C34] text-xs font-bold uppercase tracking-wider mb-3 border border-[#8FA27A]/30">
                  <Sparkles className="w-3.5 h-3.5 text-[#C69A2E]" />
                  {t.howSteps.tag}
                </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
                    {t.howSteps.title}
                  </h2>
                    <p className="text-[#6B726C] text-base sm:text-lg leading-relaxed">
                      {t.howSteps.subtitle}
                    </p>
                  </MotionFadeIn>

                    {/* 6 Step Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                      {steps.map((step, idx) => {
                        const Icon = step.icon;
                        const isImportant = step.crucial;

                        return (
                          <MotionItem key={step.num}>
                            <div
                            onMouseLeave={() => setHoveredIdx(null)}
                            className={`relative h-full p-7 sm:p-8 rounded-4xl transition-all duration-300 flex flex-col justify-between ${isImportant
                                  ? "bg-white border-2 border-[#C69A2E] shadow-elevation ring-4 ring-[#C69A2E]/10"
                                  : "bg-white border border-[#E2DCD2] shadow-card hover:shadow-elevation hover:border-[#8FA27A]"
                              }`}
                >
                  <div>
                    {/* Header: Number & Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="text-4xl sm:text-5xl font-serif font-black text-[#1A3C34]/15">
                        {step.num}
                      </div>
                      <span
                        className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                          isImportant
                            ? "bg-[#FAF4E6] text-[#9E7B24] border border-[#C69A2E]/40"
                            : "bg-[#EDF2E8] text-[#1A3C34]"
                        }`}
                      >
                        {step.highlight}
                      </span>
                    </div>

                    {/* Icon in Circle */}
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-xs ${
                        isImportant
                          ? "bg-[#FAF4E6] text-[#C69A2E]"
                          : "bg-[#8FA27A]/15 text-[#1A3C34]"
                      }`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                              {/* Step Title */}
                              <h3 className="text-xl sm:text-2xl font-serif font-black text-[#1A3C34] mb-3">
                                {step.title}
                              </h3>

                              {/* Description */}
                              <p className="text-sm text-[#242824]/80 leading-relaxed">
                                {step.desc}
                              </p>
                            </div>

                            {isImportant && (
                              <div className="mt-6 pt-4 border-t border-[#E2DCD2] flex items-center gap-2 text-xs font-bold text-[#C9795A]">
                                <AlertTriangle className="w-4 h-4 shrink-0" />
                                <span>Always read offer conditions before ordering</span>
                              </div>
                            )}
                          </div>
              </MotionItem>
                    );
          })}
                </div>

                      {/* Caution Note Banner */}
                      <MotionFadeIn delay={0.2} className="mt-14 max-w-4xl mx-auto">
                        <div className="p-6 sm:p-7 rounded-3xl bg-[#FDF1EC] border-2 border-[#C9795A]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-sm">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-[#C9795A] text-white flex items-center justify-center shrink-0">
                              <AlertTriangle className="w-6 h-6" />
                            </div>
                            <div className="space-y-1">
                              <div className="text-sm font-bold text-[#A65F43] uppercase tracking-wider">
                                Important Golden Rule
                              </div>
                              <p className="text-xs sm:text-sm text-[#242824]/90 font-medium leading-relaxed">
                                {t.howSteps.cautionNote}
                              </p>
                            </div>
                          </div>

                          <Link
                            href="/how-it-works"
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#C9795A]/40 text-xs font-bold text-[#A65F43] hover:bg-[#FDF1EC] shrink-0 shadow-2xs"
                          >
                            <span>Full Guide</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </MotionFadeIn>
                    </div>
                  </section>
                  );
}
