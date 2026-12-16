const WHATSAPP_INVITE_REGEX = /^https:\/\/chat\.whatsapp\.com\/([A-Za-z0-9_-]{10,64})\/?$/;
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export interface PublicGroupPayload {
  id: string;
  group_name: string;
  invite_url: string;
}

export interface AdminGroupRecord {
  id: string;
  group_name: string;
  invite_url: string;
  is_active: boolean;
  click_count: number;
  full_reports_count: number;
  joined_feedback_count: number;
  needs_attention: boolean;
  created_at: string;
  updated_at: string;
}

export function isValidUuid(value: unknown): value is string {
  return typeof value === "string" && UUID_REGEX.test(value.trim());
}

export function validateGroupName(raw: unknown): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof raw !== "string") {
    return { ok: false, error: "Group name must be a string." };
  }
  const trimmed = raw.trim().replace(/\s+/g, " ");
  if (trimmed.length < 1 || trimmed.length > 80) {
    return { ok: false, error: "Group name must be between 1 and 80 characters." };
  }
  return { ok: true, value: trimmed };
}

/**
 * Validates and normalizes official WhatsApp group invitation URLs server-side.
 * Accepts https://chat.whatsapp.com/<inviteCode> or https://chat.whatsapp.com/invite/<inviteCode>.
 */
export function validateWhatsAppInviteUrl(
  raw: unknown
): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof raw !== "string") {
    return { ok: false, error: "WhatsApp invitation URL is required." };
  }

  const trimmed = raw.trim();
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, error: "Please enter a valid URL starting with https://chat.whatsapp.com/." };
  }

  if (parsed.protocol !== "https:") {
    return { ok: false, error: "WhatsApp invitation URL must use HTTPS." };
  }

  if (parsed.hostname.toLowerCase() !== "chat.whatsapp.com") {
    return { ok: false, error: "Only official chat.whatsapp.com group invitation links are allowed." };
  }

  // Strip optional /invite prefix if user copied a full share path and strip query tracking params
  let cleanPath = parsed.pathname.replace(/\/+$/, "");
  if (cleanPath.startsWith("/invite/")) {
    cleanPath = cleanPath.slice("/invite".length);
  }

  const normalized = `https://chat.whatsapp.com${cleanPath}`;
  if (!WHATSAPP_INVITE_REGEX.test(normalized)) {
    return {
      ok: false,
      error: "Invalid WhatsApp group invite code. Expected https://chat.whatsapp.com/<invite-code>.",
    };
  }

  return { ok: true, value: normalized };
}

export function sanitizeGroupForPublic(row: {
  id: string;
  group_name: string;
  invite_url: string;
}): PublicGroupPayload {
  return {
    id: row.id,
    group_name: row.group_name,
    invite_url: row.invite_url,
  };
}

