/* =====================================================
   CENTRALIZED ROUTE REGISTRY
   Keeps navigation links, prefetching, and sitemap in sync.
   ===================================================== */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://thevisahub.com";

export const PUBLIC_INDEXABLE_ROUTES = [
  "/",
  "/about",
  "/blogs",
  "/book-consultation",
  "/contact",
  "/cookies",
  "/destinations",
  "/help-center",
  "/how-it-works",
  "/privacy",
  "/security",
  "/terms",
  "/visa-services",
];

export const IMPLEMENTED_ROUTES = new Set([
  ...PUBLIC_INDEXABLE_ROUTES,
  "/apply",
  "/track",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
]);

const DYNAMIC_PREFIXES = ["/destinations/", "/visa-services/", "/blogs/"];

/**
 * Returns undefined (default Next.js prefetch) for live routes
 * and false for unbuilt routes so the browser avoids 404 prefetches.
 */
export function getPrefetchSetting(href) {
  if (!href || href.startsWith("#")) return undefined;
  const path = href.split(/[?#]/)[0];
  if (IMPLEMENTED_ROUTES.has(path)) return undefined;
  if (DYNAMIC_PREFIXES.some((prefix) => path.startsWith(prefix))) return undefined;
  return false;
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
