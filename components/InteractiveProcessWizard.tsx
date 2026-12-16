"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { tutorialsData, sampleScreenshots, TutorialItem } from "@/data/directdealContent";
import { VideoPreviewModal } from "@/components/VideoPreviewModal";
import { InlineScreenshotStrip } from "@/components/InlineScreenshotStrip";
import { ScreenshotModal } from "@/components/ScreenshotModal";

type StepId = 1 | 2 | 3 | 4 | 5 | 6 | 7;
type DealScenario = "review" | "rating" | "only-order" | "other-apps" | "blocked";

export function InteractiveProcessWizard() {
  const { uiLanguage: language } = useLanguage();
  const [currentStep, setCurrentStep] = useState<StepId>(1);
  const [dealScenario, setDealScenario] = useState<DealScenario>("rating");
  const [showSampleRefund, setShowSampleRefund] = useState<"full" | "less">("less");
  const [activeTutorial, setActiveTutorial] = useState<TutorialItem | null>(null);
  const [allSamplesIndex, setAllSamplesIndex] = useState<number | null>(null);

  const adminDmOrderUrl = getWhatsAppUrl(siteConfig.whatsappMessages.orderLinkRequest);
  const adminDmBlockedUrl = getWhatsAppUrl(siteConfig.whatsappMessages.accountBlockedHelp);
  const adminDmGeneralUrl = getWhatsAppUrl(siteConfig.whatsappMessages.generalQuestion);

  const openTutorialById = (id: string) => {
    const found = tutorialsData.find((t) => t.id === id);
    if (found) setActiveTutorial(found);
  };

  const stepsMeta: { id: StepId; short: Record<"en" | "hi", string>; icon: string }[] = [
    { id: 1, short: { en: "1. Join", hi: "1. जुड़ें" }, icon: "group_add" },
    { id: 2, short: { en: "2. DM Admin", hi: "2. लिंक लें" }, icon: "chat" },
    { id: 3, short: { en: "3. Order", hi: "3. ऑर्डर" }, icon: "shopping_bag" },
    { id: 4, short: { en: "4. Order Form", hi: "4. फॉर्म" }, icon: "assignment" },
    { id: 5, short: { en: "5. Feedback", hi: "5. फीडबैक" }, icon: "desktop_windows" },
    { id: 6, short: { en: "6. Refund Form", hi: "6. रिफंड फॉर्म" }, icon: "verified" },
    { id: 7, short: { en: "7. Get Paid", hi: "7. UPI पेमेंट" }, icon: "payments" },
  ];

  const progressPercent = Math.round((currentStep / 7) * 100);

  return (
    <>
      <div className="w-full bg-surface-container-low rounded-xl border border-outline-variant p-gutter-md md:p-gutter-xl shadow-2xl flex flex-col gap-gutter-lg">
        {/* Top Progress + Stepper Pills */}
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="px-3 py-1 rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums">
                {language === "hi" ? `चरण ${currentStep} / 7` : `Step ${currentStep} of 7`}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {language === "hi"
                  ? "पढ़ने की झंझट नहीं — बस 'Next' दबाकर समझें"
                  : "No long reading — tap Next to walk through the flow"}
              </span>
            </div>
            <span className="font-label text-label-sm text-secondary tabular-nums">
              {progressPercent}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 rounded-full bg-deep-forest-green overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-surface-enter"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Clickable Step Tabs */}
          <div
            className="grid grid-cols-4 sm:grid-cols-7 gap-1.5"
            role="tablist"
            aria-label="DirectDeal 7-step interactive flow"
          >
            {stepsMeta.map((s) => {
              const isActive = s.id === currentStep;
              const isDone = s.id < currentStep;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCurrentStep(s.id)}
                  className={`px-2 py-2 rounded-lg border font-label text-label-sm flex items-center justify-center gap-1 transition-colors ${
                    isActive
                      ? "bg-primary text-on-primary border-primary"
                      : isDone
                      ? "bg-secondary-container text-secondary border-outline-variant hover:border-primary"
                      : "bg-surface text-on-surface-variant border-outline-variant hover:text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-body-sm hidden lg:inline-block" aria-hidden="true">
                    {isDone ? "check_circle" : s.icon}
                  </span>
                  <span className="truncate">{s.short[language]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Step Stage */}
        <div className="bg-surface rounded-xl border border-outline-variant p-gutter-md md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          {/* STEP 1: JOIN GROUP & SEE DEALS */}
          {currentStep === 1 && (
            <>
              <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                  {language === "hi" ? "पहला कदम · 30 सेकंड" : "STEP 1 · TAKES 30 SECONDS"}
                </span>
                <h3 className="font-headline text-headline-md md:text-display-md-mobile text-on-surface">
                  {language === "hi"
                    ? "WhatsApp ग्रुप से जुड़ें और रोज़ की डील्स देखें"
                    : "Join our WhatsApp group & spot a product you like"}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {language === "hi"
                    ? "DirectDeal वेबसाइट पर सामान नहीं बेचता। Amazon, Flipkart, Nykaa, Myntra, Meesho और Blinkit की सभी डील्स सीधे हमारे WhatsApp ग्रुप में आती हैं।"
                    : "There is no store catalog here. Every deal for Amazon, Flipkart, Nykaa, Myntra, Meesho & Blinkit is posted directly inside our WhatsApp group."}
                </p>

                {/* Inline Proof / Help Options */}
                <div className="pt-gutter-sm flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-secondary uppercase">
                    {language === "hi" ? "नए हैं? यहाँ से ग्रुप और Instagram देखें:" : "New here? Join our group or verify Instagram first:"}
                  </span>
                  <div className="flex flex-wrap gap-gutter-sm">
                    <Link
                      href="/join"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        chat
                      </span>
                      <span>{language === "hi" ? "डायरेक्ट WhatsApp ग्रुप" : "Join WhatsApp Group"}</span>
                    </Link>
                    <a
                      href={siteConfig.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-body-md text-primary" aria-hidden="true">
                        verified
                      </span>
                      <span>{language === "hi" ? "Instagram (@directdeal.shop)" : "Instagram (@directdeal.shop)"}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Visual Mockup Card */}
              <div className="lg:col-span-5 bg-deep-forest-green rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
                  <img
                    src="/images/fav.webp"
                    alt="DirectDeal"
                    className="w-9 h-9 rounded-full bg-warm-cream object-cover border border-outline-variant"
                  />
                  <div>
                    <div className="font-title text-title-md text-on-surface">DirectDeal Deals Group</div>
                    <div className="font-label text-label-sm text-secondary">Amazon · Flipkart · Nykaa · Meesho</div>
                  </div>
                </div>
                <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface">
                  <img
                    src="/images/joingroup.png"
                    alt="Join DirectDeal WhatsApp Community"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </>
          )}

          {/* STEP 2: DM ADMIN FOR LINK */}
          {currentStep === 2 && (
            <>
              <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                  {language === "hi" ? "दूसरा कदम · लिंक और नियम कन्फर्म करें" : "STEP 2 · GET LINK & CONFIRM RULES"}
                </span>
                <h3 className="font-headline text-headline-md md:text-display-md-mobile text-on-surface">
                  {language === "hi"
                    ? `प्रोडक्ट पसंद आया? Admin ${siteConfig.adminName} को DM करें`
                    : `Like a deal? Message Admin ${siteConfig.adminName} on WhatsApp`}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {language === "hi"
                    ? "ऑर्डर करने से पहले बस ग्रुप में दिखे प्रोडक्ट का नाम या स्क्रीनशॉट Admin को भेजें। आपको सही ऑर्डर लिंक और सभी निर्देश मिल जाएंगे।"
                    : "Send the product name or screenshot to Admin first. You'll receive the verified purchase link, seller name, and exact deal instructions before you spend anything."}
                </p>

                <div className="pt-gutter-sm flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-secondary uppercase">
                    {language === "hi" ? "सीधा लिंक और सत्यापित प्रोफाइल:" : "Direct Admin Contact & Proof:"}
                  </span>
                  <div className="flex flex-wrap gap-gutter-sm">
                    <a
                      href={adminDmOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        chat
                      </span>
                      <span>
                        {language === "hi"
                          ? "Contact DirectDeal (DM करें)"
                          : "Contact DirectDeal on WhatsApp"}
                      </span>
                    </a>
                    <a
                      href={siteConfig.contact.adminStorefrontUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-body-md text-primary" aria-hidden="true">
                        storefront
                      </span>
                      <span>{language === "hi" ? "Admin Amazon स्टोरफ्रंट" : "Admin Amazon Storefront"}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-deep-forest-green rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                <div className="bg-surface-container rounded-lg p-gutter-md self-end max-w-xs border border-outline-variant">
                  <span className="font-label text-label-sm text-primary block">
                    {language === "hi" ? "आप (नए सदस्य)" : "You (New Member)"}
                  </span>
                  <p className="font-body text-body-sm text-on-surface">
                    {language === "hi"
                      ? "नमस्ते! मुझे यह प्रोडक्ट डील पसंद आई [स्क्रीनशॉट], कृपया लिंक और निर्देश भेजें।"
                      : "Hi! I want to join this deal [screenshot]. Please share the order link & rules."}
                  </p>
                </div>
                <div className="bg-warm-cream text-deep-forest-green rounded-lg p-gutter-md max-w-xs">
                  <span className="font-label text-label-sm block">
                    Admin {siteConfig.adminName}
                  </span>
                  <p className="font-body text-body-sm">
                    {language === "hi"
                      ? "यह रहा अप्रूव्ड लिंक + Order Form। कृपया साइज और निर्देश पढ़कर ही ऑर्डर करें!"
                      : "Here is the verified link + Order Form. Check the seller name & instructions before checkout!"}
                  </p>
                </div>
              </div>
            </>
          )}

          {/* STEP 3: ORDER ON PLATFORM */}
          {currentStep === 3 && (
            <>
              <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                  {language === "hi" ? "तीसरा कदम · सुरक्षित खरीदारी" : "STEP 3 · SAFE PLATFORM CHECKOUT"}
                </span>
                <h3 className="font-headline text-headline-md md:text-display-md-mobile text-on-surface">
                  {language === "hi"
                    ? "दिए गए लिंक से सीधे Amazon / Flipkart पर ऑर्डर करें"
                    : "Place the order directly on Amazon, Flipkart, or the platform"}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {language === "hi"
                    ? "आप भुगतान सीधे Amazon/Flipkart/Meesho आदि को करते हैं—DirectDeal आपसे कभी पैसे नहीं लेता। ऑर्डर से पहले साइज चार्ट और प्रोडक्ट विवरण जरूर जांच लें।"
                    : "You pay the shopping marketplace directly—DirectDeal never collects product money. Double-check the size chart and seller name first so you don't need an unnecessary return."}
                </p>

                <div className="pt-gutter-sm flex flex-wrap gap-gutter-sm">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant font-body text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-body-md" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      {language === "hi"
                        ? "बिना Admin अनुमति के रिटर्न/रिप्लेस न करें"
                        : "Never return/replace without Admin approval"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-deep-forest-green rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-secondary uppercase">
                  {language === "hi" ? "समर्थित प्लेटफॉर्म्स" : "Supported Platforms"}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {["Amazon", "Flipkart", "Nykaa", "Myntra", "Meesho", "Blinkit", "Ajio", "FirstCry"].map(
                    (p) => (
                      <div
                        key={p}
                        className="px-3 py-2 rounded-md bg-surface border border-outline-variant font-label text-label-md text-on-surface flex items-center justify-between"
                      >
                        <span>{p}</span>
                        <span className="material-symbols-outlined text-secondary text-body-sm" aria-hidden="true">
                          verified
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </>
          )}

          {/* STEP 4: FILL ORDER FORM + KEEP EMAIL */}
          {currentStep === 4 && (
            <>
              <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                  {language === "hi" ? "चौथा कदम · स्लॉट पक्का करें" : "STEP 4 · LOCK YOUR SLOT"}
                </span>
                <h3 className="font-headline text-headline-md md:text-display-md-mobile text-on-surface">
                  {language === "hi"
                    ? "ऑर्डर करते ही तुरंत Order Form भरें (और ईमेल सेव रखें)"
                    : "Fill the Order Form immediately & save the confirmation email"}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {language === "hi"
                    ? "चेकआउट के तुरंत बाद Order Form में सही Order ID और ऑर्डर स्क्रीनशॉट सबमिट करें। भुगतान मिलने तक फॉर्म का ईमेल रिस्पॉन्स कभी डिलीट न करें।"
                    : "Right after checkout, submit your exact Order ID and order screenshot in the Order Form. Never delete the confirmation email copy until your payout arrives."}
                </p>

                <div className="pt-gutter-xs">
                  <InlineScreenshotStrip
                    screenshotIds={["nykaa-delivered"]}
                    label={{
                      en: "Sample Order / Delivered Screenshot Example",
                      hi: "ऑर्डर / डिलीवरी स्क्रीनशॉट का सैंपल (टैप करके ज़ूम करें)",
                    }}
                    compact
                  />
                </div>
              </div>

              <div className="lg:col-span-5 bg-deep-forest-green rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                <div className="p-gutter-md rounded-lg bg-surface border border-primary/60 flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                    mail
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-title text-title-md text-on-surface">
                      {language === "hi" ? "जरूरी ईमेल नियम" : "Important Email Rule"}
                    </span>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {language === "hi"
                        ? "Order और Refund Form की ईमेल कॉपी पेमेंट मिलने तक डिलीट न करें—होल्ड मामलों में यही सबूत होती है।"
                        : "Keep your form email receipts until payment is received—if deleted, held refunds cannot be verified."}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* STEP 5: AFTER DELIVERY — WITH INTERACTIVE VIDEO & SCREENSHOT HELP FOR EVERY SCENARIO */}
          {currentStep === 5 && (
            <div className="lg:col-span-12 flex flex-col gap-gutter-md">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                    {language === "hi"
                      ? "पांचवां कदम · डिलीवरी के 2–5 दिन बाद"
                      : "STEP 5 · 2–5 DAYS AFTER DELIVERY"}
                  </span>
                  <h3 className="font-headline text-headline-md md:text-display-md-mobile text-on-surface">
                    {language === "hi"
                      ? "समझ नहीं आ रहा क्या करना है? अपनी डील चुनें और वीडियो देखें:"
                      : "Don't know what to do after delivery? Tap your deal type for video & screenshot help:"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setAllSamplesIndex(0)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container border border-outline-variant font-label text-label-md hover:border-primary transition-colors self-start shrink-0"
                >
                  <span className="material-symbols-outlined text-body-md text-primary" aria-hidden="true">
                    photo_library
                  </span>
                  <span>
                    {language === "hi" ? "सभी 10 सैंपल स्क्रीनशॉट देखें" : "View All 10 Sample Screenshots"}
                  </span>
                </button>
              </div>

              {/* Interactive Scenario Selector */}
              <div className="flex flex-wrap gap-gutter-sm" role="tablist" aria-label="Deal type help selector">
                {(
                  [
                    { id: "rating", en: "Desktop Mode Rating", hi: "Desktop Mode रेटिंग" },
                    { id: "review", en: "Written Review (70+ words)", hi: "लिखित रिव्यू (70+ शब्द)" },
                    { id: "only-order", en: "Only Order Deal", hi: "Only Order डील" },
                    { id: "other-apps", en: "Meesho / Nykaa / Blinkit / Ajio", hi: "Meesho / Nykaa / Blinkit" },
                    { id: "blocked", en: "Account Blocked?", hi: "अकाउंट ब्लॉक हो गया?" },
                  ] as const
                ).map((item) => {
                  const active = dealScenario === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setDealScenario(item.id)}
                      className={`px-3.5 py-2 rounded-full font-label text-label-sm transition-colors border ${
                        active
                          ? "bg-primary text-on-primary border-primary"
                          : "bg-surface-container-low text-on-surface-variant border-outline-variant hover:border-primary"
                      }`}
                    >
                      {item[language]}
                    </button>
                  );
                })}
              </div>

              {/* Scenario Guidance + Instant Video Buttons */}
              <div className="bg-deep-forest-green rounded-xl border border-outline-variant p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
                {dealScenario === "rating" && (
                  <>
                    <p className="font-body text-body-md text-on-surface">
                      {language === "hi"
                        ? "मोबाइल ब्राउज़र (Chrome/Safari) में 'Desktop Site' ऑन करके ही रेटिंग या कपड़े/रिव्यू के स्क्रीनशॉट लें—Amazon App से की गई रेटिंग मान्य नहीं होती क्योंकि Desktop Mode में पूरा नाम दिखता है।"
                        : "Open Chrome or Safari on your phone and turn ON 'Desktop Site' (or use a PC). Mobile app ratings are rejected because Desktop Mode displays your full buyer name for verification."}
                    </p>
                    <div className="flex flex-wrap gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => openTutorialById("desktop-mode-rating")}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
                      >
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          play_circle
                        </span>
                        <span>
                          {language === "hi"
                            ? "वीडियो देखें: Amazon Desktop Mode"
                            : "Watch Video: Amazon Desktop Mode"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openTutorialById("amazon-login-without-otp")}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-body-md text-secondary" aria-hidden="true">
                          play_circle
                        </span>
                        <span>
                          {language === "hi"
                            ? "वीडियो: बिना बार-बार OTP लॉगिन"
                            : "Watch Video: Login Without OTP"}
                        </span>
                      </button>
                    </div>
                    <InlineScreenshotStrip screenshotIds={["amazon-desktop-rating"]} compact />
                  </>
                )}

                {dealScenario === "review" && (
                  <>
                    <p className="font-body text-body-md text-on-surface">
                      {language === "hi"
                        ? "Order Details → Write a Product Review पर जाकर 1–2 लाइन (70+ शब्द) अपना वास्तविक अनुभव साझा करें। रिव्यू लाइव होने पर आपको ईमेल मिलेगा—फिर उसका परमानेंट लिंक कॉपी करें। (सीमा: दिन में 1, महीने में 5–8 रिव्यू)"
                        : "Go to Order Details → Write a Product Review and share 1–2 lines (70+ words) of genuine, honest feedback. Once you get the live email, copy the review permalink. (Safety limit: max 1/day per phone, 5–8/month per account.)"}
                    </p>
                    <div className="flex flex-wrap gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => openTutorialById("copy-amazon-review-link")}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
                      >
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          play_circle
                        </span>
                        <span>
                          {language === "hi"
                            ? "वीडियो: Amazon रिव्यू लिंक कॉपी"
                            : "Watch: Copy Amazon Review Link"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openTutorialById("copy-flipkart-review-link")}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-body-md text-secondary" aria-hidden="true">
                          play_circle
                        </span>
                        <span>
                          {language === "hi"
                            ? "वीडियो: Flipkart रिव्यू लिंक कॉपी"
                            : "Watch: Copy Flipkart Review Link"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openTutorialById("seller-feedback-amazon")}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-body-md text-secondary" aria-hidden="true">
                          play_circle
                        </span>
                        <span>
                          {language === "hi"
                            ? "वीडियो: Seller Feedback कैसे दें"
                            : "Watch: Amazon Seller Feedback"}
                        </span>
                      </button>
                    </div>
                    <InlineScreenshotStrip
                      screenshotIds={["flipkart-review-link", "amazon-seller-feedback"]}
                      compact
                    />
                  </>
                )}

                {dealScenario === "only-order" && (
                  <>
                    <p className="font-body text-body-md text-on-surface">
                      {language === "hi"
                        ? "Only Order Deals (दुर्लभ) में आपको कोई रिव्यू या रेटिंग नहीं देनी होती! बस डिलीवरी के बाद Refund Form में Review Link की जगह 'Only Order Deal' लिखें और डिलीवरी स्क्रीनशॉट अपलोड करें।"
                        : "In Only Order Deals (rare), no review or rating is needed! After delivery, simply write 'Only Order Deal' in the Refund Form link field and upload your delivered screenshot."}
                    </p>
                    <InlineScreenshotStrip screenshotIds={["nykaa-delivered"]} compact />
                  </>
                )}

                {dealScenario === "other-apps" && (
                  <>
                    <p className="font-body text-body-md text-on-surface">
                      {language === "hi"
                        ? "Meesho, Ajio, Nykaa, Myntra, FirstCry और Blinkit के लिए: Refund Form में Review Link की जगह प्लेटफॉर्म का नाम लिखें (जैसे 'Meesho Deal') और प्रोडक्ट पेज से अपने रिव्यू का स्पष्ट क्रॉप किया हुआ स्क्रीनशॉट अपलोड करें।"
                        : "For Meesho, Ajio, Nykaa, Myntra, FirstCry & Blinkit: write the platform name in the Refund Form link field (e.g., 'Meesho Deal') and upload a clear screenshot cropped/highlighted to show only your entry."}
                    </p>
                    <InlineScreenshotStrip
                      screenshotIds={["nykaa-review", "meesho-review", "myntra-review", "blinkit-review"]}
                      compact
                    />
                  </>
                )}

                {dealScenario === "blocked" && (
                  <>
                    <p className="font-body text-body-md text-on-surface">
                      {language === "hi"
                        ? "यदि आपका Amazon अकाउंट ब्लॉक हो गया है, तो तुरंत Admin को बताएं और नीचे दिया गया गाइड वीडियो देखें—Admin से पुष्टि करके वैकल्पिक समाधान या अप्रूव्ड रिटर्न फॉलो करें।"
                        : "If your Amazon account gets review-blocked, message Admin immediately and check the official walkthrough video below—Admin will confirm the right compliant option or approved return."}
                    </p>
                    <div className="flex flex-wrap gap-gutter-sm">
                      <a
                        href={adminDmBlockedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
                      >
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          chat
                        </span>
                        <span>{language === "hi" ? "Admin से मदद लें" : "Message Admin Now"}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => openTutorialById("unverified-review-troubleshooting")}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-body-md text-secondary" aria-hidden="true">
                          play_circle
                        </span>
                        <span>
                          {language === "hi" ? "वीडियो गाइड देखें" : "Watch Troubleshooting Video"}
                        </span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* STEP 6: FILL REFUND FORM */}
          {currentStep === 6 && (
            <>
              <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                  {language === "hi" ? "छठा कदम · 25–30 दिन की समय-सीमा" : "STEP 6 · 25–30 DAY STRICT WINDOW"}
                </span>
                <h3 className="font-headline text-headline-md md:text-display-md-mobile text-on-surface">
                  {language === "hi"
                    ? "लाइव होने पर 25–30 दिनों के अंदर Refund Form भरें"
                    : "Submit the Refund Form before the 25–30 day deadline"}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {language === "hi"
                    ? "Refund Form ऑर्डर तारीख से 25–30 दिनों में अपने-आप बंद हो जाता है। यदि फॉर्म में 'Return Window Closed' स्क्रीनशॉट मांगा जाए, तो रिटर्न विंडो बंद होने का इंतज़ार करें और सही स्क्रीनशॉट लगाएं।"
                    : "Refund Forms close automatically 25–30 days from your Order Form date. If requested, wait until the marketplace return window closes and attach that screenshot."}
                </p>

                <div className="pt-gutter-xs">
                  <InlineScreenshotStrip
                    screenshotIds={["amazon-return-closed", "flipkart-return-closed"]}
                    label={{
                      en: "Return Window Closed Sample Screenshots (Tap to zoom)",
                      hi: "Return Window Closed सैंपल स्क्रीनशॉट (टैप करके देखें)",
                    }}
                    compact
                  />
                </div>
              </div>

              <div className="lg:col-span-5 bg-deep-forest-green rounded-xl border border-error/50 p-gutter-md flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-error uppercase flex items-center gap-1">
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    warning
                  </span>
                  <span>
                    {language === "hi" ? "अप्रूव्ड रिप्लेसमेंट नियम" : "Replaced Item Rule"}
                  </span>
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {language === "hi"
                    ? "यदि Admin अनुमति से प्रोडक्ट रिप्लेस हुआ है, तो Refund Form में हमेशा पुराना (Original) Order ID ही भरें। नया Order ID भरने पर रिफंड प्रोसेस नहीं होगा!"
                    : "If a damaged/wrong item was replaced with Admin approval, ALWAYS enter your ORIGINAL Order ID in the Refund Form—a replacement Order ID cannot be processed."}
                </p>
              </div>
            </>
          )}

          {/* STEP 7: WHATSAPP TAG & UPI PAYOUT */}
          {currentStep === 7 && (
            <>
              <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                  {language === "hi" ? "सातवां कदम · अंतिम भुगतान" : "STEP 7 · VERIFIED UPI / BANK PAYOUT"}
                </span>
                <h3 className="font-headline text-headline-md md:text-display-md-mobile text-on-surface">
                  {language === "hi"
                    ? "WhatsApp टैग के 7 दिनों में UPI शेयर करें और रिफंड पाएं"
                    : "Share your UPI within 7 days of WhatsApp DM tag & receive payout"}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {language === "hi"
                    ? "सत्यापन के बाद Admin आपको WhatsApp DM में टैग करेंगी। 7 दिनों के भीतर Delivered, Return Window Closed (और LESS) स्क्रीनशॉट व UPI ID भेजें।"
                    : "Once verified, Admin tags you in WhatsApp DM. Within 7 days, share your delivered screenshot, return-window-closed/LESS screenshot, and UPI ID for direct transfer."}
                </p>

                <div className="pt-gutter-sm flex flex-wrap gap-gutter-sm">
                  <Link
                    href="/join"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      chat
                    </span>
                    <span>
                      {language === "hi"
                        ? "अब सब समझ आ गया — ग्रुप से जुड़ें"
                        : "Got It! Join WhatsApp Group Now"}
                    </span>
                  </Link>
                  <a
                    href={adminDmGeneralUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary transition-colors"
                  >
                    <span>{language === "hi" ? "Admin से सवाल पूछें" : "Ask Admin a Question"}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-deep-forest-green rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-secondary uppercase">
                    {language === "hi" ? "रिफंड उदाहरण (₹100 प्रोडक्ट)" : "Payout Example (₹100 Item)"}
                  </span>
                  <div className="inline-flex rounded-full bg-surface p-0.5 border border-outline-variant">
                    <button
                      type="button"
                      onClick={() => setShowSampleRefund("full")}
                      className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                        showSampleRefund === "full" ? "bg-primary text-on-primary" : "text-on-surface-variant"
                      }`}
                    >
                      Full
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowSampleRefund("less")}
                      className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                        showSampleRefund === "less" ? "bg-primary text-on-primary" : "text-on-surface-variant"
                      }`}
                    >
                      LESS
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-1 font-body text-body-sm text-on-surface-variant">
                  <div className="flex justify-between">
                    <span>{language === "hi" ? "प्रोडक्ट कीमत:" : "Product Price:"}</span>
                    <span className="text-on-surface tabular-nums">₹100</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{language === "hi" ? "LESS कटौती:" : "LESS Deduction:"}</span>
                    <span className="text-primary tabular-nums">
                      {showSampleRefund === "full" ? "₹0" : "₹20"}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-outline-variant pt-1 font-title text-title-md text-secondary">
                    <span>{language === "hi" ? "आपको मिला रिफंड:" : "UPI Refund Sent:"}</span>
                    <span className="tabular-nums">{showSampleRefund === "full" ? "₹100" : "₹80"}</span>
                  </div>
                  <div className="flex justify-between font-label text-label-sm text-primary">
                    <span>{language === "hi" ? "आपकी शुद्ध लागत:" : "Your Net Cost:"}</span>
                    <span className="tabular-nums">{showSampleRefund === "full" ? "₹0 (Free)" : "₹20"}</span>
                  </div>
                </div>
                <Link
                  href="/#extra-savings"
                  className="mt-1 inline-flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-primary/15 border border-primary/40 text-primary font-label text-label-sm hover:bg-primary/25 transition-colors"
                >
                  <span>
                    {language === "hi"
                      ? "LESS अमाउंट और कम करें (IG टैग / 5 मेंबर)"
                      : "Save extra on LESS deals (@directdeal.shop / Add 5 Members)"}
                  </span>
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </>
          )}
        </div>

        {/* Bottom Prev / Next Navigation */}
        <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs border-t border-outline-variant">
          <button
            type="button"
            disabled={currentStep === 1}
            onClick={() => setCurrentStep((prev) => (prev > 1 ? ((prev - 1) as StepId) : prev))}
            className="inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-surface border border-outline-variant font-label text-label-md text-on-surface disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary transition-colors"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_back
            </span>
            <span>{language === "hi" ? "पिछला कदम" : "Previous"}</span>
          </button>

          {currentStep < 7 ? (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => (prev < 7 ? ((prev + 1) as StepId) : prev))}
              className="inline-flex items-center gap-gutter-xs px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream transition-colors shadow-md"
            >
              <span>
                {language === "hi" ? `अगला कदम (${currentStep + 1}/7)` : `Next Step (${currentStep + 1}/7)`}
              </span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          ) : (
            <Link
              href="/join"
              className="inline-flex items-center gap-gutter-xs px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream transition-colors shadow-md"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                chat
              </span>
              <span>{language === "hi" ? "WhatsApp ग्रुप से जुड़ें" : "Join WhatsApp Group"}</span>
            </Link>
          )}
        </div>
      </div>

      <VideoPreviewModal tutorial={activeTutorial} onClose={() => setActiveTutorial(null)} />
      <ScreenshotModal
        items={sampleScreenshots}
        activeIndex={allSamplesIndex}
        onChangeIndex={setAllSamplesIndex}
        onClose={() => setAllSamplesIndex(null)}
      />
    </>
  );
}

