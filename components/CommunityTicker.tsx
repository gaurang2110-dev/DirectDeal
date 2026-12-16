"use client";

import React from "react";
import { ShieldCheck, Sparkles, TrendingUp, CheckCircle2, Zap } from "lucide-react";

export function CommunityTicker() {
  const tickerItems = [
    { text: "100% Transparent Deals", icon: ShieldCheck, color: "text-[#C69A2E]" },
    { text: "No Fake 5-Star Requirements", icon: CheckCircle2, color: "text-emerald-400" },
    { text: "Option 1: Choose Your Own Margin", icon: TrendingUp, color: "text-[#E8BC55]" },
    { text: "Option 2: 100% Hands-Free Network Partner", icon: Sparkles, color: "text-emerald-300" },
    { text: "Amazon · Flipkart · Meesho Eligible", icon: Zap, color: "text-[#8FA27A]" },
    { text: "Verified Order Settlements", icon: CheckCircle2, color: "text-emerald-400" },
  ];

  return (
    <div className="w-full bg-[#122B25] border-y border-white/10 py-2.5 overflow-hidden text-xs text-white/90">
      <div className="flex w-max animate-marquee space-x-8">
        {[...tickerItems, ...tickerItems].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-2 font-medium shrink-0">
              <Icon className={`w-3.5 h-3.5 ${item.color}`} />
              <span>{item.text}</span>
              <span className="text-white/20 mx-3">•</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

