import { useTranslations } from "next-intl";
import { Skeleton } from "@/components/ui/skeleton";

export function MapSkeleton() {
  const t = useTranslations("map");

  return (
    <div className="absolute inset-0 z-450" role="status">
      <span className="sr-only">{t("loading")}</span>
      <Skeleton
        aria-hidden="true"
        className="h-full w-full rounded-none bg-stone-200 motion-reduce:animate-none"
      />
    </div>
  );
}
