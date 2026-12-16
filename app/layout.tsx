import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { SiteShell } from "@/components/SiteShell";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "DirectDeal — Smart Shopping. Better Deals. A Community That Helps.",
  description:
    "Discover selected shopping opportunities, understand the simple process, and become part of the DirectDeal community on WhatsApp.",
  keywords: [
    "DirectDeal",
    "WhatsApp shopping community",
    "Product deal guidance",
    "Amazon Flipkart Nykaa deals guide",
    "Refund guidelines",
  ],
  authors: [{ name: "DirectDeal Team" }],
  icons: {
    icon: "/images/fav.webp",
    shortcut: "/images/fav.webp",
    apple: "/images/fav.webp",
  },
  openGraph: {
    title: "DirectDeal — Smart Shopping. Better Deals. A Community That Helps.",
    description:
      "A WhatsApp shopping community guide explaining how to explore shared deals, follow clear instructions, and join safely.",
    url: "https://directdeal.in",
    siteName: "DirectDeal",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-deep-forest-green text-on-surface font-body antialiased">
        <LanguageProvider>
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
