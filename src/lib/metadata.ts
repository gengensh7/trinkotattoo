import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";
import { DOMAIN_URL } from "./config";

export async function pageMetadata(locale: Locale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });
  const pathname = getPathname({ locale, href: "/" });
  const url = `${DOMAIN_URL}${pathname}`;

  const title = t("title");

  const description = t("description");

  const image = {
    url: "/og_image.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "TrinkoTattoo — Chișinău",
  };

  return {
    metadataBase: new URL(DOMAIN_URL),
    applicationName: "TrinkoTattoo",
    title,
    description,
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        ru: `${DOMAIN_URL}/`,
        ro: `${DOMAIN_URL}/ro`,
        "x-default": `${DOMAIN_URL}/`,
      },
    },
    openGraph: {
      type: "website",
      title,
      description,
      url,
      images: [image],
      locale: locale === "ro" ? "ro_MD" : "ru_MD",
      alternateLocale: locale === "ro" ? "ru_MD" : "ro_MD",
      siteName: "TrinkoTattoo",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    icons: {
      icon: [
        { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
        { url: "/favicon.svg", type: "image/svg+xml" },
      ],
      shortcut: "/favicon.ico",
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    manifest: "/site.webmanifest",
  };
}
