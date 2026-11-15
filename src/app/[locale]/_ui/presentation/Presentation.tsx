import { BookingLink } from "@/shared/ui/BookingLink";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PortfolioLink } from "./PortfolioLink";
import { PresentationSlider } from "./PresentationSlider";

export async function Presentation() {
  const t = await getTranslations("presentation");
  const labels = await getTranslations("slider");
  return (
    <section
      className="bg-neutral-900 relative h-svh min-h-120 max-h-200 max-md:max-h-150 overflow-hidden"
      id={"presentation"}
    >
      <PresentationSlider
        labels={{
          prevSlideMessage: labels.raw("prevSlideMessage"),
          nextSlideMessage: labels.raw("nextSlideMessage"),
          paginationBulletMessage: labels.raw("paginationBulletMessage"),
        }}
        className="swiper h-full w-full [--swiper-pagination-bottom:16px] md:[--swiper-pagination-bottom:10px] [--swiper-pagination-color:var(--primary)] [--swiper-pagination-bullet-inactive-color:white] [--swiper-pagination-bullet-inactive-opacity:0.6]"
      >
        <div className="swiper-wrapper">
          <div className="swiper-slide relative">
            <div className="relative flex h-full w-full items-center justify-center">
              <Image
                src="/img/presentation-1.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
                preload
              />
              <div className="absolute top-0 left-0 w-full h-full bg-linear-135 from-neutral-900/60 to-primary/30 z-1"></div>
              <div className="relative z-2 flex flex-col items-center gap-5 md:gap-8 px-6 py-24 md:px-24 max-w-300 w-full text-center text-white">
                <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-center leading-tight text-shadow-md">
                  {t("heading01")}
                </h2>
                <p className="text-base max-lg:font-light text-center text-shadow-sm">
                  {t("paragraph01")}
                </p>
                <BookingLink text={t("action01")} />
              </div>
            </div>
          </div>
          <div className="swiper-slide relative">
            <div className="relative flex h-full w-full items-center justify-center">
              <Image
                src="/img/presentation-2.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute top-0 left-0 w-full h-full bg-linear-135 from-neutral-900/60 to-primary/30 z-1"></div>
              <div className="relative z-2 flex flex-col items-center gap-5 md:gap-8 px-6 py-24 md:px-24 max-w-300 w-full text-center text-white">
                <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-center leading-tight text-shadow-md">
                  {t("heading02")}
                </h2>
                <p className="text-base max-lg:font-light text-center text-shadow-sm">
                  {t("paragraph02")}
                </p>
                <PortfolioLink text={t("action02")} />
              </div>
            </div>
          </div>
          <div className="swiper-slide relative">
            <div className="relative flex h-full w-full items-center justify-center">
              <Image
                src="/img/presentation-3.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute top-0 left-0 w-full h-full bg-linear-135 from-neutral-900/60 to-primary/30 z-1"></div>
              <div className="relative z-2 flex flex-col items-center gap-5 md:gap-8 px-6 py-24 md:px-24 max-w-300 w-full text-center text-white">
                <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-center leading-tight text-shadow-md">
                  {t("heading03")}
                </h2>
                <p className="text-base max-lg:font-light text-center text-shadow-sm">
                  {t("paragraph03")}
                </p>
                <BookingLink text={t("action03")} />
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          data-hero-prev
          className="absolute top-auto bottom-4 z-10 grid size-11 place-items-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm cursor-pointer transition-colors duration-150 hover:bg-action focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 md:top-1/2 md:bottom-auto md:size-12 md:-translate-y-1/2 left-4 md:left-6"
          aria-label={labels("prevSlideMessage")}
        >
          <ChevronLeft className="size-5 fill-none md:size-6" aria-hidden="true" focusable="false" />
        </button>
        <button
          type="button"
          data-hero-next
          className="absolute top-auto bottom-4 z-10 grid size-11 place-items-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-sm cursor-pointer transition-colors duration-150 hover:bg-action focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 md:top-1/2 md:bottom-auto md:size-12 md:-translate-y-1/2 right-4 md:right-6"
          aria-label={labels("nextSlideMessage")}
        >
          <ChevronRight className="size-5 fill-none md:size-6" aria-hidden="true" focusable="false" />
        </button>
        <div className="swiper-pagination flex w-auto! left-1/2! -translate-x-1/2 items-center justify-center [&_.swiper-pagination-bullet]:relative [&_.swiper-pagination-bullet]:m-0! [&_.swiper-pagination-bullet]:size-11 [&_.swiper-pagination-bullet]:border-0 [&_.swiper-pagination-bullet]:bg-transparent [&_.swiper-pagination-bullet]:p-0 [&_.swiper-pagination-bullet]:opacity-100 [&_.swiper-pagination-bullet]:before:content-[''] [&_.swiper-pagination-bullet]:before:absolute [&_.swiper-pagination-bullet]:before:top-1/2 [&_.swiper-pagination-bullet]:before:left-1/2 [&_.swiper-pagination-bullet]:before:size-2 [&_.swiper-pagination-bullet]:before:-translate-x-1/2 [&_.swiper-pagination-bullet]:before:-translate-y-1/2 [&_.swiper-pagination-bullet]:before:rounded-full [&_.swiper-pagination-bullet]:before:bg-white/70 [&_.swiper-pagination-bullet.swiper-pagination-bullet-active]:before:bg-accent-red [&_.swiper-pagination-bullet]:focus-visible:outline-2 [&_.swiper-pagination-bullet]:focus-visible:outline-white [&_.swiper-pagination-bullet]:focus-visible:outline-offset-2" />
      </PresentationSlider>
    </section>
  );
}
