import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions – DirectDeal",
  description:
    "Terms and Conditions governing the DirectDeal informational guide and WhatsApp community participation.",
};

export default function TermsPage() {
  return (
    <div className="py-section-sm md:py-section-lg max-w-4xl mx-auto w-full px-page-margin md:px-gutter-xl">
      <div className="bg-surface p-gutter-lg md:p-gutter-xl rounded-xl border border-outline-variant space-y-6">
        <div>
          <span className="font-label text-label-sm uppercase tracking-wider text-primary">
            Legal Standards
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface mt-2 mb-2">
            Terms & Conditions
          </h1>
          <p className="font-body text-body-sm text-on-surface-variant">
            Last Updated: December 2026
          </p>
        </div>

        <section className="space-y-2 font-body text-body-sm text-on-surface-variant">
          <h2 className="font-headline text-headline-sm text-on-surface">1. Community Nature</h2>
          <p>
            DirectDeal is a WhatsApp-based shopping community guide. We do not sell goods directly, do not process payments on this website, and do not hold physical inventory.
          </p>
        </section>

        <section className="space-y-2 font-body text-body-sm text-on-surface-variant">
          <h2 className="font-headline text-headline-sm text-on-surface">2. Marketplace Independence</h2>
          <p>
            DirectDeal is not affiliated with, endorsed by, or officially partnered with Amazon, Flipkart, Nykaa, Myntra, Meesho, Blinkit, or other shopping platforms. All purchases occur directly on the respective marketplace subject to its terms and return policies.
          </p>
        </section>

        <section className="space-y-2 font-body text-body-sm text-on-surface-variant">
          <h2 className="font-headline text-headline-sm text-on-surface">3. Offer Terms & Verification</h2>
          <p>
            Each opportunity shared in WhatsApp carries specific conditions, slot caps, and verification timelines. Participation requires reading and following the stated instructions accurately before ordering.
          </p>
        </section>

        <section className="space-y-2 font-body text-body-sm text-on-surface-variant">
          <h2 className="font-headline text-headline-sm text-on-surface">4. Honest Feedback Standard</h2>
          <p>
            We encourage genuine, honest product feedback only. DirectDeal never requires positive-only reviews or specific star ratings, and benefits are never conditioned on misleading feedback.
          </p>
        </section>
      </div>
    </div>
  );
}
