import { BookingLink } from "@/shared/ui/BookingLink";
import { Clock } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ExperienceYears } from "./ExperienceYears";

export async function About() {
  const t = await getTranslations("about");
  const locale = await getLocale();
  return (
    <section
      className="py-20 max-xl:max-w-full w-full bg-linear-135 from-neutral-900/95 to-neutral-900/90 relative overflow-hidden"
      id={"about"}
    >
      <div className="container">
        <div className="relative z-1 max-w-200 mx-auto">
          <div className="flex flex-col gap-16">
            <div className="flex flex-col items-center gap-6 text-center">
              <span className="text-base max-lg:font-light text-center text-accent-red uppercase tracking-widest block">
                {t("label01")}
              </span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-center leading-tight text-white">
                {t("heading01")}
              </h2>
              <div className="inline-flex items-center gap-4 text-base max-lg:font-light text-center text-white/80 py-4 px-8 bg-white/5 rounded-full">
                <Clock
                  className="size-6 text-accent-red"
                  aria-hidden="true"
                  focusable="false"
                />
                <Suspense
                  fallback={
                    <Skeleton
                      aria-hidden="true"
                      className="h-6 w-64 max-w-[55vw] bg-white/10 motion-reduce:animate-none"
                    />
                  }
                >
                  <ExperienceYears locale={locale} />
                </Suspense>
              </div>
            </div>
            <div className="flex flex-col gap-10">
              <p className="text-base max-lg:font-light text-center leading-relaxed text-white/85">
                {t("paragraph01")}
              </p>
              <p className="text-base max-lg:font-light text-center leading-relaxed text-white/85">
                {t("paragraph02")}
              </p>
              <blockquote className="text-base max-lg:font-light italic text-center text-white py-12 max-md:py-8 px-12 max-md:px-8 rounded-card-mobile sm:rounded-card border-l-4 border-primary bg-white/3 relative before:content-['“'] before:absolute before:top-4 before:left-4 before:text-7xl before:text-accent-red/20 before:font-serif before:leading-none">
                {t("quote01")}
              </blockquote>
            </div>
            <BookingLink text={t("action01")} />
          </div>
        </div>
      </div>
    </section>
  );
}
