import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://playinexchange1.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/cgi-bin/",
        "/mobile/eventDetails/",
        "/api/",
        "/mobile/sportsbook/event/",
      ],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}

