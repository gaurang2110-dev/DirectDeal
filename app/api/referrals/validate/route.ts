import { NextResponse } from "next/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { validateReferralCode } from "@/lib/referralValidation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`ref-validate:${ip}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { valid: false, message: "Too many attempts. Please wait a moment." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const { searchParams } = new URL(request.url);
  const rawCode = searchParams.get("code");
  const codeCheck = validateReferralCode(rawCode);
  if (!codeCheck.ok) {
    return NextResponse.json(
      { valid: false, message: "Invalid referral code format." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const configStatus = getSupabaseAdminConfigStatus();
  if (!configStatus.configured) {
    return NextResponse.json(
      { valid: false, reason: "database_unconfigured", message: "Referral verification is not configured yet." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("referral_codes")
      .select("referral_code, status")
      .eq("referral_code", codeCheck.value)
      .maybeSingle();

    if (error) {
      if (error.code === "PGRST205") {
        return NextResponse.json(
          { valid: false, reason: "schema_missing", message: "Referral system tables are not created yet." },
          { status: 503, headers: { "Cache-Control": "no-store" } }
        );
      }
      return NextResponse.json(
        { valid: false, message: "Unable to verify referral link right now." },
        { status: 500, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!data || data.status !== "active") {
      return NextResponse.json(
        { valid: false, message: "This referral link is invalid or no longer active." },
        { status: 404, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { valid: true, referralCode: data.referral_code },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { valid: false, message: "Unable to validate referral link." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

