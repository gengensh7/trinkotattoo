import { ArrowUpRight, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { ActionLink } from "@/shared/ui/ActionLink";
import { DIRECTIONS_URL } from "./config";
import styles from "./map.module.css";

export function MapAddressCard() {
  const t = useTranslations("map");
  return (
    <div className={styles.addressCard}>
      <div className={styles.eyebrow}><span />{t("badge")}</div>
      <h3 className={styles.title}>TrinkoTattoo</h3>
      <div className={styles.addressRow}>
        <MapPin size={20} aria-hidden="true" />
        <div>
          <p className={styles.address}>{t("address")}</p>
          <p className={styles.city}>{t("city")}</p>
        </div>
      </div>
      <p className={styles.hint}>{t("landmark")}<br />{t("entrance")}</p>
      <ActionLink
        href={DIRECTIONS_URL}
        text={t("directions")}
        className="w-full"
        icon={<ArrowUpRight size={20} className="shrink-0" aria-hidden="true" />}
      />
    </div>
  );
}
