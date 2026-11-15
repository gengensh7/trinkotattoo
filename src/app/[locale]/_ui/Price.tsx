import { BookingLink } from "@/shared/ui/BookingLink";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

export async function Price() {
  const t = await getTranslations("price");
  return (
    <section
      className="py-20 bg-neutral-900 text-white"
      id={"price"}
    >
      <div className="container flex flex-col gap-16">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-center pb-20 max-xl:pb-12 relative after:content-[''] after:absolute after:bottom-0 after:w-20 after:h-1 after:left-1/2 after:-translate-x-1/2">
          {t("heading01")}
        </h2>
        <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-16 items-center">
          <div className="flex flex-col gap-16">
            <div className="flex flex-col gap-8">
              <h3 className="text-xl md:text-2xl font-semibold text-center">
                {t("subheading01")}
              </h3>
              <ul className="flex flex-col gap-5">
                <li className="flex justify-between gap-8 py-4 border-b border-white/10">
                  <span className="text-base flex-1">{t("label01")}</span>
                  <span className="font-semibold text-base">{t("label02")}</span>
                </li>
                <li className="flex justify-between gap-8 py-4 border-b border-white/10">
                  <span className="text-base flex-1">{t("label03")}</span>
                  <span className="font-semibold text-base">{t("label04")}</span>
                </li>
                <li className="flex justify-between gap-8 py-4 border-b border-white/10">
                  <span className="text-base flex-1">{t("label05")}</span>
                  <span className="font-semibold text-base">{t("label06")}</span>
                </li>
                <li className="flex justify-between gap-8 py-4 border-b border-white/10">
                  <span className="text-base flex-1">{t("label07")}</span>
                  <span className="font-semibold text-base">{t("label08")}</span>
                </li>
                <li className="flex justify-between gap-8 py-4 border-b border-white/10">
                  <span className="text-base flex-1">{t("label09")}</span>
                  <span className="font-semibold text-base">{t("label10")}</span>
                </li>
                <li className="flex justify-between gap-8 py-4 border-b border-white/10">
                  <span className="text-base flex-1">{t("label11")}</span>
                  <span className="font-semibold text-base">{t("label12")}</span>
                </li>
                <li className="flex justify-between gap-8 py-4 border-b border-white/10">
                  <span className="font-bold text-base flex-1">
                    {t("label13")}
                  </span>
                  <span className="font-bold text-base">{t("label14")}</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-8">
              <h3 className="text-xl md:text-2xl font-semibold text-center">
                {t("subheading02")}
              </h3>
              <ul className="flex flex-col gap-5">
                <li className="flex justify-between gap-8 py-4 border-b border-white/10">
                  <span className="text-base flex-1">{t("label15")}</span>
                  <span className="font-semibold text-base">{t("label16")}</span>
                </li>
                <li className="flex justify-between gap-8 py-4 border-b border-white/10">
                  <span className="text-base flex-1">{t("label17")}</span>
                  <span className="font-semibold text-base">{t("label18")}</span>
                </li>
                <li className="flex justify-between gap-8 py-4 border-b border-white/10">
                  <span className="text-base flex-1">{t("label19")}</span>
                  <span className="font-semibold text-base">{t("label20")}</span>
                </li>
                <li className="flex justify-between gap-8 py-4 border-b border-white/10">
                  <span className="text-base flex-1">{t("label21")}</span>
                  <span className="font-semibold text-base">{t("label22")}</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-6 bg-neutral-900/30 p-10 rounded-card-mobile sm:rounded-card text-base">
              <h4 className="text-lg md:text-xl font-semibold text-center">
                {t("text01")}
              </h4>
              <ul className="flex flex-col gap-4">
                <li className="relative pl-10 before:absolute before:left-0 before:font-bold">
                  {t("item01")}
                </li>
                <li className="relative pl-10 before:absolute before:left-0 before:font-bold">
                  {t("item02")}
                </li>
                <li className="relative pl-10 before:absolute before:left-0 before:font-bold">
                  {t("item03")}
                </li>
                <li className="relative pl-10 before:absolute before:left-0 before:font-bold">
                  {t("item04")}
                </li>
              </ul>
            </div>
            <BookingLink text={t("action01")} />
          </div>
          <div className="relative h-full max-lg:h-100 max-lg:-order-1">
            <Image
              sizes="(max-width: 1024px) 100vw, 50vw"
              src={"/img/price-bg.webp"}
              alt={t("imageAlt01")}
              className="w-full h-full object-cover rounded-card-mobile sm:rounded-card"
              loading={"lazy"}
              fill
            />
          </div>
        </div>
      </div>
    </section>
  );
}
