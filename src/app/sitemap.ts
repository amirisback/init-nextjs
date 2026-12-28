import type { MetadataRoute } from "next";
import { seoConfig } from "@/lib/seo";

interface SitemapRouteConfig {
  path: string;
  lastModified: Date;
  changeFrequency: NonNullable<
    MetadataRoute.Sitemap[number]["changeFrequency"]
  >;
  priority: number;
  images?: string[];
}

// Update `lastModified` when a page's actual content changes.
// Avoid calling `new Date()` per request so Google trusts sitemap freshness.
const STATIC_ROUTES: SitemapRouteConfig[] = [
  {
    path: "/",
    lastModified: new Date("2026-12-29T00:00:00.000Z"),
    changeFrequency: "weekly",
    priority: 1,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_ROUTES.map((route) => {
    const url =
      route.path === "/"
        ? seoConfig.siteUrl
        : `${seoConfig.siteUrl}${route.path}`;

    return {
      url,
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...(route.images && route.images.length > 0
        ? { images: route.images }
        : {}),
    };
  });
}
