import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/supabase/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import {
  isValidUuid,
  validateGroupName,
  validateWhatsAppInviteUrl,
} from "@/lib/whatsappValidation";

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
    return NextResponse.json({ error: "Invalid group ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const input = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};
  const updates: Record<string, unknown> = {};

  if (input.group_name !== undefined) {
    const nameCheck = validateGroupName(input.group_name);
    if (!nameCheck.ok) {
      return NextResponse.json({ error: nameCheck.error }, { status: 400 });
    }
    updates.group_name = nameCheck.value;
  }

  if (input.invite_url !== undefined) {
    const urlCheck = validateWhatsAppInviteUrl(input.invite_url);
    if (!urlCheck.ok) {
      return NextResponse.json({ error: urlCheck.error }, { status: 400 });
    }
    updates.invite_url = urlCheck.value;
  }

  if (input.is_active !== undefined) {
    if (typeof input.is_active !== "boolean") {
      return NextResponse.json({ error: "is_active must be a boolean." }, { status: 400 });
    }
    updates.is_active = input.is_active;
  }

  if (input.reset_full_reports === true) {
    updates.full_reports_count = 0;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "No valid update fields provided." }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("whatsapp_groups")
      .update(updates)
      .eq("id", id)
      .select(
        "id, group_name, invite_url, is_active, click_count, full_reports_count, created_at, updated_at"
      )
      .maybeSingle();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "This WhatsApp invitation link is already assigned to another group." },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ error: "Group not found." }, { status: 404 });
    }

    return NextResponse.json({
      group: {
        ...data,
        needs_attention: data.full_reports_count > 0,
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to update group." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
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
    return NextResponse.json({ error: "Invalid group ID." }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("whatsapp_groups")
      .delete()
      .eq("id", id)
      .select("id")
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ error: "Group not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, deletedId: data.id });
  } catch {
    return NextResponse.json({ error: "Failed to delete group." }, { status: 500 });
  }
}

