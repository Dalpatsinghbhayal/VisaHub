/* =====================================================
   PASSWORD HASHING — server only
   Uses Node's built-in scrypt (no extra package needed).
   Store ONLY the hash in your database, never the password.

   hashPassword("Secret#123")  -> "scrypt$<salt>$<hash>"
   verifyPassword("Secret#123", storedHash) -> true / false
   ===================================================== */

import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);
const KEY_LENGTH = 64;

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex"); // new random salt for every user
  const hash = await scryptAsync(password, salt, KEY_LENGTH);
  return `scrypt$${salt}$${hash.toString("hex")}`;
}

export async function verifyPassword(password, stored) {
  const [, salt, hashHex] = stored.split("$");
  if (!salt || !hashHex) return false;
  const hash = await scryptAsync(password, salt, KEY_LENGTH);
  const storedHash = Buffer.from(hashHex, "hex");
  // constant-time compare (stops timing attacks)
  return storedHash.length === hash.length && timingSafeEqual(storedHash, hash);
}
