"use client";

/* Hides the site Navbar / Footer on login-type pages.
   Usage in app/layout:
     <HideOnAuth><Navbar /></HideOnAuth>
     {children}
     <HideOnAuth><Footer /></HideOnAuth>
   Navbar and Footer stay Server Components (passed as children). */

import { usePathname } from "next/navigation";

// Every page that has its own auth layout
const AUTH_PAGES = ["/login", "/register", "/forgot-password", "/reset-password", "/verify-email"];

export default function HideOnAuth({ children }) {
  const pathname = usePathname();
  const isAuthPage = AUTH_PAGES.some((page) => pathname.startsWith(page));
  return isAuthPage ? null : children;
}
