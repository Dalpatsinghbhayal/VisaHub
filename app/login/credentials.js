/* =====================================================
   CREDENTIAL CHECK — server only
   Imported only by actions.js ("use server"), so this code
   never reaches the browser.

   DEMO MODE: compares with two values from .env
     DEMO_LOGIN_EMAIL=you@example.com
     DEMO_LOGIN_PASSWORD=YourStrongPassword1!
   REAL APP: replace verifyCredentials() with a database lookup
   and a password-hash check (scrypt / argon2). Never store
   plain passwords.
   ===================================================== */

import { safeEqual } from "../lib/security";

export async function verifyCredentials(email, password) {
  const demoEmail = process.env.DEMO_LOGIN_EMAIL;
  const demoPassword = process.env.DEMO_LOGIN_PASSWORD;

  // No demo user configured -> nobody can log in
  if (!demoEmail || !demoPassword) return false;

  // Check BOTH values every time (constant time for wrong email or wrong password)
  const emailOk = safeEqual(email.toLowerCase(), demoEmail.toLowerCase());
  const passwordOk = safeEqual(password, demoPassword);
  return emailOk && passwordOk;
}
