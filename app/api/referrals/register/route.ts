import { NextResponse } from "next/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { selectRandomActiveGroup } from "@/lib/groupSelection";
import { validateIndianMobile, validateReferralCode } from "@/lib/referralValidation";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`ref-register:${ip}`, 12, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please wait a minute and try again." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const configStatus = getSupabaseAdminConfigStatus();
  if (!configStatus.configured) {
    return NextResponse.json(
      { ok: false, error: "Database service is not configured yet. Please contact DirectDeal." },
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
  const mobileCheck = validateIndianMobile(input.customerMobile);
  if (!mobileCheck.ok) {
    return NextResponse.json({ ok: false, error: mobileCheck.error }, { status: 400 });
  }

  const codeCheck = validateReferralCode(input.referralCode);
  if (!codeCheck.ok) {
    return NextResponse.json({ ok: false, error: "Invalid referral code." }, { status: 400 });
  }

  const rawSource = typeof input.registrationSource === "string" ? input.registrationSource.trim() : "";
  const registrationSource =
    rawSource.length >= 1 && rawSource.length <= 50 ? rawSource : "referral_link";

  try {
    const supabase = getSupabaseAdminClient();

    // 1. Validate referral code server-side first so inactive/invalid/self-referral fails cleanly
    const { data: codeRow, error: codeErr } = await supabase
      .from("referral_codes")
      .select("id, referral_code, owner_mobile, status")
      .eq("referral_code", codeCheck.value)
      .maybeSingle();

    if (codeErr) {
      return NextResponse.json(
        { ok: false, error: "Unable to verify referral code right now. Please try again." },
        { status: 500 }
      );
    }

    if (!codeRow || codeRow.status !== "active") {
      return NextResponse.json(
        { ok: false, error: "This referral link is invalid or inactive." },
        { status: 400 }
      );
    }

    if (codeRow.owner_mobile && codeRow.owner_mobile === mobileCheck.value) {
      return NextResponse.json(
        { ok: false, error: "Self-referral is not permitted. Please use a friend's referral link." },
        { status: 400 }
      );
    }

    // 2. Select an active WhatsApp group using the existing random group-allocation logic
    const groupPick = await selectRandomActiveGroup();
    if (!groupPick.ok) {
      return NextResponse.json(
        { ok: false, error: "Unable to assign a WhatsApp group right now. Please try again." },
        { status: 500 }
      );
    }

    const assignedGroup = groupPick.group;

    // 3. Atomically insert registration (first valid attribution wins permanently)
    const { data: rpcRows, error: rpcErr } = await supabase.rpc("register_referral_lead", {
      p_customer_mobile: mobileCheck.value,
      p_referral_code: codeCheck.value,
      p_assigned_group_id: assignedGroup ? assignedGroup.id : null,
      p_registration_source: registrationSource,
    });

    if (rpcErr || !Array.isArray(rpcRows) || rpcRows.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Could not save your registration right now. Please try again." },
        { status: 500 }
      );
    }

    const result = rpcRows[0] as {
      outcome: string;
      registration_id: string | null;
      referral_code: string | null;
    };

    if (result.outcome === "invalid_mobile") {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }
    if (result.outcome === "invalid_code") {
      return NextResponse.json(
        { ok: false, error: "This referral link is invalid or inactive." },
        { status: 400 }
      );
    }
    if (result.outcome === "self_referral") {
      return NextResponse.json(
        { ok: false, error: "Self-referral is not permitted." },
        { status: 400 }
      );
    }

    // 4. Track click_count for the served group if available (non-fatal)
    if (assignedGroup) {
      await supabase.rpc("increment_group_click", { p_group_id: assignedGroup.id });
    }

    // 5. Look up WhatsApp confirmation status (gracefully degrading if migration 004 isn't run yet) and any existing personal code
    let whatsappJoinStatus: "pending" | "user_confirmed" = "pending";
    let whatsappConfirmedAt: string | null = null;
    if (result.registration_id) {
      const { data: statusRow, error: statusErr } = await supabase
        .from("referral_registrations")
        .select("whatsapp_join_status, whatsapp_confirmed_at")
        .eq("id", result.registration_id)
        .maybeSingle();
      if (!statusErr && statusRow) {
        whatsappJoinStatus =
          statusRow.whatsapp_join_status === "user_confirmed" ? "user_confirmed" : "pending";
        whatsappConfirmedAt = statusRow.whatsapp_confirmed_at || null;
      }
    }

    const { data: personalCodeRow } = await supabase
      .from("referral_codes")
      .select("referral_code")
      .eq("owner_mobile", mobileCheck.value)
      .maybeSingle();

    const isAlreadyRegistered = result.outcome === "already_registered";

    return NextResponse.json(
      {
        ok: true,
        outcome: result.outcome,
        alreadyRegistered: isAlreadyRegistered,
        registrationId: result.registration_id,
        customerMobile: mobileCheck.value,
        referredByCode: result.referral_code || codeCheck.value,
        whatsappJoinStatus,
        whatsappConfirmedAt,
        personalReferralCode: personalCodeRow?.referral_code || null,
        group: assignedGroup,
        message: isAlreadyRegistered
          ? "Your mobile number is already registered with DirectDeal."
          : "Registration saved! Opening WhatsApp group...",
      },
      { status: isAlreadyRegistered ? 200 : 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error while processing registration. Please try again." },
      { status: 500 }
    );
  }
}
