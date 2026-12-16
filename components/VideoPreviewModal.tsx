"use client";

import React, { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { TutorialItem } from "@/data/directdealContent";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { InlineScreenshotStrip } from "@/components/InlineScreenshotStrip";

interface VideoPreviewModalProps {
  tutorial: TutorialItem | null;
  onClose: () => void;
}

export function VideoPreviewModal({ tutorial, onClose }: VideoPreviewModalProps) {
  const { uiLanguage: language } = useLanguage();

  useEffect(() => {
    if (!tutorial) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [tutorial, onClose]);

  if (!tutorial) return null;

  const helpUrl = getWhatsAppUrl(siteConfig.whatsappMessages.dealAssistance);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-deep-forest-green/85 backdrop-blur-sm flex items-center justify-center p-gutter-md md:p-gutter-lg"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-surface rounded-xl border border-outline-variant max-w-2xl w-full p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
              {tutorial.platform} · {tutorial.duration}
            </span>
            <h3 id="video-modal-title" className="font-headline text-headline-sm text-on-surface">
              {tutorial.title[language]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tutorial guide"
            className="w-9 h-9 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Embedded YouTube Shorts Player */}
        <div className="aspect-video rounded-lg bg-deep-forest-green border border-outline-variant overflow-hidden">
          <iframe
            src={`https://www.youtube.com/embed/${tutorial.youtubeId}?rel=0`}
            title={tutorial.title[language]}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>

        <p className="font-body text-body-sm text-on-surface-variant">
          {tutorial.description[language]}
        </p>

        <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-primary uppercase tracking-wider">
            {language === "hi" ? "मुख्य चरण" : "Quick Steps"}
          </span>
          <ol className="flex flex-col gap-gutter-xs">
            {tutorial.steps[language].map((stepText, idx) => (
              <li key={idx} className="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface-variant">
                <span className="font-label text-label-sm text-primary tabular-nums mt-0.5">
                  {idx + 1}.
                </span>
                <span>{stepText}</span>
              </li>
            ))}
          </ol>
        </div>

        <InlineScreenshotStrip
          screenshotIds={tutorial.screenshotIds || ["amazon-desktop-rating", "amazon-return-closed"]}
          compact
        />

        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-outline-variant">
          <a
            href={tutorial.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:text-warm-cream transition-colors"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              open_in_new
            </span>
            <span>{language === "hi" ? "YouTube पर खोलें" : "Open on YouTube"}</span>
          </a>

          <a
            href={helpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              chat
            </span>
            <span>{language === "hi" ? "Admin से पूछें" : "Ask Admin"}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
