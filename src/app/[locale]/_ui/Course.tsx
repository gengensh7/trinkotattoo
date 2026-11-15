import { BookingLink } from "@/shared/ui/BookingLink";
import Image from "next/image";
import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";

const program = [
  { heading: "subheading01", items: ["item01", "item02", "item03", "item04"] },
  { heading: "subheading02", items: ["item05", "item06", "item07", "item08"] },
] as const;

const benefits = ["item09", "item10", "item11", "item12"] as const;

export async function Course() {
  const t = await getTranslations("course");

  return (
    <section className="bg-neutral-900 py-20 text-white" id="course">
      <div className="container flex flex-col gap-16">
        <h2 className="text-center text-2xl font-semibold md:text-3xl lg:text-4xl">
          {t("heading01")}
        </h2>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative h-100 overflow-hidden rounded-card-mobile sm:rounded-card lg:h-full lg:min-h-100">
            <Image
              sizes="(max-width: 1024px) 100vw, 50vw"
              src="/img/course-img.webp"
              alt={t("imageAlt01")}
              className="object-cover"
              loading="lazy"
              fill
            />
          </div>

          <div className="flex min-w-0 flex-col gap-10">
            <dl className="divide-y divide-white/10 border-y border-white/10">
              <div className="flex items-baseline justify-between gap-6 py-4 text-base">
                <dt className="text-white/65">{t("label01")}</dt>
                <dd className="text-right font-semibold">{t("label02")}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-4 text-base">
                <dt className="text-white/65">{t("label03")}</dt>
                <dd className="text-right font-semibold">{t("label04")}</dd>
              </div>
            </dl>

            <p className="text-base leading-7 text-white/75">
              {t("paragraph01")}
            </p>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-1 2xl:grid-cols-2">
              {program.map(({ heading, items }) => (
                <div key={heading} className="min-w-0">
                  <h3 className="mb-4 text-xl font-semibold md:text-2xl">
                    {t(heading)}
                  </h3>
                  <ul className="divide-y divide-white/10 border-y border-white/10">
                    {items.map((key) => (
                      <li key={key} className="py-4 text-base leading-relaxed text-white/80">
                        {t(key)}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-card-mobile bg-white/5 p-6 sm:rounded-card sm:p-8">
              <h3 className="mb-6 text-xl font-semibold md:text-2xl">
                {t("subheading03")}
              </h3>
              <ul className="flex flex-col gap-4">
                {benefits.map((key) => (
                  <li key={key} className="flex items-start gap-3 text-base leading-relaxed text-white/80">
                    <Check className="mt-0.5 size-5 shrink-0 text-accent-red" aria-hidden="true" />
                    <span>{t(key)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <BookingLink text={t("action01")} />
          </div>
        </div>
      </div>
    </section>
  );
}
