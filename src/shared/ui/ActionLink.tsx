import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ActionLinkProps = {
  href: string;
  text: string;
  icon?: ReactNode;
  className?: string;
};

export function ActionLink({ href, text, icon, className }: ActionLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "relative z-1 inline-flex items-center justify-center gap-2 overflow-hidden rounded-button bg-action px-6 py-3 text-center text-base font-semibold text-white no-underline cursor-pointer transition-all duration-300 md:px-8 md:py-4 hover:bg-action-hover hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/40 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4 motion-reduce:transform-none",
        className,
      )}
    >
      {text}
      {icon}
    </a>
  );
}
