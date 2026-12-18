import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/supabase/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import { sanitizeCsvCell } from "@/lib/referralValidation";

export const dynamic = "force-dynamic";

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
    const [{ data: regRows, error: regErr }, { data: codeRows }, { data: groupRows }] =
      await Promise.all([
        supabase
          .from("referral_registrations")
          .select("id, customer_mobile, referral_code_id, assigned_group_id, registration_source, created_at")
          .order("created_at", { ascending: false }),
        supabase.from("referral_codes").select("id, referral_code, owner_name"),
        supabase.from("whatsapp_groups").select("id, group_name"),
      ]);

    if (regErr) {
      return NextResponse.json({ error: regErr.message }, { status: 500 });
    }

    const codeMap = new Map<string, { referral_code: string; owner_name: string }>();
    const groupMap = new Map<string, string>();
    for (const c of codeRows || []) codeMap.set(c.id, { referral_code: c.referral_code, owner_name: c.owner_name });
    for (const g of groupRows || []) groupMap.set(g.id, g.group_name);

    const filtered = (regRows || []).filter((r) => {
      if (search && !r.customer_mobile.toLowerCase().includes(search)) return false;
      if (codeId && codeId !== "all" && r.referral_code_id !== codeId) return false;
      const isoDay = r.created_at.slice(0, 10);
      if (dateFrom && isoDay < dateFrom) return false;
      if (dateTo && isoDay > dateTo) return false;
      return true;
    });

    const header = [
      "Customer Mobile",
      "Referral Code",
      "Referred By",
      "Registration Date",
      "WhatsApp Group",
      "Registration Source",
      "Status",
    ].map(sanitizeCsvCell).join(",");

    const lines = filtered.map((r) => {
      const codeInfo = codeMap.get(r.referral_code_id);
      const groupName = r.assigned_group_id
        ? groupMap.get(r.assigned_group_id) || "Removed Group"
        : "Not Assigned";
      return [
        r.customer_mobile,
        codeInfo?.referral_code || "Unknown",
        codeInfo?.owner_name || "Unknown",
        r.created_at,
        groupName,
        r.registration_source,
        "Registered",
      ]
        .map(sanitizeCsvCell)
        .join(",");
    });

    // Prefix UTF-8 BOM for seamless Excel & Google Sheets opening
    const csv = `\uFEFF${header}\n${lines.join("\n")}`;
    const today = new Date().toISOString().slice(0, 10);

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="directdeal-referrals-${today}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to export CSV." }, { status: 500 });
  }
}

