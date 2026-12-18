import { NextResponse } from "next/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { selectRandomActiveGroup } from "@/lib/groupSelection";
import {
  generateRandomReferralCode,
  validateIndianMobile,
  validateReferralCode,
} from "@/lib/referralValidation";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`ref-account:${ip}`, 15, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a minute and try again." },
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
  const mobileCheck = validateIndianMobile(input.mobile);
  if (!mobileCheck.ok) {
    return NextResponse.json({ ok: false, error: mobileCheck.error }, { status: 400 });
  }

  let referredByCode: string | null = null;
  if (typeof input.referredByCode === "string" && input.referredByCode.trim().length > 0) {
    const refCheck = validateReferralCode(input.referredByCode);
    if (!refCheck.ok) {
      return NextResponse.json(
        { ok: false, error: "This referral link is invalid or malformed." },
        { status: 400 }
      );
    }
    referredByCode = refCheck.value;
  }

  const ownerName =
    typeof input.ownerName === "string" && input.ownerName.trim().length > 0
      ? input.ownerName.trim().slice(0, 80)
      : `DirectDeal Member (${mobileCheck.value.slice(-4)})`;

  try {
    const supabase = getSupabaseAdminClient();

    // 1. Verify schema readiness (003_referral_accounts_and_orders.sql must exist)
    const { error: ordersCheckErr } = await supabase
      .from("referral_orders")
      .select("id")
      .limit(1);
    if (
      ordersCheckErr &&
      (ordersCheckErr.code === "PGRST205" || ordersCheckErr.message?.includes("schema cache"))
    ) {
      return NextResponse.json(
        {
          ok: false,
          reason: "schema_missing",
          error:
            "Referral account database migration (003_referral_accounts_and_orders.sql) has not been applied yet.",
        },
        { status: 503 }
      );
    }

    // 2. Validate referrer upfront if ?ref= was passed (before touching referral_codes)
    let referrerRow: {
      id: string;
      referral_code: string;
      owner_mobile: string | null;
      status: string;
    } | null = null;

    if (referredByCode) {
      const { data: refData, error: refErr } = await supabase
        .from("referral_codes")
        .select("id, referral_code, owner_mobile, status")
        .eq("referral_code", referredByCode)
        .maybeSingle();

      if (refErr) {
        return NextResponse.json(
          { ok: false, error: "Could not verify referral link right now." },
          { status: 500 }
        );
      }

      if (!refData || refData.status !== "active") {
        return NextResponse.json(
          {
            ok: false,
            code: "invalid_referrer",
            error: "This referral link is invalid or no longer active.",
          },
          { status: 400 }
        );
      }

      if (refData.owner_mobile && refData.owner_mobile === mobileCheck.value) {
        return NextResponse.json(
          {
            ok: false,
            code: "self_referral",
            error: "Self-referral is not allowed. You cannot use your own referral link.",
          },
          { status: 400 }
        );
      }

      referrerRow = refData;
    }

    // 3. Create or retrieve unique referral account for this mobile number (1 mobile = 1 code)
    let accountRow: {
      id: string;
      referral_code: string;
      owner_name: string;
      owner_mobile: string | null;
    } | null = null;
    let accountStatus: "created" | "existing" = "existing";

    const { data: existingAccount, error: lookupErr } = await supabase
      .from("referral_codes")
      .select("id, referral_code, owner_name, owner_mobile")
      .eq("owner_mobile", mobileCheck.value)
      .maybeSingle();

    if (lookupErr) {
      return NextResponse.json(
        { ok: false, error: "Could not check existing referral account." },
        { status: 500 }
      );
    }

    if (existingAccount) {
      accountRow = existingAccount;
      accountStatus = "existing";
    } else {
      for (let attempt = 0; attempt < 5; attempt++) {
        const candidateCode = generateRandomReferralCode();
        const { data: inserted, error: insertErr } = await supabase
          .from("referral_codes")
          .insert({
            referral_code: candidateCode,
            owner_name: ownerName,
            owner_mobile: mobileCheck.value,
            status: "active",
          })
          .select("id, referral_code, owner_name, owner_mobile")
          .single();

        if (!insertErr && inserted) {
          accountRow = inserted;
          accountStatus = "created";
          break;
        }

        if (insertErr?.code === "23505") {
          // Could be concurrent owner_mobile race or candidateCode collision; check owner_mobile first
          const { data: raced } = await supabase
            .from("referral_codes")
            .select("id, referral_code, owner_name, owner_mobile")
            .eq("owner_mobile", mobileCheck.value)
            .maybeSingle();
          if (raced) {
            accountRow = raced;
            accountStatus = "existing";
            break;
          }
          continue;
        }

        return NextResponse.json(
          { ok: false, error: "Could not set up your referral account right now. Please try again." },
          { status: 500 }
        );
      }
    }

    if (!accountRow) {
      return NextResponse.json(
        { ok: false, error: "Could not generate a unique referral code. Please try again." },
        { status: 500 }
      );
    }

    if (referredByCode && accountRow.referral_code === referredByCode) {
      return NextResponse.json(
        {
          ok: false,
          code: "self_referral",
          error: "Self-referral is not allowed. You cannot use your own referral link.",
        },
        { status: 400 }
      );
    }

    // 4. First-touch referral attribution if visitor arrived via a valid ?ref= link
    let attributionOutcome: "none" | "attributed" | "already_attributed" = "none";
    let finalReferredByCode: string | null = null;

    if (referrerRow) {
      const { data: existingReg } = await supabase
        .from("referral_registrations")
        .select("id, referral_code_id")
        .eq("customer_mobile", mobileCheck.value)
        .maybeSingle();

      if (existingReg) {
        const { data: origCode } = await supabase
          .from("referral_codes")
          .select("referral_code")
          .eq("id", existingReg.referral_code_id)
          .maybeSingle();
        attributionOutcome = "already_attributed";
        finalReferredByCode = origCode?.referral_code || null;
      } else {
        let assignedGroupId: string | null = null;
        const groupPick = await selectRandomActiveGroup();
        if (groupPick.ok && groupPick.group) {
          assignedGroupId = groupPick.group.id;
        }

        const { error: regInsertErr } = await supabase
          .from("referral_registrations")
          .insert({
            customer_mobile: mobileCheck.value,
            referral_code_id: referrerRow.id,
            assigned_group_id: assignedGroupId,
            registration_source: "referral_yes_flow",
          });

        if (!regInsertErr) {
          attributionOutcome = "attributed";
          finalReferredByCode = referrerRow.referral_code;
        } else if (regInsertErr.code === "23505") {
          const { data: racedReg } = await supabase
            .from("referral_registrations")
            .select("id, referral_code_id")
            .eq("customer_mobile", mobileCheck.value)
            .maybeSingle();
          const { data: origCode } = racedReg
            ? await supabase
                .from("referral_codes")
                .select("referral_code")
                .eq("id", racedReg.referral_code_id)
                .maybeSingle()
            : { data: null };
          attributionOutcome = "already_attributed";
          finalReferredByCode = origCode?.referral_code || null;
        } else {
          return NextResponse.json(
            { ok: false, error: "Could not record referral attribution right now." },
            { status: 500 }
          );
        }
      }
    }

    return NextResponse.json(
      {
        ok: true,
        accountStatus,
        attributionOutcome,
        referralCode: accountRow.referral_code,
        ownerName: accountRow.owner_name,
        referredByCode: finalReferredByCode,
      },
      { status: accountStatus === "created" ? 201 : 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error while setting up referral account." },
      { status: 500 }
    );
  }
}

