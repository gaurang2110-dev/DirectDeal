"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import {
  Users,
  TrendingUp,
  ExternalLink,
  MessageSquare,
  CheckCircle2,
  FileCheck,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Info,
} from "lucide-react";

export function PartnerRegistrationFlow() {
  const { t, language } = useLanguage();
  const searchParams = useSearchParams();

  // Selected Option: "self-managed" or "network-partner"
  const [selectedType, setSelectedType] = useState<"self-managed" | "network-partner">(
    "self-managed"
  );

  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (typeParam === "network-partner" || typeParam === "network") {
      setSelectedType("network-partner");
    } else if (typeParam === "self-managed" || typeParam === "self") {
      setSelectedType("self-managed");
    }
  }, [searchParams]);

  // Optional instant prefill helper for applicant
  const [fullName, setFullName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [city, setCity] = useState("");
  const [networkReach, setNetworkReach] = useState("21-50");

  const isSelfManaged = selectedType === "self-managed";

  // Google Form URL
  const googleFormUrl = isSelfManaged
    ? siteConfig.googleForms.selfManagedPrefill
    : siteConfig.googleForms.networkPartnerPrefill;

  // Formatted WhatsApp application link
  const getCustomWhatsAppApplication = () => {
    const roleTitle = isSelfManaged ? "Self-Managed Partner" : "Network Partner";
    let message = `Hello DirectDeal Team, I am interested in applying as a *${roleTitle}*.\n`;
    if (fullName) message += `• Name: ${fullName}\n`;
    if (whatsappNumber) message += `• WhatsApp: ${whatsappNumber}\n`;
    if (city) message += `• City: ${city}\n`;
    message += `• Estimated Reach: ${networkReach} members\n`;
    message += `• Partner Model: ${roleTitle}\n`;
    message += `I have reviewed the conditions on your website and would like to proceed with onboarding.`;
    return getWhatsAppUrl(message);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Step Tracker Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A3C34]/10 text-[#1A3C34] text-xs font-bold uppercase tracking-wider mb-3 border border-[#1A3C34]/20">
          <Sparkles className="w-3.5 h-3.5 text-[#C69A2E]" />
          Official Registration Flow
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
          Join the DirectDeal <span className="text-gold-gradient font-serif italic">Partner Network</span>
        </h1>
        <p className="text-[#6B726C] text-base leading-relaxed">
          Select your preferred partnership model below. Review the operational terms and submit your application through our official Google Form.
        </p>
      </div>

      {/* 5-Step Process Roadmap Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4 mb-12">
        <div className="p-3.5 rounded-2xl bg-white border border-[#E2DCD2] text-center shadow-2xs">
          <div className="w-7 h-7 rounded-full bg-[#1A3C34] text-white text-xs font-bold flex items-center justify-center mx-auto mb-2">
            1
          </div>
          <div className="text-xs font-bold text-[#1A3C34] mb-0.5">Select Option</div>
          <div className="text-[10px] text-[#777F78]">Option 1 or Option 2</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E2DCD2] text-center shadow-2xs">
          <div className="w-7 h-7 rounded-full bg-[#1A3C34] text-white text-xs font-bold flex items-center justify-center mx-auto mb-2">
            2
          </div>
          <div className="text-xs font-bold text-[#1A3C34] mb-0.5">Read Terms</div>
          <div className="text-[10px] text-[#777F78]">Check margins & duties</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E2DCD2] text-center shadow-2xs">
          <div className="w-7 h-7 rounded-full bg-[#C69A2E] text-white text-xs font-bold flex items-center justify-center mx-auto mb-2">
            3
          </div>
          <div className="text-xs font-bold text-[#1A3C34] mb-0.5">Apply Now</div>
          <div className="text-[10px] text-[#777F78]">Click to Google Form</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E2DCD2] text-center shadow-2xs">
          <div className="w-7 h-7 rounded-full bg-[#8FA27A] text-white text-xs font-bold flex items-center justify-center mx-auto mb-2">
            4
          </div>
          <div className="text-xs font-bold text-[#1A3C34] mb-0.5">Google Form</div>
          <div className="text-[10px] text-[#777F78]">Submit your details</div>
        </div>

        <div className="col-span-2 md:col-span-1 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center shadow-2xs">
          <div className="w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center mx-auto mb-2">
            5
          </div>
          <div className="text-xs font-bold text-emerald-900 mb-0.5">Team Contact</div>
          <div className="text-[10px] text-emerald-700">Manual WhatsApp call</div>
        </div>
      </div>

      {/* PARTNER MODEL SELECTION: 2 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {/* Card 1: Self-Managed */}
        <button
          type="button"
          onClick={() => setSelectedType("self-managed")}
          className={`p-6 sm:p-8 rounded-3xl text-left transition-all duration-300 relative ${isSelfManaged
            ? "bg-white border-3 border-[#1A3C34] shadow-card ring-4 ring-[#1A3C34]/10"
            : "bg-white/70 border border-[#E2DCD2] hover:bg-white hover:border-[#8FA27A]"
            }`}
        >
          {isSelfManaged && (
            <span className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-[#1A3C34] text-white text-[10px] font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C69A2E]" />
              Selected
            </span>
          )}

          <div className="w-12 h-12 rounded-2xl bg-[#8FA27A]/20 flex items-center justify-center text-[#1A3C34] mb-4">
            <Users className="w-6 h-6" />
          </div>

          <div className="text-xs font-bold text-[#8FA27A] uppercase tracking-wider mb-1">
            Option 1
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#1A3C34] mb-2">
            Self-Managed Partner
          </h3>
          <p className="text-xs sm:text-sm text-[#242824]/80 leading-relaxed mb-4">
            Manage your buyers, decide your commission within approved margin, and submit verified orders.
          </p>

          <div className="space-y-1.5 text-xs text-[#242824]/85 pt-3 border-t border-[#E2DCD2]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Full control over customer communication</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Choose your per-order earnings</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Submit customer orders for direct clearance</span>
            </div>
          </div>
        </button>

        {/* Card 2: Network Partner */}
        <button
          type="button"
          onClick={() => setSelectedType("network-partner")}
          className={`p-6 sm:p-8 rounded-3xl text-left transition-all duration-300 relative ${!isSelfManaged
            ? "bg-white border-3 border-[#C69A2E] shadow-card ring-4 ring-[#C69A2E]/10"
            : "bg-white/70 border border-[#E2DCD2] hover:bg-white hover:border-[#C69A2E]"
            }`}
        >
          {!isSelfManaged && (
            <span className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-[#C69A2E] text-white text-[10px] font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1A3C34]" />
              Selected
            </span>
          )}

          <div className="w-12 h-12 rounded-2xl bg-[#FAF4E6] flex items-center justify-center text-[#C69A2E] mb-4">
            <TrendingUp className="w-6 h-6" />
          </div>

          <div className="text-xs font-bold text-[#C69A2E] uppercase tracking-wider mb-1">
            Option 2
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#1A3C34] mb-2">
            Network Partner
          </h3>
          <p className="text-xs sm:text-sm text-[#242824]/80 leading-relaxed mb-4">
            You just provide and grow the customer group. DirectDeal manages deal posting, customer queries, and refunds.
          </p>

          <div className="space-y-1.5 text-xs text-[#242824]/85 pt-3 border-t border-[#E2DCD2]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Zero customer support headache</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>DirectDeal coordinates all orders & refunds</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Pre-agreed commission per verified order</span>
            </div>
          </div>
        </button>
      </div>

      {/* OFFICIAL APPLICATION BANNER & GOOGLE FORM ACTION */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-[#1A3C34] shadow-card mb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-[#E2DCD2]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF4E6] text-[#9E7B24] text-xs font-bold uppercase tracking-wider mb-2">
              <FileCheck className="w-4 h-4" />
              Step 3 & 4: Official Application
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A3C34]">
              Apply as {isSelfManaged ? "Self-Managed Partner" : "Network Partner"}
            </h2>
            <p className="text-sm text-[#777F78] mt-1 max-w-xl">
              Click the button below to open our official Google Form. After you submit the form, our partnerships team will review your application and message you directly on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
            <a
              href={googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-4 rounded-2xl bg-[#1A3C34] hover:bg-[#122B25] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all group"
            >
              <span>Apply Now on Google Form</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <a
              href={getCustomWhatsAppApplication()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-4 rounded-2xl bg-white border-2 border-emerald-600 text-emerald-800 text-sm font-bold hover:bg-emerald-50 transition-all"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>Instant WhatsApp Inquiry</span>
            </a>
          </div>
        </div>

        {/* Optional Quick Details Pre-Filler for Applicant */}
        <div className="pt-8">
          <div className="flex items-center gap-2 text-xs font-bold text-[#1A3C34] uppercase tracking-wider mb-4">
            <Info className="w-4 h-4 text-[#8FA27A]" />
            <span>Optional: Preview Your Application Summary</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-xs font-semibold text-[#242824] mb-1">Your Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F1EB] border border-[#E2DCD2] text-xs text-[#242824] focus:outline-none focus:border-[#1A3C34]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#242824] mb-1">WhatsApp Mobile</label>
              <input
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="10-digit number"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F1EB] border border-[#E2DCD2] text-xs text-[#242824] focus:outline-none focus:border-[#1A3C34]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#242824] mb-1">Your City / State</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Ahmedabad, Gujarat"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F1EB] border border-[#E2DCD2] text-xs text-[#242824] focus:outline-none focus:border-[#1A3C34]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#242824] mb-1">Potential Audience Reach</label>
              <select
                value={networkReach}
                onChange={(e) => setNetworkReach(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F1EB] border border-[#E2DCD2] text-xs text-[#242824] focus:outline-none focus:border-[#1A3C34]"
              >
                <option value="1-20">1–20 members</option>
                <option value="21-50">21–50 members</option>
                <option value="51-100">51–100 members</option>
                <option value="101-250">101–250 members</option>
                <option value="250+">250+ members</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#777F78] bg-[#F4F1EB] p-3 rounded-xl border border-[#E2DCD2]">
            <span>
              Filled details will be automatically attached when you click{" "}
              <strong className="text-[#1A3C34]">Instant WhatsApp Inquiry</strong>.
            </span>
            <span className="font-semibold text-[#1A3C34]">No password or login required</span>
          </div>
        </div>
      </div>

      {/* Compliance Guarantee */}
      <div className="p-4 rounded-2xl bg-white border border-[#E2DCD2] flex items-center gap-3">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
        <div className="text-xs text-[#777F78]">
          <strong className="text-[#242824]">DirectDeal Ethics:</strong> Partner onboarding is conducted manually. No registration fee, no hidden security deposits, and zero fake income guarantees.
        </div>
      </div>
    </div>
  );
}

