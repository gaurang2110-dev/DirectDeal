"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MotionFadeIn, MotionStaggerContainer, MotionItem, MotionHoverCard } from "./MotionWrapper";
import { siteConfig } from "@/config/site";
import {
  Users,
  TrendingUp,
  Calculator,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  ShieldAlert,
  Sparkles,
  Coins,
  Wallet,
  Clock,
  Layers,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function PartnerCards() {
  const { t } = useLanguage();

  // Active Model Tab: "self-managed" or "network-partner"
  const [activeTab, setActiveTab] = useState<"self-managed" | "network-partner">("self-managed");

  // Interactive Calculator State
  const [marginPerOrder, setMarginPerOrder] = useState<number>(40);
  const [customerCount, setCustomerCount] = useState<number>(35);
  const [ordersPerMonth, setOrdersPerMonth] = useState<number>(2);

  const baseLess = 30;
  const customerTotalLess = baseLess + marginPerOrder;
  const monthlyEarnings = customerCount * ordersPerMonth * marginPerOrder;

  return (
        <section className="py-24 bg-[#F4F1EB] relative overflow-hidden">
          {/* Background Soft Gradients */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#8FA27A]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#C69A2E]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Section Header */}
            <MotionFadeIn className="text-center max-w-3xl mx-auto mb-16">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#C69A2E]/20 text-[#9E7B24] text-xs font-bold uppercase tracking-wider mb-3 border border-[#C69A2E]/30 shadow-2xs">
                  <Coins className="w-3.5 h-3.5 text-[#C69A2E]" />
                  {t.earnPage.tag}
                </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
                    {t.earnPage.title}
                  </h2>
                    <p className="text-[#6B726C] text-base sm:text-lg leading-relaxed">
                      {t.earnPage.subtitle}
                    </p>

                    {/* Interactive Switcher Pill */}
                    <div className="inline-flex items-center p-1.5 bg-white rounded-full border border-[#E2DCD2] shadow-sm mt-8">
                      <button
                        type="button"
                        onClick={() => setActiveTab("self-managed")}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${activeTab === "self-managed"
                            ? "bg-[#1A3C34] text-white shadow-md"
                            : "text-[#6B726C] hover:text-[#1A3C34]"
                          }`}
                      >
                        <Users className="w-4 h-4 text-[#8FA27A]" />
                        <span>Option 1: Self-Managed</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveTab("network-partner")}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${activeTab === "network-partner"
                            ? "bg-[#C69A2E] text-[#1A3C34] shadow-md"
                            : "text-[#6B726C] hover:text-[#1A3C34]"
                          }`}
                      >
                        <TrendingUp className="w-4 h-4 text-[#1A3C34]" />
                        <span>Option 2: Network Partner</span>
                      </button>
                    </div>
                  </MotionFadeIn>

                  {/* 2 Large Partner Option Cards */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
                      {/* OPTION 1: Self-Managed Partner */}
                      <MotionFadeIn direction="up" delay={0.1}>
                          <div
                            className={`h-full p-8 sm:p-10 rounded-4xl bg-white border-2 transition-all duration-300 flex flex-col justify-between ${activeTab === "self-managed"
                                ? "border-[#1A3C34] shadow-elevation ring-4 ring-[#1A3C34]/10"
                                : "border-[#E2DCD2] shadow-card hover:border-[#8FA27A]"
                              }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-3 mb-6">
                                  <div className="w-14 h-14 rounded-2xl bg-[#8FA27A]/20 flex items-center justify-center text-[#1A3C34] shadow-xs">
                                    <Users className="w-7 h-7" />
                                  </div>
                                    <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-[#EDF2E8] text-[#1A3C34] border border-[#8FA27A]/40">
                                      {t.earnPage.option1Badge}
                                    </span>
                                </div>

                                  <div className="text-xs font-bold text-[#8FA27A] uppercase tracking-wider mb-1">
                                    Option 01
                                  </div>
                                  <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#1A3C34] mb-2">
                                    {t.earnPage.option1Title}
                                  </h3>
                                    <p className="text-sm font-bold text-[#1A3C34]/80 mb-3">
                                      {t.earnPage.option1Headline}
                                    </p>
                                      <p className="text-sm text-[#6B726C] leading-relaxed mb-6">
                                        {t.earnPage.option1Desc}
                                      </p>

                                      {/* Workflow Checklist */}
                                      <div className="space-y-2.5 mb-8">
                                        <div className="text-xs font-bold uppercase tracking-wider text-[#1A3C34]">
                                          How You Operate:
                                        </div>
                                              {t.earnPage.option1Steps.slice(0, 5).map((step, idx) => (
                                                <div key={idx} className="flex items-start gap-2.5 text-xs text-[#242824]/90">
                                                  <span className="w-4 h-4 rounded-full bg-[#1A3C34] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                                                    {idx + 1}
                                                  </span>
                                                  <span>{step}</span>
                                                </div>
                                              ))}
                                          </div>

                                            {/* Formula Highlight Box */}
                                            <div className="p-4 rounded-2xl bg-[#FAF4E6] border border-[#C69A2E]/40 text-xs text-[#9E7B24] mb-6 space-y-1">
                                              <div className="font-bold flex items-center gap-1.5 text-[#1A3C34]">
                                                <Sparkles className="w-4 h-4 text-[#C69A2E]" />
                                                <span>Transparent Math Formula:</span>
                                              </div>
                                              <p className="text-[#6B726C]">
                                                <strong className="text-[#1A3C34]">Customer Final LESS</strong> = Base LESS (₹30) + Partner Earning (e.g. ₹40) = ₹70 Customer Discount.
                                              </p>
                                            </div>
                                          </div>

              {/* Action Buttons */ }
                                          <div className="space-y-3 pt-6 border-t border-[#E2DCD2]">
                                            <Link
                                              href="/partner-registration?type=self-managed"
                                              className="flex items-center justify-center gap-2 w-full py-4 px-6 rounded-2xl bg-[#1A3C34] hover:bg-[#122B25] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all group"
                                            >
                                              <span>{t.earnPage.option1Btn}</span>
                                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </Link>

                                            <a
                                              href={siteConfig.googleForms.selfManagedPrefill}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#6B726C] hover:text-[#1A3C34] py-1"
                                            >
                                              <span>Or apply directly via Google Form</span>
                                              <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                          </div>
            </div>
                                    </MotionFadeIn>

                                    {/* OPTION 2: Network Partner */}
                                    <MotionFadeIn direction="up" delay={0.2}>
                                        <div
                                          className={`h-full p-8 sm:p-10 rounded-4xl bg-white border-2 transition-all duration-300 flex flex-col justify-between ${activeTab === "network-partner"
                                              ? "border-[#C69A2E] shadow-elevation ring-4 ring-[#C69A2E]/10"
                                              : "border-[#E2DCD2] shadow-card hover:border-[#C69A2E]"
                                            }`}
                                        >
                                          <div>
                                            <div className="flex items-center justify-between gap-3 mb-6">
                                                <div className="w-14 h-14 rounded-2xl bg-[#FAF4E6] flex items-center justify-center text-[#C69A2E] shadow-xs">
                                                  <TrendingUp className="w-7 h-7" />
                                                </div>
                                                  <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-[#FAF4E6] text-[#9E7B24] border border-[#C69A2E]/40">
                                                    {t.earnPage.option2Badge}
                                                  </span>
                                              </div>

                                                <div className="text-xs font-bold text-[#C69A2E] uppercase tracking-wider mb-1">
                                                  Option 02
                                                </div>
                                                <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#1A3C34] mb-2">
                                                  {t.earnPage.option2Title}
                                                </h3>
                                                  <p className="text-sm font-bold text-[#C69A2E] mb-3">
                                                    {t.earnPage.option2Headline}
                                                  </p>
                                                    <p className="text-sm text-[#6B726C] leading-relaxed mb-6">
                                                      {t.earnPage.option2Desc}
                                                    </p>

                                                    {/* Division of Duties Grid */}
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#F4F1EB] border border-[#E2DCD2] mb-6">
                                                      <div>
                                                          <div className="text-xs font-bold text-[#C9795A] uppercase tracking-wider mb-2 flex items-center gap-1">
                                                            <span>Your Role</span>
                                                          </div>
                                                            <ul className="space-y-1.5 text-xs text-[#242824]/85">
                                                              <li className="flex items-start gap-1.5">
                                                                <CheckCircle2 className="w-3.5 h-3.5 text-[#C9795A] shrink-0 mt-0.5" />
                                                                <span>Nurture customer group</span>
                                                              </li>
                                                              <li className="flex items-start gap-1.5">
                                                                <CheckCircle2 className="w-3.5 h-3.5 text-[#C9795A] shrink-0 mt-0.5" />
                                                                <span>Share approved updates</span>
                                                              </li>
                                                            </ul>
                                                        </div>

                                                        <div>
                                                            <div className="text-xs font-bold text-[#1A3C34] uppercase tracking-wider mb-2 flex items-center gap-1">
                                                              <span>DirectDeal Role</span>
                                                            </div>
                                                              <ul className="space-y-1.5 text-xs text-[#242824]/85">
                                                                <li className="flex items-start gap-1.5">
                                                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                                                  <span>Handle customer queries</span>
                                                                </li>
                                                                <li className="flex items-start gap-1.5">
                                                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                                                  <span>Coordinate order & refunds</span>
                                                                </li>
                                                              </ul>
                                                          </div>
                                                        </div>

                                                        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 mb-6 space-y-1">
                                                          <div className="font-bold flex items-center gap-1.5">
                                                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                                            <span>Zero Operational Overhead:</span>
                                                          </div>
                                                          <p className="text-emerald-800">
                                                            Ideal for admins who want consistent passive referral commissions without managing daily customer messages.
                                                          </p>
                                                        </div>
                                                      </div>

                                                      {/* Action Buttons */}
                                                        <div className="space-y-3 pt-6 border-t border-[#E2DCD2]">
                                                          <Link
                                                            href="/partner-registration?type=network-partner"
                                                            className="flex items-center justify-center gap-2 w-full py-4 px-6 rounded-2xl bg-[#C69A2E] hover:bg-[#9E7B24] text-[#1A3C34] hover:text-white font-bold text-sm shadow-md hover:shadow-lg transition-all group"
                                                          >
                                                            <span>{t.earnPage.option2Btn}</span>
                                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                          </Link>

                                                          <a
                                                            href={siteConfig.googleForms.networkPartnerPrefill}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#6B726C] hover:text-[#1A3C34] py-1"
                                                          >
                                                            <span>Or apply directly via Google Form</span>
                                                            <ExternalLink className="w-3.5 h-3.5" />
                                                          </a>
                                                        </div>
                                                      </div>
                                                    </MotionFadeIn>
                                                  </div>

                                                      {/* INTERACTIVE EARNINGS SIMULATOR WIDGET */}
                                                      <MotionFadeIn delay={0.3} className="mt-16 max-w-4xl mx-auto">
                                                        <div className="p-8 sm:p-10 rounded-4xl bg-white border-2 border-[#1A3C34] shadow-elevation">
                                                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#E2DCD2]">
                                                            <div>
                                                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF4E6] text-[#9E7B24] text-xs font-bold uppercase tracking-wider mb-1">
                                                                <Calculator className="w-3.5 h-3.5 text-[#C69A2E]" />
                                                                Interactive Simulator
                                                              </span>
                                                              <h3 className="text-2xl font-serif font-black text-[#1A3C34]">
                                                                Simulate Your Potential Monthly Commission
                                                              </h3>
                                                            </div>

                                                            <div className="text-right sm:text-right">
                                                              <div className="text-xs text-[#6B726C] uppercase font-bold tracking-wider">Estimated Earning</div>
                                                              <div className="text-3xl sm:text-4xl font-serif font-black text-emerald-700">
                                                                ₹{monthlyEarnings.toLocaleString("en-IN")}
                                                                <span className="text-xs text-[#6B726C] font-sans font-medium">/mo</span>
                                                              </div>
                                                            </div>
                                                          </div>

                                                          {/* 3 Interactive Sliders */}
                                                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                                                            {/* Slider 1: Margin Per Order */}
                                                            <div className="p-4 rounded-2xl bg-[#F4F1EB] border border-[#E2DCD2] space-y-2">
                                                              <div className="flex justify-between text-xs font-bold text-[#1A3C34]">
                                                                <span>Your Earning / Order</span>
                                                                <span className="text-sm font-extrabold text-[#C69A2E]">₹{marginPerOrder}</span>
                                                              </div>
                                                              <input
                                                                type="range"
                                                                min={10}
                                                                max={80}
                                                                step={5}
                                                                value={marginPerOrder}
                                                                onChange={(e) => setMarginPerOrder(Number(e.target.value))}
                                                                className="w-full accent-[#1A3C34] cursor-pointer"
                                                              />
                                                              <div className="flex justify-between text-[10px] text-[#777F78]">
                                                                <span>₹10 (Competitive)</span>
                                                                <span>₹80 (Premium)</span>
                                                              </div>
                                                            </div>

                                                            {/* Slider 2: Customer Network Count */}
                                                            <div className="p-4 rounded-2xl bg-[#F4F1EB] border border-[#E2DCD2] space-y-2">
                                                              <div className="flex justify-between text-xs font-bold text-[#1A3C34]">
                                                                <span>Active Buyers</span>
                                                                <span className="text-sm font-extrabold text-[#1A3C34]">{customerCount} Members</span>
                                                              </div>
                                                              <input
                                                                type="range"
                                                                min={5}
                                                                max={150}
                                                                step={5}
                                                                value={customerCount}
                                                                onChange={(e) => setCustomerCount(Number(e.target.value))}
                                                                className="w-full accent-[#1A3C34] cursor-pointer"
                                                              />
                                                              <div className="flex justify-between text-[10px] text-[#777F78]">
                                                                <span>5 Members</span>
                                                                <span>150+ Members</span>
                                                              </div>
                                                            </div>

                                                            {/* Slider 3: Orders Per Month */}
                                                            <div className="p-4 rounded-2xl bg-[#F4F1EB] border border-[#E2DCD2] space-y-2">
                                                              <div className="flex justify-between text-xs font-bold text-[#1A3C34]">
                                                                <span>Orders / Buyer / Mo</span>
                                                                <span className="text-sm font-extrabold text-[#1A3C34]">{ordersPerMonth} Orders</span>
                                                              </div>
                                                              <input
                                                                type="range"
                                                                min={1}
                                                                max={6}
                                                                step={1}
                                                                value={ordersPerMonth}
                                                                onChange={(e) => setOrdersPerMonth(Number(e.target.value))}
                                                                className="w-full accent-[#1A3C34] cursor-pointer"
                                                              />
                                                              <div className="flex justify-between text-[10px] text-[#777F78]">
                                                                <span>1 Order</span>
                                                                <span>6 Orders</span>
                                                              </div>
                                                            </div>
                                                          </div>

                                                          {/* Simulator Explanation Footnote */}
                                                          <div className="mt-6 pt-4 border-t border-[#E2DCD2] flex flex-col sm:flex-row items-center justify-between text-xs text-[#6B726C] gap-3">
                                                            <span>
                                                              Calculation: <strong>{customerCount} buyers</strong> × <strong>{ordersPerMonth} orders</strong> × <strong>₹{marginPerOrder} margin</strong> = <strong className="text-emerald-700">₹{monthlyEarnings.toLocaleString("en-IN")}</strong>.
                                                            </span>
                                                            <span className="font-semibold text-[#1A3C34]">Subject to product availability & approval</span>
                                                          </div>
                                                        </div>
                                                      </MotionFadeIn>

                                                      {/* Compliance Guarantee Banner */}
                                                      <div className="mt-12 max-w-3xl mx-auto p-4 rounded-2xl bg-white border border-[#E2DCD2] flex items-center gap-3 shadow-2xs">
                                                        <ShieldAlert className="w-5 h-5 text-[#C69A2E] shrink-0" />
                                                        <p className="text-xs text-[#6B726C] leading-relaxed">
                                                          {t.earnPage.noGuaranteeNote}
                                                        </p>
                                                      </div>
                                                    </div>
                                                  </section>
                                                  );
}
