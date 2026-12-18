import { NextResponse } from "next/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(request: Request) {
  const configStatus = getSupabaseAdminConfigStatus();
  if (!configStatus.configured) {
    return NextResponse.json({ ok: false, error: "Database not configured." }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const registrationId = (searchParams.get("id") || "").trim();
  if (!UUID_REGEX.test(registrationId)) {
    return NextResponse.json({ ok: false, error: "Invalid registration ID." }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdminClient();

    // Query with 004 confirmation columns; gracefully degrade if 004 SQL hasn't been run yet
    let regRow: {
      id: string;
      customer_mobile: string;
      referral_code_id: string;
      whatsapp_join_status?: string;
      whatsapp_confirmed_at?: string | null;
      created_at: string;
    } | null = null;

    const fullRes = await supabase
      .from("referral_registrations")
      .select("id, customer_mobile, referral_code_id, whatsapp_join_status, whatsapp_confirmed_at, created_at")
      .eq("id", registrationId)
      .maybeSingle();

    if (
      fullRes.error &&
      (fullRes.error.code === "42703" ||
        fullRes.error.code === "PGRST204" ||
        fullRes.error.message?.includes("whatsapp_join_status"))
    ) {
      const baseRes = await supabase
        .from("referral_registrations")
        .select("id, customer_mobile, referral_code_id, created_at")
        .eq("id", registrationId)
        .maybeSingle();
      if (baseRes.error) {
        return NextResponse.json({ ok: false, error: "Unable to load status." }, { status: 500 });
      }
      regRow = baseRes.data;
    } else if (fullRes.error) {
      return NextResponse.json({ ok: false, error: "Unable to load status." }, { status: 500 });
    } else {
      regRow = fullRes.data;
    }

    if (!regRow) {
      return NextResponse.json({ ok: false, error: "Registration not found." }, { status: 404 });
    }

    const [{ data: origCode }, { data: personalCode }] = await Promise.all([
      supabase
        .from("referral_codes")
        .select("referral_code")
        .eq("id", regRow.referral_code_id)
        .maybeSingle(),
      supabase
        .from("referral_codes")
        .select("referral_code")
        .eq("owner_mobile", regRow.customer_mobile)
        .maybeSingle(),
    ]);

    return NextResponse.json(
      {
        ok: true,
        registrationId: regRow.id,
        customerMobile: regRow.customer_mobile,
        originalRefCode: origCode?.referral_code || null,
        whatsappJoinStatus: regRow.whatsapp_join_status || "pending",
        whatsappConfirmedAt: regRow.whatsapp_confirmed_at || null,
        personalReferralCode: personalCode?.referral_code || null,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to check registration status." }, { status: 500 });
  }
}

