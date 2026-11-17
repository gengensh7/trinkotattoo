import type { MetadataRoute } from "next";
import { DOMAIN_URL } from "../lib/config.ts";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${DOMAIN_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${DOMAIN_URL}/ro`,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
