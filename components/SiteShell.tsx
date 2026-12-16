"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MobileStickyCTA } from "./MobileStickyCTA";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isGateway = pathname === "/join" || pathname?.startsWith("/join/");

  if (isGateway) {
    return <div className="min-h-screen flex flex-col bg-deep-forest-green text-on-surface">{children}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0 bg-deep-forest-green text-on-surface">
      <Navbar />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}

