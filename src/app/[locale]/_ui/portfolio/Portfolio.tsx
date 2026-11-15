import { ChevronLeft, ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PortfolioSlides } from "./PortfolioSlides";
import { PortfolioSlider } from "./PortfolioSlider";

export async function Portfolio() {
  const t = await getTranslations("portfolio");
  const labels = await getTranslations("slider");

  return (
    <PortfolioSlider
      labels={{
        prevSlideMessage: labels("prevSlideMessage"),
        nextSlideMessage: labels("nextSlideMessage"),
        paginationBulletMessage: labels.raw("paginationBulletMessage"),
      }}
      className="overflow-hidden bg-neutral-900 py-16 text-white md:py-24"
    >
      <div className="container">
        <div className="mb-8 flex items-end justify-between gap-6 md:mb-12">
          <h2 className="text-2xl font-semibold leading-tight md:text-3xl lg:text-4xl">
            {t("heading01")}
          </h2>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              data-portfolio-prev
              aria-label={labels("prevSlideMessage")}
              className="grid size-11 place-items-center rounded-button border border-white/20 bg-white/5 text-white transition-colors hover:border-primary hover:bg-action focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 md:size-12"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              data-portfolio-next
              aria-label={labels("nextSlideMessage")}
              className="grid size-11 place-items-center rounded-button border border-white/20 bg-white/5 text-white transition-colors hover:border-primary hover:bg-action focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 md:size-12"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          data-portfolio-slider
          className="swiper overflow-visible! [--swiper-wrapper-transition-timing-function:linear]"
        >
          <div className="swiper-wrapper items-center">
            <PortfolioSlides t={t} />
          </div>
        </div>

        <div className="mt-8 flex items-center gap-6 border-t border-white/10 pt-6">
          <div
            data-portfolio-pagination
            className="w-auto shrink-0 text-base tabular-nums text-white/55 [&_.swiper-pagination-current]:font-semibold [&_.swiper-pagination-current]:text-white"
          >
            <span className="swiper-pagination-current">1</span>
            {" / "}
            <span className="swiper-pagination-total">20</span>
          </div>
        </div>
      </div>
    </PortfolioSlider>
  );
}
