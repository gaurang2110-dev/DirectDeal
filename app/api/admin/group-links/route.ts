import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/supabase/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import {
  validateGroupName,
  validateWhatsAppInviteUrl,
} from "@/lib/whatsappValidation";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdminUser();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const configStatus = getSupabaseAdminConfigStatus();
  if (!configStatus.configured) {
    return NextResponse.json(
      {
        error: `Missing server environment variable(s): ${configStatus.missing.join(", ")}`,
        missingEnv: configStatus.missing,
      },
      { status: 503 }
    );
  }

  try {
    const supabase = getSupabaseAdminClient();

    const [{ data: groups, error: groupsError }, { data: feedbackRows, error: fbError }] =
      await Promise.all([
        supabase
          .from("whatsapp_groups")
          .select(
            "id, group_name, invite_url, is_active, click_count, full_reports_count, created_at, updated_at"
          )
          .order("is_active", { ascending: false })
          .order("full_reports_count", { ascending: false })
          .order("created_at", { ascending: true }),
        supabase
          .from("group_feedback")
          .select("id, group_id, feedback_type, created_at")
          .order("created_at", { ascending: false })
          .limit(200),
      ]);

    if (groupsError) {
      return NextResponse.json({ error: groupsError.message }, { status: 500 });
    }

    const joinedCountMap = new Map<string, number>();
    const groupNameMap = new Map<string, string>();

    for (const g of groups || []) {
      groupNameMap.set(g.id, g.group_name);
    }

    if (!fbError && feedbackRows) {
      for (const row of feedbackRows) {
        if (row.feedback_type === "joined") {
          joinedCountMap.set(row.group_id, (joinedCountMap.get(row.group_id) || 0) + 1);
        }
      }
    }

    const enrichedGroups = (groups || []).map((g) => ({
      ...g,
      joined_feedback_count: joinedCountMap.get(g.id) || 0,
      needs_attention: g.full_reports_count > 0,
    }));

    const recentFeedback = (feedbackRows || []).slice(0, 20).map((row) => ({
      ...row,
      group_name: groupNameMap.get(row.group_id) || "Removed Group",
    }));

    return NextResponse.json(
      {
        adminEmail: auth.email,
        groups: enrichedGroups,
        recentFeedback,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to query WhatsApp groups from database." },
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
  const nameCheck = validateGroupName(input.group_name);
  if (!nameCheck.ok) {
    return NextResponse.json({ error: nameCheck.error }, { status: 400 });
  }

  const urlCheck = validateWhatsAppInviteUrl(input.invite_url);
  if (!urlCheck.ok) {
    return NextResponse.json({ error: urlCheck.error }, { status: 400 });
  }

  const isActive = typeof input.is_active === "boolean" ? input.is_active : true;

  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("whatsapp_groups")
      .insert({
        group_name: nameCheck.value,
        invite_url: urlCheck.value,
        is_active: isActive,
      })
      .select(
        "id, group_name, invite_url, is_active, click_count, full_reports_count, created_at, updated_at"
      )
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "This WhatsApp invitation link already exists in another group." },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      {
        group: {
          ...data,
          joined_feedback_count: 0,
          needs_attention: false,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Failed to create WhatsApp group." }, { status: 500 });
  }
}

