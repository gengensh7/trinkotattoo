import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ru", "ro"],
  defaultLocale: "ru",
  localePrefix: "as-needed",
  localeDetection: true,
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
