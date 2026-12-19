import crypto from "node:crypto";

export const LOGIN_RATE_LIMIT_MAX_ATTEMPTS = 5;
export const LOGIN_RATE_LIMIT_WINDOW_SECONDS = 15 * 60; // 15 minutes

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
  backend: "upstash" | "memory-dev";
};

type MemoryBucket = {
  count: number;
  resetAtMs: number;
};

// Local single-instance / unit-test fallback ONLY.
// NOT suitable as production protection on multi-instance Vercel serverless —
// configure UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (or WAF rules).
const memoryBuckets = new Map<string, MemoryBucket>();

export function buildLoginRateLimitKey(ip: string, email: string): string {
  const safeIp = (ip || "unknown").trim().toLowerCase() || "unknown";
  const normalizedEmail = (email || "").trim().toLowerCase();
  const digest = crypto
    .createHash("sha256")
    .update(`${safeIp}|${normalizedEmail}`)
    .digest("hex");
  return `acom:login_rl:${digest}`;
}

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

export function resetMemoryRateLimitBuckets(): void {
  memoryBuckets.clear();
}

function checkMemoryRateLimit(
  key: string,
  maxAttempts: number,
  windowSeconds: number,
  nowMs: number,
): RateLimitResult {
  const windowMs = windowSeconds * 1000;
  const existing = memoryBuckets.get(key);

  if (!existing || nowMs >= existing.resetAtMs) {
    memoryBuckets.set(key, { count: 1, resetAtMs: nowMs + windowMs });
    return {
      allowed: true,
      remaining: Math.max(0, maxAttempts - 1),
      retryAfterSeconds: 0,
      backend: "memory-dev",
    };
  }

  existing.count += 1;
  const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAtMs - nowMs) / 1000));
  if (existing.count > maxAttempts) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
      backend: "memory-dev",
    };
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxAttempts - existing.count),
    retryAfterSeconds: 0,
    backend: "memory-dev",
  };
}

async function checkUpstashRateLimit(
  key: string,
  maxAttempts: number,
  windowSeconds: number,
  restUrl: string,
  restToken: string,
): Promise<RateLimitResult> {
  const base = restUrl.replace(/\/+$/, "");
  const headers = {
    Authorization: `Bearer ${restToken}`,
    "Content-Type": "application/json",
  };

  const resp = await fetch(`${base}/pipeline`, {
    method: "POST",
    headers,
    body: JSON.stringify([
      ["INCR", key],
      ["EXPIRE", key, windowSeconds, "NX"],
      ["TTL", key],
    ]),
    cache: "no-store",
  });

  if (!resp.ok) {
    throw new Error(`Upstash pipeline HTTP ${resp.status}`);
  }

  const results = (await resp.json()) as { result?: number }[];
  const count = Number(results?.[0]?.result ?? 1);
  const ttlRaw = Number(results?.[2]?.result ?? windowSeconds);
  const ttl = Number.isFinite(ttlRaw) && ttlRaw > 0 ? ttlRaw : windowSeconds;

  if (count > maxAttempts) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: ttl,
      backend: "upstash",
    };
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxAttempts - count),
    retryAfterSeconds: 0,
    backend: "upstash",
  };
}

export async function checkLoginRateLimit(
  ip: string,
  email: string,
  options?: {
    maxAttempts?: number;
    windowSeconds?: number;
    nowMs?: number;
  },
): Promise<RateLimitResult> {
  const maxAttempts = options?.maxAttempts ?? LOGIN_RATE_LIMIT_MAX_ATTEMPTS;
  const windowSeconds = options?.windowSeconds ?? LOGIN_RATE_LIMIT_WINDOW_SECONDS;
  const nowMs = options?.nowMs ?? Date.now();
  const key = buildLoginRateLimitKey(ip, email);

  const restUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const restToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (restUrl && restToken) {
    return checkUpstashRateLimit(key, maxAttempts, windowSeconds, restUrl, restToken);
  }

  // Production serverless must NEVER silently fall back to per-instance memory.
  if (process.env.NODE_ENV === "production" || process.env.VERCEL_ENV === "production") {
    throw new Error(
      "Shared login rate limiter is not configured (missing UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN).",
    );
  }

  return checkMemoryRateLimit(key, maxAttempts, windowSeconds, nowMs);
}
