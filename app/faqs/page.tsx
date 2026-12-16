"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { faqsData } from "@/data/directdealContent";
import { InlineScreenshotStrip } from "@/components/InlineScreenshotStrip";
import { FaqInquiryBox } from "@/components/FaqInquiryBox";

export default function FaqsPage() {
  const { uiLanguage: language } = useLanguage();
  const [category, setCategory] = useState<"all" | "guidelines" | "customer" | "partner">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const tabs: { id: "all" | "guidelines" | "customer" | "partner"; label: Record<"en" | "hi", string> }[] = [
    { id: "all", label: { en: "All Questions", hi: "सभी सवाल" } },
    { id: "guidelines", label: { en: "Guidelines & Safety", hi: "नियम एवं सुरक्षा" } },
    { id: "customer", label: { en: "Customer Process", hi: "ग्राहक प्रक्रिया" } },
    { id: "partner", label: { en: "Partner Info", hi: "पार्टनर जानकारी" } },
  ];

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqsData.filter((item) => {
      const matchesCat = category === "all" || item.category === category;
      if (!q) return matchesCat;
      return (
        matchesCat &&
        (item.question[language].toLowerCase().includes(q) ||
          item.answer[language].toLowerCase().includes(q))
      );
    });
  }, [category, searchQuery, language]);

  const supportUrl = getWhatsAppUrl(siteConfig.whatsappMessages.generalQuestion);

  return (
    <div className="flex flex-col">
      {/* Header & Search */}
      <section className="border-b border-outline-variant bg-gradient-to-b from-surface-container to-deep-forest-green">
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col items-center text-center gap-gutter-md">
          <span className="font-label text-label-sm text-primary uppercase tracking-wider">
            {language === "hi" ? "सवाल-जवाब एवं गाइडलाइन्स" : "FAQS & OFFICIAL GUIDELINES"}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            {language === "hi"
              ? "हर नियम और सवाल का स्पष्ट उत्तर"
              : "Clear Answers & Community Guidelines"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
            {language === "hi"
              ? "Desktop Mode, रिफंड समय-सीमा, रिप्लेसमेंट Order ID नियम और कम्युनिटी से जुड़े सभी मुख्य प्रश्न।"
              : "Search rules, Desktop Mode requirements, refund windows, replacement Order ID rules, and WhatsApp community details."}
          </p>

          <div className="w-full max-w-xl relative mt-gutter-xs">
            <span
              className="material-symbols-outlined text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2 text-title-md"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === "hi"
                  ? "सवाल खोजें (जैसे Desktop Mode, रिफंड, Order ID)..."
                  : "Search questions (e.g. Desktop Mode, refund, Order ID)..."
              }
              aria-label={language === "hi" ? "सवाल खोजें" : "Search FAQs"}
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant font-body text-body-sm focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs">
            {tabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-md transition-colors ${
                    active
                      ? "bg-primary text-on-primary"
                      : "bg-surface text-on-surface-variant border border-outline-variant hover:border-primary"
                  }`}
                >
                  {tab.label[language]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accordion Grid */}
      <section className="max-w-5xl mx-auto w-full px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
        {filteredFaqs.length === 0 ? (
          <div className="bg-surface rounded-xl border border-outline-variant p-gutter-xl text-center">
            <p className="font-body text-body-md text-on-surface-variant">
              {language === "hi"
                ? "कोई मिलता-जुलता सवाल नहीं मिला। कृपया दूसरे शब्द आज़माएं या WhatsApp पर पूछें।"
                : "No matching questions found. Try another keyword or message us on WhatsApp."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-start">
            {filteredFaqs.map((faq, idx) => (
              <details
                key={faq.id}
                open={idx === 0}
                className="group bg-surface rounded-xl border border-outline-variant p-gutter-lg"
              >
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-on-surface [&::-webkit-details-marker]:hidden">
                  <span>{faq.question[language]}</span>
                  <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 group-open:rotate-45 transition-transform duration-state-change">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      add
                    </span>
                  </span>
                </summary>
                <div className="pt-gutter-md font-body text-body-sm text-on-surface-variant flex flex-col gap-gutter-sm">
                  <p>{faq.answer[language]}</p>
                  {faq.screenshotIds && faq.screenshotIds.length > 0 && (
                    <InlineScreenshotStrip screenshotIds={faq.screenshotIds} compact />
                  )}
                </div>
              </details>
            ))}
          </div>
        )}

        <FaqInquiryBox />
      </section>

      {/* Essential Guidelines Summary Section */}
      <section id="guidelines" className="border-t border-outline-variant bg-surface-container-low">
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-primary uppercase tracking-wider">
              {language === "hi" ? "अनिवार्य नियम" : "COMMUNITY HANDBOOK HIGHLIGHTS"}
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
              {language === "hi"
                ? "जुड़ने से पहले मुख्य गाइडलाइन्स"
                : "Key Guidelines Every Member Should Know"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-primary">
                {language === "hi" ? "ईमानदार और स्वैच्छिक फीडबैक" : "Genuine & Honest Feedback"}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {language === "hi"
                  ? "DirectDeal केवल वास्तविक और ईमानदार अनुभव साझा करने को प्रोत्साहित करता है। कोई भी लाभ कभी भी सकारात्मक रिव्यू या 5-स्टार रेटिंग की शर्त पर आधारित नहीं होता।"
                  : "DirectDeal encourages genuine, honest feedback only. Participation benefits never depend on positive-only reviews or specific star ratings."}
              </p>
            </div>

            <div className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-primary">
                {language === "hi" ? "भुगतान और 25–30 दिन की समय-सीमा" : "25–30 Day Window & UPI Payouts"}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {language === "hi"
                  ? "Refund Form ऑर्डर की तारीख से 25–30 दिनों में बंद हो जाता है। WhatsApp DM में टैग होने के 7 दिनों के भीतर UPI या बैंक विवरण साझा करें।"
                  : "Refund Forms close 25–30 days from the order date. Once tagged in WhatsApp DM by Admin, share your UPI or bank details within 7 days."}
              </p>
            </div>

            <div className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-primary">
                {language === "hi" ? "रिप्लेसमेंट में Original Order ID" : "Original Order ID for Replacements"}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {language === "hi"
                  ? "बिना Admin अनुमति के रिटर्न न करें। अप्रूव्ड रिप्लेसमेंट के बाद भी Refund Form में हमेशा पुराना (Original) Order ID ही भरें।"
                  : "Contact Admin before returning or replacing damaged/wrong items. If a replacement is approved, always submit the ORIGINAL Order ID in the Refund Form."}
              </p>
            </div>

            <div className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-primary">
                {language === "hi" ? "ईमेल कन्फर्मेशन कॉपी सुरक्षित रखें" : "Keep Form Email Confirmations"}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {language === "hi"
                  ? "पेमेंट प्राप्त होने तक Order या Refund Form की ईमेल कॉपी डिलीट न करें—होल्ड मामलों के सत्यापन के लिए यही प्रमाण होता है।"
                  : "Never delete Order Form or Refund Form confirmation emails until payout is received—they serve as proof for any verification review."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
            <Link
              href="/join"
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>{language === "hi" ? "WhatsApp ग्रुप से जुड़ें" : "Join WhatsApp Group"}</span>
            </Link>
            <a
              href={supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-warm-cream text-deep-forest-green font-label text-label-md hover:bg-primary transition-colors"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                support_agent
              </span>
              <span>{language === "hi" ? "WhatsApp सपोर्ट" : "Chat With Us on WhatsApp"}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
