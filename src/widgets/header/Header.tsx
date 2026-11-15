import Image from "next/image";
import { Flag } from "lucide-react";
import { getPathname } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { HeaderNavigation } from "./ui/HeaderNavigation";

export async function Header() {
  const t = await getTranslations("header");
  return (
    <header className="bg-neutral-800 py-8">
      <div className="container">
        <nav
          className="flex flex-col items-center justify-between gap-8 xl:flex-row"
          aria-label={t("accessibleLabel01")}
        >
          <div className="flex items-center gap-10">
            <Image
              sizes="96px"
              className="size-24 object-contain"
              src={"/logo.png"}
              alt={t("imageAlt01")}
              width={96}
              height={96}
            />
          </div>
          <HeaderNavigation
            items={[
              { to: "presentation", label: t("label01") },
              { to: "about", label: t("label02") },
              { to: "portfolio", label: t("label03") },
              { to: "price", label: t("label04") },
              { to: "course", label: t("label05") },
            ]}
          />
          <div className="flex items-center gap-8">
            <a
              href={getPathname({ locale: "ru", href: "/", forcePrefix: true })}
              className="no-underline inline-flex items-center gap-2 text-white text-base transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
              aria-label={t("accessibleLabel02")}
            >
              <Flag
                className="size-6 shrink-0"
                aria-hidden="true"
                focusable="false"
              />
              <span>RU</span>
            </a>
            <a
              href={getPathname({ locale: "ro", href: "/" })}
              className="no-underline inline-flex items-center gap-2 text-white text-base transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
              aria-label={t("accessibleLabel03")}
            >
              <Flag
                className="size-6 shrink-0"
                aria-hidden="true"
                focusable="false"
              />
              <span>RO</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
