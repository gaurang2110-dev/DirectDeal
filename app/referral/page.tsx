"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import type { PublicGroupPayload } from "@/lib/whatsappValidation";
import { validateIndianMobile } from "@/lib/referralValidation";

const REF_SESSION_KEY = "directdeal_referral_session";
const REF_SESSION_TTL_MS = 4 * 60 * 60 * 1000; // 4 hours

type ReferralPageStage =
  | "direct_form"
  | "mobile_first"
  | "opening_whatsapp"
  | "confirm_join"
  | "retry_join"
  | "opportunity"
  | "personal_link"
  | "group_unavailable";

interface PersistedReferralSession {
  registrationId: string;
  customerMobile: string;
  originalRefCode: string;
  stage: "awaiting_confirm" | "confirm_join" | "retry_join" | "opportunity" | "personal_link";
  group: PublicGroupPayload | null;
  personalReferralCode: string | null;
  updatedAt: number;
}

interface CreatedReferralAccount {
  referralCode: string;
  accountStatus: "created" | "existing";
  attributionOutcome: "none" | "attributed" | "already_attributed";
  referredByCode: string | null;
}

function readReferralSession(expectedRefCode?: string): PersistedReferralSession | null {
  try {
    const raw =
      window.sessionStorage.getItem(REF_SESSION_KEY) ||
      window.localStorage.getItem(REF_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedReferralSession;
    if (!parsed?.registrationId || !parsed?.customerMobile || !parsed?.updatedAt) {
      return null;
    }
    if (Date.now() - parsed.updatedAt > REF_SESSION_TTL_MS) {
      window.sessionStorage.removeItem(REF_SESSION_KEY);
      window.localStorage.removeItem(REF_SESSION_KEY);
      return null;
    }
    if (expectedRefCode && parsed.originalRefCode && parsed.originalRefCode !== expectedRefCode) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function saveReferralSession(session: Omit<PersistedReferralSession, "updatedAt">): void {
  try {
    const payload = JSON.stringify({ ...session, updatedAt: Date.now() });
    window.sessionStorage.setItem(REF_SESSION_KEY, payload);
    window.localStorage.setItem(REF_SESSION_KEY, payload);
  } catch {
    // Ignore storage errors
  }
}

function clearReferralSession(): void {
  try {
    window.sessionStorage.removeItem(REF_SESSION_KEY);
    window.localStorage.removeItem(REF_SESSION_KEY);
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

  // Incoming ?ref=CODE validation state
  const [refCheckStatus, setRefCheckStatus] = useState<"idle" | "checking" | "valid" | "invalid">(
    hasRefInUrl ? "checking" : "idle"
  );
  const [validatedRefCode, setValidatedRefCode] = useState<string | null>(null);
  const [refValidationError, setRefValidationError] = useState<string | null>(null);

  // Onboarding stage: ?ref= starts on "mobile_first", direct /referral starts on "direct_form"
  const [stage, setStage] = useState<ReferralPageStage>(
    hasRefInUrl ? "mobile_first" : "direct_form"
  );
  const [registrationId, setRegistrationId] = useState<string | null>(null);
  const [registeredMobile, setRegisteredMobile] = useState<string>("");
  const [originalRefCode, setOriginalRefCode] = useState<string>("");
  const [group, setGroup] = useState<PublicGroupPayload | null>(null);
  const [showManualFallbackLink, setShowManualFallbackLink] = useState(false);
  const [groupErrorReason, setGroupErrorReason] = useState<string | null>(null);

  // Form / Action states
  const [mobileInput, setMobileInput] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmError, setConfirmError] = useState<string | null>(null);
  const [submittingLead, setSubmittingLead] = useState(false);
  const [confirmingJoin, setConfirmingJoin] = useState(false);
  const [reopeningGroup, setReopeningGroup] = useState(false);
  const [reportingFull, setReportingFull] = useState(false);
  const [generatingCode, setGeneratingCode] = useState(false);
  const [referralAccount, setReferralAccount] = useState<CreatedReferralAccount | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const hydratedRefKeyRef = useRef<string | null>(null);
  const groupRef = useRef<PublicGroupPayload | null>(null);
  groupRef.current = group;
  const stageRef = useRef<ReferralPageStage>(stage);
  stageRef.current = stage;

  const supportUrl = getWhatsAppUrl(
    "Hello DirectDeal, I registered via a referral invite link and need an active WhatsApp group link."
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

  const navigateToWhatsAppGroup = useCallback(
    (
      targetGroup: PublicGroupPayload,
      sessionInfo: {
        regId: string;
        mobile: string;
        refCode: string;
      },
      skipBeacon = false
    ) => {
      setGroup(targetGroup);
      setStage("opening_whatsapp");
      setShowManualFallbackLink(false);
      setGroupErrorReason(null);

      if (!skipBeacon) {
        recordClickBeacon(targetGroup.id);
      }

      saveReferralSession({
        registrationId: sessionInfo.regId,
        customerMobile: sessionInfo.mobile,
        originalRefCode: sessionInfo.refCode,
        stage: "awaiting_confirm",
        group: targetGroup,
        personalReferralCode: null,
      });

      window.setTimeout(() => {
        setShowManualFallbackLink(true);
      }, 1800);

      // Navigate after DB registration is saved; returning shows "Have you joined our WhatsApp group?"
      window.location.assign(targetGroup.invite_url);
    },
    [recordClickBeacon]
  );

  // Hydrate from backend /api/referrals/status + persisted browser session + validate ?ref=CODE
  useEffect(() => {
    if (!hasRefInUrl) {
      setRefCheckStatus("idle");
      setValidatedRefCode(null);
      setRefValidationError(null);
      setStage((curr) => (curr === "personal_link" ? "personal_link" : "direct_form"));
      hydratedRefKeyRef.current = null;
      return;
    }

    if (hydratedRefKeyRef.current === refCodeParam) return;
    hydratedRefKeyRef.current = refCodeParam;

    let cancelled = false;
    setRefCheckStatus("checking");
    setRefValidationError(null);
    setValidatedRefCode(null);

    const saved = readReferralSession(refCodeParam);
    if (saved) {
      setRegistrationId(saved.registrationId);
      setRegisteredMobile(saved.customerMobile);
      setOriginalRefCode(saved.originalRefCode);
      if (saved.group) setGroup(saved.group);
      if (saved.stage === "awaiting_confirm" || saved.stage === "confirm_join") {
        setStage("confirm_join");
      } else if (saved.stage === "retry_join") {
        setStage("retry_join");
      } else if (saved.stage === "opportunity") {
        setStage("opportunity");
      } else if (saved.stage === "personal_link" && saved.personalReferralCode) {
        setReferralAccount({
          referralCode: saved.personalReferralCode,
          accountStatus: "existing",
          attributionOutcome: "already_attributed",
          referredByCode: saved.originalRefCode,
        });
        setStage("personal_link");
      }
    } else {
      setStage("mobile_first");
    }

    (async () => {
      try {
        const validatePromise = fetch(
          `/api/referrals/validate?code=${encodeURIComponent(refCodeParam)}`,
          { cache: "no-store" }
        );
        const statusPromise = saved?.registrationId
          ? fetch(`/api/referrals/status?id=${encodeURIComponent(saved.registrationId)}`, {
              cache: "no-store",
            })
          : null;

        const validateRes = await validatePromise;
        const validateData = await validateRes.json();
        if (cancelled) return;

        if (validateRes.ok && validateData.valid && validateData.referralCode) {
          setValidatedRefCode(validateData.referralCode);
          setRefCheckStatus("valid");
        } else {
          setRefCheckStatus("invalid");
          setRefValidationError(
            validateData.message ||
              (language === "hi"
                ? "यह रेफरल लिंक अमान्य या निष्क्रिय है।"
                : "This referral link is invalid or no longer active.")
          );
        }

        if (statusPromise) {
          const statusRes = await statusPromise;
          if (statusRes.ok && !cancelled) {
            const st = await statusRes.json();
            if (st.ok && st.registrationId) {
              const trueOrigRef = st.originalRefCode || saved?.originalRefCode || refCodeParam;
              setRegistrationId(st.registrationId);
              setRegisteredMobile(st.customerMobile);
              setOriginalRefCode(trueOrigRef);

              if (st.personalReferralCode) {
                setReferralAccount({
                  referralCode: st.personalReferralCode,
                  accountStatus: "existing",
                  attributionOutcome: "already_attributed",
                  referredByCode: trueOrigRef,
                });
                setStage("personal_link");
                saveReferralSession({
                  registrationId: st.registrationId,
                  customerMobile: st.customerMobile,
                  originalRefCode: trueOrigRef,
                  stage: "personal_link",
                  group: saved?.group || null,
                  personalReferralCode: st.personalReferralCode,
                });
              } else if (st.whatsappJoinStatus === "user_confirmed") {
                setStage("opportunity");
                saveReferralSession({
                  registrationId: st.registrationId,
                  customerMobile: st.customerMobile,
                  originalRefCode: trueOrigRef,
                  stage: "opportunity",
                  group: saved?.group || null,
                  personalReferralCode: null,
                });
              }
            }
          }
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

  // Detect browser return from WhatsApp and immediately ask "Have you joined our WhatsApp group?"
  const syncReturnFromWhatsApp = useCallback(() => {
    if (!hasRefInUrl) return;
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;

    const saved = readReferralSession(refCodeParam);
    if (stageRef.current === "opening_whatsapp" || saved?.stage === "awaiting_confirm") {
      if (saved?.registrationId) {
        setRegistrationId(saved.registrationId);
        setRegisteredMobile(saved.customerMobile);
        setOriginalRefCode(saved.originalRefCode);
        if (saved.group) setGroup(saved.group);
        saveReferralSession({
          ...saved,
          stage: "confirm_join",
        });
      }
      setConfirmError(null);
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

  // STEP 1 & 2 handler (when ?ref=CODE): save mobile + original referrer FIRST, ONLY THEN open WhatsApp
  const handleLeadRegistrationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingLead) return;
    setFormError(null);

    const mobileCheck = validateIndianMobile(mobileInput);
    if (!mobileCheck.ok) {
      setFormError(mobileCheck.error);
      return;
    }

    const codeToUse = validatedRefCode || refCodeParam;
    if (!codeToUse) {
      setFormError("Invalid referral link.");
      return;
    }

    setSubmittingLead(true);
    try {
      const res = await fetch("/api/referrals/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerMobile: mobileCheck.value,
          referralCode: codeToUse,
          registrationSource: "referral_page",
        }),
      });
      const data = await res.json();

      // Critical invariant: NEVER redirect to WhatsApp if DB registration fails
      if (!res.ok || !data.ok || !data.registrationId) {
        setFormError(
          data.error || "Unable to save your registration right now. Please try again."
        );
        return;
      }

      const trueOrigRef = data.referredByCode || codeToUse;
      setRegistrationId(data.registrationId);
      setRegisteredMobile(mobileCheck.value);
      setOriginalRefCode(trueOrigRef);

      if (data.personalReferralCode) {
        setReferralAccount({
          referralCode: data.personalReferralCode,
          accountStatus: "existing",
          attributionOutcome: "already_attributed",
          referredByCode: trueOrigRef,
        });
        saveReferralSession({
          registrationId: data.registrationId,
          customerMobile: mobileCheck.value,
          originalRefCode: trueOrigRef,
          stage: "personal_link",
          group: data.group || null,
          personalReferralCode: data.personalReferralCode,
        });
        setStage("personal_link");
        return;
      }

      if (data.whatsappJoinStatus === "user_confirmed") {
        saveReferralSession({
          registrationId: data.registrationId,
          customerMobile: mobileCheck.value,
          originalRefCode: trueOrigRef,
          stage: "opportunity",
          group: data.group || null,
          personalReferralCode: null,
        });
        setStage("opportunity");
        return;
      }

      if (data.group) {
        // Click was already incremented server-side inside /api/referrals/register
        navigateToWhatsAppGroup(
          data.group as PublicGroupPayload,
          {
            regId: data.registrationId,
            mobile: mobileCheck.value,
            refCode: trueOrigRef,
          },
          true
        );
      } else {
        saveReferralSession({
          registrationId: data.registrationId,
          customerMobile: mobileCheck.value,
          originalRefCode: trueOrigRef,
          stage: "retry_join",
          group: null,
          personalReferralCode: null,
        });
        setGroup(null);
        setGroupErrorReason(
          language === "hi"
            ? "आपका नंबर सुरक्षित हो गया है, लेकिन अभी सभी WhatsApp ग्रुप भरे हुए हैं। कृपया DirectDeal से संपर्क करें।"
            : "Your number is registered, but all WhatsApp groups are currently full. Please contact DirectDeal."
        );
        setStage("group_unavailable");
      }
    } catch {
      setFormError("Network error while saving registration. Please check your connection and try again.");
    } finally {
      setSubmittingLead(false);
    }
  };

  // STEP 4 Option 2: NO, NOT YET -> offer Join WhatsApp Group again while keeping mobile + original referrer
  const handleConfirmNo = () => {
    setConfirmError(null);
    if (registrationId && registeredMobile) {
      saveReferralSession({
        registrationId,
        customerMobile: registeredMobile,
        originalRefCode: originalRefCode || refCodeParam,
        stage: "retry_join",
        group: groupRef.current,
        personalReferralCode: null,
      });
    }
    setStage("retry_join");
  };

  const handleReopenWhatsAppGroup = async (excludeId?: string) => {
    if (reopeningGroup) return;
    setReopeningGroup(true);
    setGroupErrorReason(null);

    try {
      const qs = excludeId ? `?excludeId=${encodeURIComponent(excludeId)}` : "";
      const res = await fetch(`/api/join${qs}`, { cache: "no-store" });
      const data = await res.json();

      if (res.ok && data.available && data.group) {
        navigateToWhatsAppGroup(data.group as PublicGroupPayload, {
          regId: registrationId || "",
          mobile: registeredMobile,
          refCode: originalRefCode || refCodeParam,
        });
      } else {
        setGroup(null);
        setGroupErrorReason(
          data.message ||
            (language === "hi"
              ? "अभी सभी WhatsApp ग्रुप भरे हुए हैं। नया लिंक पाने के लिए DirectDeal से संपर्क करें।"
              : "All WhatsApp groups are currently full or paused. Please contact DirectDeal.")
        );
        setStage("group_unavailable");
      }
    } catch {
      setGroupErrorReason("Unable to connect right now. Please try again.");
      setStage("group_unavailable");
    } finally {
      setReopeningGroup(false);
    }
  };

  const handleReportGroupFull = async () => {
    const currentGroup = groupRef.current;
    if (!currentGroup || reportingFull) {
      await handleReopenWhatsAppGroup();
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
        navigateToWhatsAppGroup(data.alternateGroup as PublicGroupPayload, {
          regId: registrationId || "",
          mobile: registeredMobile,
          refCode: originalRefCode || refCodeParam,
        });
        return;
      }
      await handleReopenWhatsAppGroup(currentGroup.id);
    } catch {
      await handleReopenWhatsAppGroup(currentGroup.id);
    } finally {
      setReportingFull(false);
    }
  };

  // STEP 4 Option 1: YES, I HAVE JOINED -> persist User Confirmed + timestamp, move to Share Karo, Earn Karo!
  const handleConfirmYes = async () => {
    if (confirmingJoin) return;
    setConfirmError(null);

    if (!registrationId || !registeredMobile) {
      setConfirmError("Session details are missing. Please refresh or re-enter your number.");
      return;
    }

    setConfirmingJoin(true);
    try {
      const res = await fetch("/api/referrals/confirm-join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          registrationId,
          customerMobile: registeredMobile,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setConfirmError(
          data.error || "Unable to save your confirmation right now. Please try again."
        );
        return;
      }

      saveReferralSession({
        registrationId,
        customerMobile: registeredMobile,
        originalRefCode: originalRefCode || refCodeParam,
        stage: "opportunity",
        group: groupRef.current,
        personalReferralCode: null,
      });
      setStage("opportunity");
    } catch {
      setConfirmError("Network error while saving confirmation. Please try again.");
    } finally {
      setConfirmingJoin(false);
    }
  };

  // STEP 5 CTA: "Get My Referral Link" using already-registered mobile (no second mobile input!)
  const handleGeneratePersonalLink = async () => {
    if (generatingCode) return;
    setFormError(null);

    if (!registeredMobile) {
      setStage("direct_form");
      return;
    }

    setGeneratingCode(true);
    try {
      const payload: { mobile: string; referredByCode?: string } = {
        mobile: registeredMobile,
      };
      const origRef = originalRefCode || validatedRefCode || refCodeParam;
      if (origRef) {
        payload.referredByCode = origRef;
      }

      const res = await fetch("/api/referrals/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.ok || !data.referralCode) {
        setFormError(
          data.error || "Unable to generate your referral link right now. Please try again."
        );
        return;
      }

      if (registrationId) {
        saveReferralSession({
          registrationId,
          customerMobile: registeredMobile,
          originalRefCode: origRef,
          stage: "personal_link",
          group: groupRef.current,
          personalReferralCode: data.referralCode,
        });
      }

      setReferralAccount({
        referralCode: data.referralCode,
        accountStatus: data.accountStatus === "existing" ? "existing" : "created",
        attributionOutcome: data.attributionOutcome || "already_attributed",
        referredByCode: data.referredByCode || origRef || null,
      });
      setCopiedLink(false);
      setStage("personal_link");
    } catch {
      setFormError("Network error while generating your referral link. Please try again.");
    } finally {
      setGeneratingCode(false);
    }
  };

  // Direct /referral (NO ?ref= param) form submit — preserved existing functionality
  const handleDirectReferralSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (generatingCode) return;
    setFormError(null);

    const mobileCheck = validateIndianMobile(mobileInput);
    if (!mobileCheck.ok) {
      setFormError(mobileCheck.error);
      return;
    }

    setGeneratingCode(true);
    try {
      const res = await fetch("/api/referrals/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: mobileCheck.value }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok || !data.referralCode) {
        setFormError(
          data.error || "Unable to set up your referral account right now. Please try again."
        );
        return;
      }

      setReferralAccount({
        referralCode: data.referralCode,
        accountStatus: data.accountStatus === "existing" ? "existing" : "created",
        attributionOutcome: data.attributionOutcome || "none",
        referredByCode: data.referredByCode || null,
      });
      setCopiedLink(false);
      setStage("personal_link");
    } catch {
      setFormError("Network error while setting up your account. Please try again.");
    } finally {
      setGeneratingCode(false);
    }
  };

  const handleClearInvalidRef = () => {
    clearReferralSession();
    setRefCheckStatus("idle");
    setValidatedRefCode(null);
    setRefValidationError(null);
    setOriginalRefCode("");
    setStage("direct_form");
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

          {refCheckStatus === "valid" && validatedRefCode && stage !== "personal_link" && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
              <span>{language === "hi" ? "रेफरल कोड:" : "Invited with Referral Code:"}</span>
              <strong className="font-mono text-primary">{originalRefCode || validatedRefCode}</strong>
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

          {/* STEP 1 (?ref=CODE): Mobile Number FIRST — No Direct WhatsApp Button Before Saving */}
          {stage === "mobile_first" && (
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
                  ? "आगे बढ़ने और हमारी डील्स कम्युनिटी से जुड़ने के लिए अपना WhatsApp मोबाइल नंबर दर्ज करें।"
                  : "Enter your WhatsApp mobile number to continue and join our deals community."}
              </p>

              <form
                onSubmit={handleLeadRegistrationSubmit}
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
                      disabled={submittingLead}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setMobileInput(digits);
                        if (formError) setFormError(null);
                      }}
                      placeholder="9876543210"
                      aria-label="10-digit WhatsApp mobile number"
                      className="w-full bg-transparent px-3 py-3.5 text-on-surface font-body text-body-md focus:outline-none placeholder-on-surface-variant/60 disabled:opacity-60"
                    />
                  </div>
                </label>

                {formError && (
                  <p
                    role="alert"
                    className="px-3 py-2 rounded-lg bg-error-container/60 text-on-error-container font-body text-body-sm"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submittingLead}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-label text-title-md hover:bg-warm-cream disabled:opacity-70 transition-all duration-state-change shadow-lg"
                >
                  {submittingLead ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-on-primary border-t-transparent animate-spin" />
                      <span>
                        {language === "hi"
                          ? "पंजीकरण सहेजा जा रहा है..."
                          : "Saving & Opening WhatsApp..."}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        chat
                      </span>
                      <span>
                        {language === "hi"
                          ? "आगे बढ़ें और WhatsApp ग्रुप से जुड़ें"
                          : "Continue & Join WhatsApp Group"}
                      </span>
                    </>
                  )}
                </button>
              </form>
            </>
          )}

          {/* STEP 3: Opening WhatsApp Group (Only AFTER registration saved) */}
          {stage === "opening_whatsapp" && (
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
                  ? "आपका नंबर सहेजा गया है। अब सक्रिय WhatsApp ग्रुप खोल रहे हैं..."
                  : "Registration saved! Opening an active DirectDeal WhatsApp deals group..."}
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

          {/* STEP 4: Return From WhatsApp — Confirm Group Join */}
          {stage === "confirm_join" && (
            <>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {language === "hi"
                  ? "क्या आप हमारे WhatsApp ग्रुप से जुड़ गए हैं?"
                  : "Have you joined our WhatsApp group?"}
              </h1>

              {registeredMobile && (
                <p className="font-body text-body-sm text-secondary">
                  {language === "hi"
                    ? `पंजीकृत नंबर: +91 ${registeredMobile}`
                    : `Registered mobile: +91 ${registeredMobile}`}
                </p>
              )}

              {confirmError && (
                <p
                  role="alert"
                  className="w-full max-w-md px-3 py-2 rounded-lg bg-error-container/60 text-on-error-container font-body text-body-sm"
                >
                  {confirmError}
                </p>
              )}

              <div className="w-full max-w-md flex flex-col gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  disabled={confirmingJoin}
                  onClick={() => void handleConfirmYes()}
                  className="w-full inline-flex items-center justify-center gap-2 px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-label text-title-md hover:bg-warm-cream disabled:opacity-70 transition-all duration-state-change shadow-lg"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    check_circle
                  </span>
                  <span>
                    {confirmingJoin
                      ? language === "hi"
                        ? "पुष्टि सहेजी जा रही है..."
                        : "Saving confirmation..."
                      : language === "hi"
                        ? "हाँ, मैं जुड़ गया हूँ"
                        : "YES, I HAVE JOINED"}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={confirmingJoin}
                  onClick={handleConfirmNo}
                  className="w-full inline-flex items-center justify-center gap-2 px-gutter-xl py-4 rounded-full bg-deep-forest-green border border-outline-variant hover:border-primary text-on-surface font-label text-title-md transition-colors"
                >
                  <span className="material-symbols-outlined text-title-lg text-secondary" aria-hidden="true">
                    cancel
                  </span>
                  <span>{language === "hi" ? "नहीं, अभी नहीं" : "NO, NOT YET"}</span>
                </button>
              </div>
            </>
          )}

          {/* STEP 4B: Selected NO — Allow Re-Joining WhatsApp Group Without Re-Entering Mobile */}
          {stage === "retry_join" && (
            <>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {language === "hi"
                  ? "पहले WhatsApp ग्रुप से जुड़ें"
                  : "Join the WhatsApp Deals Group"}
              </h1>

              <p className="font-body text-body-md text-on-surface-variant max-w-xl text-pretty">
                {language === "hi"
                  ? `आपका मोबाइल नंबर (+91 ${registeredMobile}) पहले से सुरक्षित है। नीचे दिए बटन से ग्रुप से जुड़ें और वापस आएं।`
                  : `Your mobile number (+91 ${registeredMobile}) is already saved. Tap below to open the WhatsApp group and confirm once you have joined.`}
              </p>

              <div className="w-full max-w-md flex flex-col gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  disabled={reopeningGroup}
                  onClick={() => void handleReopenWhatsAppGroup()}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-label text-title-md hover:bg-warm-cream disabled:opacity-70 transition-all duration-state-change shadow-lg"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    chat
                  </span>
                  <span>
                    {reopeningGroup
                      ? language === "hi"
                        ? "ग्रुप खोल रहे हैं..."
                        : "Opening WhatsApp Group..."
                      : language === "hi"
                        ? "WhatsApp ग्रुप से जुड़ें"
                        : "Join WhatsApp Group"}
                  </span>
                </button>

                {group && (
                  <button
                    type="button"
                    disabled={reportingFull}
                    onClick={() => void handleReportGroupFull()}
                    className="font-label text-label-sm text-on-surface-variant hover:text-primary underline disabled:opacity-50"
                  >
                    {reportingFull
                      ? language === "hi"
                        ? "दूसरा सक्रिय ग्रुप खोज रहे हैं..."
                        : "Finding another active group..."
                      : language === "hi"
                        ? "ग्रुप फुल था? दूसरा सक्रिय ग्रुप लिंक पाएं"
                        : "Previous group was full? Try another group link"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setStage("confirm_join")}
                  className="font-label text-label-sm text-secondary hover:text-primary underline"
                >
                  {language === "hi"
                    ? "मैं जुड़ गया हूँ, आगे बढ़ें"
                    : "I have joined now — continue"}
                </button>
              </div>
            </>
          )}

          {/* Group Unavailable Fallback */}
          {stage === "group_unavailable" && (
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
                    "Your number is registered, and all WhatsApp groups are currently unavailable. Please contact DirectDeal for an invite."}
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
                    onClick={() => void handleReopenWhatsAppGroup()}
                    className="px-4 py-2.5 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary transition-colors"
                  >
                    {language === "hi" ? "फिर से जांचें" : "Try Again"}
                  </button>
                </div>
              </div>
            </>
          )}

          {/* STEP 5: Referral Opportunity Screen — Share Karo, Earn Karo! */}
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
                  ? "अब आप भी अपने दोस्तों को DirectDeal आमंत्रित करके पात्र ऑर्डर्स पर कमीशन कमा सकते हैं।"
                  : "Ab aap bhi apne friends ko DirectDeal invite karke eligible orders par commission earn kar sakte hain."}
              </p>

              {formError && (
                <p
                  role="alert"
                  className="w-full max-w-md px-3 py-2 rounded-lg bg-error-container/60 text-on-error-container font-body text-body-sm"
                >
                  {formError}
                </p>
              )}

              <div className="w-full max-w-md pt-gutter-xs flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  disabled={generatingCode}
                  onClick={() => void handleGeneratePersonalLink()}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-label text-title-md hover:bg-warm-cream disabled:opacity-70 transition-all duration-state-change shadow-lg"
                >
                  {generatingCode ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-on-primary border-t-transparent animate-spin" />
                      <span>
                        {language === "hi"
                          ? "आपका रेफरल लिंक बनाया जा रहा है..."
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
              </div>
            </>
          )}

          {/* Direct /referral Experience (NO ?ref= parameter) — Preserved Existing Flow */}
          {stage === "direct_form" && (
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
                onSubmit={handleDirectReferralSubmit}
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
                      disabled={generatingCode}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setMobileInput(digits);
                        if (formError) setFormError(null);
                      }}
                      placeholder="9876543210"
                      aria-label="10-digit WhatsApp mobile number"
                      className="w-full bg-transparent px-3 py-3.5 text-on-surface font-body text-body-md focus:outline-none placeholder-on-surface-variant/60 disabled:opacity-60"
                    />
                  </div>
                </label>

                {formError && (
                  <p
                    role="alert"
                    className="px-3 py-2 rounded-lg bg-error-container/60 text-on-error-container font-body text-body-sm"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={generatingCode}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-label text-title-md hover:bg-warm-cream disabled:opacity-70 transition-all duration-state-change shadow-lg"
                >
                  {generatingCode ? (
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

          {/* Personal Referral Code & Link Display */}
          {stage === "personal_link" &&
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
                      {language === "hi"
                        ? `मूल रेफरल कोड ${referralAccount.referredByCode} से सुरक्षित रूप से जुड़ा हुआ।`
                        : `Linked to original referrer ${referralAccount.referredByCode}.`}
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

                  {!hasRefInUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        clearReferralSession();
                        setReferralAccount(null);
                        setMobileInput("");
                        setFormError(null);
                        setStage("direct_form");
                      }}
                      className="font-label text-label-sm text-on-surface-variant hover:text-primary underline"
                    >
                      {language === "hi" ? "दूसरा नंबर जांचें" : "Use a different mobile number"}
                    </button>
                  )}
                </>
              );
            })()}

          {stage === "direct_form" && (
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
