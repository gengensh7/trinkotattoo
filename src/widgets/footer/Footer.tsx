import { Camera, MessageCircle, PhoneCall, Send } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Copyright } from "./ui/Copyright";

export async function Footer() {
  const t = await getTranslations("footer");
  const locale = await getLocale();

  return (
    <footer className="pb-20 max-lg:pb-12 bg-neutral-900" id={"footer"}>
      <div className="container">
        <div className="flex justify-between items-center text-base text-white max-max-2xl:px-12 max-lg:flex-col max-lg:gap-12">
          <div className="flex gap-10">
            <a
              className="no-underline transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
              href={"https://t.me/TrinkoTattoo"}
              rel={"noopener noreferrer"}
              target={"_blank"}
              aria-label={t("accessibleLabel01")}
            >
              <Send
                className="size-6 shrink-0"
                aria-hidden="true"
                focusable="false"
              />
            </a>
            <a
              className="no-underline transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
              href={"https://www.instagram.com/trinko_tattoo/"}
              rel={"noopener noreferrer"}
              target={"_blank"}
              aria-label={t("accessibleLabel02")}
            >
              <Camera
                className="size-6 shrink-0"
                aria-hidden="true"
                focusable="false"
              />
            </a>
            <a
              className="no-underline transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
              href={"viber://chat?number=%2B37379146506"}
              target={"_blank"}
              rel={"noopener noreferrer"}
              aria-label={t("accessibleLabel03")}
            >
              <PhoneCall
                className="size-6 shrink-0"
                aria-hidden="true"
                focusable="false"
              />
            </a>
            <a
              className="no-underline transition-colors duration-300 hover:text-accent-red focus-visible:text-accent-red"
              href={"https://wa.me/37379146506"}
              rel={"noopener noreferrer"}
              target={"_blank"}
              aria-label={t("accessibleLabel04")}
            >
              <MessageCircle
                className="size-6 shrink-0"
                aria-hidden="true"
                focusable="false"
              />
            </a>
          </div>
          <Suspense
            fallback={
              <Skeleton
                aria-hidden="true"
                className="h-6 w-52 bg-white/10 motion-reduce:animate-none"
              />
            }
          >
            <Copyright locale={locale} />
          </Suspense>
        </div>
      </div>
    </footer>
  );
}
