import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/routes";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/login",
          "/register",
          "/forgot-password",
          "/reset-password",
          "/verify-email",
          "/apply",
          "/track",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
