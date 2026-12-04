/* =====================================================
   SHARED SERVER SECURITY HELPERS
   Imported only by Server Actions and server modules.
   Provides:
   - Bounded in-memory rate limiter with automatic pruning
   - Constant-time string comparison (SHA-256 + timingSafeEqual)
   - Safe bounded FormData field reading
   - Strict email and calendar-date validation
   ===================================================== */

import { createHash, timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Extract the client IP from request headers, bounded to 64 characters.
 */
export async function getClientIp() {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = headerList.get("x-real-ip")?.trim();
  const ip = forwarded || realIp || "unknown";
  return ip.slice(0, 64);
}

/**
 * Create a bounded in-memory sliding-window rate limiter.
 * Automatically prunes expired entries so memory cannot grow unboundedly.
 */
export function createRateLimiter({ maxTries, windowMs, maxEntries = 2000 }) {
  const store = new Map();

  function prune(now) {
    for (const [key, entry] of store.entries()) {
      if (now - entry.start > windowMs) {
        store.delete(key);
      }
    }
    // If still above capacity after pruning expired entries, evict oldest
    while (store.size >= maxEntries) {
      const oldestKey = store.keys().next().value;
      if (oldestKey === undefined) break;
      store.delete(oldestKey);
    }
  }

  return {
    isLimited(key) {
      const now = Date.now();
      const entry = store.get(key);
      if (!entry || now - entry.start > windowMs) {
        if (store.size >= maxEntries) prune(now);
        store.set(key, { start: now, count: 1 });
        return false;
      }
      entry.count += 1;
      return entry.count > maxTries;
    },
    reset(key) {
      store.delete(key);
    },
  };
}

/**
 * Constant-time string comparison using SHA-256 digests to prevent timing attacks.
 */
export function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

/**
 * Safely read and bound a string field from FormData.
 */
export function readField(formData, name, max, { trim = true } = {}) {
  const value = formData.get(name);
  if (typeof value !== "string") return "";
  return trim ? value.trim().slice(0, max) : value.slice(0, max);
}

/**
 * Validate a YYYY-MM-DD string as a real UTC calendar date (rejects e.g. 2026-02-31).
 */
export function parseUtcDate(dateStr) {
  if (!ISO_DATE_REGEX.test(dateStr)) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (
    Number.isNaN(date.getTime()) ||
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    return null;
  }
  return date;
}
