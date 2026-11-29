import type { MetadataRoute } from "next";
import { siteUrl } from "../lib/site-url";

const explicitlyAllowedBots = [
  "GPTBot",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...explicitlyAllowedBots.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
    ],
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}
