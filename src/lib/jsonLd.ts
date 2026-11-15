import { DOMAIN_URL } from "./config";
import { STUDIO_MAP_URL } from "@/lib/maps";

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TattooParlor",
  "@id": `${DOMAIN_URL}/#tattoo-parlor`,
  name: "TrinkoTattoo",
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
