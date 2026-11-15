import { BookingLink } from "@/shared/ui/BookingLink";
import { Check, Clock, MapPin } from "lucide-react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { Map } from "./Map";

export async function Location() {
  const t = await getTranslations("location");
  const messages = await getMessages();
  return (
    <section
      className="py-20 bg-neutral-900 text-white relative"
      id={"location"}
    >
      <div className="container flex flex-col gap-16">
        <div className="flex flex-col gap-6 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl pb-6 font-semibold text-center text-white relative after:content-[''] after:absolute after:bottom-0 after:w-20 after:h-1 after:left-1/2 after:-translate-x-1/2">
            {t("heading01")}
          </h2>
          <p className="text-base max-lg:font-light italic text-center text-white/80">
            {t("paragraph01")}
          </p>
        </div>
        <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-16">
          <div className="flex flex-col gap-16">
            <div className="flex flex-col gap-8 bg-white/5 p-6 md:p-12 rounded-card-mobile sm:rounded-card">
              <h3 className="text-xl md:text-2xl font-semibold text-center text-white">
                {t("subheading01")}
              </h3>
              <p className="text-base max-lg:font-light text-center leading-relaxed">
                {t("paragraph02")}
              </p>
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4 text-base max-lg:font-light text-center">
                  <Clock
                    className="size-6 shrink-0"
                    aria-hidden="true"
                    focusable="false"
                  />
                  <span>{t("label01")}</span>
                </div>
                <p className="text-base font-bold max-lg:font-light text-left max-sm:text-center text-accent-red">
                  {t("paragraph03")}
                </p>
                <div className="flex items-center gap-4 text-base max-lg:font-light text-center">
                  <MapPin
                    className="size-6 shrink-0"
                    aria-hidden="true"
                    focusable="false"
                  />
                  <span>{t("label02")}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-8 bg-white/5 p-6 md:p-12 rounded-card-mobile sm:rounded-card">
              <h3 className="text-xl md:text-2xl font-semibold text-center text-white">
                {t("subheading02")}
              </h3>
              <ul className="flex flex-col gap-6">
                <li className="text-base max-lg:font-light text-center flex items-start gap-4 leading-normal">
                  <Check
                    className="size-5 shrink-0"
                    aria-hidden="true"
                    focusable="false"
                  />
                  {t("item01")}
                </li>
                <li className="text-base max-lg:font-light text-center flex items-start gap-4 leading-normal">
                  <Check
                    className="size-5 shrink-0"
                    aria-hidden="true"
                    focusable="false"
                  />
                  {t("item02")}
                </li>
                <li className="text-base max-lg:font-light text-center flex items-start gap-4 leading-normal">
                  <Check
                    className="size-5 shrink-0"
                    aria-hidden="true"
                    focusable="false"
                  />
                  {t("item03")}
                </li>
                <li className="text-base max-lg:font-light text-center flex items-start gap-4 leading-normal">
                  <Check
                    className="size-5 shrink-0"
                    aria-hidden="true"
                    focusable="false"
                  />
                  {t("item04")}
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-8">
              <p className="text-base font-bold max-lg:font-light text-left max-sm:text-center text-accent-red">
                {t("paragraph04")}
              </p>
              <BookingLink text={t("action01")} />
            </div>
          </div>
          <div className="h-full w-full min-w-0">
            <NextIntlClientProvider messages={{ map: messages.map }}>
              <Map label={t("accessibleLabel01")} />
            </NextIntlClientProvider>
          </div>
        </div>
      </div>
    </section>
  );
}
