"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { ExtraSavingsSection } from "@/components/ExtraSavingsSection";

export default function RefundAndFeedbackPage() {
  const { uiLanguage: language } = useLanguage();
  const [dealMode, setDealMode] = useState<"full" | "less">("less");
  const [price, setPrice] = useState<number>(300);
  const [lessAmount, setLessAmount] = useState<number>(40);

  const refundAmount = dealMode === "full" ? price : Math.max(0, price - lessAmount);
  const netCost = dealMode === "full" ? 0 : Math.min(price, lessAmount);
  const whatsappUrl = getWhatsAppUrl(siteConfig.whatsappMessages.dealAssistance);

  return (
    <div className="flex flex-col">
      <section className="border-b border-outline-variant bg-gradient-to-b from-surface-container to-deep-forest-green">
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm text-primary uppercase tracking-wider">
            {language === "hi" ? "रिफंड एवं सत्यापन" : "REFUND & VERIFICATION POLICY"}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            {language === "hi"
              ? "रिफंड प्रक्रिया और समय-सीमा"
              : "Refund Conditions & Payout Calculator"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
            {language === "hi"
              ? "पात्र रिफंड केवल सत्यापन, डिलीवरी कन्फर्मेशन और 25–30 दिन की समय-सीमा के अंदर Refund Form भरने पर प्रोसेस होते हैं।"
              : "Refund eligibility depends on each campaign's stated terms, order verification, delivery confirmation, and timely Refund Form submission."}
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto w-full px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        {/* Interactive Refund Calculator */}
        <div className="bg-surface rounded-xl border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                {language === "hi" ? "Full बनाम Partial (LESS) कैलकुलेटर" : "Full vs Partial (LESS) Calculator"}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                {language === "hi"
                  ? "उदाहरण: ₹100 के प्रोडक्ट पर ₹20 LESS = ₹80 रिफंड (शुद्ध लागत ₹20)।"
                  : "Example: ₹100 item with ₹20 LESS = ₹80 refunded (net cost ₹20)."}
              </p>
            </div>
            <div className="inline-flex rounded-full bg-surface-container-low p-1 border border-outline-variant self-start">
              <button
                type="button"
                onClick={() => setDealMode("full")}
                className={`px-4 py-1.5 rounded-full font-label text-label-sm transition-colors ${
                  dealMode === "full" ? "bg-primary text-on-primary" : "text-on-surface-variant"
                }`}
              >
                {language === "hi" ? "Full (100%)" : "Full (100%)"}
              </button>
              <button
                type="button"
                onClick={() => setDealMode("less")}
                className={`px-4 py-1.5 rounded-full font-label text-label-sm transition-colors ${
                  dealMode === "less" ? "bg-primary text-on-primary" : "text-on-surface-variant"
                }`}
              >
                {language === "hi" ? "Partial (LESS)" : "Partial (LESS)"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
            <div className="md:col-span-7 flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <div className="flex justify-between font-label text-label-md text-on-surface">
                  <span>{language === "hi" ? "प्लेटफॉर्म ऑर्डर मूल्य" : "Marketplace Order Price"}</span>
                  <span className="text-primary tabular-nums">₹{price}</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={3000}
                  step={50}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
              </label>

              {dealMode === "less" && (
                <label className="flex flex-col gap-gutter-xs">
                  <div className="flex justify-between font-label text-label-md text-on-surface">
                    <span>{language === "hi" ? "LESS राशि (कटौती)" : "LESS Amount (Deduction)"}</span>
                    <span className="text-primary tabular-nums">₹{lessAmount}</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={Math.min(500, price)}
                    step={10}
                    value={Math.min(lessAmount, price)}
                    onChange={(e) => setLessAmount(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                </label>
              )}
            </div>

            <div className="md:col-span-5 bg-surface-container-low rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex justify-between font-body text-body-sm text-on-surface-variant">
                <span>{language === "hi" ? "अनुमानित रिफंड:" : "Illustrative Refund:"}</span>
                <span className="font-headline text-headline-sm text-secondary tabular-nums">
                  ₹{refundAmount}
                </span>
              </div>
              <div className="flex justify-between font-body text-body-sm text-on-surface-variant border-t border-outline-variant pt-gutter-sm">
                <span>{language === "hi" ? "आपकी शुद्ध लागत:" : "Your Net Cost:"}</span>
                <span className="font-headline text-headline-sm text-primary tabular-nums">
                  ₹{netCost}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Policy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <article className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-on-surface">
              {language === "hi" ? "25–30 दिन की Refund Form सीमा" : "25–30 Day Refund Form Window"}
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              {language === "hi"
                ? "Refund Form ऑर्डर तारीख से 25–30 दिनों में बंद हो जाता है। समय रहते फॉर्म भरें।"
                : "Refund Forms close automatically 25–30 days from your Order Form date. Submit promptly once eligible steps and the return window finish."}
            </p>
          </article>

          <article className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-on-surface">
              {language === "hi" ? "UPI / बैंक भुगतान (7 दिन नियम)" : "UPI & Bank Payouts (7-Day Rule)"}
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              {language === "hi"
                ? "WhatsApp DM में टैग होने के 7 दिनों के भीतर आवश्यक भुगतान विवरण साझा करें।"
                : "Once tagged in WhatsApp DM by Admin, share your UPI ID or bank account details within 7 days for processing."}
            </p>
          </article>

          <article className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-on-surface">
              {language === "hi" ? "अप्रूव्ड रिप्लेसमेंट: Original Order ID" : "Replacements: Original Order ID Only"}
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              {language === "hi"
                ? "बिना Admin अनुमति रिटर्न/रिप्लेस न करें। अप्रूव्ड रिप्लेसमेंट में भी Refund Form में पुराना Order ID ही भरें।"
                : "Do not return or replace without Admin approval. If replaced, always enter your ORIGINAL Order ID in the Refund Form."}
            </p>
          </article>

          <article className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-on-surface">
              {language === "hi" ? "ईमेल कन्फर्मेशन कॉपी सुरक्षित रखें" : "Retain Form Confirmation Emails"}
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              {language === "hi"
                ? "भुगतान मिलने तक Order Form या Refund Form का ईमेल डिलीट न करें।"
                : "Do not delete your Order Form or Refund Form email receipts until payment is received."}
            </p>
          </article>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-surface-container-low rounded-xl border border-outline-variant p-gutter-lg">
          <p className="font-body text-body-sm text-on-surface-variant">
            {language === "hi"
              ? "किसी भी ऑफर की शर्तों के बारे में पूछने के लिए ऑर्डर से पहले WhatsApp पर संपर्क करें।"
              : "Unsure about an offer's timeline or rules? Confirm on WhatsApp before placing an order."}
          </p>
          <div className="flex flex-wrap gap-gutter-sm">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
            >
              {language === "hi" ? "WhatsApp सहायता" : "WhatsApp Support"}
            </a>
            <Link
              href="/join"
              className="px-gutter-lg py-2.5 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-md hover:border-primary transition-colors"
            >
              {language === "hi" ? "कम्युनिटी से जुड़ें" : "Join Community"}
            </Link>
          </div>
        </div>
      </section>

      <ExtraSavingsSection />
    </div>
  );
}
