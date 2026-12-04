import type { MetadataRoute } from "next";
import { PUBLIC_INDEXABLE_ROUTES, SITE_URL } from "./lib/routes";
import { getAllSlugs as getBlogSlugs } from "./components/blogs/detail/posts";
import { getAllSlugs as getDestinationSlugs } from "./components/destination-detail/data";
import { getAllSlugs as getServiceSlugs } from "./components/visa-category/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = PUBLIC_INDEXABLE_ROUTES.map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));

  const destinationEntries: MetadataRoute.Sitemap = getDestinationSlugs().map((slug) => ({
    url: `${SITE_URL}/destinations/${slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const serviceEntries: MetadataRoute.Sitemap = getServiceSlugs().map((slug) => ({
    url: `${SITE_URL}/visa-services/${slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = getBlogSlugs().map((slug) => ({
    url: `${SITE_URL}/blogs/${slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...destinationEntries, ...serviceEntries, ...blogEntries];
}
