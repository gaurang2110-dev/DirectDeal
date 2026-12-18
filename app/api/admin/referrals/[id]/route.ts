import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/supabase/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import { isValidUuid } from "@/lib/whatsappValidation";
import {
  validateIndianMobile,
  validateOwnerName,
  validateReferralCode,
} from "@/lib/referralValidation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return NextResponse.json({ error: "Invalid referral code ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const input = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};
  const updates: Record<string, unknown> = {};

  if (input.owner_name !== undefined) {
    const ownerCheck = validateOwnerName(input.owner_name);
    if (!ownerCheck.ok) {
      return NextResponse.json({ error: ownerCheck.error }, { status: 400 });
    }
    updates.owner_name = ownerCheck.value;
  }

  if (input.owner_mobile !== undefined) {
    if (input.owner_mobile === null || (typeof input.owner_mobile === "string" && input.owner_mobile.trim() === "")) {
      updates.owner_mobile = null;
    } else {
      const mobCheck = validateIndianMobile(input.owner_mobile);
      if (!mobCheck.ok) {
        return NextResponse.json({ error: `Owner mobile: ${mobCheck.error}` }, { status: 400 });
      }
      updates.owner_mobile = mobCheck.value;
    }
  }

  if (input.referral_code !== undefined) {
    const codeCheck = validateReferralCode(input.referral_code);
    if (!codeCheck.ok) {
      return NextResponse.json({ error: codeCheck.error }, { status: 400 });
    }
    updates.referral_code = codeCheck.value;
  }

  if (input.status !== undefined) {
    if (input.status !== "active" && input.status !== "inactive") {
      return NextResponse.json({ error: "Status must be 'active' or 'inactive'." }, { status: 400 });
    }
    updates.status = input.status;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "No valid update fields provided." }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("referral_codes")
      .update(updates)
      .eq("id", id)
      .select("id, referral_code, owner_name, owner_mobile, status, created_at, updated_at")
      .maybeSingle();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "Another record already uses this referral code." },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ error: "Referral code not found." }, { status: 404 });
    }

    return NextResponse.json({ code: data });
  } catch {
    return NextResponse.json({ error: "Failed to update referral code." }, { status: 500 });
  }
}

