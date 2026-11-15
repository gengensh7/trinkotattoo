"use client";

import { Link } from "react-scroll";
import { useReducedMotion } from "@/shared/lib/useReducedMotion";

export function PortfolioLink({ text }: { text: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <Link
      to="portfolio"
      href="#portfolio"
      smooth={!reducedMotion}
      duration={reducedMotion ? 0 : 500}
      className="text-base font-semibold inline-block no-underline text-center bg-action text-white py-3 px-6 md:py-4 md:px-8 rounded-button cursor-pointer transition-all duration-300 relative overflow-hidden z-1 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/40 motion-reduce:transform-none"
    >
      {text}
    </Link>
  );
}
