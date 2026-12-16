"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Language } from "@/lib/translations";
import { Globe } from "lucide-react";

interface LanguageSwitcherProps {
  className?: string;
  variant?: "pill" | "compact";
}

export function LanguageSwitcher({ className = "", variant = "pill" }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  const options: { id: Language; label: string; sub: string }[] = [
    { id: "en", label: "English", sub: "EN" },
    { id: "hi", label: "हिन्दी", sub: "HI" },
    { id: "hn", label: "Hinglish", sub: "HN" },
  ];

  if (variant === "compact") {
    return (
      <div className={`inline-flex items-center gap-1 p-1 bg-white/80 rounded-full border border-warm-border shadow-xs ${className}`}>
        <Globe className="w-3.5 h-3.5 text-forest ml-1.5" />
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setLanguage(opt.id)}
            className={`px-2 py-1 text-xs font-medium rounded-full transition-all ${
              language === opt.id
                ? "bg-forest text-white shadow-xs"
                : "text-textMuted hover:text-forest hover:bg-forest/5"
            }`}
          >
            {opt.sub}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1 p-1 bg-[#EAE5DA]/70 backdrop-blur-xs rounded-full border border-[#E2DCD2] ${className}`}>
      <div className="flex items-center gap-1 pl-2 pr-1 text-forest text-xs font-semibold">
        <Globe className="w-3.5 h-3.5 text-forest" />
      </div>
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => setLanguage(opt.id)}
          className={`px-2.5 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
            language === opt.id
              ? "bg-[#1A3C34] text-white shadow-xs font-semibold"
              : "text-[#242824]/75 hover:text-[#1A3C34] hover:bg-white/60"
          }`}
          title={`Switch language to ${opt.label}`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

