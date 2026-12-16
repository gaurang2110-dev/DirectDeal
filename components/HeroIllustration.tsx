"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Package,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  Clock,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";

export function HeroIllustration() {
  const [activeBadge, setActiveBadge] = useState<number | null>(null);

  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square flex items-center justify-center p-4">
      {/* Radiant Floating Aura */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-[#8FA27A]/30 to-[#C69A2E]/25 blur-3xl pointer-events-none"
      />

        {/* Decorative Rotating Orbit Rings */}
        <div className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-[#8FA27A]/30 animate-[spin_80s_linear_infinite]" />
        <div className="absolute w-[290px] h-[290px] rounded-full border border-[#C69A2E]/20 animate-[spin_45s_linear_infinite_reverse]" />

        {/* Main Central Visual Stage */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          {/* Central Floating Smartphone Glass Device */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-20 w-72 rounded-4xl bg-white/90 backdrop-blur-xl p-4 shadow-2xl border-2 border-[#1A3C34]/20 ring-8 ring-[#1A3C34]/5"
          >
            {/* Smartphone Speaker Notch */}
            <div className="w-16 h-1 bg-[#1A3C34]/20 rounded-full mx-auto mb-3" />

            {/* Smartphone Screen Content */}
            <div className="space-y-3">
              {/* Header: Verified Deal Broadcast */}
              <div className="flex items-center justify-between pb-2 border-b border-[#E2DCD2]">
                <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded-lg bg-[#1A3C34] text-white flex items-center justify-center text-[10px] font-black">
                      DD
                    </div>
                    <div>
                      <div className="text-[11px] font-extrabold text-[#1A3C34] leading-tight">
                        DirectDeal Offer
                      </div>
                      <div className="text-[9px] text-[#777F78]">Verified Campaign</div>
                    </div>
                  </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                      Slots: 4 Left
                    </span>
                </div>

                      {/* Product Card with Live Offer Math */}
                      <div className="p-3 rounded-2xl bg-[#F4F1EB] border border-[#E2DCD2] space-y-2">
                        <div className="w-full h-28 rounded-xl bg-gradient-to-br from-[#1A3C34]/15 via-[#8FA27A]/20 to-[#C69A2E]/20 flex items-center justify-center relative overflow-hidden group">
                          <Package className="w-12 h-12 text-[#1A3C34] transition-transform duration-300 group-hover:scale-110" />
                          <span className="absolute top-2 left-2 bg-[#1A3C34] text-white text-[9px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                            Amazon Prime Eligible
                          </span>
                          <span className="absolute bottom-2 right-2 bg-[#C69A2E] text-[#1A3C34] text-[9px] font-black px-2 py-0.5 rounded-md shadow-xs">
                            65% LESS
                          </span>
                        </div>

                        <div>
                          <div className="text-xs font-bold text-[#1C201C]">
                            Smart Touch LED Table Lamp
                          </div>
                          <div className="text-[10px] text-[#6B726C]">Home & Living Category</div>
                        </div>

                          {/* Price Calculation Pill */}
                          <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-[#E2DCD2] text-xs">
                            <div>
                              <span className="text-[10px] text-[#777F78] line-through block">MRP ₹1,299</span>
                              <span className="font-extrabold text-[#1A3C34]">Deal: ₹399 Net</span>
                            </div>
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg">
                              Save ₹900
                            </span>
                          </div>
                        </div>

                          {/* Verification Status Banner */}
                          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-[10px] font-medium flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>Step 2 Verified: Ready for purchase</span>
                          </div>
                        </div>
                      </motion.div>

                      {/* FLOATING SATELLITE 1: Verified Delivery (Top-Right) */}
                      <motion.div
                        animate={{ y: [0, -12, 0], x: [0, 6, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                        className="absolute -top-3 -right-2 z-30 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-[#E2DCD2] flex items-center gap-3"
                      >
                          <div className="w-10 h-10 rounded-xl bg-[#8FA27A]/20 flex items-center justify-center text-[#1A3C34] shadow-xs">
                            <Package className="w-5 h-5" />
                          </div>
                          <div>
                              <div className="text-xs font-bold text-[#1C201C]">Verified Package</div>
                              <div className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> Real Order Checked
                              </div>
                            </div>
                          </motion.div>

                          {/* FLOATING SATELLITE 2: Genuine Reviews Policy (Bottom-Left) */}
                          <motion.div
                            animate={{ y: [0, 12, 0], x: [0, -6, 0] }}
                            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                            className="absolute -bottom-3 -left-3 z-30 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-[#E2DCD2] flex items-center gap-3 max-w-[220px]"
                          >
                              <div className="w-10 h-10 rounded-xl bg-[#FAF4E6] flex items-center justify-center text-[#C69A2E] shadow-xs">
                                <ShieldCheck className="w-5 h-5" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-[#1C201C]">100% Genuine Rules</div>
                                <div className="text-[10px] text-[#6B726C] leading-tight">No fake 5-star demands</div>
                              </div>
                          </motion.div>

                          {/* FLOATING SATELLITE 3: Partner Margin Earning (Bottom-Right) */}
                          <motion.div
                            animate={{ scale: [1, 1.06, 1] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute bottom-12 -right-6 z-30 bg-gradient-to-r from-[#1A3C34] to-[#122B25] text-white p-3 rounded-2xl shadow-xl border border-white/15 flex items-center gap-2.5"
                          >
                            <div className="w-8 h-8 rounded-lg bg-[#C69A2E] text-[#1A3C34] flex items-center justify-center font-black text-xs">
                              ₹
                            </div>
                            <div>
                              <div className="text-[10px] text-white/70 uppercase tracking-wider font-semibold">Partner Model</div>
                              <div className="text-xs font-bold text-[#E8BC55]">Choose Your Margin</div>
                            </div>
                          </motion.div>
                  </div>
                </div>
                );
}
