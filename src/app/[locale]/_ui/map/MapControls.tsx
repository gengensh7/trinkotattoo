import { LocateFixed, Minus, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import styles from "./map.module.css";

type Props = {
  ready: boolean;
  canZoomIn: boolean;
  canZoomOut: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onCenter: () => void;
};

export function MapControls({ ready, canZoomIn, canZoomOut, onZoomIn, onZoomOut, onCenter }: Props) {
  const t = useTranslations("map");
  return (
    <div className={styles.controls} role="group" aria-label={t("controls")}>
      <button type="button" onClick={onZoomIn} disabled={!ready || !canZoomIn} aria-label={t("zoomIn")} title={t("zoomIn")}><Plus size={20} /></button>
      <button type="button" onClick={onZoomOut} disabled={!ready || !canZoomOut} aria-label={t("zoomOut")} title={t("zoomOut")}><Minus size={20} /></button>
      <button type="button" onClick={onCenter} disabled={!ready} aria-label={t("center")} title={t("center")}><LocateFixed size={20} /></button>
    </div>
  );
}
