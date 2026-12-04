/* =====================================================
   SIGNED SESSION TOKENS (Web Crypto HMAC-SHA256)
   Works in both Node.js Server Actions and Next.js Proxy.
   Cookie format: "<payloadB64Url>.<signatureB64Url>"
   ===================================================== */

const SESSION_COOKIE = "vh_session";
const DEFAULT_SESSION_MS = 24 * 60 * 60 * 1000; // 24 hours if not "remembered"
const REMEMBER_SESSION_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

const encoder = new TextEncoder();

function getSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  // Ephemeral fallback per server process if SESSION_SECRET is omitted
  if (!globalThis.__vhEphemeralSessionSecret) {
    const bytes = new Uint8Array(32);
    globalThis.crypto.getRandomValues(bytes);
    globalThis.__vhEphemeralSessionSecret = Array.from(bytes, (b) =>
      b.toString(16).padStart(2, "0")
    ).join("");
  }
  return globalThis.__vhEphemeralSessionSecret;
}

async function getSigningKey() {
  return globalThis.crypto.subtle.importKey(
    "raw",
    encoder.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function toBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str) {
  if (typeof str !== "string" || !/^[A-Za-z0-9_-]+$/.test(str)) return null;
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

export async function createSessionToken(remember = false) {
  const sidBytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(sidBytes);
  const sid = Array.from(sidBytes, (b) => b.toString(16).padStart(2, "0")).join("");
  const maxAgeMs = remember ? REMEMBER_SESSION_MS : DEFAULT_SESSION_MS;
  const payload = JSON.stringify({ sid, exp: Date.now() + maxAgeMs });
  const payloadB64 = toBase64Url(encoder.encode(payload));

  const key = await getSigningKey();
  const sigBuf = await globalThis.crypto.subtle.sign("HMAC", key, encoder.encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sigBuf));

  return `${payloadB64}.${sigB64}`;
}

export async function verifySessionToken(token) {
  if (typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payloadB64, sigB64] = parts;
  const sigBytes = fromBase64Url(sigB64);
  const payloadBytes = fromBase64Url(payloadB64);
  if (!sigBytes || !payloadBytes) return false;

  try {
    const key = await getSigningKey();
    const validSig = await globalThis.crypto.subtle.verify(
      "HMAC",
      key,
      sigBytes,
      encoder.encode(payloadB64)
    );
    if (!validSig) return false;

    const data = JSON.parse(new TextDecoder().decode(payloadBytes));
    return typeof data?.sid === "string" && typeof data?.exp === "number" && data.exp > Date.now();
  } catch {
    return false;
  }
}

export { SESSION_COOKIE };
