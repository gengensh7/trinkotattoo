import type { MetadataRoute } from "next";
import { DOMAIN_URL } from "../lib/config.ts";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${DOMAIN_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${DOMAIN_URL}/ro`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
