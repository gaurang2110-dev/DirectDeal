"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

type IgTier = "story" | "post" | "reel";

export function ExtraSavingsSection() {
  const { uiLanguage: language } = useLanguage();
  const [igTier, setIgTier] = useState<IgTier>("reel");
  const [memberCount, setMemberCount] = useState<number>(5);

  const igOptions: {
    id: IgTier;
    icon: string;
    label: Record<"en" | "hi", string>;
    discount: number;
  }[] = [
    { id: "story", icon: "photo_camera", label: { en: "IG Story", hi: "IG स्टोरी" }, discount: 10 },
    { id: "post", icon: "image", label: { en: "IG Post", hi: "IG पोस्ट" }, discount: 20 },
    { id: "reel", icon: "movie", label: { en: "IG Reel", hi: "IG रील" }, discount: 30 },
  ];

  const selectedIg = igOptions.find((o) => o.id === igTier) || igOptions[2];
  const memberSaving = memberCount * 5;

  const igClaimUrl = getWhatsAppUrl(
    `Hello ${siteConfig.adminName}, I want to claim the ₹${selectedIg.discount} EXTRA OFF on my LESS deal by tagging @directdeal.shop in my ${selectedIg.label.en}.`
  );

  const memberClaimUrl = getWhatsAppUrl(
    `Hello ${siteConfig.adminName}, I want to add ${memberCount} members to the WhatsApp group for ₹${memberSaving} EXTRA LESS (₹5 per member) on my deal.`
  );

  const referralClaimUrl = getWhatsAppUrl(
    `Hello ${siteConfig.adminName}, instead of adding group members, I want to refer my friends/family to DirectDeal and earn commission when they order. Please share details.`
  );

  return (
    <section
      id="extra-savings"
      className="scroll-mt-24 border-b border-outline-variant bg-deep-forest-green"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
        {/* Compact Centered Header */}
        <div className="flex flex-col md:items-center md:text-center gap-gutter-xs max-w-3xl md:mx-auto">
          <div className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-primary/15 border border-primary/40 text-primary self-start md:self-center">
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              local_offer
            </span>
            <span className="font-label text-label-sm uppercase tracking-wider">
              {language === "hi"
                ? "अतिरिक्त बचत · LESS डील्स ऑफर"
                : "EXTRA DISCOUNT ALERT · FOR LESS DEALS"}
            </span>
          </div>

          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            {language === "hi"
              ? "LESS अमाउंट कम करें या रेफर से कमाएं!"
              : "Save Extra on LESS Deals — 3 Easy Ways"}
          </h2>

          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {language === "hi"
              ? "जिन प्रोडक्ट्स में LESS राशि हो, उनमें Instagram टैग या ग्रुप सदस्य जोड़कर अतिरिक्त छूट पाएं—या दोस्तों/परिवार को रेफर करके हर ऑर्डर पर कमीशन कमाएं।"
              : "Have a deal with a LESS amount? Claim extra discounts via @directdeal.shop Instagram tagging or adding WhatsApp group members — or refer friends & family to earn commission when they order."}
          </p>

          <div className="pt-gutter-xs">
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-md hover:border-primary hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-body-md text-primary" aria-hidden="true">
                photo_camera
              </span>
              <span>
                {language === "hi" ? "फ़ॉलो व टैग करें: @directdeal.shop" : "Follow & Tag: @directdeal.shop"}
              </span>
            </a>
          </div>
        </div>

        {/* 3 Visual Offer Cards with Official DirectDeal Offer Graphics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {/* CARD 1: Instagram Tagging Extra Off */}
          <article className="bg-surface rounded-xl border border-outline-variant overflow-hidden flex flex-col justify-between hover:border-primary transition-colors">
            <div>
              <div className="relative aspect-video w-full bg-deep-forest-green border-b border-outline-variant overflow-hidden">
                <img
                  src="/images/directdeal-offer-instagram.png"
                  alt="Share & Save More — Instagram Story ₹10 extra off, Post ₹20 extra off, Reel ₹30 extra off tagging directdeal.shop"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                    {language === "hi" ? "ऑफर 1 · सोशल शेयर" : "OFFER 1 · PROMOTE & SAVE"}
                  </span>
                  <span className="font-label text-label-md text-primary tabular-nums">
                    Up to ₹30 OFF
                  </span>
                </div>

                <h3 className="font-headline text-headline-sm text-on-surface">
                  {language === "hi"
                    ? "Instagram पर @directdeal.shop टैग करें"
                    : "Tag @directdeal.shop on Instagram"}
                </h3>

                <p className="font-body text-body-sm text-on-surface-variant">
                  {language === "hi"
                    ? "अपने ऑर्डर को शेयर करते समय @directdeal.shop टैग करें और अतिरिक्त छूट पाएं:"
                    : "Select your Instagram format and tag @directdeal.shop to claim your extra LESS discount:"}
                </p>

                {/* Tier Picker */}
                <div className="grid grid-cols-3 gap-gutter-xs pt-1">
                  {igOptions.map((opt) => {
                    const active = opt.id === igTier;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setIgTier(opt.id)}
                        className={`rounded-lg p-2.5 border text-center transition-colors flex flex-col items-center gap-0.5 ${
                          active
                            ? "bg-primary text-on-primary border-primary"
                            : "bg-deep-forest-green text-on-surface border-outline-variant hover:border-primary"
                        }`}
                      >
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          {opt.icon}
                        </span>
                        <span className="font-label text-label-sm">{opt.label[language]}</span>
                        <span className="font-display text-title-md tabular-nums">₹{opt.discount} OFF</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-variant">
              <a
                href={igClaimUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chat
                </span>
                <span>
                  {language === "hi"
                    ? `₹${selectedIg.discount} छूट WhatsApp पर क्लेम करें`
                    : `Claim ₹${selectedIg.discount} Off on WhatsApp`}
                </span>
              </a>
            </div>
          </article>

          {/* CARD 2: Add Group Members */}
          <article className="bg-surface rounded-xl border border-outline-variant overflow-hidden flex flex-col justify-between hover:border-primary transition-colors">
            <div>
              <div className="relative aspect-video w-full bg-deep-forest-green border-b border-outline-variant overflow-hidden">
                <img
                  src="/images/directdeal-offer-group.png"
                  alt="Add Members. Save More — ₹5 OFF per member, add 5 members to start saving"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                    {language === "hi" ? "ऑफर 2 · ग्रुप में जोड़ें" : "OFFER 2 · GROUP BONUS"}
                  </span>
                  <span className="font-label text-label-md text-secondary tabular-nums">
                    ₹5 / Member
                  </span>
                </div>

                <h3 className="font-headline text-headline-sm text-on-surface">
                  {language === "hi"
                    ? "ग्रुप में सदस्य जोड़ें, ज़्यादा बचत पाएं"
                    : "Add 5 Members = ₹25 Extra LESS"}
                </h3>

                <p className="font-body text-body-sm text-on-surface-variant">
                  {language === "hi"
                    ? "ग्रुप में हर नया सदस्य जोड़ने पर ₹5 LESS की बचत (5 सदस्य = ₹25 छूट)। जितने ज़्यादा सदस्य, उतनी ज़्यादा छूट!"
                    : "Save ₹5 extra per member added to our WhatsApp group. Add 5 members for ₹25 LESS — add more to save more."}
                </p>

                {/* Quick Member Presets */}
                <div className="bg-deep-forest-green rounded-lg border border-outline-variant p-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between font-label text-label-sm text-on-surface-variant">
                    <span>{language === "hi" ? "सदस्य चुनें:" : "Choose members to add:"}</span>
                    <span className="text-primary font-bold tabular-nums">
                      {memberCount} {language === "hi" ? "सदस्य" : "Members"} = ₹{memberSaving} OFF
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-gutter-xs">
                    {[5, 10, 15].map((count) => {
                      const active = memberCount === count;
                      return (
                        <button
                          key={count}
                          type="button"
                          onClick={() => setMemberCount(count)}
                          className={`py-1.5 rounded-full font-label text-label-sm border transition-colors tabular-nums ${
                            active
                              ? "bg-primary text-on-primary border-primary"
                              : "bg-surface text-on-surface-variant border-outline-variant hover:border-primary"
                          }`}
                        >
                          {count} → ₹{count * 5}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-variant">
              <a
                href={memberClaimUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  group_add
                </span>
                <span>
                  {language === "hi"
                    ? `${memberCount} सदस्य जोड़ें · ₹${memberSaving} छूट पाएं`
                    : `Add ${memberCount} Members · Claim ₹${memberSaving} Off`}
                </span>
              </a>
            </div>
          </article>

          {/* CARD 3: Alternative — Refer Friends & Family for Commission */}
          <article className="bg-surface rounded-xl border border-primary/50 overflow-hidden flex flex-col justify-between hover:border-primary transition-colors">
            <div>
              <div className="relative aspect-video w-full bg-deep-forest-green border-b border-outline-variant overflow-hidden">
                <img
                  src="/images/directdeal-offer-referral.png"
                  alt="Refer a Friend. Earn Commission when they place an order"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-primary/20 text-primary font-label text-label-sm">
                    {language === "hi" ? "वैकल्पिक लाभ · कमीशन" : "ALTERNATIVE · COMMISSION"}
                  </span>
                  <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                    card_giftcard
                  </span>
                </div>

                <h3 className="font-headline text-headline-sm text-on-surface">
                  {language === "hi"
                    ? "सदस्य नहीं जोड़ना? रेफर करके कमाएं!"
                    : "Prefer Not Adding Members? Refer & Earn"}
                </h3>

                <p className="font-body text-body-sm text-on-surface-variant">
                  {language === "hi"
                    ? "यदि आप ₹5 प्रति सदस्य छूट के लिए ग्रुप में मेंबर नहीं जोड़ना चाहते, तो अपने दोस्तों या परिवार को रेफर करें — जब वे ऑर्डर करेंगे, तो आपको कमीशन मिलेगा!"
                    : "Don't want to add members for ₹5/member off? Refer your friends or family instead — whenever they place an order, you earn commission."}
                </p>

                <div className="bg-deep-forest-green rounded-lg border border-outline-variant p-3 flex items-start gap-2">
                  <span className="material-symbols-outlined text-secondary text-body-md shrink-0 mt-0.5" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {language === "hi"
                      ? "पूरी तरह वैकल्पिक — बस अपनी पसंद की WhatsApp रिक्वेस्ट भेजकर तुरंत शुरू करें।"
                      : "Earn commission on completed orders from anyone you refer."}
                  </span>
                </div>
              </div>
            </div>

            <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-variant">
              <a
                href={referralClaimUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-warm-cream text-deep-forest-green font-label text-label-md hover:bg-primary transition-colors"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chat
                </span>
                <span>
                  {language === "hi"
                    ? "रेफर कमीशन के लिए संपर्क करें"
                    : "Start Refer & Earn on WhatsApp"}
                </span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
