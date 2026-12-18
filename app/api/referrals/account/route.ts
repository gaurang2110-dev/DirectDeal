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
      : null;

  try {
    const supabase = getSupabaseAdminClient();

    // Optional group assignment when referred (does not block referral account creation if no active groups)
    let assignedGroupId: string | null = null;
    if (referredByCode) {
      const groupPick = await selectRandomActiveGroup();
      if (groupPick.ok && groupPick.group) {
        assignedGroupId = groupPick.group.id;
      }
    }

    // Retry cleanly if a randomly generated referral_code collides on unique constraint (23505)
    let rpcResult:
      | {
          account_status: string;
          attribution_outcome: string;
          referral_code_id: string;
          referral_code: string;
          owner_name: string;
          owner_mobile: string;
          referred_by_code: string | null;
        }
      | null = null;
    let lastError: { code?: string; message?: string } | null = null;

    for (let attempt = 0; attempt < 5; attempt++) {
      const candidateCode = generateRandomReferralCode();
      const { data, error } = await supabase.rpc("upsert_referral_account", {
        p_mobile: mobileCheck.value,
        p_referral_code: candidateCode,
        p_owner_name: ownerName,
        p_referred_by_code: referredByCode,
        p_assigned_group_id: assignedGroupId,
      });

      if (!error && Array.isArray(data) && data.length > 0) {
        rpcResult = data[0];
        lastError = null;
        break;
      }

      lastError = error || { message: "Unexpected empty RPC result" };
      // Only retry on referral_code unique collision (23505)
      if (error?.code !== "23505") {
        break;
      }
    }

    if (!rpcResult) {
      if (
        lastError?.code === "PGRST202" ||
        lastError?.code === "PGRST205" ||
        lastError?.message?.includes("upsert_referral_account")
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
      return NextResponse.json(
        { ok: false, error: "Could not set up your referral account right now. Please try again." },
        { status: 500 }
      );
    }

    if (rpcResult.account_status === "self_referral") {
      return NextResponse.json(
        {
          ok: false,
          code: "self_referral",
          error: "Self-referral is not allowed. You cannot use your own referral link.",
        },
        { status: 400 }
      );
    }

    if (rpcResult.attribution_outcome === "invalid_referrer") {
      return NextResponse.json(
        {
          ok: false,
          code: "invalid_referrer",
          error: "This referral link is invalid or no longer active.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        accountStatus: rpcResult.account_status, // 'created' | 'existing'
        attributionOutcome: rpcResult.attribution_outcome, // 'none' | 'attributed' | 'already_attributed'
        referralCode: rpcResult.referral_code,
        ownerName: rpcResult.owner_name,
        referredByCode: rpcResult.referred_by_code,
      },
      { status: rpcResult.account_status === "created" ? 201 : 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error while setting up referral account." },
      { status: 500 }
    );
  }
}

