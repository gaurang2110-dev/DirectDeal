"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MotionFadeIn, MotionItem } from "./MotionWrapper";
import {
  Calculator,
  Coins,
  BadgePercent,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export function RefundCalculator() {
  const { language } = useLanguage();
  const [dealType, setDealType] = useState<"full" | "less">("less");
  const [productPrice, setProductPrice] = useState<number>(399);
  const [lessAmount, setLessAmount] = useState<number>(50);

  const refundAmount = dealType === "full" ? productPrice : Math.max(0, productPrice - lessAmount);
  const netCost = dealType === "full" ? 0 : lessAmount;
  const savingsPercent = Math.round(((productPrice - netCost) / productPrice) * 100);

  return (
    <div className="p-8 sm:p-10 rounded-4xl bg-white border-2 border-[#1A3C34] shadow-elevation">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-[#E2DCD2]">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF4E6] text-[#9E7B24] text-xs font-bold uppercase tracking-wider mb-2 border border-[#C69A2E]/30">
            <Calculator className="w-3.5 h-3.5" />
            {language === "hi"
              ? "इंटरैक्टिव रिफंड कैलकुलेटर"
              : language === "hn"
              ? "Interactive Refund Calculator"
              : "Interactive Refund Calculator"}
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#1A3C34]">
            {language === "hi"
              ? "फुल रिफंड बनाम LESS रिफंड समझें"
              : language === "hn"
              ? "Full Refund vs LESS Refund Calculator"
              : "Calculate Your Deal Payout & Savings"}
          </h3>
          <p className="text-xs sm:text-sm text-[#6B726C] mt-1">
            {language === "hi"
              ? "देखें कि कैसे ₹100 के प्रोडक्ट पर ₹20 LESS कटने के बाद केवल ₹20 में सामान मिल जाता है।"
              : language === "hn"
              ? "Check karein ki LESS deal mein product kitne discount par padta hai."
              : "See exactly how much you pay upfront, how much is refunded via UPI, and your net cost."}
          </p>
        </div>

        {/* Toggle Deal Mode */}
        <div className="inline-flex p-1.5 bg-[#F4F1EB] rounded-full border border-[#E2DCD2] shrink-0">
          <button
            onClick={() => setDealType("full")}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
              dealType === "full"
                ? "bg-[#1A3C34] text-white shadow-xs"
                : "text-[#6B726C] hover:text-[#1A3C34]"
            }`}
          >
            {language === "hi" ? "✅ 100% फुल रिफंड" : "✅ 100% Full Refund"}
          </button>
          <button
            onClick={() => setDealType("less")}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
              dealType === "less"
                ? "bg-[#C69A2E] text-white shadow-xs"
                : "text-[#6B726C] hover:text-[#1A3C34]"
            }`}
          >
            {language === "hi" ? "⚠️ पार्टियल LESS रिफंड" : "⚠️ Partial (LESS)"}
          </button>
        </div>
      </div>

      {/* Calculator Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-center">
        {/* Sliders Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Slider 1: Product Price */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs sm:text-sm font-bold text-[#1A3C34]">
              <span>
                {language === "hi"
                  ? "प्लेटफ़ॉर्म पर प्रोडक्ट की कीमत (MRP / Deal Price):"
                  : language === "hn"
                  ? "Amazon/Flipkart par Product Price:"
                  : "Product Price on Marketplace (You Pay):"}
              </span>
              <span className="text-lg font-serif font-black text-[#1A3C34] px-3 py-1 bg-[#F4F1EB] rounded-xl border border-[#E2DCD2]">
                ₹{productPrice}
              </span>
            </div>
            <input
              type="range"
              min={99}
              max={2999}
              step={50}
              value={productPrice}
              onChange={(e) => setProductPrice(Number(e.target.value))}
              className="w-full h-2 bg-[#E2DCD2] rounded-lg appearance-none cursor-pointer accent-[#1A3C34]"
            />
            <div className="flex justify-between text-[11px] text-[#777F78]">
              <span>₹99</span>
              <span>₹1,500</span>
              <span>₹2,999</span>
            </div>
          </div>

          {/* Slider 2: LESS Amount (if LESS mode) */}
          {dealType === "less" ? (
            <div className="space-y-2 p-5 rounded-2xl bg-[#FAF4E6]/50 border border-[#C69A2E]/30">
              <div className="flex justify-between items-center text-xs sm:text-sm font-bold text-[#9E7B24]">
                <span>
                  {language === "hi"
                    ? "LESS अमाउंट (सेलर द्वारा काटी जाने वाली राशि):"
                    : language === "hn"
                    ? "LESS Margin (Seller deduction):"
                    : "LESS Deduction Amount (As stated in offer brief):"}
                </span>
                <span className="text-lg font-serif font-black text-[#9E7B24] px-3 py-1 bg-white rounded-xl border border-[#C69A2E]/40">
                  ₹{lessAmount}
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={Math.min(300, productPrice - 10)}
                step={10}
                value={lessAmount}
                onChange={(e) => setLessAmount(Number(e.target.value))}
                className="w-full h-2 bg-[#E2DCD2] rounded-lg appearance-none cursor-pointer accent-[#C69A2E]"
              />
              <p className="text-[11px] text-[#9E7B24]/90">
                📌 {language === "hi"
                  ? "ऑफर पोस्ट में LESS राशि पहले से बता दी जाती है।"
                  : "LESS amount is pre-stated before you request the deal link."}
              </p>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium">
              🎉 <strong>100% Full Refund Deal:</strong> Zero deduction. You receive every single rupee back via UPI after verification!
            </div>
          )}
        </div>

        {/* Results Card (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-[#1A3C34] text-white space-y-4 shadow-card">
          <div className="text-xs font-bold uppercase tracking-wider text-[#C69A2E]">
            {language === "hi" ? "रिफंड समरी" : "Deal Breakdown Summary"}
          </div>

          <div className="space-y-3 divide-y divide-white/10 text-xs">
            <div className="flex justify-between py-1 text-white/80">
              <span>You Pay at Checkout:</span>
              <span className="font-bold text-white">₹{productPrice}</span>
            </div>

            {dealType === "less" && (
              <div className="flex justify-between py-1 text-[#F2A385]">
                <span>LESS Amount Deducted:</span>
                <span className="font-bold">- ₹{lessAmount}</span>
              </div>
            )}

            <div className="flex justify-between py-2 text-sm font-extrabold text-[#C69A2E]">
              <span>Verified Refund via UPI:</span>
              <span className="text-xl font-serif">₹{refundAmount}</span>
            </div>

            <div className="flex justify-between py-2 font-bold text-emerald-300">
              <span>Final Cost to You:</span>
              <span className="text-lg font-serif">
                {netCost === 0 ? "₹0 (FREE!)" : `₹${netCost}`}
              </span>
            </div>
          </div>

          <div className="pt-2">
            <div className="p-3 rounded-xl bg-white/10 text-center text-xs font-semibold text-white/90">
              ✨ You save <strong className="text-[#C69A2E]">{savingsPercent}%</strong> on this purchase!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

