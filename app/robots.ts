import type { MetadataRoute } from "next";
import { config } from "@/config";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = config.domainName;
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
      // crawlDelay: 1 //Optional crawl delay if high traffic
    },
    sitemap: `https://${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
