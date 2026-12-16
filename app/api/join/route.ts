import { NextResponse } from "next/server";
import { randomInt } from "crypto";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import {
  isValidUuid,
  sanitizeGroupForPublic,
  validateWhatsAppInviteUrl,
} from "@/lib/whatsappValidation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const excludeIdRaw = searchParams.get("excludeId");
  const excludeId = excludeIdRaw && isValidUuid(excludeIdRaw) ? excludeIdRaw : null;

  const configStatus = getSupabaseAdminConfigStatus();
  if (!configStatus.configured) {
    return NextResponse.json(
      {
        available: false,
        group: null,
        reason: "database_unconfigured",
        message: "WhatsApp group directory is not connected yet. Please contact DirectDeal support.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("whatsapp_groups")
      .select("id, group_name, invite_url, is_active")
      .eq("is_active", true);

    if (error) {
      return NextResponse.json(
        {
          available: false,
          group: null,
          reason: "database_error",
          message: "Unable to load active WhatsApp groups right now. Please contact DirectDeal.",
        },
        { status: 500, headers: { "Cache-Control": "no-store" } }
      );
    }

    const validActive = (data || []).filter((row) => {
      if (!row.is_active) return false;
      return validateWhatsAppInviteUrl(row.invite_url).ok;
    });

    const candidates =
      excludeId && validActive.some((g) => g.id !== excludeId)
        ? validActive.filter((g) => g.id !== excludeId)
        : validActive;

    if (candidates.length === 0) {
      return NextResponse.json(
        {
          available: false,
          group: null,
          reason: "no_active_groups",
          message:
            "All WhatsApp groups are currently full or paused. Please message DirectDeal for an invite.",
        },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    const picked = candidates[randomInt(0, candidates.length)];

    return NextResponse.json(
      {
        available: true,
        group: sanitizeGroupForPublic(picked),
        totalActive: validActive.length,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      {
        available: false,
        group: null,
        reason: "unexpected_error",
        message: "Unable to reach DirectDeal group directory. Please try again or contact support.",
      },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

