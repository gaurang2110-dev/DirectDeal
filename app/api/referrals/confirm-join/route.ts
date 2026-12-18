import { NextResponse } from "next/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { validateIndianMobile } from "@/lib/referralValidation";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`ref-confirm:${ip}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a minute and try again." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const configStatus = getSupabaseAdminConfigStatus();
  if (!configStatus.configured) {
    return NextResponse.json(
      { ok: false, error: "Database service is not configured yet." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const input = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};
  const registrationId = typeof input.registrationId === "string" ? input.registrationId.trim() : "";
  if (!UUID_REGEX.test(registrationId)) {
    return NextResponse.json({ ok: false, error: "Valid registration ID is required." }, { status: 400 });
  }

  const mobileCheck = validateIndianMobile(input.customerMobile);
  if (!mobileCheck.ok) {
    return NextResponse.json({ ok: false, error: mobileCheck.error }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdminClient();
    const { data: existing, error: fetchErr } = await supabase
      .from("referral_registrations")
      .select("id, customer_mobile")
      .eq("id", registrationId)
      .eq("customer_mobile", mobileCheck.value)
      .maybeSingle();

    if (fetchErr) {
      return NextResponse.json(
        { ok: false, error: "Could not verify your registration record right now." },
        { status: 500 }
      );
    }

    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Registration record not found for this mobile number." },
        { status: 404 }
      );
    }

    const confirmedAt = new Date().toISOString();
    const { data: updated, error: updateErr } = await supabase
      .from("referral_registrations")
      .update({
        whatsapp_join_status: "user_confirmed",
        whatsapp_confirmed_at: confirmedAt,
      })
      .eq("id", existing.id)
      .select("id, whatsapp_join_status, whatsapp_confirmed_at")
      .single();

    if (updateErr) {
      if (
        updateErr.code === "42703" ||
        updateErr.code === "PGRST204" ||
        updateErr.message?.includes("whatsapp_join_status")
      ) {
        return NextResponse.json(
          {
            ok: false,
            reason: "schema_missing",
            error:
              "Database migration 004_referral_join_confirmation.sql has not been applied yet.",
          },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { ok: false, error: "Failed to save WhatsApp join confirmation. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        registrationId: updated.id,
        whatsappJoinStatus: updated.whatsapp_join_status,
        whatsappConfirmedAt: updated.whatsapp_confirmed_at,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error while confirming WhatsApp join." },
      { status: 500 }
    );
  }
}

