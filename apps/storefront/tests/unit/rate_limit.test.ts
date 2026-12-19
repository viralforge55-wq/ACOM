import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import {
  buildLoginRateLimitKey,
  checkLoginRateLimit,
  resetMemoryRateLimitBuckets,
} from "../../src/lib/server/rate_limit";

describe("login rate limiter", () => {
  beforeEach(() => {
    resetMemoryRateLimitBuckets();
  });

  it("allows first 5 attempts and blocks the 6th with retryAfterSeconds", async () => {
    const now = Date.now();
    for (let i = 1; i <= 5; i++) {
      const res = await checkLoginRateLimit("203.0.113.10", "User@Example.com", { nowMs: now });
      assert.equal(res.allowed, true, `attempt ${i} should be allowed`);
      assert.equal(res.remaining, 5 - i);
    }

    const blocked = await checkLoginRateLimit("203.0.113.10", "user@example.com", { nowMs: now });
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.remaining, 0);
    assert.ok(blocked.retryAfterSeconds > 0 && blocked.retryAfterSeconds <= 900);
  });

  it("normalizes email case and isolates distinct IPs", async () => {
    const k1 = buildLoginRateLimitKey("10.0.0.1", "Test@ACOM.in");
    const k2 = buildLoginRateLimitKey("10.0.0.1", "  test@acom.in ");
    const k3 = buildLoginRateLimitKey("10.0.0.2", "test@acom.in");
    assert.equal(k1, k2);
    assert.notEqual(k1, k3);
  });

  it("resets counter after 15-minute window elapses", async () => {
    const start = Date.now();
    for (let i = 0; i < 6; i++) {
      await checkLoginRateLimit("203.0.113.20", "retry@acom.in", { nowMs: start });
    }
    const afterWindow = await checkLoginRateLimit("203.0.113.20", "retry@acom.in", {
      nowMs: start + 15 * 60 * 1000 + 1,
    });
    assert.equal(afterWindow.allowed, true);
    assert.equal(afterWindow.remaining, 4);
  });

  it("fails closed in production when Upstash credentials are missing", async () => {
    const prevNodeEnv = process.env.NODE_ENV;
    const prevUrl = process.env.UPSTASH_REDIS_REST_URL;
    const prevToken = process.env.UPSTASH_REDIS_REST_TOKEN;
    try {
      (process.env as Record<string, string | undefined>).NODE_ENV = "production";
      delete process.env.UPSTASH_REDIS_REST_URL;
      delete process.env.UPSTASH_REDIS_REST_TOKEN;
      await assert.rejects(
        () => checkLoginRateLimit("203.0.113.30", "prod@acom.in"),
        /Shared login rate limiter is not configured/,
      );
    } finally {
      (process.env as Record<string, string | undefined>).NODE_ENV = prevNodeEnv;
      if (prevUrl !== undefined) process.env.UPSTASH_REDIS_REST_URL = prevUrl;
      if (prevToken !== undefined) process.env.UPSTASH_REDIS_REST_TOKEN = prevToken;
    }
  });
});
