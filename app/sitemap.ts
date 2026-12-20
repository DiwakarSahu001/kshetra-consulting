
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://your-domain.com";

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
