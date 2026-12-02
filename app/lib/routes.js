/* =====================================================
   CENTRALIZED ROUTE REGISTRY
   Keeps navigation links consistent and prevents Next.js
   from prefetching routes that have not been built yet.
   Add new page paths to IMPLEMENTED_ROUTES as you create them.
   ===================================================== */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://thevisahub.com";

export const IMPLEMENTED_ROUTES = new Set([
  "/",
  "/about",
  "/destinations",
  "/how-it-works",
  "/visa-services",
]);

/**
 * Returns undefined (default Next.js prefetch) for live routes
 * and false for placeholder routes so the browser avoids 404 prefetches.
 */
export function getPrefetchSetting(href) {
  if (!href || href.startsWith("#")) return undefined;
  const path = href.split(/[?#]/)[0];
  return IMPLEMENTED_ROUTES.has(path) ? undefined : false;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Explore Destinations", href: "/destinations" },
  { label: "Visa Services", href: "/visa-services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];
