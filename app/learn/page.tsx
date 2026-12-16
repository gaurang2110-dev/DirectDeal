"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import {
  tutorialsData,
  officialProofLinks,
  sampleScreenshots,
  TutorialItem,
} from "@/data/directdealContent";
import { VideoPreviewModal } from "@/components/VideoPreviewModal";
import { ScreenshotModal } from "@/components/ScreenshotModal";

export default function LearnPage() {
  const { uiLanguage: language } = useLanguage();
  const [platformFilter, setPlatformFilter] = useState<string>("all");
  const [activeTutorial, setActiveTutorial] = useState<TutorialItem | null>(null);
  const [modalShotIndex, setModalShotIndex] = useState<number | null>(null);

  const filters = [
    { id: "all", label: { en: "All 6 Videos", hi: "सभी 6 वीडियो" } },
    { id: "Amazon", label: { en: "Amazon", hi: "Amazon" } },
    { id: "Flipkart", label: { en: "Flipkart", hi: "Flipkart" } },
  ];

  const visibleTutorials =
    platformFilter === "all"
      ? tutorialsData
      : tutorialsData.filter((t) => t.platform === platformFilter);

  const supportUrl = getWhatsAppUrl(siteConfig.whatsappMessages.dealAssistance);

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b border-outline-variant bg-gradient-to-b from-surface-container to-deep-forest-green">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm text-primary uppercase tracking-wider">
            {language === "hi" ? "वीडियो गाइड और प्रमाण" : "VIDEO TUTORIALS & PROOFS"}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface max-w-3xl text-balance">
            {language === "hi"
              ? "पहले वीडियो और सैंपल देखें। फिर शुरू करें।"
              : "Watch the Real Walkthroughs. Check Sample Proofs."}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-2xl">
            {language === "hi"
              ? "नीचे सभी 6 आधिकारिक YouTube Shorts गाइड, Google Drive सैंपल स्क्रीनशॉट फ़ोल्डर और प्लेटफॉर्म निर्देश दिए गए हैं।"
              : "All 6 official YouTube Shorts guides, the Google Drive Sample Screenshots folder, and platform submission instructions."}
          </p>

          <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
            {filters.map((f) => {
              const active = platformFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPlatformFilter(f.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-md transition-colors ${
                    active
                      ? "bg-primary text-on-primary"
                      : "bg-surface text-on-surface-variant border border-outline-variant hover:border-primary"
                  }`}
                >
                  {f.label[language]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6 YouTube Tutorials Grid */}
      <section className="max-w-7xl mx-auto w-full px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {visibleTutorials.map((tut) => (
            <article
              key={tut.id}
              className="group bg-surface rounded-xl border border-outline-variant overflow-hidden flex flex-col hover:border-primary transition-colors duration-state-change"
            >
              <button
                type="button"
                onClick={() => setActiveTutorial(tut)}
                className="relative aspect-video w-full bg-surface-container overflow-hidden text-left"
              >
                <img
                  src={tut.image}
                  alt={tut.title[language]}
                  loading="lazy"
                  className="w-full h-full object-contain bg-deep-forest-green p-2 opacity-90 group-hover:scale-105 transition-transform duration-surface-enter"
                />
                <div className="absolute inset-0 bg-deep-forest-green/35 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <span
                      className="material-symbols-outlined text-headline-md"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      play_arrow
                    </span>
                  </span>
                </div>
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm border border-outline-variant">
                  {tut.platform}
                </span>
                <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-deep-forest-green text-on-surface font-label text-label-sm border border-outline-variant">
                  {tut.badge[language]}
                </span>
              </button>

              <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
                    {language === "hi" ? tut.categoryHi : tut.category}
                  </span>
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    {tut.title[language]}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {tut.summary[language]}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => setActiveTutorial(tut)}
                    className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:text-warm-cream transition-colors"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      play_circle
                    </span>
                    <span>{language === "hi" ? "यहाँ देखें" : "Watch Here"}</span>
                  </button>
                  <a
                    href={tut.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-label text-label-sm text-secondary hover:text-warm-cream transition-colors"
                  >
                    <span>YouTube</span>
                    <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* In-App Sample Screenshots Gallery (Zero External Navigation) */}
        <div
          id="screenshots"
          className="scroll-mt-24 bg-surface-container rounded-xl border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                {language === "hi" ? "लाइव सैंपल गैलरी" : "IN-APP SAMPLE SCREENSHOTS"}
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
                {language === "hi"
                  ? "सभी 10 सैंपल स्क्रीनशॉट यहीं देखें"
                  : "All 10 Official Sample Screenshots"}
              </h2>
              <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                {language === "hi"
                  ? "किसी भी इमेज पर टैप करके बड़ा करके देखें कि Order, Desktop Mode और Refund Form में कैसा स्क्रीनशॉट लगाना है।"
                  : "Tap any sample image below to inspect full resolution—no external folder needed."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
            {sampleScreenshots.map((shot, idx) => (
              <button
                key={shot.id}
                type="button"
                onClick={() => setModalShotIndex(idx)}
                className="group bg-deep-forest-green rounded-xl border border-outline-variant hover:border-primary overflow-hidden text-left flex flex-col transition-colors"
              >
                <div className="relative aspect-[16/10] w-full bg-surface overflow-hidden">
                  <img
                    src={shot.image}
                    alt={shot.title[language]}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-deep-forest-green/90 border border-outline-variant text-primary font-label text-label-sm">
                    {shot.platform} · {shot.badge[language]}
                  </span>
                  <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      zoom_in
                    </span>
                  </span>
                </div>
                <div className="p-gutter-md flex flex-col gap-1">
                  <h3 className="font-headline text-title-md text-on-surface group-hover:text-primary transition-colors">
                    {shot.title[language]}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {shot.caption[language]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Official Channel & Support Box */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {officialProofLinks.slice(1, 3).map((proof) => (
            <a
              key={proof.id}
              href={proof.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-surface-container rounded-xl border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md hover:border-primary transition-colors"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                  {proof.badge[language]}
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  {proof.title[language]}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {proof.subtitle[language]}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-md text-primary">
                <span>{proof.cta[language]}</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  open_in_new
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className="bg-surface rounded-xl border border-outline-variant p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <h3 className="font-headline text-headline-sm text-on-surface">
              {language === "hi"
                ? "Meesho, Ajio, Nykaa, Myntra, FirstCry और Blinkit"
                : "Meesho, Ajio, Nykaa, Myntra, FirstCry & Blinkit"}
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              {language === "hi"
                ? "Refund Form में लिंक की जगह प्लेटफॉर्म का नाम (जैसे 'Meesho Deal') लिखें और अपने रिव्यू का क्रॉप किया हुआ स्क्रीनशॉट लगाएं।"
                : "Write the platform name (e.g., 'Meesho Deal') in the Refund Form link field and upload a cropped screenshot highlighting only your review."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-surface-container border border-outline-variant text-on-surface font-label text-label-md hover:border-primary transition-colors"
            >
              <span>{language === "hi" ? "FAQs देखें" : "View FAQs"}</span>
            </Link>
            <a
              href={supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                chat
              </span>
              <span>{language === "hi" ? "Admin से पूछें" : "Ask Admin on WhatsApp"}</span>
            </a>
          </div>
        </div>
      </section>

      <VideoPreviewModal tutorial={activeTutorial} onClose={() => setActiveTutorial(null)} />
      <ScreenshotModal
        items={sampleScreenshots}
        activeIndex={modalShotIndex}
        onChangeIndex={setModalShotIndex}
        onClose={() => setModalShotIndex(null)}
      />
    </div>
  );
}
