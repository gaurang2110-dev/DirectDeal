"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import {
  homeContent,
  officialProofLinks,
  faqsData,
} from "@/data/directdealContent";
import { InteractiveProcessWizard } from "@/components/InteractiveProcessWizard";
import { InlineScreenshotStrip } from "@/components/InlineScreenshotStrip";
import { FaqInquiryBox } from "@/components/FaqInquiryBox";
import { ExtraSavingsSection } from "@/components/ExtraSavingsSection";

export default function HomePage() {
  const { uiLanguage: language } = useLanguage();

  const homeFaqs = faqsData.filter((f) => f.featuredOnHome);
  const adminDmUrl = getWhatsAppUrl(siteConfig.whatsappMessages.orderLinkRequest);

  return (
    <>
      {/* Premium Split Hero Section with Clickable WhatsApp Group Visual -> Flows straight into Interactive Wizard */}
      <section className="relative overflow-hidden border-b border-outline-variant bg-gradient-to-b from-surface-container via-[#12352C] to-deep-forest-green">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl pt-gutter-xl md:pt-section-sm pb-section-sm flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            {/* Left Copy & Primary Actions */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left gap-gutter-md">
              <div className="inline-flex items-center gap-gutter-xs md:gap-gutter-sm px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-surface border border-outline-variant text-on-surface-variant">
                <span
                  className="material-symbols-outlined text-primary text-body-sm md:text-body-md"
                  aria-hidden="true"
                >
                  verified
                </span>
                <span className="font-label text-label-sm md:text-label-md">
                  {homeContent.hero.badge[language]}
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-md xl:text-display-lg text-on-surface text-balance">
                {homeContent.hero.titleBefore[language]}{" "}
                <span className="text-primary">{homeContent.hero.titleHighlight[language]}</span>{" "}
                {homeContent.hero.titleAfter[language]}
              </h1>

              <p className="font-body text-body-md text-on-surface-variant max-w-xl text-pretty">
                {homeContent.hero.subtitle[language]}
              </p>

              <div className="w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-center lg:justify-start justify-center gap-gutter-sm pt-gutter-xs">
                <Link
                  href="/join"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream transition-colors duration-state-change ease-state-change shadow-md"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>{homeContent.hero.primaryCta[language]}</span>
                </Link>

                <a
                  href="#how-it-works"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 md:py-3.5 rounded-full bg-surface text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                    play_circle
                  </span>
                  <span>
                    {language === "hi" ? "1-मिनट फ्लो देखें" : "1-Min Process Flow"}
                  </span>
                </a>
              </div>

              <p className="font-label text-label-sm md:text-label-md text-secondary tracking-wide">
                {homeContent.hero.subNote[language]}
              </p>
            </div>

            {/* Right Interactive Clickable Hero Banner -> Opens WhatsApp Group Gateway */}
            <div className="lg:col-span-7">
              <Link
                href="/join"
                aria-label={
                  language === "hi"
                    ? "WhatsApp ग्रुप से जुड़ने के लिए इस बैनर पर क्लिक करें"
                    : "Click to join the DirectDeal WhatsApp Group"
                }
                className="group block rounded-2xl border-2 border-primary/45 hover:border-primary bg-surface-container-low overflow-hidden shadow-2xl transition-all duration-state-change hover:-translate-y-0.5"
              >
                <div className="relative w-full aspect-video bg-warm-cream overflow-hidden">
                  <img
                    src="/images/Free%20Deals%2C%20Reviews%20%26%20Refunds.png"
                    alt="Get Products Free with Reviews & Ratings — Shop the Deal, Give Honest Review or Rating, Get Refund — Join Our WhatsApp Group"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                  />
                </div>
                <div className="px-gutter-md py-2.5 bg-surface-container flex items-center justify-between gap-gutter-sm border-t border-outline-variant">
                  <span className="font-label text-label-sm md:text-label-md text-on-surface flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse shrink-0" />
                    <span>
                      {language === "hi"
                        ? "WhatsApp ग्रुप में तुरंत जुड़ने के लिए बैनर पर टैप करें"
                        : "Tap banner to open WhatsApp Group & join instantly"}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm text-primary group-hover:text-warm-cream shrink-0 transition-colors">
                    <span>{language === "hi" ? "अभी जुड़ें" : "Join Now"}</span>
                    <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* 4-Pill Clickable Proof & Reference Bar */}
          <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs max-w-5xl mx-auto">
            {homeContent.hero.trustPills.map((pill, idx) => {
              const isExternal = pill.href.startsWith("http");
              const pillClasses =
                "inline-flex items-center gap-gutter-xs px-3.5 md:px-4 py-1.5 md:py-2 rounded-full bg-surface border border-outline-variant hover:border-primary transition-colors";
              const pillContent = (
                <>
                  <span
                    className={`material-symbols-outlined text-body-sm md:text-body-md ${
                      pill.tone === "primary" ? "text-primary" : "text-secondary"
                    }`}
                    aria-hidden="true"
                  >
                    {pill.icon}
                  </span>
                  <span className="font-body text-label-sm md:text-body-sm text-on-surface">
                    {pill.label[language]}
                  </span>
                </>
              );

              return isExternal ? (
                <a
                  key={idx}
                  href={pill.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pillClasses}
                >
                  {pillContent}
                </a>
              ) : (
                <Link key={idx} href={pill.href} className={pillClasses}>
                  {pillContent}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Step-by-Step Guided Flow (Primary Centerpiece for New / Busy Visitors) */}
      <section
        id="how-it-works"
        className="max-w-5xl mx-auto w-full px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-md md:gap-gutter-lg"
      >
        <div className="flex flex-col md:items-center md:text-center gap-gutter-xs max-w-2xl md:mx-auto">
          <span className="font-label text-label-sm text-primary uppercase tracking-wider">
            {language === "hi" ? "इंटरैक्टिव प्रोसेस गाइड" : "INTERACTIVE PROCESS FLOW"}
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            {language === "hi"
              ? "नए यूज़र हैं? 7 स्टेप्स में पूरा सिस्टम समझें"
              : "First time here? Tap step-by-step from Join to Refund"}
          </h2>
          <p className="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
            {language === "hi"
              ? "लंबा टेक्स्ट पढ़ने की ज़रूरत नहीं — हर स्टेप पर 'समझ नहीं आया?' बटन में सीधे YouTube वीडियो और सैंपल स्क्रीनशॉट मिलेंगे।"
              : "Skip long reading — just click Next Step. Stuck on any step? Watch the built-in video clip or open real sample screenshots."}
          </p>
        </div>

        <InteractiveProcessWizard />
      </section>

      {/* Proofs & Official Channels Section */}
      <section className="border-y border-outline-variant bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                {homeContent.proofSection.eyebrow[language]}
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
                {homeContent.proofSection.title[language]}
              </h2>
              <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                {homeContent.proofSection.subtitle[language]}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <Link
                href="/learn"
                className="inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-md hover:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-body-md text-primary" aria-hidden="true">
                  play_circle
                </span>
                <span>{homeContent.learnSection.allTutorialsCta[language]}</span>
              </Link>
              <a
                href={siteConfig.contact.officialDocUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-surface border border-outline-variant text-primary font-label text-label-md hover:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  article
                </span>
                <span>{homeContent.proofSection.docBtn[language]}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {officialProofLinks.map((proof) => {
              const isExternal = proof.url.startsWith("http");
              const cardClasses =
                "group bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary transition-colors";
              const cardInner = (
                <>
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-10 h-10 rounded-md bg-secondary-container text-primary flex items-center justify-center border border-outline-variant">
                        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                          {proof.icon}
                        </span>
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                        {proof.badge[language]}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors mt-1">
                      {proof.title[language]}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {proof.subtitle[language]}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 font-label text-label-md text-primary">
                    <span>{proof.cta[language]}</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      {isExternal ? "open_in_new" : "arrow_forward"}
                    </span>
                  </span>
                </>
              );

              return isExternal ? (
                <a
                  key={proof.id}
                  href={proof.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClasses}
                >
                  {cardInner}
                </a>
              ) : (
                <Link key={proof.id} href={proof.url} className={cardClasses}>
                  {cardInner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Extra Discounts on LESS Deals & Referrals */}
      <ExtraSavingsSection />

      {/* Compact FAQ Section */}
      <section
        id="faqs"
        className="bg-deep-forest-green border-b border-outline-variant"
      >
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-col md:items-center md:text-center gap-gutter-xs">
            <span className="font-label text-label-sm text-primary uppercase tracking-wider">
              {homeContent.faqsSection.eyebrow[language]}
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
              {homeContent.faqsSection.title[language]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm md:gap-gutter-md items-start">
            {homeFaqs.map((faq, idx) => (
              <details
                key={faq.id}
                open={idx === 0}
                className="group bg-surface rounded-xl border border-outline-variant p-gutter-md md:p-gutter-lg"
              >
                <summary className="flex items-center justify-between gap-gutter-sm md:gap-gutter-md cursor-pointer list-none font-title text-title-md text-on-surface [&::-webkit-details-marker]:hidden">
                  <span>{faq.question[language]}</span>
                  <span className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 group-open:rotate-45 transition-transform duration-state-change">
                    <span
                      className="material-symbols-outlined text-body-sm md:text-body-md"
                      aria-hidden="true"
                    >
                      add
                    </span>
                  </span>
                </summary>
                <div className="pt-gutter-sm md:pt-gutter-md font-body text-body-sm text-on-surface-variant flex flex-col gap-gutter-sm">
                  <p>{faq.answer[language]}</p>
                  {faq.screenshotIds && faq.screenshotIds.length > 0 && (
                    <InlineScreenshotStrip screenshotIds={faq.screenshotIds} compact />
                  )}
                </div>
              </details>
            ))}
          </div>

          <FaqInquiryBox />

          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-md hover:border-primary transition-colors"
            >
              <span>{homeContent.faqsSection.viewAllCta[language]}</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
            <span className="font-body text-body-sm text-on-surface-variant">
              {homeContent.faqsSection.stillHaveQuestions[language]}
            </span>
            <a
              href={adminDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-warm-cream text-deep-forest-green font-label text-label-md hover:bg-primary transition-colors"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                chat
              </span>
              <span>{homeContent.faqsSection.chatWhatsApp[language]}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
