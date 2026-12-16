# DirectDeal – Official Information & Partner Website

A modern, high-conversion informational website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion** for **DirectDeal**.

---

## 🌟 Key Highlights & Design Philosophy

- **Zero Database / Zero Supabase Requirement**: Completely static generation without database overhead, user login, checkout, or cart systems.
- **Trilingual Language Engine**: Real-time 3-way language toggle between **English**, **हिन्दी (Hindi)**, and **Hinglish (Roman Hindi)** with persistent user preference in `localStorage`.
- **Framer Motion Micro-Animations**: Smooth entry transitions, interactive margin simulator, animated hero illustration, and accessible accordion components.
- **Brand Palette & Typography**:
  - Primary Deep Green: `#1A3C34`
  - Background Warm Off-White: `#F4F1EB`
  - Secondary Sage Green: `#8FA27A`
  - Gold Accent: `#C69A2E`
  - Soft Coral: `#C9795A`
  - Headings: Playfair Display / Serif
  - Body: Inter
- **Official 5-Step Partner Registration Flow**:
  1. User selects Option 1 (Self-Managed Partner) or Option 2 (Network Partner).
  2. Reviews complete operational scope and responsibilities.
  3. Clicks **Apply Now**.
  4. Opens the official Google Form prefilled for that option.
  5. DirectDeal team manually reviews and contacts the applicant on WhatsApp.

---

## 📁 Completed Pages & Routes

1. **Home (`/`)**: Hero with dual CTA cards ("I'm a Customer" & "I Want to Earn"), animated smartphone & parcel illustration, "What is DirectDeal?" 3-pillar section, 6-step roadmap, deal types overview, transparency guarantee, partner teaser, and FAQ preview.
2. **How DirectDeal Works (`/how-it-works`)**: Step-by-step deep dive into all 6 stages (Discover, Understand, Order, Submit Form, Verification, Completion) plus a clear Do's & Don'ts checklist.
3. **Deal Types (`/deal-types`)**: Full explanation of Type 1 (Order-Only), Type 2 (Genuine Feedback), Type 3 (Rating/Review Policy & marketplace neutrality), and Type 4 (Special Campaigns) with an interactive comparison matrix.
4. **Refund & Feedback Policy (`/refund-and-feedback`)**: Detailed breakdown of Order Verification, Refund Eligibility, Realistic Timelines, and Genuine Consumer Review compliance.
5. **Earn With Us (`/earn-with-us`)**: Comprehensive breakdown of **Option 1: Self-Managed Partner** (with interactive margin & earnings slider calculator) and **Option 2: Network Partner** (with role distribution table).
6. **Partner Registration (`/partner-registration`)**: Interactive flow letting users choose between Option 1 and Option 2, view summaries, launch the official Google Form, or connect via prefilled WhatsApp application.
7. **FAQs (`/faqs`)**: Filterable (All, Customer, Partner) and searchable accordion answering all 20 questions in English, Hindi, and Hinglish.
8. **Contact & Support (`/contact`)**: WhatsApp click-to-chat cards with custom prefilled messages for customers and partners, business email, and operating hours.
9. **Privacy Policy (`/privacy-policy`)** & **Terms & Conditions (`/terms`)**: Platform policies highlighting consumer protection and marketplace neutrality.
10. **Sitemap (`/sitemap.xml`)** & **Robots.txt (`/robots.txt`)**: Search engine optimized.

---

## ⚙️ Configuration File (`config/site.ts`)

All WhatsApp numbers, prefilled templates, and Google Form links are centralized in `config/site.ts`:

```typescript
export const siteConfig = {
  name: "DirectDeal",
  tagline: "Smart Deals. Clear Process. Better Shopping.",
  contact: {
    whatsappNumber: "919876543210", // Your active WhatsApp number
    whatsappDisplay: "+91 98765 43210",
    email: "support@directdeal.in",
    supportHours: "10:00 AM – 7:30 PM (Mon – Sat)",
  },
  googleForms: {
    partnerApplication: "https://forms.gle/directdeal-partner-application",
    selfManagedPrefill: "https://forms.gle/directdeal-partner-application?usp=pp_url&entry.1=Self-Managed+Partner",
    networkPartnerPrefill: "https://forms.gle/directdeal-partner-application?usp=pp_url&entry.1=Network+Partner",
  },
};
```

---

## 🚀 Local Development

1. Navigate to the project directory:
   ```bash
   cd directdeal-web
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3005](http://localhost:3005) in your browser.

---

## 🌐 Production Build & Vercel Deployment

1. **Build Static App**:
   ```bash
   npm run build
   ```
   All 14 routes are automatically compiled into optimized static HTML/JS pages.

2. **Deploy to Vercel**:
   - Push this repository to GitHub/GitLab.
   - Import the project into Vercel.
   - Set the Root Directory to `directdeal-web` (if in a monorepo) or standard root.
   - Framework Preset: **Next.js**.
   - Click **Deploy** — zero environment variables or database setup required!

