import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://playinexchange1.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0 },
    { path: "/mobile/sports", priority: 0.9 },
    { path: "/mobile/sportsbook/highlight", priority: 0.9 },
    { path: "/mobile", priority: 0.9 },
    { path: "/mobile/in-play", priority: 0.9 },
    { path: "/casino", priority: 0.9 },
    { path: "/slots", priority: 0.9 },
    { path: "/mobile/help", priority: 0.8 },
    { path: "/au", priority: 0.7 },
    { path: "/kyc", priority: 0.7 },
    { path: "/policy", priority: 0.7 },
    { path: "/rg", priority: 0.7 },
    { path: "/rnr", priority: 0.7 },
    { path: "/tnc", priority: 0.7 },
  ];

  return routes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: new Date("2026-08-18"),
    changeFrequency: "daily",
    priority: r.priority,
  }));
}

