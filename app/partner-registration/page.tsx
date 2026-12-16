import React, { Suspense } from "react";
import { PartnerRegistrationFlow } from "@/components/PartnerRegistrationFlow";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partner Registration – DirectDeal Partner Program",
  description:
    "Register as a Self-Managed Partner or Network Partner with DirectDeal. Submit your interest via our official Google Form.",
};

export default function PartnerRegistrationPage() {
  return (
    <div className="bg-[#F4F1EB] text-[#242824]">
      <Suspense
        fallback={
          <div className="py-24 text-center">
            <div className="inline-block w-8 h-8 border-4 border-[#1A3C34] border-t-transparent rounded-full animate-spin mb-4" />
            <div className="text-sm font-semibold text-[#1A3C34]">Loading Partner Registration...</div>
          </div>
        }
      >
        <PartnerRegistrationFlow />
      </Suspense>
    </div>
  );
}

