"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { homeContent } from "@/data/directdealContent";

export function Footer() {
  const { uiLanguage: language } = useLanguage();
  const supportUrl = getWhatsAppUrl(siteConfig.whatsappMessages.generalQuestion);

  return (
    <>
      <footer className="w-full overflow-hidden">
        {/* Upper Forest-Green CTA Band */}
        <div className="border-t border-outline-variant bg-gradient-to-b from-[#133D31] to-[#0F3127]">
          <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
            <div className="md:col-span-7">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] tracking-tight leading-[1.08] text-on-surface text-balance">
                {language === "hi" ? (
                  <>
                    क्या आप DirectDeal
                    <br />
                    कम्युनिटी से जुड़ने के लिए तैयार हैं?
                  </>
                ) : (
                  <>
                    Ready to Join the
                    <br />
                    DirectDeal Community?
                  </>
                )}
              </h2>
            </div>

            <div className="md:col-span-5 flex flex-col items-start gap-gutter-md md:pl-gutter-lg">
              <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
                {language === "hi"
                  ? "पहले सरल प्रक्रिया समझें, फिर लाइव डील्स और सहायता के लिए हमारे WhatsApp ग्रुप से जुड़ें।"
                  : "Start by understanding the simple process, then join our WhatsApp group to stay connected."}
              </p>

              <div className="flex flex-wrap items-center gap-gutter-sm">
                <Link
                  href="/join"
                  className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream transition-colors duration-state-change shadow-lg"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>
                    {language === "hi" ? "WhatsApp कम्युनिटी से जुड़ें" : "Join WhatsApp Community"}
                  </span>
                </Link>

                <a
                  href={supportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-deep-forest-green/60 border border-outline-variant text-on-surface font-label text-label-md hover:border-primary hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-body-md text-secondary" aria-hidden="true">
                    support_agent
                  </span>
                  <span>{language === "hi" ? "Admin मदद" : `DM ${siteConfig.adminName}`}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Deep Editorial Brand Band with Giant Wordmark */}
        <div className="bg-[#161813] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl pt-10 md:pt-14 pb-8 md:pb-10 flex flex-col gap-10 md:gap-14">
            {/* Giant Full-Width Brand Typography */}
            <div className="w-full select-none overflow-hidden">
              <Link
                href="/"
                aria-label="DirectDeal Home"
                className="inline-block font-display font-extrabold tracking-[-0.045em] leading-[0.88] text-[clamp(4.1rem,17.2vw,14.2rem)] whitespace-nowrap hover:opacity-95 transition-opacity"
              >
                <span className="text-[#BCE6D1]">Direct</span>
                <span className="text-primary">Deal</span>
              </Link>
            </div>

            {/* Bottom Navigation & Legal Row */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md pt-gutter-md border-t border-white/10 md:pr-16">
              <nav
                className="flex flex-wrap items-center gap-x-6 gap-y-2"
                aria-label="Footer navigation"
              >
                <Link
                  href="/how-it-works"
                  className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  {homeContent.nav.howItWorks[language]}
                </Link>
                <Link
                  href="/learn"
                  className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  {language === "hi" ? "वीडियो" : "Learn"}
                </Link>
                <Link
                  href="/learn#screenshots"
                  className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  {language === "hi" ? "स्क्रीनशॉट" : "Screenshots"}
                </Link>
                <Link
                  href="/faqs"
                  className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  {homeContent.nav.faqs[language]}
                </Link>
                <Link
                  href="/contact"
                  className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  {language === "hi" ? "संपर्क" : "Contact"}
                </Link>
                <Link
                  href="/join"
                  className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  {language === "hi" ? "WhatsApp ग्रुप" : "Join Group"}
                </Link>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  Instagram
                </a>
                <Link
                  href="/terms"
                  className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  {language === "hi" ? "नियम" : "Terms"}
                </Link>
                <Link
                  href="/privacy-policy"
                  className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  {language === "hi" ? "प्राइवेसी" : "Privacy"}
                </Link>
              </nav>

              <p className="font-body text-body-sm text-on-surface-variant/80 shrink-0">
                {language === "hi"
                  ? `© ${new Date().getFullYear()} DirectDeal. कम्युनिटी गाइड (ऑनलाइन स्टोर नहीं) · Admin ${siteConfig.adminName}`
                  : `© ${new Date().getFullYear()} DirectDeal. A community, not an online store.`}
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Support Button (Desktop) */}
      <a
        href={supportUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={`Message Admin ${siteConfig.adminName} on WhatsApp`}
        aria-label={`Message Admin ${siteConfig.adminName} on WhatsApp`}
        className="hidden md:inline-flex fixed bottom-5 right-5 z-20 w-12 h-12 rounded-full bg-[#25D366] text-white items-center justify-center shadow-xl hover:scale-105 hover:brightness-110 transition-all duration-state-change"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.625-.391.828-.391.203 0 .406.016.594.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.313.5-.156.172-.328.391-.469.531-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
        </svg>
      </a>
    </>
  );
}
