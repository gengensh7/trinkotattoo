import { DIRECTIONS_URL } from "@/lib/maps";
import { Camera, MapPin, MessageCircle, PhoneCall, Send } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function SocialContacts() {
  const t = await getTranslations("socialContacts");
  return (
    <section className="py-20 bg-neutral-900" id={"social"}>
      <div className="container">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-center pb-20 max-xl:pb-12 text-white max-xl:pt-0 max-xl:px-6">
          {t("heading01")}
        </h1>
        <nav className="max-max-2xl:px-12" aria-label={t("accessibleLabel01")}>
          <div className="flex flex-col items-center justify-between gap-8 2xl:flex-row">
            <div className="flex flex-col items-center gap-6 lg:flex-row lg:flex-wrap lg:justify-center">
              <a
                className="text-white no-underline flex items-center gap-4 transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
                href={"https://t.me/TrinkoTattoo"}
                rel={"noopener noreferrer"}
                target={"_blank"}
              >
                <PhoneCall
                  className="size-6 shrink-0"
                  aria-hidden="true"
                  focusable="false"
                />
                <span className="text-base">
                  {t("label01")}
                </span>
              </a>
              <a
                className="text-white no-underline flex max-sm:hidden items-center gap-4 transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
                href={DIRECTIONS_URL}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                <MapPin
                  className="size-6 shrink-0"
                  aria-hidden="true"
                  focusable="false"
                />
                <span className="text-base">
                  {t("label02")}
                </span>
              </a>
              <a
                className="text-white no-underline hidden max-sm:flex items-center gap-4 transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
                href={DIRECTIONS_URL}
                rel={"noopener noreferrer"}
                target={"_blank"}
              >
                <MapPin
                  className="size-6 shrink-0"
                  aria-hidden="true"
                  focusable="false"
                />
                <span className="text-base">
                  {t("label02")}
                </span>
              </a>
              <a
                className="text-white no-underline flex items-center gap-4 transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
                href={"https://t.me/TrinkoTattoo"}
                aria-label={`${t("accessibleLabel02")} — TrinkoTattoo`}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                <Send
                  className="size-6 shrink-0"
                  aria-hidden="true"
                  focusable="false"
                />
                <span className="text-base">
                  {t("label04")}
                </span>
              </a>
              <a
                className="text-white no-underline flex items-center gap-4 transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
                href={"https://www.instagram.com/trinko_tattoo/"}
                aria-label={`${t("accessibleLabel03")} — TrinkoTattoo`}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                <Camera
                  className="size-6 shrink-0"
                  aria-hidden="true"
                  focusable="false"
                />
                <span className="text-base">
                  {t("label05")}
                </span>
              </a>
            </div>
            <div className="flex items-center gap-10">
              <a
                className="no-underline text-white transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
                href={"https://t.me/TrinkoTattoo"}
                rel={"noopener noreferrer"}
                target={"_blank"}
                aria-label={t("accessibleLabel02")}
              >
                <Send
                  className="size-6 shrink-0"
                  aria-hidden="true"
                  focusable="false"
                />
              </a>
              <a
                className="no-underline text-white transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
                href={"https://www.instagram.com/trinko_tattoo/"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={t("accessibleLabel03")}
              >
                <Camera
                  className="size-6 shrink-0"
                  aria-hidden="true"
                  focusable="false"
                />
              </a>
              <a
                className="no-underline text-white transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
                href={"viber://chat?number=%2B37379146506"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={t("accessibleLabel04")}
              >
                <PhoneCall
                  className="size-6 shrink-0"
                  aria-hidden="true"
                  focusable="false"
                />
              </a>
              <a
                className="no-underline text-white transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
                href={"https://wa.me/37379146506"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={t("accessibleLabel05")}
              >
                <MessageCircle
                  className="size-6 shrink-0"
                  aria-hidden="true"
                  focusable="false"
                />
              </a>
            </div>
          </div>
        </nav>
      </div>
    </section>
  );
}
