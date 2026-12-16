"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  FileText,
  ShoppingCart,
  Send,
  CheckCircle2,
  Gift,
  ArrowRight,
  Play,
  Pause,
  Sparkles,
  ShieldCheck,
  Package,
  TrendingUp,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function DealJourneySimulator() {
  const { language } = useLanguage();
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const steps = [
    {
      id: 0,
      number: "01",
      icon: Compass,
      labelEn: "Discover Deal",
      labelHi: "डील देखें",
      labelHn: "Deal Discover",
      titleEn: "Step 1: Receive Verified Deal Brief",
      titleHi: "चरण १: सत्यापित डील की जानकारी",
      titleHn: "Step 1: Verified Deal Post",
      badge: "WhatsApp Broadcast",
      phoneScreen: {
        header: "DirectDeal VIP Broadcast",
        product: "Smart Noise Cancelling Earbuds",
        mrp: "₹2,999",
        dealPrice: "₹899 Net",
        slots: "5 Slots Left",
        actionText: "Tap Platform Link",
        tag: "Verified Deal #402",
      },
    },
    {
      id: 1,
      number: "02",
      icon: FileText,
      labelEn: "Check Terms",
      labelHi: "शर्तें जांचें",
      labelHn: "Terms Padhein",
      titleEn: "Step 2: Understand Offer Conditions",
      titleHi: "चरण २: ऑफर की शर्तें समझें",
      titleHn: "Step 2: Conditions Check",
      badge: "Crucial Step",
      phoneScreen: {
        header: "Deal Conditions Checklist",
        points: [
          "✓ Specific brand seller required",
          "✓ Order directly on Amazon/Flipkart",
          "✓ Voluntary honest feedback only",
          "✓ 7-Day post delivery inspection",
        ],
        tag: "100% Policy Compliant",
      },
    },
    {
      id: 2,
      number: "03",
      icon: ShoppingCart,
      labelEn: "Order on App",
      labelHi: "ऑर्डर करें",
      labelHn: "Marketplace Order",
      titleEn: "Step 3: Direct Marketplace Purchase",
      titleHi: "चरण ३: प्लेटफॉर्म पर सीधा ऑर्डर",
      titleHn: "Step 3: Direct Order",
      badge: "Amazon / Flipkart",
      phoneScreen: {
        header: "Marketplace Checkout",
        orderId: "#OD-402-881920-192",
        status: "Order Confirmed & Shipped",
        note: "Paid securely on official marketplace",
        tag: "Delivery in 2 Days",
      },
    },
    {
      id: 3,
      number: "04",
      icon: Send,
      labelEn: "Submit Form",
      labelHi: "फॉर्म भरें",
      labelHn: "Form Submit",
      titleEn: "Step 4: Submit Order ID to DirectDeal",
      titleHi: "चरण ४: फॉर्म में ऑर्डर आईडी दर्ज करें",
      titleHn: "Step 4: Submit Order ID",
      badge: "Campaign Google Form",
      phoneScreen: {
        header: "DirectDeal Campaign Form",
        submittedField: "Order ID: #OD-402-881920-192",
        submittedDate: "Today at 02:45 PM",
        status: "Submitted to Verification Desk",
        tag: "Receipt Saved",
      },
    },
    {
      id: 4,
      number: "05",
      icon: CheckCircle2,
      labelEn: "Verify Order",
      labelHi: "सत्यापन",
      labelHn: "Verification",
      titleEn: "Step 5: Slot & Delivery Verification",
      titleHi: "चरण ५: स्लॉट एवं डिलीवरी सत्यापन",
      titleHn: "Step 5: Order Checked",
      badge: "Team Review",
      phoneScreen: {
        header: "Verification Desk Status",
        check1: "✓ Order timestamp matched",
        check2: "✓ Active slot confirmed",
        check3: "✓ Delivered & return window crossed",
        status: "APPROVED FOR SETTLEMENT",
        tag: "Audit Passed",
      },
    },
    {
      id: 5,
      number: "06",
      icon: Gift,
      labelEn: "Cashback / Benefit",
      labelHi: "लाभ प्राप्त करें",
      labelHn: "Benefit Credit",
      titleEn: "Step 6: Verified Benefit Disbursal",
      titleHi: "चरण ६: तय लाभ / रिफंड ट्रांसफर",
      titleHn: "Step 6: Payout Completed",
      badge: "Settlement Complete",
      phoneScreen: {
        header: "Payment Notification",
        amount: "₹400 Benefit Transferred",
        mode: "Direct UPI / Bank Transfer",
        status: "Transaction Successful ✅",
        tag: "Zero Confusion. Done!",
      },
    },
  ];

  // Auto-play loop
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPlaying, steps.length]);

  const active = steps[currentStep];

  const getStepLabel = (step: typeof steps[0]) => {
    if (language === "hi") return step.labelHi;
    if (language === "hn") return step.labelHn;
    return step.labelEn;
  };

  const getStepTitle = (step: typeof steps[0]) => {
    if (language === "hi") return step.titleHi;
    if (language === "hn") return step.titleHn;
    return step.titleEn;
  };

  return (
    <div className="w-full max-w-6xl mx-auto rounded-4xl bg-gradient-to-br from-[#1A3C34] via-[#15332C] to-[#0E231E] p-6 sm:p-10 lg:p-12 text-white shadow-forestGlow relative overflow-hidden border border-white/10">
      {/* Background Animated Glows */}
      <div className="absolute w-96 h-96 rounded-full bg-[#C69A2E]/15 blur-3xl -top-20 -right-20 pointer-events-none animate-pulse-slow" />
      <div className="absolute w-80 h-80 rounded-full bg-[#8FA27A]/20 blur-3xl -bottom-20 -left-20 pointer-events-none" />

      {/* Header Bar */}
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-white/10">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C69A2E]/20 text-[#E8BC55] text-xs font-bold uppercase tracking-wider mb-2 border border-[#C69A2E]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#E8BC55]" />
            Interactive Motion Demo
          </span>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight">
            How a Deal Actually Works
          </h3>
          <p className="text-white/70 text-xs sm:text-sm mt-1">
            Click any step to watch how DirectDeal guides you from discovery to verified payout.
          </p>
        </div>

        {/* Auto-Play Toggle */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-md border border-white/15 transition-all"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5 text-[#E8BC55]" />
              <span>Pause Demo</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-[#E8BC55]" />
              <span>Play Live Demo</span>
            </>
          )}
        </button>
      </div>

      {/* Stepper Navigation Pills */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 py-6">
        {steps.map((st, i) => {
          const isCurrent = currentStep === i;
          const Icon = st.icon;

          return (
            <button
              key={st.id}
              onClick={() => {
                setCurrentStep(i);
                setIsPlaying(false);
              }}
              className={`p-3 rounded-2xl text-left transition-all relative ${
                isCurrent
                  ? "bg-gradient-to-br from-[#C69A2E] to-[#9E7B24] text-[#1A3C34] shadow-glow font-bold scale-[1.02]"
                  : "bg-white/5 hover:bg-white/10 text-white/80 border border-white/5"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-bold uppercase ${isCurrent ? "text-[#1A3C34]" : "text-white/50"}`}>
                  {st.number}
                </span>
                <Icon className={`w-4 h-4 ${isCurrent ? "text-[#1A3C34]" : "text-[#8FA27A]"}`} />
              </div>
              <div className="text-xs font-semibold truncate leading-tight">
                {getStepLabel(st)}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage: Left Explainer + Right Smartphone */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
        {/* Left Explanation (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#E8BC55] text-xs font-bold uppercase tracking-wider border border-white/10">
                <span className="w-2 h-2 rounded-full bg-[#E8BC55] animate-ping" />
                {active.badge}
              </div>

              <h4 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                {getStepTitle(active)}
              </h4>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="text-sm text-white/90 leading-relaxed">
                  {currentStep === 0 && (
                    <p>
                      You never have to guess when deals go live. DirectDeal announces curated product links on WhatsApp with exact slot counts and net offer prices.
                    </p>
                  )}
                  {currentStep === 1 && (
                    <p>
                      The most important step: read whether feedback is optional, check return timelines, and verify that your delivery pin code qualifies.
                    </p>
                  )}
                  {currentStep === 2 && (
                    <p>
                      Order using your own Amazon or Flipkart app. Pay the platform directly. DirectDeal never charges you any upfront product fees.
                    </p>
                  )}
                  {currentStep === 3 && (
                    <p>
                      Submit your Order ID in our designated campaign form immediately after checkout so our desk locks your slot.
                    </p>
                  )}
                  {currentStep === 4 && (
                    <p>
                      Our verification desk cross-checks your order against the seller&apos;s campaign allocation and marks it approved once delivered.
                    </p>
                  )}
                  {currentStep === 5 && (
                    <p>
                      Any applicable cashback or benefit is disbursed straight to your verified UPI/bank account per the agreed timeline.
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-2 text-xs font-semibold text-[#8FA27A]">
                  <ShieldCheck className="w-4 h-4 text-[#C69A2E]" />
                  <span>Guaranteed 100% Marketplace Compliant & Honest</span>
                </div>
              </div>

              {/* Step Navigation Dots */}
              <div className="flex items-center gap-2 pt-2">
                {steps.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setCurrentStep(idx);
                      setIsPlaying(false);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentStep === idx ? "w-8 bg-[#C69A2E]" : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                    aria-label={`Jump to step ${idx + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Smartphone Screen Simulator (5 cols) */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-72 sm:w-80 rounded-4xl bg-black p-3.5 shadow-2xl border-4 border-white/20">
            {/* Notch */}
            <div className="w-24 h-4 bg-black rounded-b-2xl mx-auto mb-3 flex items-center justify-center">
              <div className="w-10 h-1 bg-white/20 rounded-full" />
            </div>

            {/* Simulated Phone Screen */}
            <div className="rounded-3xl bg-[#F4F1EB] text-[#242824] p-4 min-h-[380px] flex flex-col justify-between overflow-hidden relative shadow-inner">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-3"
                >
                  {/* Screen Header */}
                  <div className="flex items-center justify-between pb-2 border-b border-[#E2DCD2]">
                    <div className="text-[11px] font-bold text-[#1A3C34] flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full bg-[#1A3C34] text-white text-[9px] flex items-center justify-center font-bold">
                        D
                      </div>
                      <span>{active.phoneScreen.header}</span>
                    </div>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      LIVE
                    </span>
                  </div>

                  {/* Dynamic Step Content on Phone */}
                  {currentStep === 0 && (
                    <div className="p-3 rounded-2xl bg-white border border-[#E2DCD2] space-y-2 shadow-xs">
                      <div className="w-full h-24 rounded-xl bg-gradient-to-tr from-[#1A3C34]/15 to-[#8FA27A]/25 flex items-center justify-center">
                        <Package className="w-10 h-10 text-[#1A3C34]" />
                      </div>
                      <div className="text-xs font-bold text-[#1A3C34]">
                        {active.phoneScreen.product}
                      </div>
                      <div className="flex items-center justify-between text-xs pt-1">
                        <span className="text-[#777F78] line-through">{active.phoneScreen.mrp}</span>
                        <span className="font-extrabold text-emerald-700">{active.phoneScreen.dealPrice}</span>
                      </div>
                      <div className="w-full py-2 rounded-xl bg-[#1A3C34] text-white text-[11px] font-bold text-center">
                        {active.phoneScreen.actionText}
                      </div>
                    </div>
                  )}

                  {currentStep === 1 && (
                    <div className="p-3.5 rounded-2xl bg-white border border-[#E2DCD2] space-y-2.5 shadow-xs">
                      <div className="text-xs font-bold text-[#1A3C34]">Clear Campaign Rules</div>
                      {active.phoneScreen.points?.map((pt, pIdx) => (
                        <div key={pIdx} className="text-[11px] text-[#242824] flex items-start gap-1.5">
                          <span>{pt}</span>
                        </div>
                      ))}
                      <div className="p-2 rounded-xl bg-[#FAF4E6] text-[10px] text-[#9E7B24] font-semibold text-center">
                        Zero Forced 5★ Ratings
                      </div>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="p-3.5 rounded-2xl bg-white border border-[#E2DCD2] space-y-2.5 shadow-xs">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>{active.phoneScreen.status}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-[#F4F1EB] text-[11px] font-mono font-bold text-[#1A3C34]">
                        {active.phoneScreen.orderId}
                      </div>
                      <div className="text-[10px] text-[#777F78] leading-tight">
                        {active.phoneScreen.note}
                      </div>
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="p-3.5 rounded-2xl bg-white border border-[#E2DCD2] space-y-2.5 shadow-xs">
                      <div className="text-xs font-bold text-[#1A3C34]">Submission Receipt</div>
                      <div className="p-2 rounded-xl bg-emerald-50 text-[10px] font-semibold text-emerald-800">
                        {active.phoneScreen.submittedField}
                      </div>
                      <div className="text-[10px] text-[#777F78]">
                        Timestamp: {active.phoneScreen.submittedDate}
                      </div>
                      <div className="text-[10px] font-bold text-[#1A3C34]">
                        Status: Locked & In Review
                      </div>
                    </div>
                  )}

                  {currentStep === 4 && (
                    <div className="p-3.5 rounded-2xl bg-white border border-[#E2DCD2] space-y-2 shadow-xs">
                      <div className="text-xs font-bold text-[#1A3C34]">Order Verification</div>
                      <div className="text-[11px] text-emerald-700 space-y-1">
                        <div>{active.phoneScreen.check1}</div>
                        <div>{active.phoneScreen.check2}</div>
                        <div>{active.phoneScreen.check3}</div>
                      </div>
                      <div className="p-2 rounded-xl bg-emerald-600 text-white text-[11px] font-bold text-center">
                        {active.phoneScreen.status}
                      </div>
                    </div>
                  )}

                  {currentStep === 5 && (
                    <div className="p-4 rounded-2xl bg-white border-2 border-[#C69A2E] text-center space-y-2 shadow-sm">
                      <div className="w-10 h-10 rounded-full bg-[#FAF4E6] text-[#C69A2E] flex items-center justify-center mx-auto">
                        <Gift className="w-5 h-5" />
                      </div>
                      <div className="text-xs font-bold text-[#1A3C34]">
                        {active.phoneScreen.amount}
                      </div>
                      <div className="text-[10px] text-[#777F78]">
                        {active.phoneScreen.mode}
                      </div>
                      <div className="text-xs font-extrabold text-emerald-700">
                        {active.phoneScreen.status}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Footer Pill on Phone */}
              <div className="pt-2 border-t border-[#E2DCD2] text-center">
                <span className="text-[10px] font-bold text-[#1A3C34] bg-white px-2.5 py-1 rounded-full border border-[#E2DCD2]">
                  {active.phoneScreen.tag}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

