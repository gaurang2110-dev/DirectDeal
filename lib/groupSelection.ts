import { randomInt } from "crypto";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  PublicGroupPayload,
  sanitizeGroupForPublic,
  validateWhatsAppInviteUrl,
} from "@/lib/whatsappValidation";

/**
 * Shared server-side random active WhatsApp group selector.
 * Reuses the exact same rules as /api/join: active-only, valid chat.whatsapp.com URL, uniform random selection.
 */
export async function selectRandomActiveGroup(excludeId?: string | null): Promise<
  | { ok: true; group: PublicGroupPayload | null; totalActive: number }
  | { ok: false; error: string }
> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("whatsapp_groups")
    .select("id, group_name, invite_url, is_active")
    .eq("is_active", true);

  if (error) {
    return { ok: false, error: error.message };
  }

  const validActive = (data || []).filter(
    (row) => row.is_active && validateWhatsAppInviteUrl(row.invite_url).ok
  );

  const candidates =
    excludeId && validActive.some((g) => g.id !== excludeId)
      ? validActive.filter((g) => g.id !== excludeId)
      : validActive;

  if (candidates.length === 0) {
    return { ok: true, group: null, totalActive: 0 };
  }

  const picked = candidates[randomInt(0, candidates.length)];
  return {
    ok: true,
    group: sanitizeGroupForPublic(picked),
    totalActive: validActive.length,
  };
}

