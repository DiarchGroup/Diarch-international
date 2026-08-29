import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

const routes = [
  { path: "/", priority: 1, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/products", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/products/grains", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/products/spices", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/products/pulses", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/products/produce", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/markets", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/quality", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
