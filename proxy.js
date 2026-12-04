import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "./app/lib/session";

/* =====================================================
   LOGIN GATE — runs before every page request.
   - Not logged in (or invalid/expired token) -> redirects to /login
   - Logged in -> /login and /register redirect to /
   ===================================================== */

const PUBLIC_PAGES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
];

export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const loggedIn = token ? await verifySessionToken(token) : false;
  const isPublicPage = PUBLIC_PAGES.includes(pathname);

  // Not logged in (or tampered/expired session) and opening a protected page -> go to login
  if (!loggedIn && !isPublicPage) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    if (token) {
      response.cookies.delete(SESSION_COOKIE);
    }
    return response;
  }

  // Already logged in and opening /login or /register -> go to homepage
  if (loggedIn && (pathname === "/login" || pathname === "/register")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

// Skip Next.js internals, static assets, docs, and SEO files
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|img|docs|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|webp|avif|ico|pdf)$).*)",
  ],
};
