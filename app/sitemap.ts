
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.SITE_URL?.replace(/\/+$/, "") || "http://localhost:3000";

  const routes = [
    "",
    "/practices",
    "/verticals",
    "/work",
    "/about",
    "/insights",
    "/contact",
    "/design-system",
    "/documentation",
    "/wireframes",
    "/fellowship",
    "/ecosystem",
    "/architecture",
    "/structural-audit",
    "/work/district-service-delivery",
    "/work/msme-transformation",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
