import { randomInt } from "crypto";

const INDIAN_MOBILE_REGEX = /^[6-9][0-9]{9}$/;
const REFERRAL_CODE_REGEX = /^[A-Z0-9_-]{3,32}$/;

export type ReferralCodeStatus = "active" | "inactive";
export type OrderEligibilityStatus = "pending" | "eligible" | "ineligible" | "cancelled";

export interface AdminReferralCodeRecord {
  id: string;
  referral_code: string;
  owner_name: string;
  owner_mobile: string | null;
  status: ReferralCodeStatus;
  registrations_count: number;
  eligible_orders_count: number;
  commission_earned: number;
  created_at: string;
  updated_at: string;
}

export interface AdminReferralRegistrationRecord {
  id: string;
  customer_mobile: string;
  referral_code_id: string;
  referral_code: string;
  referred_by: string;
  assigned_group_id: string | null;
  whatsapp_group: string;
  registration_source: string;
  eligible_orders_count: number;
  commission_earned: number;
  status: string;
  whatsapp_join_status?: "pending" | "user_confirmed";
  whatsapp_confirmed_at?: string | null;
  created_at: string;
}

export interface AdminReferralOrderRecord {
  id: string;
  external_order_ref: string;
  customer_mobile: string;
  registration_id: string | null;
  referrer_code_id: string | null;
  referrer_code: string | null;
  referred_by: string | null;
  order_amount: number;
  is_eligible: boolean;
  eligibility_status: OrderEligibilityStatus;
  commission_rate: number;
  commission_amount: number;
  notes: string | null;
  order_date: string;
  created_at: string;
}

export interface ReferralDailySummaryRow {
  date: string;
  new_referral_registrations: number;
  new_referred_users: number;
  eligible_orders: number;
  commission_generated: number;
}

/**
 * Generates an easy-to-read unique referral code like DD4829K.
 */
export function generateRandomReferralCode(): string {
  const digits = randomInt(1000, 9999);
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const suffix = chars[randomInt(0, chars.length)] + chars[randomInt(0, chars.length)];
  return `DD${digits}${suffix}`;
}

/**
 * Validates Indian 10-digit mobile numbers.
 * Strips whitespace or leading +91/0 only if formatted cleanly into exactly 10 digits.
 */
export function validateIndianMobile(
  raw: unknown
): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof raw !== "string") {
    return { ok: false, error: "Please enter a valid 10-digit Indian mobile number." };
  }

  let digits = raw.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+91")) {
    digits = digits.slice(3);
  } else if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (!INDIAN_MOBILE_REGEX.test(digits)) {
    return {
      ok: false,
      error: "Please enter a valid 10-digit Indian mobile number (starting with 6–9).",
    };
  }

  return { ok: true, value: digits };
}

export function validateReferralCode(
  raw: unknown
): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof raw !== "string") {
    return { ok: false, error: "Referral code is required." };
  }
  const normalized = raw.trim().toUpperCase();
  if (!REFERRAL_CODE_REGEX.test(normalized)) {
    return {
      ok: false,
      error: "Referral code must be 3–32 characters using A–Z, 0–9, _ or -.",
    };
  }
  return { ok: true, value: normalized };
}

export function validateOwnerName(
  raw: unknown
): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof raw !== "string") {
    return { ok: false, error: "Referral partner/owner name is required." };
  }
  const trimmed = raw.trim().replace(/\s+/g, " ");
  if (trimmed.length < 1 || trimmed.length > 80) {
    return { ok: false, error: "Owner name must be between 1 and 80 characters." };
  }
  return { ok: true, value: trimmed };
}

export function sanitizeCsvCell(value: string): string {
  const str = String(value ?? "");
  // Prevent CSV formula injection when opened in Excel or Google Sheets
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}
