import type { ReactNode } from "react";
import { Montserrat } from "next/font/google";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { getJsonLd } from "@/lib/jsonLd";
import { Header, SocialContacts } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import { GoogleAnalytics } from "@next/third-parties/google";
import "../globals.css";

const montserrat = Montserrat({
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
  variable: "--font-montserrat-next",
});

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return pageMetadata(locale);
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const jsonLd = await getJsonLd(locale);

  return (
    <html lang={locale} className={`${montserrat.variable} `}>
      <body className="font-sans text-base">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replaceAll("<", "\\u003c"),
          }}
        />
        <SocialContacts />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
      <GoogleAnalytics gaId="G-L0J29744YQ" />
    </html>
  );
}
