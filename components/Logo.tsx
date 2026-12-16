import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: "full" | "mark" | "light";
  size?: "sm" | "md" | "lg";
}

export function Logo({ className = "", variant = "full", size = "md" }: LogoProps) {
  const iconSizes = {
    sm: "w-9 h-9",
    md: "w-11 h-11",
    lg: "w-14 h-14",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  const isLight = variant === "light";

  return (
      <Link
        href="/"
        className={`inline-flex items-center gap-3 group transition-transform duration-200 hover:scale-[1.02] ${className}`}
      >
        {/* Custom DirectDeal Emblem SVG */}
          <div
            className={`relative flex items-center justify-center ${iconSizes[size]} rounded-2xl bg-gradient-to-br from-[#1A3C34] via-[#122B25] to-[#0A1A16] p-2 shadow-md shadow-[#1A3C34]/25 border border-[#8FA27A]/40 group-hover:border-[#C69A2E] group-hover:shadow-[#C69A2E]/20 transition-all`}
          >
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              {/* Subtle Outer Verified Hexagon / Shield Ring */}
              <path
                d="M50 8L86 28V72L50 92L14 72V28L50 8Z"
                stroke="#8FA27A"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-80 group-hover:stroke-[#E8BC55] transition-colors"
              />
              {/* DirectDeal Letter 'D' */}
              <path
                d="M36 28H48C58 28 65 35 65 45C65 55 58 62 48 62H36V28Z"
                stroke="#FFFFFF"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Deal Verification Swoosh */}
              <path
                d="M48 62L70 76"
                stroke="#C69A2E"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Central Star Sparkle */}
              <circle cx="70" cy="30" r="5" fill="#E8BC55" />
            </svg>
          </div>

          {variant !== "mark" && (
            <div className="flex flex-col">
                <div className={`font-serif font-black tracking-tight leading-none ${textSizes[size]}`}>
                  <span className={isLight ? "text-white" : "text-[#1A3C34]"}>Direct</span>
                  <span className="text-gold-gradient ml-0.5">Deal</span>
                </div>
                  <span
                    className={`text-[9px] tracking-widest font-extrabold uppercase mt-1 ${isLight ? "text-white/70" : "text-[#8FA27A]"
                      }`}
                  >
                    Verified E-Commerce Deals
                  </span>
              </div>
      )}
            </Link>
          );
}
