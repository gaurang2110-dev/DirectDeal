import { NextResponse } from "next/server";
import { getSupabaseAdminClient, getSupabaseAdminConfigStatus } from "@/lib/supabase/admin";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { isValidUuid } from "@/lib/whatsappValidation";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`join-click:${ip}`, 25, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a moment." },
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

  const groupId = typeof body === "object" && body !== null ? (body as { groupId?: unknown }).groupId : null;
  if (!isValidUuid(groupId)) {
    return NextResponse.json({ ok: false, error: "Valid groupId is required." }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase.rpc("increment_group_click", {
      p_group_id: groupId,
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: "Failed to record click." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, clickCount: data ?? null });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to record click." }, { status: 500 });
  }
}

