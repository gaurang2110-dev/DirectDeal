import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy – DirectDeal",
  description:
    "Privacy Policy for DirectDeal. Learn how browser group preferences and optional inquiries are handled.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-section-sm md:py-section-lg max-w-4xl mx-auto w-full px-page-margin md:px-gutter-xl">
      <div className="bg-surface p-gutter-lg md:p-gutter-xl rounded-xl border border-outline-variant space-y-6">
        <div>
          <span className="font-label text-label-sm uppercase tracking-wider text-primary">
            Legal Information
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface mt-2 mb-2">
            Privacy Policy
          </h1>
          <p className="font-body text-body-sm text-on-surface-variant">
            Last Updated: December 2026
          </p>
        </div>

        <section className="space-y-2 font-body text-body-sm text-on-surface-variant">
          <h2 className="font-headline text-headline-sm text-on-surface">1. Community Guide Overview</h2>
          <p>
            DirectDeal is an informational community guide for a WhatsApp shopping community. This website has no user login, no shopping cart, no checkout, and no user database.
          </p>
        </section>

        <section className="space-y-2 font-body text-body-sm text-on-surface-variant">
          <h2 className="font-headline text-headline-sm text-on-surface">2. Browser Storage (Language & /join Gateway)</h2>
          <p>
            We store only your preferred display language (EN/HI) and, when you visit <code className="text-primary">/join</code>, the assigned WhatsApp group identifier in your browser&apos;s <code className="text-primary">localStorage</code> so returning visits from the same browser open the same active group. We do not access private device identifiers or track users across devices.
          </p>
        </section>

        <section className="space-y-2 font-body text-body-sm text-on-surface-variant">
          <h2 className="font-headline text-headline-sm text-on-surface">3. Third-Party Marketplaces & WhatsApp</h2>
          <p>
            All product purchases happen directly on independent e-commerce platforms (such as Amazon, Flipkart, Nykaa, Myntra, Meesho, or Blinkit) under their own privacy policies. Communication and optional campaign form submissions take place through WhatsApp and official forms.
          </p>
        </section>

        <section className="space-y-2 font-body text-body-sm text-on-surface-variant">
          <h2 className="font-headline text-headline-sm text-on-surface">4. Contact</h2>
          <p>
            For questions regarding this Privacy Policy, email{" "}
            <a href="mailto:support@directdeal.in" className="text-primary underline">
              support@directdeal.in
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
