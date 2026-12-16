"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MobileStickyCTA } from "./MobileStickyCTA";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideMobileSticky =
    pathname === "/join" ||
    pathname?.startsWith("/join/") ||
    pathname?.startsWith("/admin");

  return (
    <div
      className={`min-h-screen flex flex-col ${
        hideMobileSticky ? "pb-0" : "pb-20 md:pb-0"
      } bg-deep-forest-green text-on-surface`}
    >
      <Navbar />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer />
      {!hideMobileSticky && <MobileStickyCTA />}
    </div>
  );
}
