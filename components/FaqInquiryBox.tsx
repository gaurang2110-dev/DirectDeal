"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function FaqInquiryBox() {
  const { uiLanguage: language } = useLanguage();
  const [question, setQuestion] = useState("");

  const quickTopics = [
    {
      en: "How do I get my first deal link?",
      hi: "पहली डील का लिंक कैसे मिलेगा?",
    },
    {
      en: "Desktop Mode help",
      hi: "Desktop Mode कैसे ऑन करें?",
    },
    {
      en: "Refund status / form help",
      hi: "रिफंड फॉर्म या स्टेटस की जानकारी चाहिए",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = question.trim();
    const message = trimmed
      ? `Hello Khushi-DirectDeal, I have a question: ${trimmed}`
      : siteConfig.whatsappMessages.generalQuestion;
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface rounded-xl border border-outline-variant p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md shadow-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs">
        <div className="flex items-center gap-gutter-sm">
          <span className="w-9 h-9 rounded-full bg-primary/15 border border-primary/40 text-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              live_help
            </span>
          </span>
          <div>
            <h3 className="font-headline text-title-md text-on-surface">
              {language === "hi"
                ? "कोई और सवाल पूछना चाहते हैं?"
                : "Have Another Question? Ask DirectDeal Directly"}
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              {language === "hi"
                ? "अपना सवाल लिखें और सीधे WhatsApp पर Khushi-DirectDeal को भेजें।"
                : "Type your inquiry below and send it straight to Khushi-DirectDeal on WhatsApp."}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Starter Chips */}
      <div className="flex flex-wrap gap-gutter-xs">
        {quickTopics.map((topic, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setQuestion(topic[language])}
            className="px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-label-sm font-label text-on-surface-variant hover:border-primary hover:text-primary transition-colors"
          >
            + {topic[language]}
          </button>
        ))}
      </div>

      {/* Input + Direct WhatsApp Send Button */}
      <div className="flex flex-col sm:flex-row gap-gutter-sm">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={
            language === "hi"
              ? "यहाँ अपना सवाल लिखें (जैसे: क्या Flipkart के लिए भी Desktop Mode ज़रूरी है?)..."
              : "Type your question here (e.g. How do I check my refund window?)..."
          }
          aria-label={language === "hi" ? "अपना सवाल लिखें" : "Your inquiry for DirectDeal"}
          className="flex-1 px-4 py-3 rounded-full bg-deep-forest-green border border-outline-variant text-on-surface placeholder-on-surface-variant font-body text-body-sm focus:border-primary focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-gutter-xs px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors shrink-0 shadow-sm"
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            send
          </span>
          <span>
            {language === "hi" ? "WhatsApp पर भेजें" : "Contact DirectDeal"}
          </span>
        </button>
      </div>
    </form>
  );
}

