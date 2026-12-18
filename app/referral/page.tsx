"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import type { PublicGroupPayload } from "@/lib/whatsappValidation";
import { validateIndianMobile } from "@/lib/referralValidation";

const REF_ONBOARDING_KEY = "directdeal_ref_onboarding";
const REF_ONBOARDING_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

type ReferralOnboardingStage =
  | "welcome"
  | "redirecting"
  | "confirm_join"
  | "opportunity"
  | "form"
  | "success"
  | "unavailable";

interface PersistedOnboardingState {
  refCode: string;
  stage: "welcome" | "confirm_join" | "opportunity" | "form";
  group: PublicGroupPayload | null;
  updatedAt: number;
}

interface CreatedReferralAccount {
  referralCode: string;
  accountStatus: "created" | "existing";
  attributionOutcome: "none" | "attributed" | "already_attributed";
  referredByCode: string | null;
}

function readPersistedOnboarding(expectedRefCode: string): PersistedOnboardingState | null {
  try {
    const raw =
      window.sessionStorage.getItem(REF_ONBOARDING_KEY) ||
      window.localStorage.getItem(REF_ONBOARDING_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedOnboardingState;
    if (!parsed?.refCode || !parsed?.updatedAt) return null;
    if (Date.now() - parsed.updatedAt > REF_ONBOARDING_TTL_MS) {
      window.sessionStorage.removeItem(REF_ONBOARDING_KEY);
      window.localStorage.removeItem(REF_ONBOARDING_KEY);
      return null;
    }
    if (expectedRefCode && parsed.refCode !== expectedRefCode) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function savePersistedOnboarding(state: Omit<PersistedOnboardingState, "updatedAt">): void {
  try {
    const payload = JSON.stringify({ ...state, updatedAt: Date.now() });
    window.sessionStorage.setItem(REF_ONBOARDING_KEY, payload);
    window.localStorage.setItem(REF_ONBOARDING_KEY, payload);
  } catch {
    // Ignore storage errors
  }
}

function clearPersistedOnboarding(): void {
  try {
    window.sessionStorage.removeItem(REF_ONBOARDING_KEY);
    window.localStorage.removeItem(REF_ONBOARDING_KEY);
  } catch {
    // Ignore storage errors
  }
}

function ReferralPageContent() {
  const { uiLanguage: language } = useLanguage();
  const searchParams = useSearchParams();
  const rawRefParam = searchParams.get("ref");
  const refCodeParam = rawRefParam ? rawRefParam.trim().toUpperCase() : "";
  const hasRefInUrl = refCodeParam.length > 0;

  // Incoming ?ref=CODE validation state (preserved throughout registration & refreshes)
  const [refCheckStatus, setRefCheckStatus] = useState<"idle" | "checking" | "valid" | "invalid">(
    hasRefInUrl ? "checking" : "idle"
  );
  const [validatedRefCode, setValidatedRefCode] = useState<string | null>(null);
  const [refValidationError, setRefValidationError] = useState<string | null>(null);

  // Onboarding stage when arriving via ?ref=CODE (direct /referral starts straight on "form")
  const [stage, setStage] = useState<ReferralOnboardingStage>(hasRefInUrl ? "welcome" : "form");
  const [group, setGroup] = useState<PublicGroupPayload | null>(null);
  const [showManualFallbackLink, setShowManualFallbackLink] = useState(false);
  const [groupErrorReason, setGroupErrorReason] = useState<string | null>(null);
  const [reportingFull, setReportingFull] = useState(false);

  // Registration & lookup states
  const [mobileInput, setMobileInput] = useState("");
  const [mobileError, setMobileError] = useState<string | null>(null);
  const [settingUpAccount, setSettingUpAccount] = useState(false);
  const [referralAccount, setReferralAccount] = useState<CreatedReferralAccount | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const validatedRefKeyRef = useRef<string | null>(null);
  const groupRef = useRef<PublicGroupPayload | null>(null);
  groupRef.current = group;
  const stageRef = useRef<ReferralOnboardingStage>(stage);
  stageRef.current = stage;

  const supportUrl = getWhatsAppUrl(
    "Hello DirectDeal, I opened a referral invite link and need an active WhatsApp group link."
  );

  const getPublicOrigin = useCallback(() => {
    const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
    if (configured) return configured;
    if (
      typeof window !== "undefined" &&
      window.location.hostname !== "localhost" &&
      window.location.hostname !== "127.0.0.1"
    ) {
      return window.location.origin;
    }
    return siteConfig.url;
  }, []);

  const recordClickBeacon = useCallback((groupId: string) => {
    const payload = JSON.stringify({ groupId });
    try {
      if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        const blob = new Blob([payload], { type: "application/json" });
        const sent = navigator.sendBeacon("/api/join/click", blob);
        if (sent) return;
      }
      void fetch("/api/join/click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      });
    } catch {
      // Non-blocking analytics call
    }
  }, []);

  // Validate incoming ?ref=CODE and restore persisted onboarding progress across refreshes
  useEffect(() => {
    if (!hasRefInUrl) {
      setRefCheckStatus("idle");
      setValidatedRefCode(null);
      setRefValidationError(null);
      setStage((curr) => (curr === "success" ? "success" : "form"));
      validatedRefKeyRef.current = null;
      return;
    }

    const restored = readPersistedOnboarding(refCodeParam);
    if (restored) {
      if (restored.group) setGroup(restored.group);
      setStage(restored.stage);
    } else {
      setStage("welcome");
    }

    if (validatedRefKeyRef.current === refCodeParam) return;
    validatedRefKeyRef.current = refCodeParam;

    let cancelled = false;
    setRefCheckStatus("checking");
    setRefValidationError(null);
    setValidatedRefCode(null);

    (async () => {
      try {
        const res = await fetch(
          `/api/referrals/validate?code=${encodeURIComponent(refCodeParam)}`,
          { cache: "no-store" }
        );
        const data = await res.json();
        if (cancelled) return;

        if (res.ok && data.valid && data.referralCode) {
          setValidatedRefCode(data.referralCode);
          setRefCheckStatus("valid");
        } else {
          setRefCheckStatus("invalid");
          setRefValidationError(
            data.message ||
              (language === "hi"
                ? "यह रेफरल लिंक अमान्य या निष्क्रिय है।"
                : "This referral link is invalid or no longer active.")
          );
        }
      } catch {
        if (cancelled) return;
        setRefCheckStatus("invalid");
        setRefValidationError(
          language === "hi"
            ? "रेफरल लिंक अभी सत्यापित नहीं हो सका।"
            : "Unable to verify this referral link right now."
        );
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [hasRefInUrl, refCodeParam, language]);

  // Detect return from WhatsApp on mobile / desktop tab switches to move redirecting -> confirm_join
  const syncReturnFromWhatsApp = useCallback(() => {
    if (!hasRefInUrl) return;
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
    const saved = readPersistedOnboarding(refCodeParam);
    if (stageRef.current === "redirecting" || saved?.stage === "confirm_join") {
      if (saved?.group) setGroup(saved.group);
      setStage("confirm_join");
    }
  }, [hasRefInUrl, refCodeParam]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncReturnFromWhatsApp();
      }
    };
    const onPageShow = () => syncReturnFromWhatsApp();
    const onFocus = () => syncReturnFromWhatsApp();

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("focus", onFocus);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("focus", onFocus);
    };
  }, [syncReturnFromWhatsApp]);

  const navigateToActiveGroup = useCallback(
    (targetGroup: PublicGroupPayload, skipBeacon = false) => {
      setGroup(targetGroup);
      setStage("redirecting");
      setShowManualFallbackLink(false);
      setGroupErrorReason(null);

      if (!skipBeacon) {
        recordClickBeacon(targetGroup.id);
      }

      if (refCodeParam) {
        savePersistedOnboarding({
          refCode: refCodeParam,
          stage: "confirm_join",
          group: targetGroup,
        });
      }

      window.setTimeout(() => {
        setShowManualFallbackLink(true);
      }, 1800);

      // Navigate in same flow; browser Back / app return preserves ?ref= & shows confirm_join
      window.location.assign(targetGroup.invite_url);
    },
    [recordClickBeacon, refCodeParam]
  );

  const handleJoinWhatsAppGroup = useCallback(
    async (excludeId?: string) => {
      setStage("redirecting");
      setGroupErrorReason(null);
      setShowManualFallbackLink(false);

      try {
        const qs = excludeId ? `?excludeId=${encodeURIComponent(excludeId)}` : "";
        const res = await fetch(`/api/join${qs}`, { cache: "no-store" });
        const data = await res.json();

        if (res.ok && data.available && data.group) {
          navigateToActiveGroup(data.group as PublicGroupPayload);
        } else {
          setGroup(null);
          setStage("unavailable");
          setGroupErrorReason(
            data.message ||
              (language === "hi"
                ? "अभी सभी WhatsApp ग्रुप भरे हुए हैं। नया लिंक पाने के लिए DirectDeal से संपर्क करें।"
                : "All WhatsApp groups are currently full or paused. Please contact DirectDeal.")
          );
        }
      } catch {
        setGroup(null);
        setStage("unavailable");
        setGroupErrorReason(
          language === "hi"
            ? "अभी कनेक्ट नहीं हो सका। कृपया पुनः प्रयास करें।"
            : "Unable to connect right now. Please try again or contact DirectDeal on WhatsApp."
        );
      }
    },
    [navigateToActiveGroup, language]
  );

  const handleConfirmYes = () => {
    if (refCodeParam) {
      savePersistedOnboarding({
        refCode: refCodeParam,
        stage: "opportunity",
        group: groupRef.current,
      });
    }
    setStage("opportunity");
  };

  const handleConfirmNo = () => {
    if (refCodeParam) {
      savePersistedOnboarding({
        refCode: refCodeParam,
        stage: "welcome",
        group: null,
      });
    }
    setStage("welcome");
  };

  const handleOpenFormFromOpportunity = () => {
    if (refCodeParam) {
      savePersistedOnboarding({
        refCode: refCodeParam,
        stage: "form",
        group: groupRef.current,
      });
    }
    setMobileError(null);
    setStage("form");
  };

  const handleReportGroupFull = async () => {
    const currentGroup = groupRef.current;
    if (!currentGroup || reportingFull) {
      await handleJoinWhatsAppGroup();
      return;
    }

    setReportingFull(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          groupId: currentGroup.id,
          feedbackType: "group_full",
        }),
      });
      const data = await res.json();
      if (res.ok && data.alternateGroup) {
        navigateToActiveGroup(data.alternateGroup as PublicGroupPayload);
        return;
      }
      await handleJoinWhatsAppGroup(currentGroup.id);
    } catch {
      await handleJoinWhatsAppGroup(currentGroup.id);
    } finally {
      setReportingFull(false);
    }
  };

  const handleClearInvalidRef = () => {
    clearPersistedOnboarding();
    setRefCheckStatus("idle");
    setValidatedRefCode(null);
    setRefValidationError(null);
    setStage("form");
  };

  const handleReferralSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (settingUpAccount) return;
    setMobileError(null);

    const mobileCheck = validateIndianMobile(mobileInput);
    if (!mobileCheck.ok) {
      setMobileError(mobileCheck.error);
      return;
    }

    // Preserve incoming referral code from URL or persisted session
    const saved = refCodeParam ? readPersistedOnboarding(refCodeParam) : null;
    const activeRefCode =
      validatedRefCode ||
      (refCheckStatus === "valid" ? refCodeParam : null) ||
      (refCheckStatus !== "invalid" && saved?.refCode ? saved.refCode : null);

    setSettingUpAccount(true);
    try {
      const payload: { mobile: string; referredByCode?: string } = {
        mobile: mobileCheck.value,
      };
      if (activeRefCode) {
        payload.referredByCode = activeRefCode;
      }

      const res = await fetch("/api/referrals/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.ok || !data.referralCode) {
        setMobileError(
          data.error || "Unable to set up your referral account right now. Please try again."
        );
        return;
      }

      clearPersistedOnboarding();
      setReferralAccount({
        referralCode: data.referralCode,
        accountStatus: data.accountStatus === "existing" ? "existing" : "created",
        attributionOutcome: data.attributionOutcome || "none",
        referredByCode: data.referredByCode || null,
      });
      setCopiedLink(false);
      setStage("success");
    } catch {
      setMobileError("Network error while setting up your account. Please try again.");
    } finally {
      setSettingUpAccount(false);
    }
  };

  const handleCopyPersonalLink = async (link: string) => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div className="flex-1 bg-gradient-to-b from-surface-container via-[#113129] to-deep-forest-green">
      <div className="max-w-3xl mx-auto px-page-margin md:px-gutter-xl py-8 md:py-14 flex flex-col gap-gutter-lg">
        {/* Main Referral Card */}
        <section className="bg-surface rounded-xl border border-primary/40 p-gutter-lg md:p-gutter-xl shadow-2xl flex flex-col items-center text-center gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-deep-forest-green border border-outline-variant">
            <img
              src="/images/fav.webp"
              alt="DirectDeal"
              className="w-5 h-5 rounded-full object-cover"
            />
            <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
              {language === "hi" ? "DIRECTDEAL रेफरल प्रोग्राम" : "DIRECTDEAL REFERRAL PROGRAM"}
            </span>
          </div>

          {/* Incoming ?ref= Status Banners */}
          {refCheckStatus === "checking" && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container border border-outline-variant font-label text-label-sm text-on-surface-variant">
              <span className="w-3.5 h-3.5 rounded-full border-2 border-primary border-t-transparent animate-spin" />
              <span>
                {language === "hi" ? "रेफरल कोड जांच रहे हैं..." : "Verifying referral invite..."}
              </span>
            </div>
          )}

          {refCheckStatus === "valid" && validatedRefCode && stage !== "success" && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
              <span>{language === "hi" ? "रेफरल कोड:" : "Invited with Referral Code:"}</span>
              <strong className="font-mono text-primary">{validatedRefCode}</strong>
            </div>
          )}

          {refCheckStatus === "invalid" && refValidationError && (
            <div
              role="alert"
              className="w-full max-w-lg rounded-xl bg-error-container/50 border border-error/40 px-4 py-3 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <p className="font-body text-body-sm text-on-error-container">{refValidationError}</p>
              <button
                type="button"
                onClick={handleClearInvalidRef}
                className="text-label-sm font-label text-primary hover:underline shrink-0 self-start sm:self-center"
              >
                {language === "hi" ? "बिना कोड आगे बढ़ें" : "Continue without code"}
              </button>
            </div>
          )}

          {/* STAGE 1: Referred Visitor Welcome — Join WhatsApp Group First */}
          {stage === "welcome" && (
            <>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {language === "hi" ? (
                  <>
                    <span className="text-primary">DirectDeal</span> में आपका स्वागत है!
                  </>
                ) : (
                  <>
                    Welcome to <span className="text-primary">DirectDeal!</span>
                  </>
                )}
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-xl text-pretty">
                {language === "hi"
                  ? "बेहतरीन डील्स और ऑफर्स जानने के लिए हमारे WhatsApp डील्स ग्रुप से जुड़ें।"
                  : "Join our WhatsApp deals group to discover exciting deals and offers."}
              </p>

              <div className="w-full max-w-md pt-gutter-xs flex flex-col items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => void handleJoinWhatsAppGroup()}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-label text-title-md hover:bg-warm-cream transition-all duration-state-change shadow-lg"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    chat
                  </span>
                  <span>
                    {language === "hi" ? "WhatsApp ग्रुप से जुड़ें" : "Join WhatsApp Group"}
                  </span>
                </button>
              </div>
            </>
          )}

          {/* STAGE 1B: Redirecting to Active WhatsApp Group */}
          {stage === "redirecting" && (
            <>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {language === "hi" ? (
                  <>
                    <span className="text-primary">DirectDeal</span> में आपका स्वागत है!
                  </>
                ) : (
                  <>
                    Welcome to <span className="text-primary">DirectDeal!</span>
                  </>
                )}
              </h1>

              <p className="font-body text-body-md text-on-surface-variant max-w-xl">
                {language === "hi"
                  ? "आपको सक्रिय WhatsApp ग्रुप पर भेजा जा रहा है..."
                  : "Opening an active DirectDeal WhatsApp deals group for you..."}
              </p>

              <div className="w-full max-w-md pt-gutter-xs flex flex-col items-center gap-gutter-sm">
                <div
                  aria-live="polite"
                  className="w-full py-4 px-6 rounded-full bg-primary text-on-primary flex items-center justify-center gap-2.5 font-label text-title-md shadow-lg"
                >
                  <span className="w-4 h-4 rounded-full border-2 border-on-primary border-t-transparent animate-spin" />
                  <span>
                    {language === "hi"
                      ? "सीधे WhatsApp ग्रुप खोल रहे हैं..."
                      : "Opening WhatsApp Group..."}
                  </span>
                </div>

                {group && (
                  <p className="font-label text-label-sm text-secondary">
                    {language === "hi"
                      ? `असाइन किया गया स्लॉट: ${group.group_name}`
                      : `Connecting you to ${group.group_name}`}
                  </p>
                )}

                {showManualFallbackLink && group && (
                  <div className="flex flex-col items-center gap-2 pt-2">
                    <a
                      href={group.invite_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => recordClickBeacon(group.id)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-surface-container border border-primary/50 text-primary font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        open_in_new
                      </span>
                      <span>
                        {language === "hi"
                          ? "WhatsApp न खुला हो तो यहाँ टैप करें"
                          : "Tap here if WhatsApp didn't open"}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setStage("confirm_join")}
                      className="font-label text-label-sm text-on-surface-variant hover:text-primary underline"
                    >
                      {language === "hi"
                        ? "WhatsApp देख लिया? आगे बढ़ने के लिए यहाँ क्लिक करें"
                        : "Back from WhatsApp? Continue here"}
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {/* STAGE 1C: No Active Groups Fallback */}
          {stage === "unavailable" && (
            <>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {language === "hi" ? "ग्रुप अभी व्यस्त है" : "Groups Currently Full"}
              </h1>
              <div className="w-full max-w-md bg-deep-forest-green rounded-xl border border-error/40 p-gutter-md flex flex-col items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                  support_agent
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {groupErrorReason ||
                    (language === "hi"
                      ? "अभी कोई सक्रिय ग्रुप उपलब्ध नहीं है। कृपया DirectDeal से संपर्क करें।"
                      : "All WhatsApp groups are currently unavailable. Please contact DirectDeal for an active link.")}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-1">
                  <a
                    href={supportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      chat
                    </span>
                    <span>
                      {language === "hi" ? "DirectDeal से संपर्क करें" : "Contact DirectDeal Admin"}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleJoinWhatsAppGroup()}
                    className="px-4 py-2.5 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary transition-colors"
                  >
                    {language === "hi" ? "फिर से जांचें" : "Try Again"}
                  </button>
                </div>
              </div>
            </>
          )}

          {/* STAGE 2: After Returning From WhatsApp — Confirm Group Join */}
          {stage === "confirm_join" && (
            <>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {language === "hi"
                  ? "क्या आप हमारे WhatsApp ग्रुप से जुड़ गए हैं?"
                  : "Have you joined our WhatsApp group?"}
              </h1>

              <p className="font-body text-body-md text-on-surface-variant max-w-xl text-pretty">
                {language === "hi"
                  ? "आगे बढ़ने के लिए नीचे अपना जवाब चुनें।"
                  : "Confirm below once you have joined the DirectDeal WhatsApp group."}
              </p>

              <div className="w-full max-w-md flex flex-col gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={handleConfirmYes}
                  className="w-full inline-flex items-center justify-center gap-2 px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-label text-title-md hover:bg-warm-cream transition-all duration-state-change shadow-lg"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    check_circle
                  </span>
                  <span>
                    {language === "hi" ? "हाँ, मैं जुड़ गया हूँ।" : "YES, I have joined."}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleConfirmNo}
                  className="w-full inline-flex items-center justify-center gap-2 px-gutter-xl py-4 rounded-full bg-deep-forest-green border border-outline-variant hover:border-primary text-on-surface font-label text-title-md transition-colors"
                >
                  <span className="material-symbols-outlined text-title-lg text-secondary" aria-hidden="true">
                    cancel
                  </span>
                  <span>{language === "hi" ? "नहीं, अभी नहीं।" : "NO, not yet."}</span>
                </button>

                {group && (
                  <button
                    type="button"
                    disabled={reportingFull}
                    onClick={() => void handleReportGroupFull()}
                    className="pt-1 font-label text-label-sm text-on-surface-variant hover:text-primary underline disabled:opacity-50"
                  >
                    {reportingFull
                      ? language === "hi"
                        ? "दूसरा सक्रिय ग्रुप खोज रहे हैं..."
                        : "Finding another active group..."
                      : language === "hi"
                        ? "ग्रुप फुल था? दूसरा सक्रिय ग्रुप लिंक पाएं"
                        : "Previous group was full? Get another group link"}
                  </button>
                )}
              </div>
            </>
          )}

          {/* STAGE 3: Referral Opportunity Screen — Share Karo, Earn Karo! */}
          {stage === "opportunity" && (
            <>
              <div className="w-14 h-14 rounded-full bg-primary/15 border border-primary/40 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  card_giftcard
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {language === "hi" ? (
                  <>
                    <span className="text-primary">शेयर करो, कमाओ!</span> (Share Karo, Earn Karo!)
                  </>
                ) : (
                  <>
                    Share Karo, <span className="text-primary">Earn Karo!</span>
                  </>
                )}
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-xl text-pretty">
                {language === "hi"
                  ? "आप अपने व्यक्तिगत रेफरल लिंक से दोस्तों को DirectDeal में आमंत्रित करके और पात्र ऑर्डर्स पर कमीशन भी कमा सकते हैं।"
                  : "You can also earn commission by inviting your friends to DirectDeal using your personal referral link. Earn commission on eligible orders."}
              </p>

              <div className="w-full max-w-md pt-gutter-xs flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleOpenFormFromOpportunity}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-label text-title-md hover:bg-warm-cream transition-all duration-state-change shadow-lg"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    loyalty
                  </span>
                  <span>
                    {language === "hi" ? "मेरा रेफरल लिंक पाएं" : "Get My Referral Link"}
                  </span>
                </button>
              </div>
            </>
          )}

          {/* STAGE 4: Mobile Number Input & Existing/Created Referral Link */}
          {stage === "form" && (
            <>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {language === "hi" ? (
                  <>
                    अपना <span className="text-primary">रेफरल लिंक</span> पाएं
                  </>
                ) : (
                  <>
                    Get Your <span className="text-primary">Referral Link</span>
                  </>
                )}
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-xl text-pretty">
                {language === "hi"
                  ? "अपना 10-अंकों का WhatsApp मोबाइल नंबर दर्ज करें ताकि हम आपका अनूठा रेफरल कोड बना सकें या आपका मौजूदा कोड दिखा सकें।"
                  : "Enter your 10-digit WhatsApp mobile number to generate your unique referral code or retrieve your existing one."}
              </p>

              <form
                onSubmit={handleReferralSubmit}
                noValidate
                className="w-full max-w-md flex flex-col gap-gutter-sm text-left pt-1"
              >
                <label htmlFor="referral-mobile" className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {language === "hi"
                      ? "WhatsApp मोबाइल नंबर (10 अंक)"
                      : "Indian WhatsApp Mobile Number (10 digits)"}
                  </span>
                  <div className="flex items-center rounded-full bg-deep-forest-green border border-outline-variant focus-within:border-primary overflow-hidden px-4">
                    <span className="font-label text-label-md text-secondary pr-3 border-r border-outline-variant select-none">
                      +91
                    </span>
                    <input
                      id="referral-mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      value={mobileInput}
                      disabled={settingUpAccount}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setMobileInput(digits);
                        if (mobileError) setMobileError(null);
                      }}
                      placeholder="9876543210"
                      aria-label="10-digit WhatsApp mobile number"
                      className="w-full bg-transparent px-3 py-3.5 text-on-surface font-body text-body-md focus:outline-none placeholder-on-surface-variant/60 disabled:opacity-60"
                    />
                  </div>
                </label>

                {mobileError && (
                  <p
                    role="alert"
                    className="px-3 py-2 rounded-lg bg-error-container/60 text-on-error-container font-body text-body-sm"
                  >
                    {mobileError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={settingUpAccount}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-label text-title-md hover:bg-warm-cream disabled:opacity-70 transition-all duration-state-change shadow-lg"
                >
                  {settingUpAccount ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-on-primary border-t-transparent animate-spin" />
                      <span>
                        {language === "hi"
                          ? "आपका रेफरल अकाउंट सेट किया जा रहा है..."
                          : "Setting up your referral account..."}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        loyalty
                      </span>
                      <span>
                        {language === "hi" ? "मेरा रेफरल लिंक पाएं" : "Get My Referral Link"}
                      </span>
                    </>
                  )}
                </button>
              </form>
            </>
          )}

          {stage === "success" &&
            referralAccount &&
            (() => {
              const personalLink = `${getPublicOrigin()}/referral?ref=${encodeURIComponent(
                referralAccount.referralCode
              )}`;
              const shareMessage = `Join DirectDeal referral program and shop curated deals with friends! Use my invite link: ${personalLink}`;
              const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

              return (
                <>
                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                    {language === "hi" ? (
                      <>
                        आपका <span className="text-primary">रेफरल लिंक</span> तैयार है!
                      </>
                    ) : (
                      <>
                        Your <span className="text-primary">Referral Link</span> Is Ready!
                      </>
                    )}
                  </h1>

                  <p className="font-body text-body-md text-on-surface-variant max-w-xl">
                    {referralAccount.accountStatus === "existing"
                      ? language === "hi"
                        ? "यह मोबाइल नंबर पहले से पंजीकृत है — आपका मौजूदा रेफरल कोड नीचे है।"
                        : "This number already has a referral account — here is your existing referral code."
                      : language === "hi"
                        ? "दोस्तों और परिवार के साथ अपना व्यक्तिगत लिंक साझा करें।"
                        : "Share your personal link below with friends and family."}
                  </p>

                  {referralAccount.referredByCode && (
                    <p className="px-3.5 py-2 rounded-lg bg-secondary-container text-on-secondary-container font-body text-body-sm">
                      {referralAccount.attributionOutcome === "attributed"
                        ? language === "hi"
                          ? `रेफरल कोड ${referralAccount.referredByCode} से सफलतापूर्वक जोड़ा गया।`
                          : `Linked to original referrer ${referralAccount.referredByCode}.`
                        : language === "hi"
                          ? `आपका नंबर पहले से मूल रेफरर (${referralAccount.referredByCode}) से जुड़ा हुआ है।`
                          : `Your number remains attributed to its original referrer (${referralAccount.referredByCode}).`}
                    </p>
                  )}

                  <div className="w-full max-w-md bg-deep-forest-green rounded-xl border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        {language === "hi" ? "आपका रेफरल कोड" : "Your Referral Code"}
                      </span>
                      <span className="font-mono text-title-lg font-bold text-primary tracking-wider">
                        {referralAccount.referralCode}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        {language === "hi" ? "आपका व्यक्तिगत रेफरल लिंक" : "Personal Referral Link"}
                      </span>
                      <div className="px-3 py-2.5 rounded-lg bg-surface border border-outline-variant font-mono text-body-sm text-on-surface break-all select-all">
                        {personalLink}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-1">
                      <button
                        type="button"
                        onClick={() => void handleCopyPersonalLink(personalLink)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-surface-container border border-outline-variant hover:border-primary text-on-surface font-label text-label-md transition-colors"
                      >
                        <span
                          className="material-symbols-outlined text-body-md text-primary"
                          aria-hidden="true"
                        >
                          {copiedLink ? "check" : "content_copy"}
                        </span>
                        <span>
                          {copiedLink
                            ? language === "hi"
                              ? "कॉपी हो गया!"
                              : "Copied!"
                            : language === "hi"
                              ? "लिंक कॉपी करें"
                              : "Copy Referral Link"}
                        </span>
                      </button>

                      <a
                        href={whatsappShareHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-secondary-container text-on-secondary-container border border-secondary/40 hover:border-primary font-label text-label-md transition-colors"
                      >
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          share
                        </span>
                        <span>
                          {language === "hi" ? "WhatsApp पर शेयर करें" : "Share on WhatsApp"}
                        </span>
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setReferralAccount(null);
                      setMobileInput("");
                      setMobileError(null);
                      setStage("form");
                    }}
                    className="font-label text-label-sm text-on-surface-variant hover:text-primary underline"
                  >
                    {language === "hi" ? "दूसरा नंबर जांचें" : "Use a different mobile number"}
                  </button>
                </>
              );
            })()}

          {stage !== "welcome" && stage !== "redirecting" && (
            <div className="w-full pt-gutter-xs border-t border-outline-variant flex flex-col sm:flex-row items-center justify-center gap-2 text-body-sm text-on-surface-variant">
              <span>
                {language === "hi"
                  ? "क्या आप अभी WhatsApp कम्युनिटी ग्रुप से जुड़ना चाहते हैं?"
                  : "Want to join the WhatsApp deals group directly?"}
              </span>
              <Link
                href="/join"
                className="font-label text-label-md text-primary hover:underline inline-flex items-center gap-1"
              >
                <span>{language === "hi" ? "WhatsApp ग्रुप से जुड़ें" : "Join WhatsApp Group"}</span>
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          )}
        </section>

        {/* Secondary Info Card */}
        <section className="bg-surface-container-low rounded-xl border border-outline-variant p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex items-start gap-gutter-md">
            <span className="w-11 h-11 rounded-full bg-primary/15 border border-primary/40 text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                card_giftcard
              </span>
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-sm text-on-surface">
                {language === "hi"
                  ? "शेयर करो, कमाओ! (Share Karo, Earn Karo!)"
                  : "Share Karo, Earn Karo!"}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                {language === "hi"
                  ? "अपने दोस्तों को DirectDeal में आमंत्रित करें और पात्र ऑर्डर्स पर रेफरल रिवॉर्ड्स कमाएं।"
                  : "Invite friends to DirectDeal using your referral link and earn commission on eligible orders."}
              </p>
            </div>
          </div>

          <Link
            href="/earn-with-us"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-surface border border-outline-variant hover:border-primary text-primary font-label text-label-md transition-colors shrink-0"
          >
            <span>{language === "hi" ? "और जानें" : "Learn More"}</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </section>
      </div>
    </div>
  );
}

export default function ReferralPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center py-20 bg-deep-forest-green text-on-surface-variant font-label text-label-md">
          Loading DirectDeal Referral...
        </div>
      }
    >
      <ReferralPageContent />
    </Suspense>
  );
}
