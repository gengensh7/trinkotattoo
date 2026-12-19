import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";
import { DOMAIN_URL } from "./config";
import { STUDIO_MAP_URL } from "@/lib/maps";

const studioJsonLd = {
  "@context": "https://schema.org",
  "@type": "TattooParlor",
  "@id": `${DOMAIN_URL}/#tattoo-parlor`,
  name: "TrinkoTattoo",
  telephone: "+37379146506",
  priceRange: "400–15000+ MDL",
  url: `${DOMAIN_URL}/`,
  image: `${DOMAIN_URL}/img/presentation-1.webp`,
  logo: `${DOMAIN_URL}/web-app-manifest-512x512.png`,
  hasMap: STUDIO_MAP_URL,
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.0200287,
    longitude: 28.8473541,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Str. Tighina 65",
    addressLocality: "Chișinău",
    addressCountry: "MD",
  },
  areaServed: {
    "@type": "City",
    name: "Chișinău",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+37379146506",
    contactType: "reservations",
    availableLanguage: ["ru", "ro"],
    url: "https://t.me/TrinkoTattoo",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "09:00",
    closes: "20:00",
  },
  sameAs: [
    "https://t.me/TrinkoTattoo",
    "https://www.instagram.com/trinko_tattoo/",
  ],
};

export async function getJsonLd(locale: Locale) {
  const t = await getTranslations({ locale });
  const pageUrl = `${DOMAIN_URL}${getPathname({ locale, href: "/" })}`;
  const provider = { "@id": studioJsonLd["@id"] };
  const tattooPrices = [
    { key: "label01", minPrice: 400 },
    { key: "label03", minPrice: 600, maxPrice: 1500 },
    { key: "label05", minPrice: 900 },
    { key: "label07", minPrice: 700 },
    { key: "label09", minPrice: 500 },
    { key: "label11", minPrice: 700 },
    { key: "label13", minPrice: 15000 },
  ] as const;
  const permanentPrices = [
    { key: "label15", price: 900 },
    { key: "label17", price: 900 },
    { key: "label19", price: 900 },
    { key: "label21", price: 700 },
  ] as const;

  return {
    ...studioJsonLd,
    description: t("metadata.description"),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "TrinkoTattoo",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: t("price.subheading01"),
          itemListElement: tattooPrices.map(({ key, ...priceRange }) => ({
            "@type": "Offer",
            url: `${pageUrl}#price`,
            itemOffered: {
              "@type": "Service",
              name: t(`price.${key}`),
              provider,
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "MDL",
              ...priceRange,
            },
          })),
        },
        {
          "@type": "OfferCatalog",
          name: t("price.subheading02"),
          itemListElement: permanentPrices.map(({ key, price }) => ({
            "@type": "Offer",
            url: `${pageUrl}#price`,
            itemOffered: {
              "@type": "Service",
              name: t(`price.${key}`),
              provider,
            },
            price,
            priceCurrency: "MDL",
          })),
        },
        {
          "@type": "Offer",
          url: `${pageUrl}#course`,
          itemOffered: {
            "@type": "Service",
            name: t("course.heading01"),
            description: t("course.paragraph01"),
            provider,
          },
          price: 550,
          priceCurrency: "EUR",
        },
        {
          "@type": "OfferCatalog",
          name: `${t("correction.label01")} ${t("correction.heading01")}`,
          itemListElement: ["label02", "label03", "label04"].map((key) => ({
            "@type": "Offer",
            url: `${pageUrl}#correction`,
            itemOffered: {
              "@type": "Service",
              name: t(`correction.${key}`),
              provider,
            },
          })),
        },
      ],
    },
  };
}
