"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { officialProofLinks } from "@/data/directdealContent";

export default function ContactPage() {
  const { uiLanguage: language } = useLanguage();

  const cards = [
    {
      title: { en: "Ask for Deal Link", hi: "डील लिंक प्राप्त करें" },
      desc: {
        en: "Liked a deal in the WhatsApp group? DM Admin with the product name or screenshot to get the order link.",
        hi: "WhatsApp ग्रुप में कोई डील पसंद आई? ऑर्डर लिंक पाने के लिए Admin को प्रोडक्ट स्क्रीनशॉट भेजें।",
      },
      cta: { en: "DM Admin on WhatsApp", hi: "Admin को WhatsApp करें" },
      url: getWhatsAppUrl(siteConfig.whatsappMessages.orderLinkRequest),
    },
    {
      title: { en: "Order & Refund Questions", hi: "ऑर्डर और रिफंड सहायता" },
      desc: {
        en: "Need help with Desktop Mode, Original Order ID, Return Window Closed screenshots, or payout status?",
        hi: "Desktop Mode, Original Order ID, Return Window Closed स्क्रीनशॉट या भुगतान में मदद चाहिए?",
      },
      cta: { en: "Get Support", hi: "सहायता लें" },
      url: getWhatsAppUrl(siteConfig.whatsappMessages.generalQuestion),
    },
    {
      title: { en: "Account Blocked Help", hi: "अकाउंट ब्लॉक सहायता" },
      desc: {
        en: "If your Amazon account is restricted from reviewing, message Admin immediately before taking next steps.",
        hi: "यदि आपका Amazon अकाउंट रिव्यू देने से ब्लॉक है, तो आगे बढ़ने से पहले तुरंत Admin को बताएं।",
      },
      cta: { en: "Ask Admin", hi: "Admin से पूछें" },
      url: getWhatsAppUrl(siteConfig.whatsappMessages.accountBlockedHelp),
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="border-b border-outline-variant bg-gradient-to-b from-surface-container to-deep-forest-green">
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm text-primary uppercase tracking-wider">
            {language === "hi" ? "आधिकारिक संपर्क और प्रमाण" : "OFFICIAL SUPPORT & PROOFS"}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            {language === "hi"
              ? `Contact DirectDeal (${siteConfig.adminName})`
              : `Contact DirectDeal (${siteConfig.adminName})`}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
            {language === "hi"
              ? "सभी डील लिंक्स, फॉर्म सहायता और सत्यापन के लिए सीधे WhatsApp पर DirectDeal से संपर्क करें।"
              : "Contact DirectDeal directly on WhatsApp for deal links, form guidance, and payout verification."}
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto w-full px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {cards.map((card, idx) => (
            <article
              key={idx}
              className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-on-surface">
                  {card.title[language]}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {card.desc[language]}
                </p>
              </div>
              <a
                href={card.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chat
                </span>
                <span>{card.cta[language]}</span>
              </a>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {officialProofLinks.map((proof) => {
            const isExternal = proof.url.startsWith("http");
            const cls =
              "bg-surface-container-low rounded-xl border border-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md hover:border-primary transition-colors";
            const inner = (
              <>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-primary uppercase">
                    {proof.badge[language]}
                  </span>
                  <span className="font-headline text-headline-sm text-on-surface">
                    {proof.title[language]}
                  </span>
                </div>
                <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                  {isExternal ? "open_in_new" : "arrow_forward"}
                </span>
              </>
            );
            return isExternal ? (
              <a
                key={proof.id}
                href={proof.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cls}
              >
                {inner}
              </a>
            ) : (
              <Link key={proof.id} href={proof.url} className={cls}>
                {inner}
              </Link>
            );
          })}
        </div>

        <div className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-secondary uppercase">
              {language === "hi" ? "अतिरिक्त आधिकारिक लिंक्स" : "More Verified Links"}
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              {language === "hi"
                ? `आधिकारिक Instagram और डायरेक्ट WhatsApp ग्रुप लिंक`
                : `Official Instagram & direct community WhatsApp group link`}
            </p>
          </div>
          <div className="flex flex-wrap gap-gutter-sm">
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-surface-container border border-outline-variant font-label text-label-md text-on-surface hover:border-primary transition-colors"
            >
              @directdeal.shop
            </a>
            <Link
              href="/join"
              className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
            >
              {language === "hi" ? "WhatsApp ग्रुप से जुड़ें" : "Join WhatsApp Group"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
