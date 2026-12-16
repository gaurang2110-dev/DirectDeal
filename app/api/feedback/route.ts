import { NextResponse } from "next/server";
import { randomInt } from "crypto";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import {
  isValidUuid,
  sanitizeGroupForPublic,
  validateWhatsAppInviteUrl,
} from "@/lib/whatsappValidation";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`group-feedback:${ip}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many feedback submissions. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const configStatus = getSupabaseAdminConfigStatus();
  if (!configStatus.configured) {
    return NextResponse.json(
      { ok: false, error: "Database service is not configured." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const payload = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};
  const groupId = payload.groupId;
  const feedbackType = payload.feedbackType;

  if (!isValidUuid(groupId)) {
    return NextResponse.json({ ok: false, error: "Valid groupId is required." }, { status: 400 });
  }

  if (feedbackType !== "joined" && feedbackType !== "group_full") {
    return NextResponse.json(
      { ok: false, error: "feedbackType must be 'joined' or 'group_full'." },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseAdminClient();

    // Verify group exists before recording feedback
    const { data: existingGroup, error: lookupError } = await supabase
      .from("whatsapp_groups")
      .select("id")
      .eq("id", groupId)
      .maybeSingle();

    if (lookupError || !existingGroup) {
      return NextResponse.json({ ok: false, error: "Served group not found." }, { status: 404 });
    }

    // Record feedback atomically via RPC (does NOT auto-deactivate on one report)
    const { error: rpcError } = await supabase.rpc("record_group_feedback", {
      p_group_id: groupId,
      p_feedback_type: feedbackType,
    });

    if (rpcError) {
      return NextResponse.json(
        { ok: false, error: "Unable to save feedback right now." },
        { status: 500 }
      );
    }

    if (feedbackType === "joined") {
      return NextResponse.json({
        ok: true,
        feedbackType,
        alternateGroup: null,
      });
    }

    // Group is full -> immediately offer another active group (never inactive, exclude current full group)
    const { data: activeGroups, error: altError } = await supabase
      .from("whatsapp_groups")
      .select("id, group_name, invite_url, is_active")
      .eq("is_active", true)
      .neq("id", groupId);

    if (altError) {
      return NextResponse.json({
        ok: true,
        feedbackType,
        alternateGroup: null,
      });
    }

    const candidates = (activeGroups || []).filter(
      (g) => g.is_active && validateWhatsAppInviteUrl(g.invite_url).ok
    );

    const alternateGroup =
      candidates.length > 0
        ? sanitizeGroupForPublic(candidates[randomInt(0, candidates.length)])
        : null;

    return NextResponse.json({
      ok: true,
      feedbackType,
      alternateGroup,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error saving feedback." },
      { status: 500 }
    );
  }
}

