/* =====================================================
   RESET TOKEN CHECK — server only
   ===================================================== */

import { safeEqual } from "../lib/security";

const TOKEN_FORMAT = /^[A-Za-z0-9-]{8,128}$/;

export function isResetTokenValid(token) {
  if (typeof token !== "string" || !TOKEN_FORMAT.test(token)) return false;
  const expected = process.env.DEMO_RESET_TOKEN ?? "";
  return Boolean(expected) && safeEqual(token, expected);
}
