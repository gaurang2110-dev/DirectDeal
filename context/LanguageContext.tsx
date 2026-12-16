"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Language, Translations, translations } from "@/lib/translations";

export type UILanguage = "en" | "hi";

interface LanguageContextType {
  language: Language;
  uiLanguage: UILanguage;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<UILanguage>("en");

  useEffect(() => {
    const saved = localStorage.getItem("directdeal_lang");
    if (saved === "hi" || saved === "en") {
      setLanguageState(saved);
      document.documentElement.lang = saved;
    } else if (saved === "hn") {
      setLanguageState("en");
      document.documentElement.lang = "en";
    }
  }, []);

  const setLanguage = (lang: Language) => {
    const normalized: UILanguage = lang === "hi" ? "hi" : "en";
    setLanguageState(normalized);
    if (typeof window !== "undefined") {
      localStorage.setItem("directdeal_lang", normalized);
      document.documentElement.lang = normalized;
    }
  };

  const t = translations[language] || translations.en;

  return (
    <LanguageContext.Provider value={{ language, uiLanguage: language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
