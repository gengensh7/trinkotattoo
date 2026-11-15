"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type Swiper from "swiper";
import type { A11yOptions } from "swiper/types";

const AUTO_SPEED = 8000;
const MANUAL_SPEED = 600;
const RESUME_DELAY = 1500;

export function PortfolioSlider({
  labels,
  className,
  children,
}: {
  labels: A11yOptions;
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    let disposed = false;
    let loading = false;
    let dragging = false;
    let manualUntil = 0;
    let resumeAt = 0;
    let active: Swiper | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let removeControls: (() => void) | undefined;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");

    function clearAutoplay() {
      clearTimeout(timer);
      timer = undefined;
    }

    // Schedule only after a completed transition; never accumulate autoplay runs.
    function scheduleAutoplay() {
      clearAutoplay();
      if (disposed || motion.matches || document.hidden || dragging) return;
      timer = setTimeout(() => {
        timer = undefined;
        if (!active || active.destroyed || active.animating || dragging) return;
        active.slideNext(AUTO_SPEED);
      }, Math.max(0, resumeAt - Date.now()));
    }

    function freezeTransition() {
      if (!active || !active.animating) return;
      const position = active.getTranslate();
      active.setTransition(0);
      active.setTranslate(position);
      active.updateActiveIndex();
      active.updateSlidesClasses();
      active.animating = false;
    }

    function navigate(direction: "next" | "prev") {
      if (!active || active.destroyed || Date.now() < manualUntil || dragging) return;
      clearAutoplay();
      freezeTransition();
      const speed = motion.matches ? 0 : MANUAL_SPEED;
      manualUntil = Date.now() + speed;
      resumeAt = manualUntil + RESUME_DELAY;
      if (direction === "next") active.slideNext(speed);
      else active.slidePrev(speed);
      scheduleAutoplay();
    }

    function updatePlayback() {
      clearAutoplay();
      if (active) active.params.speed = motion.matches ? 0 : MANUAL_SPEED;
      if (motion.matches || document.hidden) freezeTransition();
      else scheduleAutoplay();
    }

    const observer = new IntersectionObserver((entries) => {
      if (loading || !entries.some((entry) => entry.isIntersecting)) return;
      loading = true;
      observer.disconnect();

      Promise.all([import("swiper"), import("swiper/modules")])
        .then(([{ default: Swiper }, { Pagination, A11y }]) => {
          if (disposed) return;
          const element = section.querySelector<HTMLElement>("[data-portfolio-slider]");
          if (!element) return;

          active = new Swiper(element, {
            modules: [Pagination, A11y],
            a11y: labels,
            slidesPerView: "auto",
            centeredSlides: true,
            spaceBetween: 16,
            breakpoints: { 768: { spaceBetween: 24 } },
            loop: true,
            loopPreventsSliding: true,
            speed: motion.matches ? 0 : MANUAL_SPEED,
            grabCursor: true,
            pagination: {
              el: section.querySelector<HTMLElement>("[data-portfolio-pagination]"),
              type: "fraction",
            },
            on: {
              transitionEnd: scheduleAutoplay,
              touchStart: () => {
                dragging = true;
                clearAutoplay();
                freezeTransition();
              },
              touchEnd: () => {
                dragging = false;
                resumeAt = Date.now() + RESUME_DELAY;
                scheduleAutoplay();
              },
            },
          });

          const next = section.querySelector<HTMLButtonElement>("[data-portfolio-next]");
          const prev = section.querySelector<HTMLButtonElement>("[data-portfolio-prev]");
          const onNext = () => navigate("next");
          const onPrev = () => navigate("prev");
          next?.addEventListener("click", onNext);
          prev?.addEventListener("click", onPrev);
          removeControls = () => {
            next?.removeEventListener("click", onNext);
            prev?.removeEventListener("click", onPrev);
          };
          scheduleAutoplay();
        })
        .catch((error) => {
          loading = false;
          if (!disposed) observer.observe(section);
          console.error("Unable to initialize portfolio", error);
        });
    });

    observer.observe(section);
    motion.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      disposed = true;
      clearAutoplay();
      observer.disconnect();
      motion.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      removeControls?.();
      active?.destroy(true, true);
    };
  }, [labels]);

  return (
    <section ref={ref} id="portfolio" className={className}>
      {children}
    </section>
  );
}
