import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { getCurrentYear } from "@/lib/calendar";

export async function Copyright({ locale }: { locale: string }) {
  "use cache";

  cacheLife("hours");

  const t = await getTranslations({ locale, namespace: "footer" });

  return (
    <p className="max-sm:text-center text-base">
      {t("paragraph01", { year: getCurrentYear() })}
    </p>
  );
}
