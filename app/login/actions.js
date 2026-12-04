"use server";

/* =====================================================
   LOGIN — Server Action
   Runs only on the server. Security steps:
   1. Read + limit every field (never trust the browser)
   2. Rate limit: max 5 tries per IP in 15 minutes
   3. One generic error message (does not reveal if the email exists)
   4. On success: signed httpOnly + secure session cookie, then redirect
   ===================================================== */

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createRateLimiter, EMAIL_REGEX, getClientIp, readField } from "../lib/security";
import { createSessionToken, SESSION_COOKIE } from "../lib/session";
import { verifyCredentials } from "./credentials";

const limiter = createRateLimiter({ maxTries: 5, windowMs: 15 * 60 * 1000 });

export async function login(prevState, formData) {
  const email = readField(formData, "email", 120);
  const password = readField(formData, "password", 128, { trim: false });
  const remember = formData.get("remember") === "on";

  // ---------- 1. Basic checks ----------
  const errors = {};
  if (!EMAIL_REGEX.test(email)) errors.email = "Please enter a valid email address.";
  if (password.length < 8) errors.password = "Password must be at least 8 characters.";
  if (Object.keys(errors).length > 0) {
    // Only the email goes back to the browser — never the password
    return { ok: false, message: "", errors, email };
  }

  // ---------- 2. Rate limit ----------
  const ip = await getClientIp();
  if (limiter.isLimited(ip)) {
    return {
      ok: false,
      message: "Too many attempts. Please wait 15 minutes and try again.",
      errors: {},
      email,
    };
  }

  // ---------- 3. Check email + password ----------
  const valid = await verifyCredentials(email, password);
  if (!valid) {
    // Same message for "no such user" and "wrong password"
    return { ok: false, message: "Incorrect email or password.", errors: {}, email };
  }

  // ---------- 4. Create signed session cookie ----------
  limiter.reset(ip);
  const token = await createSessionToken(remember);

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: 60 * 60 * 24 * 30 } : {}),
  });

  // redirect() must be called outside try/catch
  redirect("/");
}

/* =====================================================
   LOGOUT — deletes the session cookie, back to /login
   Used by the Logout button in Navbar.jsx.
   ===================================================== */
export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  redirect("/login");
}
