import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/supabase/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import { OrderEligibilityStatus, validateIndianMobile } from "@/lib/referralValidation";

const VALID_ELIGIBILITY: OrderEligibilityStatus[] = [
  "pending",
  "eligible",
  "ineligible",
  "cancelled",
];

export async function POST(request: Request) {
  const auth = await requireAdminUser();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const configStatus = getSupabaseAdminConfigStatus();
  if (!configStatus.configured) {
    return NextResponse.json(
      { error: `Missing server environment variable(s): ${configStatus.missing.join(", ")}` },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const input = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};

  const orderRef =
    typeof input.external_order_ref === "string" ? input.external_order_ref.trim() : "";
  if (orderRef.length < 2 || orderRef.length > 100) {
    return NextResponse.json(
      { error: "Order reference ID must be between 2 and 100 characters." },
      { status: 400 }
    );
  }

  const mobileCheck = validateIndianMobile(input.customer_mobile);
  if (!mobileCheck.ok) {
    return NextResponse.json({ error: mobileCheck.error }, { status: 400 });
  }

  const orderAmount = Number(input.order_amount);
  if (!Number.isFinite(orderAmount) || orderAmount < 0) {
    return NextResponse.json(
      { error: "Order amount must be a valid non-negative number." },
      { status: 400 }
    );
  }

  const eligibilityStatus = VALID_ELIGIBILITY.includes(
    input.eligibility_status as OrderEligibilityStatus
  )
    ? (input.eligibility_status as OrderEligibilityStatus)
    : "pending";
  const isEligible = Boolean(input.is_eligible) && eligibilityStatus === "eligible";

  const commissionRate =
    input.commission_rate !== undefined && input.commission_rate !== ""
      ? Number(input.commission_rate)
      : 0;
  if (!Number.isFinite(commissionRate) || commissionRate < 0 || commissionRate > 100) {
    return NextResponse.json(
      { error: "Commission rate must be between 0 and 100." },
      { status: 400 }
    );
  }

  const commissionOverride =
    input.commission_override !== undefined &&
    input.commission_override !== null &&
    input.commission_override !== ""
      ? Number(input.commission_override)
      : null;
  if (
    commissionOverride !== null &&
    (!Number.isFinite(commissionOverride) || commissionOverride < 0)
  ) {
    return NextResponse.json(
      { error: "Fixed commission amount must be a non-negative number." },
      { status: 400 }
    );
  }

  const notes = typeof input.notes === "string" ? input.notes.trim().slice(0, 300) : null;

  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase.rpc("record_referral_order", {
      p_external_order_ref: orderRef,
      p_customer_mobile: mobileCheck.value,
      p_order_amount: orderAmount,
      p_is_eligible: isEligible,
      p_eligibility_status: eligibilityStatus,
      p_commission_rate: commissionRate,
      p_commission_override: commissionOverride,
      p_notes: notes,
    });

    if (error) {
      if (error.code === "PGRST202" || error.code === "PGRST205") {
        return NextResponse.json(
          {
            error:
              "Referral orders schema not found. Run supabase/migrations/003_referral_accounts_and_orders.sql first.",
          },
          { status: 503 }
        );
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ order: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to record order." }, { status: 500 });
  }
}

