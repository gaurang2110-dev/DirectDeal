"use client";

import React, { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SampleScreenshotItem } from "@/data/directdealContent";

interface ScreenshotModalProps {
  items: SampleScreenshotItem[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function ScreenshotModal({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
}: ScreenshotModalProps) {
  const { uiLanguage: language } = useLanguage();

  const isOpen = activeIndex !== null && items.length > 0 && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex!] : null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && items.length > 1) {
        onChangeIndex((activeIndex! + 1) % items.length);
      }
      if (e.key === "ArrowLeft" && items.length > 1) {
        onChangeIndex((activeIndex! - 1 + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, activeIndex, items.length, onChangeIndex, onClose]);

  if (!current) return null;

  const hasMultiple = items.length > 1;
  const goPrev = () => onChangeIndex((activeIndex! - 1 + items.length) % items.length);
  const goNext = () => onChangeIndex((activeIndex! + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title[language]}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-gutter-lg"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92vh] bg-surface rounded-xl border border-outline-variant overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border-b border-outline-variant bg-surface-container">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="px-2.5 py-0.5 rounded-full bg-primary text-on-primary font-label text-label-sm shrink-0">
              {current.platform}
            </span>
            <h3 className="font-headline text-title-md text-on-surface truncate">
              {current.title[language]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={language === "hi" ? "बंद करें" : "Close preview"}
            className="w-8 h-8 rounded-full bg-surface border border-outline-variant text-on-surface hover:border-primary flex items-center justify-center shrink-0 transition-colors"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Image Preview */}
        <div className="relative flex-1 bg-deep-forest-green flex items-center justify-center overflow-auto p-3 sm:p-gutter-md">
          <img
            src={current.image}
            alt={current.title[language]}
            className="max-h-[64vh] w-auto max-w-full rounded-lg border border-outline-variant object-contain shadow-lg"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label={language === "hi" ? "पिछला स्क्रीनशॉट" : "Previous screenshot"}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 border border-outline-variant text-on-surface hover:border-primary flex items-center justify-center shadow-lg transition-colors"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={language === "hi" ? "अगला स्क्रीनशॉट" : "Next screenshot"}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 border border-outline-variant text-on-surface hover:border-primary flex items-center justify-center shadow-lg transition-colors"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </>
          )}
        </div>

        {/* Footer Caption & Pager */}
        <div className="px-gutter-md py-gutter-sm border-t border-outline-variant bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-on-surface-variant">
            {current.caption[language]}
          </p>
          {hasMultiple && (
            <span className="font-label text-label-sm text-primary tabular-nums shrink-0">
              {activeIndex! + 1} / {items.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

