"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MotionFadeIn, MotionItem } from "./MotionWrapper";
import {
  Video,
  Play,
  ExternalLink,
  Sparkles,
  Link2,
  Monitor,
  ShieldCheck,
  Smartphone,
  MessageSquare,
  Instagram,
  Store,
  FolderOpen,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function VideoTutorialsSection() {
  const { language } = useLanguage();

  const tutorials = [
    {
      id: 1,
      titleEn: "How to Copy Amazon Review Link",
      titleHi: "Amazon Review Link कैसे कॉपी करें",
      titleHn: "Amazon Review Link Kaise Copy Karein",
      platform: "Amazon",
      category: "Review Submission",
      badge: "Essential",
      icon: Link2,
      descEn: "Go to your public profile / reviews page. Tap 'Share' on your approved live review and copy the full URL link.",
      descHi: "अपने अमेज़न पब्लिक प्रोफाइल पर जाएं। लाइव रिव्यू पर 'Share' बटन दबाकर पूरा परमानेंट लिंक कॉपी करें।",
      descHn: "Profile reviews page par jakar live review ke 'Share' icon se direct perma-link copy karein.",
    },
    {
      id: 2,
      titleEn: "How to Give Seller Feedback on Amazon",
      titleHi: "Amazon पर Seller Feedback कैसे दें",
      titleHn: "Amazon Seller Feedback Kaise Dein",
      platform: "Amazon",
      category: "Seller Feedback",
      badge: "5-Star Rating",
      icon: ShieldCheck,
      descEn: "Locate 'Leave Seller Feedback' under Order History. Distinguish product quality from packaging/seller rating.",
      descHi: "ऑर्डर हिस्ट्री में जाकर 'Leave Seller Feedback' चुनें। प्रोडक्ट रिव्यू और सेलर फीडबैक में अंतर समझकर 5-स्टार सबमिट करें।",
      descHn: "Order History mein jaakar seller rating select karein aur 5-star seller feedback submit karein.",
    },
    {
      id: 3,
      titleEn: "How to Give Rating on Amazon Desktop Mode",
      titleHi: "Amazon Desktop Mode में रेटिंग कैसे दें",
      titleHn: "Amazon Desktop Mode Rating Tutorial",
      platform: "Amazon",
      category: "Desktop Mode Only",
      badge: "Mandatory Rule",
      icon: Monitor,
      descEn: "Open Chrome or Safari on mobile. Tap menu (...) and check 'Desktop Site'. Rate without text to display buyer name.",
      descHi: "मोबाइल ब्राउज़र (Chrome/Safari) खोलें, मेनू में जाकर 'Desktop Site' ऑन करें और बिना टेक्स्ट लिखे केवल 5 स्टार रेटिंग दें।",
      descHn: "Mobile browser mein Desktop Site mode enable karein aur bina text likhe 5-star rating complete karein.",
    },
    {
      id: 4,
      titleEn: "How to Copy Flipkart Perma Review Link",
      titleHi: "Flipkart Perma Review Link कैसे कॉपी करें",
      titleHn: "Flipkart Review Link Copy Guide",
      platform: "Flipkart",
      category: "Review Link",
      badge: "Flipkart Guide",
      icon: Link2,
      descEn: "Open Flipkart in browser desktop mode. Navigate to your review and copy the direct permanent review link.",
      descHi: "फ्लिपकार्ट को ब्राउज़र डेस्कटॉप मोड में खोलें। अपने रिव्यू पर जाकर उसका स्थायी (परमानेंट) लिंक कॉपी करें।",
      descHn: "Flipkart browser desktop mode mein open karke apne submitted review ka direct link copy karein.",
    },
    {
      id: 5,
      titleEn: "Amazon Login Without OTP on Mobile",
      titleHi: "मोबाइल पर बिना OTP के Amazon लॉगिन कैसे रखें",
      titleHn: "Amazon Login Without OTP Pro-Tip",
      platform: "Amazon",
      category: "Browser Access",
      badge: "Pro Tip",
      icon: Smartphone,
      descEn: "How to stay permanently logged in on mobile desktop browser so you never get stuck on repeated OTP screens.",
      descHi: "मोबाइल डेस्कटॉप ब्राउज़र में अपने अमेज़न अकाउंट को स्थायी रूप से लॉग-इन रखने का तरीका ताकि बार-बार OTP न आए।",
      descHn: "Browser desktop mode mein session save karke bar-bar OTP verify karne se bachne ka pro-tip.",
    },
    {
      id: 6,
      titleEn: "How to Post Unverified Review on Amazon",
      titleHi: "Amazon पर Unverified Review कैसे पोस्ट करें",
      titleHn: "Post Unverified Review (Blocked Fix)",
      platform: "Amazon",
      category: "Troubleshooting",
      badge: "99% Workaround",
      icon: Sparkles,
      descEn: "Use a secondary Amazon profile to post an unverified review when your primary shopping account is review-locked.",
      descHi: "जब प्राइमरी अकाउंट ब्लॉक हो, तो फैमिली या सेकेंडरी अकाउंट से उसी प्रोडक्ट पर Unverified Review पोस्ट करने का तरीका।",
      descHn: "Secondary Amazon account se unverified review submit karke blocked account issue 99% solve karein.",
    },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden border-b border-[#E2DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <MotionFadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1A3C34]/10 text-[#1A3C34] text-xs font-bold uppercase tracking-wider mb-3 border border-[#1A3C34]/20 shadow-2xs">
            <Video className="w-3.5 h-3.5 text-[#C69A2E]" />
            {language === "hi" ? "हेल्पफुल वीडियो गाइड्स" : "Tutorial Video Guides"}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#1A3C34] tracking-tight mb-4">
            {language === "hi" ? (
              <>
                स्टेप-बाय-स्टेप <span className="text-gold-gradient font-serif italic">वीडियो ट्यूटोरियल्स</span>
              </>
            ) : (
              <>
                Helpful How-To Video Guides & <span className="text-gold-gradient font-serif italic">Tutorials</span>
              </>
            )}
          </h2>
          <p className="text-[#6B726C] text-base sm:text-lg leading-relaxed">
            {language === "hi"
              ? "लिंक कॉपी करने, Desktop Mode रेटिंग देने, सेलर फीडबैक और अनवेरिफाइड रिव्यू की पूरी प्रक्रिया वीडियो द्वारा समझें।"
              : "Need visual help? Browse these quick walkthroughs to master link copying, Desktop Mode ratings, seller feedback, and account protection."}
          </p>
        </MotionFadeIn>

        {/* 6 Video Tutorial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {tutorials.map((item) => {
            const Icon = item.icon;
            const title = language === "hi" ? item.titleHi : language === "hn" ? item.titleHn : item.titleEn;
            const desc = language === "hi" ? item.descHi : language === "hn" ? item.descHn : item.descEn;

            return (
              <MotionItem key={item.id}>
                <div className="h-full p-7 rounded-4xl bg-[#F4F1EB] border border-[#E2DCD2] shadow-card hover:shadow-elevation transition-all flex flex-col justify-between group">
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#1A3C34] shadow-xs group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6 text-[#1A3C34]" />
                      </div>
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white text-[#9E7B24] border border-[#C69A2E]/30">
                        {item.badge}
                      </span>
                    </div>

                    <div className="text-[11px] font-bold text-[#8FA27A] uppercase tracking-wider mb-1">
                      {item.platform} · {item.category}
                    </div>

                    <h3 className="text-lg font-serif font-black text-[#1A3C34] mb-2 leading-snug">
                      {title}
                    </h3>
                    <p className="text-xs text-[#242824]/80 leading-relaxed font-medium mb-4">
                      {desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2DCD2] flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A3C34] group-hover:text-[#8FA27A] transition-colors">
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{language === "hi" ? "गाइड देखें" : "View Walkthrough"}</span>
                    </span>
                    <span className="text-[11px] text-[#777F78] font-mono">Video 0{item.id}</span>
                  </div>
                </div>
              </MotionItem>
            );
          })}
        </div>

        {/* SAMPLE SCREENSHOTS FOLDER CTA BANNER */}
        <div className="p-8 sm:p-10 rounded-4xl bg-gradient-to-r from-[#1A3C34] to-[#122B25] text-white shadow-elevation flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
              <FolderOpen className="w-7 h-7 text-[#C69A2E]" />
            </div>
            <div className="space-y-1 text-center md:text-left">
              <span className="text-xs font-bold text-[#C69A2E] uppercase tracking-wider">
                Official Google Drive Resources
              </span>
              <h4 className="text-2xl font-serif font-black">
                {language === "hi" ? "📁 सैंपल स्क्रीनशॉट फ़ोल्डर" : "Sample Screenshots Folder"}
              </h4>
              <p className="text-xs sm:text-sm text-white/80 max-w-xl">
                {language === "hi"
                  ? "फॉर्म भरते समय जरूरी सही स्क्रीनशॉट (Desktop Mode रेटिंग, डिलीवर्ड स्टेटस, रिटर्न विंडो क्लोज्ड) के सटीक सैंपल्स देखें।"
                  : "View visual examples of all required screenshots (Desktop Mode rating, delivered proof, return window closed) to ensure 100% acceptance."}
              </p>
            </div>
          </div>

          <a
            href="/learn#screenshots"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C69A2E] hover:bg-[#B38722] text-[#1A3C34] text-xs font-black uppercase tracking-wider transition-all shrink-0 shadow-md"
          >
            <span>{language === "hi" ? "सैंपल स्क्रीनशॉट देखें" : "View Sample Screenshots"}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
