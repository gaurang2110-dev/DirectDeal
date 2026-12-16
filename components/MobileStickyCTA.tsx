"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { homeContent } from "@/data/directdealContent";

export function MobileStickyCTA() {
  const { uiLanguage: language } = useLanguage();
  const supportUrl = getWhatsAppUrl(siteConfig.whatsappMessages.generalQuestion);

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-20 bg-deep-forest-green border-t border-outline-variant px-page-margin py-3 flex items-center gap-gutter-sm">
      <Link
        href="/join"
        className="flex-1 inline-flex items-center justify-center gap-gutter-sm py-3 rounded-full bg-primary text-on-primary font-label text-label-lg"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          chat
        </span>
        <span>{homeContent.nav.joinMobileShort[language]}</span>
      </Link>
      <a
        href={supportUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Support"
        className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary text-on-secondary"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          support_agent
        </span>
      </a>
    </div>
  );
}
