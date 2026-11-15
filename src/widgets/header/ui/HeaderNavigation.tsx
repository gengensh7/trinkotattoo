"use client";

import { Link } from "react-scroll";
import { useReducedMotion } from "@/shared/lib/useReducedMotion";

type NavigationItem = { to: string; label: string };

export function HeaderNavigation({ items }: { items: NavigationItem[] }) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      {items.map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          href={`#${to}`}
          smooth={!reducedMotion}
          duration={reducedMotion ? 0 : 500}
          className="cursor-pointer no-underline text-base text-white transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
        >
          <span>{label}</span>
        </Link>
      ))}
    </div>
  );
}
