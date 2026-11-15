"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Swiper from "swiper";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";
import type { A11yOptions } from "swiper/types";

export function PresentationSlider({
  labels,
  className,
  children,
}: {
  labels: A11yOptions;
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const hero = ref.current;
    if (!hero) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const swiper = new Swiper(hero, {
      modules: [Navigation, Pagination, Autoplay, A11y],
      a11y: labels,
      navigation: {
        nextEl: hero.querySelector<HTMLElement>("[data-hero-next]"),
        prevEl: hero.querySelector<HTMLElement>("[data-hero-prev]"),
        addIcons: false,
      },
      pagination: {
        el: hero.querySelector<HTMLElement>(".swiper-pagination"),
        clickable: true,
        bulletElement: "button",
      },
      loop: true,
      allowTouchMove: true,
      simulateTouch: true,
      grabCursor: true,
      speed: motion.matches ? 0 : 500,
      autoplay: { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true },
    });
    function updateAutoplay() {
      if (swiper.destroyed) return;
      if (visible && !motion.matches) swiper.autoplay.start();
      else swiper.autoplay.stop();
    }
    updateAutoplay();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAutoplay();
    });
    observer.observe(hero);
    motion.addEventListener("change", updateAutoplay);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateAutoplay);
      swiper.destroy(true, true);
    };
  }, [labels]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
