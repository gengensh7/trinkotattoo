import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { EXPERIENCE_START_YEAR, getCurrentYear } from "@/lib/calendar";

export async function ExperienceYears({ locale }: { locale: string }) {
  "use cache";

  cacheLife("hours");

  const t = await getTranslations({ locale, namespace: "about" });
  const years = getCurrentYear() - EXPERIENCE_START_YEAR;

  return <span>{t("label02", { years })}</span>;
}
