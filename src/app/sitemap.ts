import type { MetadataRoute } from "next";
import { DOMAIN_URL } from "../lib/config.ts";

export default function sitemap() {
  const languages = {
    ru: `${DOMAIN_URL}/`,
    ro: `${DOMAIN_URL}/ro`,
    "x-default": `${DOMAIN_URL}/`,
  };
  return ["/", "/ro"].map((pathname) => ({
    url: `${DOMAIN_URL}${pathname}`,
    alternates: { languages },
  })) satisfies MetadataRoute.Sitemap;
}
