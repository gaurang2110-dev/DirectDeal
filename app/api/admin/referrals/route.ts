import { NextResponse } from "next/server";
import { randomInt } from "crypto";
import { requireAdminUser } from "@/lib/supabase/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import {
  validateIndianMobile,
  validateOwnerName,
  validateReferralCode,
  AdminReferralCodeRecord,
  AdminReferralRegistrationRecord,
  AdminReferralOrderRecord,
  ReferralDailySummaryRow,
} from "@/lib/referralValidation";

export const dynamic = "force-dynamic";

function generateCandidateCode(): string {
  const num = randomInt(1000, 9999);
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const suffix = letters[randomInt(0, letters.length)] + letters[randomInt(0, letters.length)];
  return `DD${num}${suffix}`;
}

export async function GET(request: Request) {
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

  try {
    const { searchParams } = new URL(request.url);
    const search = (searchParams.get("search") || "").trim().toLowerCase();
    const codeId = (searchParams.get("codeId") || "").trim();
    const dateFrom = (searchParams.get("dateFrom") || "").trim();
    const dateTo = (searchParams.get("dateTo") || "").trim();

    const supabase = getSupabaseAdminClient();

    const [
      { data: codeRows, error: codesError },
      { data: regRows, error: regsError },
      { data: groupRows },
      { data: orderRowsRaw, error: ordersError },
    ] = await Promise.all([
      supabase
        .from("referral_codes")
        .select("id, referral_code, owner_name, owner_mobile, status, created_at, updated_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("referral_registrations")
        .select(
          "id, customer_mobile, referral_code_id, assigned_group_id, registration_source, whatsapp_join_status, whatsapp_confirmed_at, created_at"
        )
        .order("created_at", { ascending: false }),
      supabase.from("whatsapp_groups").select("id, group_name"),
      supabase
        .from("referral_orders")
        .select(
          "id, external_order_ref, customer_mobile, registration_id, referrer_code_id, order_amount, is_eligible, eligibility_status, commission_rate, commission_amount, notes, order_date, created_at"
        )
        .order("order_date", { ascending: false })
        .order("created_at", { ascending: false }),
    ]);

    if (codesError) {
      if (codesError.code === "PGRST205") {
        return NextResponse.json(
          {
            error:
              "Referral database tables are not created yet. Run supabase/migrations/002_referral_system.sql in Supabase SQL Editor.",
            schemaMissing: true,
          },
          { status: 503 }
        );
      }
      return NextResponse.json({ error: codesError.message }, { status: 500 });
    }

    let resolvedRegRows: Array<{
      id: string;
      customer_mobile: string;
      referral_code_id: string;
      assigned_group_id: string | null;
      registration_source: string;
      whatsapp_join_status?: string;
      whatsapp_confirmed_at?: string | null;
      created_at: string;
    }> = (regRows as typeof resolvedRegRows | null) || [];

    if (regsError) {
      if (
        regsError.code === "42703" ||
        regsError.code === "PGRST204" ||
        regsError.message?.includes("whatsapp_join_status")
      ) {
        const fallbackRegs = await supabase
          .from("referral_registrations")
          .select("id, customer_mobile, referral_code_id, assigned_group_id, registration_source, created_at")
          .order("created_at", { ascending: false });
        if (fallbackRegs.error) {
          return NextResponse.json({ error: fallbackRegs.error.message }, { status: 500 });
        }
        resolvedRegRows = fallbackRegs.data || [];
      } else {
        return NextResponse.json({ error: regsError.message }, { status: 500 });
      }
    }

    const ordersSchemaReady = !(
      ordersError &&
      (ordersError.code === "PGRST205" || ordersError.message?.includes("schema cache"))
    );
    if (ordersError && ordersSchemaReady) {
      return NextResponse.json({ error: ordersError.message }, { status: 500 });
    }

    const orderRows = ordersSchemaReady ? orderRowsRaw || [] : [];

    const codeMap = new Map<string, { referral_code: string; owner_name: string }>();
    const regCountByCode = new Map<string, number>();
    const eligibleOrdersByCode = new Map<string, number>();
    const commissionByCode = new Map<string, number>();
    const eligibleOrdersByReg = new Map<string, number>();
    const commissionByReg = new Map<string, number>();
    const groupMap = new Map<string, string>();

    for (const c of codeRows || []) {
      codeMap.set(c.id, { referral_code: c.referral_code, owner_name: c.owner_name });
    }
    for (const g of groupRows || []) {
      groupMap.set(g.id, g.group_name);
    }

    const uniqueMobilesSet = new Set<string>();
    for (const r of resolvedRegRows) {
      uniqueMobilesSet.add(r.customer_mobile);
      regCountByCode.set(r.referral_code_id, (regCountByCode.get(r.referral_code_id) || 0) + 1);
    }

    let totalEligibleOrders = 0;
    let totalCommissionEarned = 0;

    for (const o of orderRows) {
      if (o.is_eligible && o.eligibility_status === "eligible") {
        const comm = Number(o.commission_amount) || 0;
        totalEligibleOrders += 1;
        totalCommissionEarned = Number((totalCommissionEarned + comm).toFixed(2));
        if (o.referrer_code_id) {
          eligibleOrdersByCode.set(
            o.referrer_code_id,
            (eligibleOrdersByCode.get(o.referrer_code_id) || 0) + 1
          );
          commissionByCode.set(
            o.referrer_code_id,
            Number(((commissionByCode.get(o.referrer_code_id) || 0) + comm).toFixed(2))
          );
        }
        if (o.registration_id) {
          eligibleOrdersByReg.set(
            o.registration_id,
            (eligibleOrdersByReg.get(o.registration_id) || 0) + 1
          );
          commissionByReg.set(
            o.registration_id,
            Number(((commissionByReg.get(o.registration_id) || 0) + comm).toFixed(2))
          );
        }
      }
    }

    const codes: AdminReferralCodeRecord[] = (codeRows || []).map((c) => ({
      id: c.id,
      referral_code: c.referral_code,
      owner_name: c.owner_name,
      owner_mobile: c.owner_mobile,
      status: c.status,
      registrations_count: regCountByCode.get(c.id) || 0,
      eligible_orders_count: eligibleOrdersByCode.get(c.id) || 0,
      commission_earned: commissionByCode.get(c.id) || 0,
      created_at: c.created_at,
      updated_at: c.updated_at,
    }));

    const allRegistrations: AdminReferralRegistrationRecord[] = resolvedRegRows.map((r) => {
      const codeInfo = codeMap.get(r.referral_code_id);
      return {
        id: r.id,
        customer_mobile: r.customer_mobile,
        referral_code_id: r.referral_code_id,
        referral_code: codeInfo?.referral_code || "Unknown",
        referred_by: codeInfo?.owner_name || "Unknown",
        assigned_group_id: r.assigned_group_id,
        whatsapp_group: r.assigned_group_id
          ? groupMap.get(r.assigned_group_id) || "Removed Group"
          : "Not Assigned",
        registration_source: r.registration_source,
        eligible_orders_count: eligibleOrdersByReg.get(r.id) || 0,
        commission_earned: commissionByReg.get(r.id) || 0,
        status: "Registered",
        whatsapp_join_status:
          (r as { whatsapp_join_status?: string }).whatsapp_join_status === "user_confirmed"
            ? "user_confirmed"
            : "pending",
        whatsapp_confirmed_at:
          (r as { whatsapp_confirmed_at?: string | null }).whatsapp_confirmed_at || null,
        created_at: r.created_at,
      };
    });

    const orders: AdminReferralOrderRecord[] = orderRows.map((o) => {
      const codeInfo = o.referrer_code_id ? codeMap.get(o.referrer_code_id) : undefined;
      return {
        id: o.id,
        external_order_ref: o.external_order_ref,
        customer_mobile: o.customer_mobile,
        registration_id: o.registration_id,
        referrer_code_id: o.referrer_code_id,
        referrer_code: codeInfo?.referral_code || null,
        referred_by: codeInfo?.owner_name || null,
        order_amount: Number(o.order_amount) || 0,
        is_eligible: Boolean(o.is_eligible),
        eligibility_status: o.eligibility_status,
        commission_rate: Number(o.commission_rate) || 0,
        commission_amount: Number(o.commission_amount) || 0,
        notes: o.notes,
        order_date: o.order_date,
        created_at: o.created_at,
      };
    });

    const dailyMap = new Map<string, ReferralDailySummaryRow>();
    const ensureDay = (day: string): ReferralDailySummaryRow => {
      let row = dailyMap.get(day);
      if (!row) {
        row = {
          date: day,
          new_referral_registrations: 0,
          new_referred_users: 0,
          eligible_orders: 0,
          commission_generated: 0,
        };
        dailyMap.set(day, row);
      }
      return row;
    };

    for (const c of codeRows || []) {
      if (c.owner_mobile) {
        const day = c.created_at.slice(0, 10);
        ensureDay(day).new_referral_registrations += 1;
      }
    }
    for (const r of resolvedRegRows) {
      const day = r.created_at.slice(0, 10);
      ensureDay(day).new_referred_users += 1;
    }
    for (const o of orderRows) {
      if (o.is_eligible && o.eligibility_status === "eligible") {
        const day = (o.order_date || o.created_at).slice(0, 10);
        const entry = ensureDay(day);
        entry.eligible_orders += 1;
        entry.commission_generated = Number(
          (entry.commission_generated + (Number(o.commission_amount) || 0)).toFixed(2)
        );
      }
    }

    const dailySummary: ReferralDailySummaryRow[] = Array.from(dailyMap.values()).sort((a, b) =>
      b.date.localeCompare(a.date)
    );

    const filteredRegistrations = allRegistrations.filter((item) => {
      if (search && !item.customer_mobile.toLowerCase().includes(search)) {
        return false;
      }
      if (codeId && codeId !== "all" && item.referral_code_id !== codeId) {
        return false;
      }
      const isoDay = item.created_at.slice(0, 10);
      if (dateFrom && isoDay < dateFrom) return false;
      if (dateTo && isoDay > dateTo) return false;
      return true;
    });

    const activeCodes = codes.filter((c) => c.status === "active").length;
    const totalRegisteredReferralUsers = codes.filter((c) => Boolean(c.owner_mobile)).length;

    return NextResponse.json(
      {
        summary: {
          totalCodes: codes.length,
          activeCodes,
          inactiveCodes: codes.length - activeCodes,
          totalRegisteredReferralUsers,
          totalRegistrations: allRegistrations.length,
          totalReferredUsers: allRegistrations.length,
          uniqueMobiles: uniqueMobilesSet.size,
          totalEligibleOrders,
          totalCommissionEarned,
          ordersSchemaReady,
        },
        codes,
        registrations: filteredRegistrations,
        orders,
        dailySummary,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to load referral data." },
      { status: 500 }
    );
  }
}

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

  const ownerCheck = validateOwnerName(input.owner_name);
  if (!ownerCheck.ok) {
    return NextResponse.json({ error: ownerCheck.error }, { status: 400 });
  }

  let ownerMobile: string | null = null;
  if (typeof input.owner_mobile === "string" && input.owner_mobile.trim().length > 0) {
    const mobCheck = validateIndianMobile(input.owner_mobile);
    if (!mobCheck.ok) {
      return NextResponse.json({ error: `Owner mobile: ${mobCheck.error}` }, { status: 400 });
    }
    ownerMobile = mobCheck.value;
  }

  const hasCustomCode =
    typeof input.referral_code === "string" && input.referral_code.trim().length > 0;
  let finalCode = "";
  if (hasCustomCode) {
    const codeCheck = validateReferralCode(input.referral_code);
    if (!codeCheck.ok) {
      return NextResponse.json({ error: codeCheck.error }, { status: 400 });
    }
    finalCode = codeCheck.value;
  } else {
    finalCode = generateCandidateCode();
  }

  const status = input.status === "inactive" ? "inactive" : "active";

  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("referral_codes")
      .insert({
        referral_code: finalCode,
        owner_name: ownerCheck.value,
        owner_mobile: ownerMobile,
        status,
      })
      .select("id, referral_code, owner_name, owner_mobile, status, created_at, updated_at")
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: `Referral code "${finalCode}" already exists. Try another code.` },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      {
        code: {
          ...data,
          registrations_count: 0,
          eligible_orders_count: 0,
          commission_earned: 0,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Failed to create referral code." }, { status: 500 });
  }
}

