"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { homeContent } from "@/data/directdealContent";

export function Navbar() {
  const { uiLanguage: language, setLanguage } = useLanguage();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: homeContent.nav.home[language] },
    { href: "/how-it-works", label: homeContent.nav.howItWorks[language] },
    { href: "/learn", label: homeContent.nav.learn[language] },
    { href: "/faqs", label: homeContent.nav.faqs[language] },
  ];

  return (
    <header className="sticky top-0 z-30 bg-deep-forest-green border-b border-outline-variant">
      {/* Desktop Header */}
      <div className="hidden md:flex max-w-7xl mx-auto px-gutter-xl h-20 items-center justify-between gap-gutter-lg">
        <Link href="/" className="flex items-center gap-gutter-sm shrink-0">
          <img
            src="/images/logo.jpeg"
            alt="DirectDeal Logo"
            className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border border-primary/50"
          />
          <span className="font-headline text-headline-sm text-on-surface">DirectDeal</span>
        </Link>

        <nav className="flex items-center gap-gutter-xl" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label text-label-lg transition-colors duration-state-change ${
                  isActive ? "text-on-surface" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-md shrink-0">
          <div
            className="inline-flex items-center rounded-full bg-surface p-1 border border-outline-variant"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`px-3 py-1 rounded-full font-label text-label-sm transition-colors duration-state-change ${
                language === "en"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("hi")}
              aria-pressed={language === "hi"}
              className={`px-3 py-1 rounded-full font-label text-label-sm transition-colors duration-state-change ${
                language === "hi"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              हिंदी
            </button>
          </div>

          <Link
            href="/join"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span>{homeContent.nav.joinCta[language]}</span>
          </Link>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden px-page-margin h-16 flex items-center justify-between gap-gutter-sm">
        <Link href="/" className="flex items-center gap-gutter-sm shrink-0">
          <img
            src="/images/logo.jpeg"
            alt="DirectDeal Logo"
            className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border border-primary/50"
          />
          <span className="font-headline text-headline-sm text-on-surface">DirectDeal</span>
        </Link>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            className="px-3 py-1 rounded-full bg-surface border border-outline-variant font-label text-label-sm text-primary"
            aria-label="Toggle language between English and Hindi"
          >
            {language === "en" ? "EN / हिंदी" : "हिंदी / EN"}
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface text-on-surface border border-outline-variant"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {drawerOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant px-page-margin py-gutter-md flex flex-col gap-gutter-sm animate-fadeIn">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`py-2 font-label text-label-lg ${
                  isActive ? "text-primary" : "text-on-surface-variant"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/deal-types"
            className="py-2 font-label text-label-md text-on-surface-variant"
          >
            {language === "hi" ? "डील्स के प्रकार" : "Deal Types"}
          </Link>
          <Link
            href="/refund-and-feedback"
            className="py-2 font-label text-label-md text-on-surface-variant"
          >
            {language === "hi" ? "रिफंड एवं फीडबैक" : "Refund & Feedback"}
          </Link>
          <Link
            href="/contact"
            className="py-2 font-label text-label-md text-on-surface-variant"
          >
            {language === "hi" ? "संपर्क और सहायता" : "Contact & Support"}
          </Link>
          <Link
            href="/join"
            className="mt-2 w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span>{homeContent.nav.joinCta[language]}</span>
          </Link>
        </div>
      )}
    </header>
  );
}
