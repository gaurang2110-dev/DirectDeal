"use client";

import React, { useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { sampleScreenshots, SampleScreenshotItem } from "@/data/directdealContent";
import { ScreenshotModal } from "@/components/ScreenshotModal";

interface InlineScreenshotStripProps {
  screenshotIds: string[];
  label?: Record<"en" | "hi", string>;
  compact?: boolean;
}

export function InlineScreenshotStrip({
  screenshotIds,
  label,
  compact = false,
}: InlineScreenshotStripProps) {
  const { uiLanguage: language } = useLanguage();
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const items: SampleScreenshotItem[] = useMemo(() => {
    const map = new Map(sampleScreenshots.map((s) => [s.id, s]));
    return screenshotIds
      .map((id) => map.get(id))
      .filter((item): item is SampleScreenshotItem => Boolean(item));
  }, [screenshotIds]);

  if (items.length === 0) return null;

  return (
    <>
      <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
        <div className="flex items-center gap-1.5 text-secondary">
          <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
            photo_library
          </span>
          <span className="font-label text-label-sm uppercase tracking-wider">
            {label
              ? label[language]
              : language === "hi"
              ? "सैंपल स्क्रीनशॉट (ज़ूम करने के लिए टैप करें)"
              : "Sample Screenshot Example (Tap to zoom)"}
          </span>
        </div>

        <div
          className={`grid gap-gutter-sm ${
            items.length === 1
              ? "grid-cols-1 sm:grid-cols-2"
              : compact
              ? "grid-cols-2"
              : "grid-cols-2 sm:grid-cols-3"
          }`}
        >
          {items.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setModalIndex(idx)}
              className="group bg-deep-forest-green rounded-lg border border-outline-variant hover:border-primary overflow-hidden text-left transition-colors flex flex-col"
            >
              <div className={`relative w-full ${compact ? "h-28" : "h-36"} bg-surface-container overflow-hidden`}>
                <img
                  src={shot.image}
                  alt={shot.title[language]}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-surface-enter"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-deep-forest-green/90 border border-outline-variant text-primary font-label text-label-sm">
                  {shot.platform}
                </span>
                <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shadow">
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    zoom_in
                  </span>
                </span>
              </div>
              <div className="p-2.5 flex flex-col gap-0.5">
                <span className="font-title text-label-md text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                  {shot.badge[language]}
                </span>
                {!compact && (
                  <span className="font-body text-label-sm text-on-surface-variant line-clamp-2">
                    {shot.caption[language]}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      <ScreenshotModal
        items={items}
        activeIndex={modalIndex}
        onChangeIndex={setModalIndex}
        onClose={() => setModalIndex(null)}
      />
    </>
  );
}

