interface RateEntry {
  timestamps: number[];
}

const buckets = new Map<string, RateEntry>();

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

/**
 * In-process sliding-window rate limiter for public endpoints.
 * Bounds repeated bursts per IP cleanly on single instances; for multi-instance serverless
 * strict enforcement, combine with external store / edge rules.
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: true } | { allowed: false; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - windowMs;
  const entry = buckets.get(key) || { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => t > windowStart);

  if (entry.timestamps.length >= limit) {
    const oldest = entry.timestamps[0] || now;
    const retryAfterMs = Math.max(1000, oldest + windowMs - now);
    buckets.set(key, entry);
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  entry.timestamps.push(now);
  buckets.set(key, entry);

  // Opportunistic cleanup so memory stays bounded
  if (buckets.size > 2000) {
    for (const [k, v] of buckets.entries()) {
      if (v.timestamps.length === 0 || v.timestamps[v.timestamps.length - 1] <= windowStart) {
        buckets.delete(k);
      }
    }
  }

  return { allowed: true };
}

