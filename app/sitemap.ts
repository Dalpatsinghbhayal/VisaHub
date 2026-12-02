import type { MetadataRoute } from "next";
import { IMPLEMENTED_ROUTES, SITE_URL } from "./lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return Array.from(IMPLEMENTED_ROUTES).map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
