"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { fullProcessSteps } from "@/data/directdealContent";
import { InteractiveProcessWizard } from "@/components/InteractiveProcessWizard";

export default function HowItWorksPage() {
  const { uiLanguage: language } = useLanguage();
  const [expandedStep, setExpandedStep] = useState<string | null>("01");
  const adminDmUrl = getWhatsAppUrl(siteConfig.whatsappMessages.orderLinkRequest);

  return (
    <div className="flex flex-col">
      {/* Page Hero */}
      <section className="border-b border-outline-variant bg-gradient-to-b from-surface-container to-deep-forest-green">
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm text-primary uppercase tracking-wider">
            {language === "hi" ? "पूरी प्रक्रिया" : "STEP-BY-STEP PARTICIPATION GUIDE"}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance max-w-3xl">
            {language === "hi"
              ? "DirectDeal कैसे काम करता है"
              : "How DirectDeal Works, Step by Step"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
            {language === "hi"
              ? "ऑर्डर करने से पहले हर कदम को स्पष्ट रूप से समझें। वास्तविक डील्स, प्रोडक्ट लिंक्स और सहायता सीधे हमारे WhatsApp कम्युनिटी में साझा किए जाते हैं।"
              : "Understand every stage before you participate. Actual deals, order links, and support are shared directly inside our WhatsApp community."}
          </p>
          <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
            <Link
              href="/join"
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>{language === "hi" ? "WhatsApp कम्युनिटी से जुड़ें" : "Join WhatsApp Community"}</span>
            </Link>
            <a
              href={adminDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-lg hover:border-primary transition-colors"
            >
              <span>{language === "hi" ? "Admin को DM करें" : "DM Admin for Link"}</span>
            </a>
            <Link
              href="/learn#screenshots"
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-surface border border-outline-variant text-secondary font-label text-label-lg hover:border-primary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                photo_library
              </span>
              <span>{language === "hi" ? "सैंपल स्क्रीनशॉट" : "Sample Screenshots"}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive 7-Step Flow */}
      <section className="max-w-5xl mx-auto w-full px-page-margin md:px-gutter-xl pt-section-sm md:pt-section-lg pb-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
            {language === "hi"
              ? "स्टेप-बाय-स्टेप पूरा फ्लो (वीडियो व स्क्रीनशॉट के साथ)"
              : "Interactive 7-Step Flow (With Videos & Screenshots)"}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            {language === "hi"
              ? "हर कदम को आराम से देखें — किसी स्टेप पर मदद चाहिए तो 'समझ नहीं आया?' पर टैप करें।"
              : "Walk through each step with Next/Back buttons. Tap 'Don't know how?' on any step for real video clips & screenshots."}
          </p>
        </div>

        <InteractiveProcessWizard />
      </section>

      {/* Optional Written Checklist Accordion */}
      <section className="max-w-5xl mx-auto w-full px-page-margin md:px-gutter-xl pb-section-sm md:pb-section-lg">
        <details className="group bg-surface rounded-xl border border-outline-variant p-gutter-md md:p-gutter-lg">
          <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                {language === "hi" ? "लिखित चेकलिस्ट (वैकल्पिक)" : "OPTIONAL WRITTEN REFERENCE"}
              </span>
              <span className="font-headline text-headline-sm text-on-surface">
                {language === "hi"
                  ? "सभी 7 चरणों की विस्तृत नियम सूची देखें"
                  : "Expand Full 7-Step Written Checklist & Rules"}
              </span>
            </div>
            <span className="w-8 h-8 rounded-full bg-surface-container text-primary border border-outline-variant flex items-center justify-center shrink-0 group-open:rotate-45 transition-transform duration-state-change">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                add
              </span>
            </span>
          </summary>

          <div className="flex flex-col gap-gutter-md pt-gutter-lg">
          {fullProcessSteps.map((step) => {
            const isOpen = expandedStep === step.number;
            const details = step.details?.[language] || [];
            return (
              <article
                key={step.number}
                className={`bg-surface rounded-xl border transition-colors ${
                  isOpen ? "border-primary" : "border-outline-variant"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedStep(isOpen ? null : step.number)}
                  aria-expanded={isOpen}
                  className="w-full p-gutter-md md:p-gutter-lg flex items-start justify-between gap-gutter-md text-left"
                >
                  <div className="flex items-start gap-gutter-md md:gap-gutter-lg">
                    <span className="font-display text-headline-lg md:text-display-md text-primary tabular-nums shrink-0">
                      {step.number}
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center gap-gutter-sm">
                        <h3 className="font-headline text-headline-sm text-on-surface">
                          {step.title[language]}
                        </h3>
                        <span
                          className="material-symbols-outlined text-secondary text-title-md hidden sm:inline-block"
                          aria-hidden="true"
                        >
                          {step.icon}
                        </span>
                      </div>
                      <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                        {step.description[language]}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-full bg-surface-container text-primary flex items-center justify-center shrink-0 transition-transform duration-state-change ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      add
                    </span>
                  </span>
                </button>

                {isOpen && details.length > 0 && (
                  <div className="px-gutter-md md:px-gutter-lg pb-gutter-md md:pb-gutter-lg pt-gutter-sm border-t border-outline-variant bg-surface-container-low rounded-b-xl">
                    <ul className="flex flex-col gap-gutter-xs">
                      {details.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface-variant"
                        >
                          <span
                            className="material-symbols-outlined text-secondary text-body-md shrink-0 mt-0.5"
                            aria-hidden="true"
                          >
                            check_circle
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
          </div>
        </details>
      </section>

      {/* Desktop Mode & Refund Math Comparison */}
      <section className="border-y border-outline-variant bg-surface-container-low">
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <div className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
                desktop_windows
              </span>
              <h2 className="font-headline text-headline-sm text-on-surface">
                {language === "hi"
                  ? "Desktop Mode सत्यापन नियम"
                  : "Desktop Mode Verification Rule"}
              </h2>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              {language === "hi"
                ? "जहाँ डील में Desktop Mode की आवश्यकता होती है, वहाँ पीसी ब्राउज़र या मोबाइल Chrome/Safari में 'Desktop Site' ऑन करना जरूरी है ताकि आपका पूरा बायर नाम दिखाई दे।"
                : "When a campaign specifies Desktop Mode, open Chrome or Safari on mobile and enable 'Desktop Site' (or use a PC browser). Mobile app screenshots hide buyer verification details."}
            </p>
            <Link
              href="/learn"
              className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:text-warm-cream"
            >
              <span>{language === "hi" ? "Desktop Mode गाइड देखें" : "View Desktop Mode guide"}</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-secondary text-title-lg" aria-hidden="true">
                payments
              </span>
              <h2 className="font-headline text-headline-sm text-on-surface">
                {language === "hi"
                  ? "Full बनाम Partial (LESS) रिफंड"
                  : "Full vs Partial (LESS) Refunds"}
              </h2>
            </div>
            <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-variant">
              <p>
                <strong className="text-on-surface">
                  {language === "hi" ? "Full Refund: " : "Full Refund: "}
                </strong>
                {language === "hi"
                  ? "सफल सत्यापन के बाद पात्र खरीद राशि का 100% वापस मिलता है।"
                  : "100% of your eligible order payment returned after verification."}
              </p>
              <p>
                <strong className="text-on-surface">
                  {language === "hi" ? "Partial (LESS): " : "Partial (LESS): "}
                </strong>
                {language === "hi"
                  ? "उदाहरण: ₹100 प्रोडक्ट पर ₹20 LESS → ₹80 रिफंड (शुद्ध लागत ₹20)।"
                  : "Example: ₹100 item with ₹20 LESS → ₹80 refunded (net cost ₹20)."}
              </p>
            </div>
            <Link
              href="/refund-and-feedback"
              className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:text-warm-cream"
            >
              <span>{language === "hi" ? "रिफंड और कैलकुलेटर देखें" : "Open Refund Policy & Calculator"}</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Do's and Don'ts */}
      <section className="max-w-5xl mx-auto w-full px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
        <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
          {language === "hi" ? "सदस्यों के लिए जरूरी नियम" : "Essential Do's & Don'ts"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <div className="bg-surface rounded-xl border border-secondary/60 p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-sm text-secondary flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined" aria-hidden="true">
                check_circle
              </span>
              <span>{language === "hi" ? "क्या जरूर करें" : "What You Must Do"}</span>
            </h3>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-variant">
              <li>
                {language === "hi"
                  ? "• ऑर्डर करने के तुरंत बाद आधिकारिक Order Form भरें।"
                  : "• Fill the official Order Form immediately after placing your order."}
              </li>
              <li>
                {language === "hi"
                  ? "• भुगतान आने तक Order और Refund Form की ईमेल कॉपी सुरक्षित रखें।"
                  : "• Save your Order and Refund Form confirmation emails until payout is received."}
              </li>
              <li>
                {language === "hi"
                  ? "• ऑर्डर तारीख से 25–30 दिनों के भीतर Refund Form सबमिट करें।"
                  : "• Submit the Refund Form within 25–30 days from your Order Form date."}
              </li>
              <li>
                {language === "hi"
                  ? "• हमेशा वास्तविक और ईमानदार उत्पाद अनुभव ही साझा करें।"
                  : "• Share only genuine, honest product experiences if feedback is requested."}
              </li>
            </ul>
          </div>

          <div className="bg-surface rounded-xl border border-error/50 p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-sm text-error flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined" aria-hidden="true">
                warning
              </span>
              <span>{language === "hi" ? "क्या न करें" : "What to Avoid"}</span>
            </h3>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-variant">
              <li>
                {language === "hi"
                  ? "• बिना Admin की अनुमति के कोई प्रोडक्ट रिटर्न या रिप्लेस न करें।"
                  : "• Never return or replace a deal item without checking with Admin first."}
              </li>
              <li>
                {language === "hi"
                  ? "• अप्रूव्ड रिप्लेसमेंट के बाद नया Order ID न भरें—हमेशा पुराना (Original) Order ID ही भरें।"
                  : "• Never enter a replacement Order ID in the Refund Form—always use your ORIGINAL Order ID."}
              </li>
              <li>
                {language === "hi"
                  ? "• नियम व शर्तें पढ़े बिना ऑर्डर न करें।"
                  : "• Never place an order before reading the campaign's specific terms and slot availability."}
              </li>
              <li>
                {language === "hi"
                  ? "• एक अकाउंट से अत्यधिक रिव्यू न करें (प्रति दिन 1 / प्रति माह 5–8 सीमा रखें)।"
                  : "• Keep account activity balanced (max 1 per day per device, 5–8 per month per account)."}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
