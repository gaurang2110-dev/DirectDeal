"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import {
  whatsappGroups,
  WhatsAppGroupConfig,
  ASSIGNED_GROUP_STORAGE_KEY,
  ROUND_ROBIN_COUNTER_KEY,
} from "@/config/whatsappGroups";

type GatewayState =
  | { status: "redirecting"; targetUrl: string }
  | { status: "unavailable" };

function pickActiveGroup(): WhatsAppGroupConfig | null {
  const activeGroups = whatsappGroups.filter((g) => g.active && Boolean(g.inviteUrl));
  if (activeGroups.length === 0) return null;

  try {
    const savedId = window.localStorage.getItem(ASSIGNED_GROUP_STORAGE_KEY);
    if (savedId) {
      const existing = activeGroups.find((g) => g.id === savedId);
      if (existing) return existing;
    }

    const rawCounter = window.localStorage.getItem(ROUND_ROBIN_COUNTER_KEY);
    const parsed = rawCounter ? Number.parseInt(rawCounter, 10) : 0;
    const nextIndex = Number.isFinite(parsed) && parsed >= 0 ? parsed % activeGroups.length : 0;
    const assigned = activeGroups[nextIndex];

    window.localStorage.setItem(ASSIGNED_GROUP_STORAGE_KEY, assigned.id);
    window.localStorage.setItem(ROUND_ROBIN_COUNTER_KEY, String((nextIndex + 1) % activeGroups.length));
    return assigned;
  } catch {
    return activeGroups[0];
  }
}

export default function JoinGatewayPage() {
  const { uiLanguage: language } = useLanguage();
  const [gatewayState, setGatewayState] = useState<GatewayState | null>(null);
  const supportUrl = getWhatsAppUrl(
    "Hello DirectDeal Support, I tried joining via /join and need an active WhatsApp group link."
  );

  useEffect(() => {
    const assigned = pickActiveGroup();
    if (!assigned) {
      setGatewayState({ status: "unavailable" });
      return;
    }
    setGatewayState({ status: "redirecting", targetUrl: assigned.inviteUrl });
    window.location.replace(assigned.inviteUrl);
  }, []);

  if (gatewayState?.status === "unavailable") {
    return (
      <main className="min-h-screen flex items-center justify-center px-page-margin bg-deep-forest-green">
        <div className="max-w-md w-full bg-surface rounded-xl border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <img
            src="/images/logo.jpeg"
            alt="DirectDeal"
            className="w-16 h-16 rounded-full object-cover border border-primary/50 shadow-md"
          />
          <h1 className="font-headline text-headline-md text-on-surface">
            {language === "hi"
              ? "अभी कोई ग्रुप स्लॉट उपलब्ध नहीं है"
              : "No Open Group Slot Available Right Now"}
          </h1>
          <p className="font-body text-body-sm text-on-surface-variant">
            {language === "hi"
              ? "कृपया सक्रिय WhatsApp ग्रुप लिंक के लिए सीधे Contact DirectDeal से संपर्क करें।"
              : "Please Contact DirectDeal directly on WhatsApp and our team will share an active group invite."}
          </p>
          <a
            href={supportUrl}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span>{language === "hi" ? "WhatsApp सपोर्ट से संपर्क करें" : "Chat With WhatsApp Support"}</span>
          </a>
          <Link href="/" className="font-label text-label-md text-on-surface-variant hover:text-primary">
            {language === "hi" ? "होम पर वापस जाएं" : "Back to Home"}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-page-margin bg-deep-forest-green">
      {gatewayState?.status === "redirecting" ? (
        <p className="font-body text-body-sm text-on-surface-variant text-center">
          {language === "hi" ? "WhatsApp खुल रहा है… " : "Opening WhatsApp… "}
          <a href={gatewayState.targetUrl} className="text-primary underline">
            {language === "hi" ? "यदि न खुले तो यहाँ टैप करें" : "Tap here if not redirected"}
          </a>
        </p>
      ) : null}
    </main>
  );
}
