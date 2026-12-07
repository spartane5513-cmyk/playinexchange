import type { MetadataRoute } from "next";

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
    sitemap: "https://playinexchange99.com/sitemap.xml",
  };
}

