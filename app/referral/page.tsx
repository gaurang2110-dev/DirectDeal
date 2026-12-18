"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/config/site";
import { validateIndianMobile } from "@/lib/referralValidation";

interface CreatedReferralAccount {
  referralCode: string;
  accountStatus: "created" | "existing";
  attributionOutcome: "none" | "attributed" | "already_attributed";
  referredByCode: string | null;
}

function ReferralPageContent() {
  const { uiLanguage: language } = useLanguage();
  const searchParams = useSearchParams();
  const rawRefParam = searchParams.get("ref");
  const refCodeParam = rawRefParam ? rawRefParam.trim().toUpperCase() : "";
  const hasRefInUrl = refCodeParam.length > 0;

  // Incoming ?ref=CODE validation state (preserved throughout registration)
  const [refCheckStatus, setRefCheckStatus] = useState<"idle" | "checking" | "valid" | "invalid">(
    hasRefInUrl ? "checking" : "idle"
  );
  const [validatedRefCode, setValidatedRefCode] = useState<string | null>(null);
  const [refValidationError, setRefValidationError] = useState<string | null>(null);

  // Registration & lookup states
  const [mobileInput, setMobileInput] = useState("");
  const [mobileError, setMobileError] = useState<string | null>(null);
  const [settingUpAccount, setSettingUpAccount] = useState(false);
  const [referralAccount, setReferralAccount] = useState<CreatedReferralAccount | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const validatedRefKeyRef = useRef<string | null>(null);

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

  useEffect(() => {
    if (!hasRefInUrl) {
      setRefCheckStatus("idle");
      setValidatedRefCode(null);
      setRefValidationError(null);
      validatedRefKeyRef.current = null;
      return;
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

  const handleClearInvalidRef = () => {
    setRefCheckStatus("idle");
    setValidatedRefCode(null);
    setRefValidationError(null);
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

    setSettingUpAccount(true);
    try {
      const payload: { mobile: string; referredByCode?: string } = {
        mobile: mobileCheck.value,
      };
      if (validatedRefCode) {
        payload.referredByCode = validatedRefCode;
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

      setReferralAccount({
        referralCode: data.referralCode,
        accountStatus: data.accountStatus === "existing" ? "existing" : "created",
        attributionOutcome: data.attributionOutcome || "none",
        referredByCode: data.referredByCode || null,
      });
      setCopiedLink(false);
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

          {refCheckStatus === "valid" && validatedRefCode && (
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
                {language === "hi" ? "कोड हटाएँ" : "Continue normally"}
              </button>
            </div>
          )}

          {!referralAccount ? (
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
          ) : (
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
                    }}
                    className="font-label text-label-sm text-on-surface-variant hover:text-primary underline"
                  >
                    {language === "hi" ? "दूसरा नंबर जांचें" : "Use a different mobile number"}
                  </button>
                </>
              );
            })()
          )}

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

