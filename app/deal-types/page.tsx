"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export default function DealTypesPage() {
  const { uiLanguage: language } = useLanguage();
  const whatsappUrl = getWhatsAppUrl(siteConfig.whatsappMessages.dealAssistance);

  const types = [
    {
      id: "order-only",
      badge: { en: "No Review · No Rating", hi: "बिना रिव्यू / रेटिंग" },
      title: { en: "1. Only Order Deals (Rare)", hi: "1. ओनली ऑर्डर डील्स (दुर्लभ)" },
      desc: {
        en: "Place the order directly via the shared campaign link. No written review or rating is requested. In the Refund Form link field, write 'Only Order Deal' and attach the delivery screenshot.",
        hi: "दिए गए कैंपेन लिंक से सीधे ऑर्डर करें। कोई रिव्यू या रेटिंग नहीं देनी होती। Refund Form के लिंक फील्ड में 'Only Order Deal' लिखें और डिलीवरी स्क्रीनशॉट अपलोड करें।",
      },
    },
    {
      id: "genuine-feedback",
      badge: { en: "Voluntary & Honest", hi: "स्वैच्छिक एवं ईमानदार" },
      title: { en: "2. Genuine Feedback Deals", hi: "2. वास्तविक फीडबैक डील्स" },
      desc: {
        en: "Order and experience the product, then share your genuine, honest opinion if permitted. DirectDeal never pressures members into positive-only claims or forced star ratings.",
        hi: "प्रोडक्ट का उपयोग करने के बाद अपना वास्तविक और ईमानदार अनुभव साझा करें। DirectDeal कभी भी सकारात्मक रिव्यू या किसी खास स्टार रेटिंग का दबाव नहीं डालता।",
      },
    },
    {
      id: "desktop-verification",
      badge: { en: "Desktop Mode Rule", hi: "Desktop Mode नियम" },
      title: { en: "3. Desktop Mode Verification Deals", hi: "3. Desktop Mode सत्यापन डील्स" },
      desc: {
        en: "When a campaign specifies Desktop Mode verification, open the marketplace in a PC browser or mobile browser with 'Desktop Site' enabled so your full buyer profile name is visible for verification.",
        hi: "जहाँ कैंपेन में Desktop Mode सत्यापन आवश्यक हो, वहाँ पीसी ब्राउज़र या मोबाइल ब्राउज़र में 'Desktop Site' ऑन करें ताकि सत्यापन के लिए आपका पूरा नाम दिखाई दे।",
      },
    },
    {
      id: "special-campaigns",
      badge: { en: "Pre-Stated Terms", hi: "पूर्व-निर्धारित शर्तें" },
      title: { en: "4. Special & Custom Campaigns", hi: "4. विशेष एवं कस्टम अभियान" },
      desc: {
        en: "Campaigns with specific brand timelines, slot caps, or Full vs Partial (LESS) refund structures. All requirements are clearly stated in the WhatsApp brief before you order.",
        hi: "विशिष्ट ब्रांड समय-सीमा, स्लॉट सीमा, या Full बनाम Partial (LESS) रिफंड शर्तों वाले अभियान। ऑर्डर करने से पहले सभी नियम WhatsApp विवरण में स्पष्ट बताए जाते हैं।",
      },
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="border-b border-outline-variant bg-gradient-to-b from-surface-container to-deep-forest-green">
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm text-primary uppercase tracking-wider">
            {language === "hi" ? "डील वर्गीकरण" : "DEAL CLASSIFICATIONS"}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            {language === "hi" ? "DirectDeal के डील प्रकार" : "Understand Our Deal Types"}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
            {language === "hi"
              ? "हर अभियान की स्पष्ट शर्तें होती हैं। ऑर्डर करने से पहले जानें कि आपकी डील किस प्रकार की है।"
              : "Every shared opportunity states its format clearly upfront so you know what to expect before ordering."}
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto w-full px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {types.map((item) => (
            <article
              key={item.id}
              className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm hover:border-primary transition-colors"
            >
              <span className="self-start px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                {item.badge[language]}
              </span>
              <h2 className="font-headline text-headline-sm text-on-surface">
                {item.title[language]}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                {item.desc[language]}
              </p>
            </article>
          ))}
        </div>

        <div className="bg-surface-container-low rounded-xl border border-outline-variant p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-sm text-primary">
              {language === "hi"
                ? "ईमानदार समीक्षा और नीति अनुपालन"
                : "Genuine Feedback & Marketplace Compliance"}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant max-w-2xl">
              {language === "hi"
                ? "DirectDeal कभी भी नकली रिव्यू या अनिवार्य 5-स्टार रेटिंग के बदले रिफंड नहीं देता। सभी फीडबैक स्वैच्छिक और वास्तविक होने चाहिए।"
                : "DirectDeal encourages genuine, honest feedback only and never conditions benefits on positive-only reviews or specific star ratings."}
            </p>
          </div>
          <div className="flex flex-wrap gap-gutter-sm shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
            >
              <span>{language === "hi" ? "टीम से पूछें" : "Ask on WhatsApp"}</span>
            </a>
            <Link
              href="/join"
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-md hover:border-primary transition-colors"
            >
              <span>{language === "hi" ? "कम्युनिटी से जुड़ें" : "Join Community"}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
