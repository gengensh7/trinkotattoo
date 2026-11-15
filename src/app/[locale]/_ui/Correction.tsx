import { BookingLink } from "@/shared/ui/BookingLink";
import Image from "next/image";
import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";

const services = ["label02", "label03", "label04"] as const;

export async function Correction() {
  const t = await getTranslations("correction");
  return (
    <section className="bg-neutral-900 py-20 text-white" id="correction">
      <div className="container flex flex-col gap-16">
        <h2 className="text-center text-2xl font-semibold md:text-3xl lg:text-4xl">
          {t("label01")} {t("heading01")}
        </h2>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative h-100 overflow-hidden rounded-card-mobile sm:rounded-card lg:order-last lg:h-full lg:min-h-100">
            <Image
              sizes="(max-width: 1024px) 100vw, 50vw"
              src="/img/correction-bg.webp"
              alt={t("imageAlt01")}
              className="object-cover"
              loading="lazy"
              fill
            />
            <div className="absolute right-6 top-6 rounded-button bg-neutral-900/70 px-6 py-2 text-base backdrop-blur-sm sm:right-8 sm:top-8">
              {t("text01")}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-10">
            <p className="text-base leading-7 text-white/75">
              {t("paragraph01")}
            </p>

            <div className="rounded-card-mobile bg-white/5 p-6 sm:rounded-card sm:p-8">
              <ul className="flex flex-col gap-4">
                {services.map((key) => (
                  <li
                    key={key}
                    className="flex items-start gap-3 text-base leading-relaxed text-white/80"
                  >
                    <Check
                      className="mt-0.5 size-5 shrink-0 text-accent-red"
                      aria-hidden="true"
                    />
                    <span>{t(key)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-base leading-7 text-white/75">
              {t("paragraph02")}
            </p>

            <BookingLink text={t("action01")} className="mt-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
