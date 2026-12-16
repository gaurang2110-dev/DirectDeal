import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error("Supabase URL or anon key is missing from environment variables.");
  }

  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components cannot mutate cookies directly; middleware handles refresh.
        }
      },
    },
  });
}

export function isAllowedAdminEmail(email: string | undefined | null): boolean {
  if (!email) return false;
  const configured = process.env.ADMIN_EMAILS;
  if (!configured || configured.trim().length === 0) {
    // Fail closed if ADMIN_EMAILS is unset
    return false;
  }
  const allowlist = configured
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return allowlist.includes(email.trim().toLowerCase());
}

export async function requireAdminUser(): Promise<
  | { ok: true; email: string; userId: string }
  | { ok: false; status: 401 | 403 | 500; error: string }
> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return {
      ok: false,
      status: 500,
      error: "Supabase authentication environment variables are not configured.",
    };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return { ok: false, status: 401, error: "Authentication required." };
    }

    if (!isAllowedAdminEmail(user.email)) {
      return { ok: false, status: 403, error: "You are not authorized to access admin tools." };
    }

    return { ok: true, email: user.email!, userId: user.id };
  } catch {
    return { ok: false, status: 500, error: "Failed to verify authentication session." };
  }
}

