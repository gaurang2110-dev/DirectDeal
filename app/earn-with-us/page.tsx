"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PartnerCards } from "@/components/PartnerCards";
import { MotionFadeIn } from "@/components/MotionWrapper";
import { siteConfig } from "@/config/site";
import {
  Users,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  FileText,
  ExternalLink,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function EarnWithUsPage() {
  const { t } = useLanguage();

  return (
    <div className="py-16 bg-[#F4F1EB] text-[#242824]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Core Partner Cards & Calculator */}
        <PartnerCards />

        {/* SIDE-BY-SIDE COMPARISON TABLE */}
        <div className="my-20 max-w-5xl mx-auto">
              <MotionFadeIn className="text-center mb-12">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A3C34]/10 text-[#1A3C34] text-xs font-bold uppercase tracking-wider mb-2 border border-[#1A3C34]/20">
                  <Sparkles className="w-3.5 h-3.5 text-[#C69A2E]" />
                  Comparison Table
                </span>
                  <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#1A3C34]">
                    Which Model is <span className="text-gold-gradient font-serif italic">Right for You?</span>
                  </h2>
                    <p className="text-xs sm:text-sm text-[#6B726C] mt-1">
                      Compare operational commitments, margin controls, and customer interactions.
                    </p>
                  </MotionFadeIn>

                  <div className="overflow-x-auto rounded-3xl border border-[#E2DCD2] bg-white shadow-card">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#1A3C34] text-white">
                          <th className="p-4 sm:p-5 font-serif font-bold">Feature</th>
                          <th className="p-4 sm:p-5 font-serif font-bold text-[#8FA27A]">Option 1: Self-Managed</th>
                          <th className="p-4 sm:p-5 font-serif font-bold text-[#C69A2E]">Option 2: Network Partner</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2DCD2] text-[#242824]/85">
                        <tr className="hover:bg-[#F4F1EB]/50">
                          <td className="p-4 sm:p-5 font-bold text-[#1A3C34]">Best Suited For</td>
                          <td className="p-4 sm:p-5">Individuals with daily time to manage referrals</td>
                          <td className="p-4 sm:p-5">Group owners/admins with busy schedules</td>
                        </tr>
                        <tr className="hover:bg-[#F4F1EB]/50">
                          <td className="p-4 sm:p-5 font-bold text-[#1A3C34]">Earning Control</td>
                          <td className="p-4 sm:p-5 font-semibold text-emerald-800">You choose your per-order margin</td>
                          <td className="p-4 sm:p-5">Pre-agreed commission per verified order</td>
                        </tr>
                        <tr className="hover:bg-[#F4F1EB]/50">
                          <td className="p-4 sm:p-5 font-bold text-[#1A3C34]">Customer Queries</td>
                          <td className="p-4 sm:p-5">Handled directly by you</td>
                          <td className="p-4 sm:p-5 font-semibold text-emerald-800">100% Handled by DirectDeal team</td>
                        </tr>
                        <tr className="hover:bg-[#F4F1EB]/50">
                          <td className="p-4 sm:p-5 font-bold text-[#1A3C34]">Order Verification</td>
                          <td className="p-4 sm:p-5">You collect and submit Order IDs</td>
                          <td className="p-4 sm:p-5 font-semibold text-emerald-800">DirectDeal collects and tracks orders</td>
                        </tr>
                        <tr className="hover:bg-[#F4F1EB]/50">
                          <td className="p-4 sm:p-5 font-bold text-[#1A3C34]">Refund Coordination</td>
                          <td className="p-4 sm:p-5">Partner coordinates with customer</td>
                          <td className="p-4 sm:p-5 font-semibold text-emerald-800">DirectDeal coordinates directly</td>
                        </tr>
                        <tr className="hover:bg-[#F4F1EB]/50">
                          <td className="p-4 sm:p-5 font-bold text-[#1A3C34]">Inventory / Upfront Cost</td>
                          <td className="p-4 sm:p-5 text-emerald-700 font-bold">₹0 (Zero inventory)</td>
                          <td className="p-4 sm:p-5 text-emerald-700 font-bold">₹0 (Zero inventory)</td>
                        </tr>
                        <tr className="hover:bg-[#F4F1EB]/50 bg-[#FAF4E6]/30">
                          <td className="p-4 sm:p-5 font-bold text-[#1A3C34]">How to Apply</td>
                          <td className="p-4 sm:p-5">
                            <Link
                              href="/partner-registration?type=self-managed"
                              className="font-bold text-[#1A3C34] hover:underline flex items-center gap-1"
                            >
                              <span>Apply Option 1</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </td>
                          <td className="p-4 sm:p-5">
                            <Link
                              href="/partner-registration?type=network-partner"
                              className="font-bold text-[#9E7B24] hover:underline flex items-center gap-1"
                            >
                              <span>Apply Option 2</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* REGISTRATION ROADMAP BANNER */}
                <div className="max-w-4xl mx-auto p-8 sm:p-10 rounded-3xl bg-[#1A3C34] text-white flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-2 text-center md:text-left">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[#C69A2E] text-xs font-bold uppercase tracking-wider">
                      Ready to Onboard?
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold">
                      Complete the Partner Registration
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 max-w-md">
                      Choose your model, fill out the official Google Form, and our partnership manager will connect with you on WhatsApp within 24 hours.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
                    <Link
                      href="/partner-registration"
                      className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C69A2E] hover:bg-[#9E7B24] text-[#1A3C34] hover:text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
                    >
                      <span>Go to Registration</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            );
}

