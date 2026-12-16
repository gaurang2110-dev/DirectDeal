"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import type { PublicGroupPayload } from "@/lib/whatsappValidation";

const PENDING_JOIN_KEY = "directdeal_pending_join";
const FEEDBACK_DONE_KEY = "directdeal_join_feedback_done";
const PENDING_TTL_MS = 30 * 60 * 1000; // 30 minutes

interface PendingJoinState {
  groupId: string;
  groupName: string;
  inviteUrl: string;
  redirectedAt: number;
}

type FeedbackPopupStage =
  | { open: false }
  | { open: true; mode: "ask"; group: PublicGroupPayload }
  | { open: true; mode: "joined" }
  | { open: true; mode: "group_full"; alternateGroup: PublicGroupPayload | null };

function readValidPendingJoin(): PendingJoinState | null {
  try {
    const raw =
      window.sessionStorage.getItem(PENDING_JOIN_KEY) ||
      window.localStorage.getItem(PENDING_JOIN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingJoinState;
    if (!parsed?.groupId || !parsed?.redirectedAt) return null;
    if (Date.now() - parsed.redirectedAt > PENDING_TTL_MS) {
      window.sessionStorage.removeItem(PENDING_JOIN_KEY);
      window.localStorage.removeItem(PENDING_JOIN_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function clearPendingJoin(): void {
  try {
    window.sessionStorage.removeItem(PENDING_JOIN_KEY);
    window.localStorage.removeItem(PENDING_JOIN_KEY);
  } catch {
    // Ignore storage errors
  }
}

export default function JoinPage() {
  const { uiLanguage: language } = useLanguage();

  const [status, setStatus] = useState<"redirecting" | "returned" | "unavailable">("redirecting");
  const [group, setGroup] = useState<PublicGroupPayload | null>(null);
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const [showManualFallbackLink, setShowManualFallbackLink] = useState(false);
  const [submittingFeedback, setSubmittingFeedback] = useState(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);
  const [popup, setPopup] = useState<FeedbackPopupStage>({ open: false });

  const startedRef = useRef(false);
  const groupRef = useRef<PublicGroupPayload | null>(null);
  groupRef.current = group;

  const supportUrl = getWhatsAppUrl(
    "Hello DirectDeal, I tried joining the WhatsApp group via /join and need an active group link."
  );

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

  const navigateDirectlyToGroup = useCallback(
    (targetGroup: PublicGroupPayload) => {
      setGroup(targetGroup);
      setStatus("redirecting");
      setShowManualFallbackLink(false);
      recordClickBeacon(targetGroup.id);

      try {
        const alreadyDone = window.localStorage.getItem(FEEDBACK_DONE_KEY);
        if (!alreadyDone) {
          const pending: PendingJoinState = {
            groupId: targetGroup.id,
            groupName: targetGroup.group_name,
            inviteUrl: targetGroup.invite_url,
            redirectedAt: Date.now(),
          };
          window.sessionStorage.setItem(PENDING_JOIN_KEY, JSON.stringify(pending));
          window.localStorage.setItem(PENDING_JOIN_KEY, JSON.stringify(pending));
        }
      } catch {
        // Storage unavailable
      }

      // Reveal manual tap link after a brief delay in case an embedded WebView blocks auto-navigation
      window.setTimeout(() => {
        setShowManualFallbackLink(true);
      }, 2200);

      // Use assign (not replace) so returning/pressing Back returns cleanly to /join
      window.location.assign(targetGroup.invite_url);
    },
    [recordClickBeacon]
  );

  const fetchAndRedirect = useCallback(
    async (excludeId?: string) => {
      setStatus("redirecting");
      setErrorReason(null);
      try {
        const qs = excludeId ? `?excludeId=${encodeURIComponent(excludeId)}` : "";
        const res = await fetch(`/api/join${qs}`, { cache: "no-store" });
        const data = await res.json();

        if (res.ok && data.available && data.group) {
          navigateDirectlyToGroup(data.group as PublicGroupPayload);
        } else {
          setGroup(null);
          setStatus("unavailable");
          setErrorReason(
            data.message ||
              "All WhatsApp groups are currently full or paused. Please contact DirectDeal."
          );
        }
      } catch {
        setGroup(null);
        setStatus("unavailable");
        setErrorReason(
          "Unable to connect right now. Please try again or contact DirectDeal on WhatsApp."
        );
      }
    },
    [navigateDirectlyToGroup]
  );

  const openFeedbackIfPending = useCallback(() => {
    try {
      if (document.visibilityState === "hidden") return false;
      const alreadyDone = window.localStorage.getItem(FEEDBACK_DONE_KEY);
      if (alreadyDone) return false;

      const pending = readValidPendingJoin();
      if (!pending) return false;

      clearPendingJoin();

      const servedGroup: PublicGroupPayload = {
        id: pending.groupId,
        group_name: pending.groupName,
        invite_url: pending.inviteUrl || groupRef.current?.invite_url || "",
      };

      setGroup(servedGroup);
      setStatus("returned");
      setFeedbackError(null);
      setPopup({ open: true, mode: "ask", group: servedGroup });
      return true;
    } catch {
      return false;
    }
  }, []);

  // Initial mount: if user just returned via Back-button reload, ask feedback first;
  // otherwise fetch an active group and redirect directly to WhatsApp immediately.
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const showedPopupOnReload = openFeedbackIfPending();
    if (!showedPopupOnReload) {
      void fetchAndRedirect();
    }
  }, [fetchAndRedirect, openFeedbackIfPending]);

  // Lifecycle listeners when returning from background WhatsApp app / tab / bfcache
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        openFeedbackIfPending();
      }
    };
    const onPageShow = () => {
      openFeedbackIfPending();
    };
    const onFocus = () => {
      openFeedbackIfPending();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("focus", onFocus);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("focus", onFocus);
    };
  }, [openFeedbackIfPending]);

  const handleDismissPopup = () => {
    clearPendingJoin();
    try {
      window.localStorage.setItem(FEEDBACK_DONE_KEY, "dismissed");
    } catch {
      // Ignore
    }
    setPopup({ open: false });
    setStatus("returned");
  };

  const handleFeedbackSubmit = async (feedbackType: "joined" | "group_full") => {
    if (!popup.open || popup.mode !== "ask") return;
    const targetGroup = popup.group;
    setSubmittingFeedback(true);
    setFeedbackError(null);

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          groupId: targetGroup.id,
          feedbackType,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setFeedbackError(data.error || "Unable to save feedback right now.");
        return;
      }

      if (feedbackType === "joined") {
        clearPendingJoin();
        try {
          window.localStorage.setItem(FEEDBACK_DONE_KEY, "joined");
        } catch {
          // Ignore
        }
        setPopup({ open: true, mode: "joined" });
        setStatus("returned");
        return;
      }

      // Group is full -> notifies admin & immediately offers another active WhatsApp link
      const alt: PublicGroupPayload | null = data.alternateGroup || null;
      if (alt) {
        setGroup(alt);
      } else {
        setGroup(null);
        setStatus("unavailable");
        setErrorReason(
          language === "hi"
            ? "अन्य सभी ग्रुप अभी व्यस्त हैं। नया लिंक पाने के लिए DirectDeal से संपर्क करें।"
            : "No alternate active groups are available right now. Please contact DirectDeal for an invite."
        );
      }
      setPopup({ open: true, mode: "group_full", alternateGroup: alt });
    } catch {
      setFeedbackError("Network error while sending feedback. Please try again.");
    } finally {
      setSubmittingFeedback(false);
    }
  };

  const handleOpenAlternateGroup = (altGroup: PublicGroupPayload) => {
    setPopup({ open: false });
    navigateDirectlyToGroup(altGroup);
  };

  return (
    <div className="flex-1 bg-gradient-to-b from-surface-container via-[#113129] to-deep-forest-green">
      <div className="max-w-3xl mx-auto px-page-margin md:px-gutter-xl py-8 md:py-14 flex flex-col gap-gutter-lg">
        {/* Main Status / Direct Redirect Card */}
        <section className="bg-surface rounded-xl border border-primary/40 p-gutter-lg md:p-gutter-xl shadow-2xl flex flex-col items-center text-center gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-deep-forest-green border border-outline-variant">
            <img
              src="/images/fav.webp"
              alt="DirectDeal"
              className="w-5 h-5 rounded-full object-cover"
            />
            <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
              {language === "hi" ? "आधिकारिक WhatsApp कम्युनिटी" : "OFFICIAL WHATSAPP COMMUNITY"}
            </span>
          </div>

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
              ? "हमारी WhatsApp कम्युनिटी से जुड़ें और बेहतरीन शॉपिंग डील्स की जानकारी पाएं।"
              : "Join our WhatsApp community and discover exciting shopping deals."}
          </p>

          {status === "redirecting" && (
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
                    onClick={() => {
                      setStatus("returned");
                      setPopup({ open: true, mode: "ask", group });
                    }}
                    className="font-label text-label-sm text-on-surface-variant hover:text-primary underline"
                  >
                    {language === "hi"
                      ? "जुड़ने के बाद फीडबैक दें (ग्रुप फुल या जुड़ गए)"
                      : "Already tried opening? Report Group Full or Joined"}
                  </button>
                </div>
              )}
            </div>
          )}

          {status === "returned" && !popup.open && (
            <div className="w-full max-w-md pt-gutter-xs flex flex-col items-center gap-gutter-sm">
              <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => void fetchAndRedirect()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream transition-colors"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    chat
                  </span>
                  <span>
                    {language === "hi" ? "फिर से WhatsApp ग्रुप खोलें" : "Join WhatsApp Group Again"}
                  </span>
                </button>
                <Link
                  href="/"
                  className="px-5 py-3 rounded-full bg-deep-forest-green border border-outline-variant text-on-surface font-label text-label-md hover:border-primary transition-colors"
                >
                  {language === "hi" ? "होमपेज पर जाएं" : "Explore Process on Home"}
                </Link>
              </div>
            </div>
          )}

          {status === "unavailable" && (
            <div className="w-full max-w-md bg-deep-forest-green rounded-xl border border-error/40 p-gutter-md flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                support_agent
              </span>
              <p className="font-body text-body-sm text-on-surface-variant">
                {errorReason ||
                  (language === "hi"
                    ? "अभी कोई सक्रिय ग्रुप उपलब्ध नहीं है। नया लिंक पाने के लिए DirectDeal से संपर्क करें।"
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
                  onClick={() => void fetchAndRedirect()}
                  className="px-4 py-2.5 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary transition-colors"
                >
                  {language === "hi" ? "फिर से जांचें" : "Try Again"}
                </button>
              </div>
            </div>
          )}

          <p className="font-body text-body-sm text-on-surface-variant max-w-md pt-gutter-xs border-t border-outline-variant w-full">
            {language === "hi"
              ? "उपलब्ध डील्स और ऑफर्स के ताज़ा अपडेट्स पाने के लिए हमारी कम्युनिटी से जुड़ें।"
              : "Join our community to get updates about available deals and offers."}
          </p>
        </section>

        {/* Secondary Section: Share Karo, Earn Karo! */}
        <section className="bg-surface-container-low rounded-xl border border-outline-variant p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex items-start gap-gutter-md">
            <span className="w-11 h-11 rounded-full bg-primary/15 border border-primary/40 text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                card_giftcard
              </span>
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-sm text-on-surface">
                {language === "hi" ? "शेयर करो, कमाओ! (Share Karo, Earn Karo!)" : "Share Karo, Earn Karo!"}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                {language === "hi"
                  ? "अपने दोस्तों को DirectDeal में आमंत्रित करें और पात्र ऑर्डर्स पर रेफरल रिवॉर्ड्स कमाएं।"
                  : "Invite your friends to DirectDeal and earn referral rewards on eligible orders."}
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

      {/* Feedback Popup when visitor comes back from WhatsApp */}
      {popup.open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="join-feedback-heading"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="w-full max-w-md bg-surface rounded-xl border border-primary/50 p-gutter-lg shadow-2xl flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-full bg-primary/15 border border-primary/40 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    forum
                  </span>
                </span>
                <h2 id="join-feedback-heading" className="font-headline text-headline-sm text-on-surface">
                  {language === "hi"
                    ? "क्या आप DirectDeal से जुड़ पाए?"
                    : "Were you able to join DirectDeal?"}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleDismissPopup}
                aria-label="Close popup"
                className="w-8 h-8 rounded-full bg-deep-forest-green border border-outline-variant text-on-surface-variant hover:text-primary flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {popup.mode === "ask" && (
              <>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {language === "hi"
                    ? `आपको "${popup.group.group_name}" लिंक पर भेजा गया था। यदि ग्रुप फुल था तो बताएं, हम तुरंत दूसरा लिंक देंगे।`
                    : `You were routed to "${popup.group.group_name}". Let us know if you joined or if the group was full so we can give you another link.`}
                </p>

                {feedbackError && (
                  <p className="p-2.5 rounded-lg bg-error-container text-on-error-container font-body text-body-sm">
                    {feedbackError}
                  </p>
                )}

                <div className="flex flex-col gap-gutter-sm">
                  <button
                    type="button"
                    disabled={submittingFeedback}
                    onClick={() => handleFeedbackSubmit("joined")}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream disabled:opacity-60 transition-colors"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      {language === "hi"
                        ? "हाँ, मैं सफलतापूर्वक जुड़ गया हूँ।"
                        : "Yes, I joined successfully."}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={submittingFeedback}
                    onClick={() => handleFeedbackSubmit("group_full")}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-deep-forest-green border border-outline-variant hover:border-primary text-on-surface font-label text-label-lg disabled:opacity-60 transition-colors"
                  >
                    <span className="material-symbols-outlined text-body-md text-primary" aria-hidden="true">
                      group_off
                    </span>
                    <span>{language === "hi" ? "ग्रुप फुल है।" : "Group is full."}</span>
                  </button>
                </div>
              </>
            )}

            {popup.mode === "joined" && (
              <div className="flex flex-col gap-gutter-md">
                <p className="font-body text-body-sm text-on-surface-variant">
                  {language === "hi"
                    ? "बढ़िया! जवाब साझा करने के लिए धन्यवाद। अब आप WhatsApp ग्रुप में रोज़ाना की डील्स देख सकते हैं।"
                    : "Awesome! Thanks for letting us know. You're all set to explore deals in the WhatsApp group."}
                </p>
                <div className="flex flex-wrap gap-gutter-sm">
                  <Link
                    href="/#how-it-works"
                    onClick={handleDismissPopup}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-warm-cream transition-colors"
                  >
                    {language === "hi" ? "प्रक्रिया देखें" : "See How It Works"}
                  </Link>
                  <button
                    type="button"
                    onClick={handleDismissPopup}
                    className="px-4 py-2.5 rounded-full bg-deep-forest-green border border-outline-variant text-on-surface font-label text-label-md"
                  >
                    {language === "hi" ? "बंद करें" : "Fine"}
                  </button>
                </div>
              </div>
            )}

            {popup.mode === "group_full" && (
              <div className="flex flex-col gap-gutter-md">
                {popup.alternateGroup ? (
                  <>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {language === "hi"
                        ? `रिपोर्ट एडमिन को भेज दी गई है। कृपया नीचे दिए गए दूसरे सक्रिय ग्रुप (${popup.alternateGroup.group_name}) से जुड़ें:`
                        : `We've notified the admin that the previous group was reported full. Try joining this active group instead:`}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleOpenAlternateGroup(popup.alternateGroup!)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream transition-colors"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        chat
                      </span>
                      <span>
                        {language === "hi"
                          ? `${popup.alternateGroup.group_name} से जुड़ें`
                          : `Join ${popup.alternateGroup.group_name} Now`}
                      </span>
                    </button>
                  </>
                ) : (
                  <>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {language === "hi"
                        ? "रिपोर्ट दर्ज कर ली गई है। अभी कोई अन्य सक्रिय ग्रुप उपलब्ध नहीं है—कृपया नया लिंक पाने के लिए DirectDeal से संपर्क करें।"
                        : "We've notified the admin that the group was reported full. No other active group is open right now—please contact DirectDeal directly."}
                    </p>
                    <a
                      href={supportUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-warm-cream transition-colors"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        chat
                      </span>
                      <span>
                        {language === "hi"
                          ? `${siteConfig.adminName} से संपर्क करें`
                          : "Contact DirectDeal Admin"}
                      </span>
                    </a>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
