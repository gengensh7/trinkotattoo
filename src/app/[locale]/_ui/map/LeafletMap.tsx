"use client";

import { useTranslations } from "next-intl";
import "leaflet/dist/leaflet.css";
import { MapControls } from "./MapControls";
import { MapSkeleton } from "./MapSkeleton";
import { useLeafletMap } from "./useLeafletMap";
import styles from "./map.module.css";

export default function LeafletMap() {
  const t = useTranslations("map");
  const { containerRef, status, zoom, retry, zoomIn, zoomOut, center } = useLeafletMap();
  return (
    <>
      <div ref={containerRef} className={styles.canvas} />
      {status === "loading" && <MapSkeleton />}
      {status === "error" && (
        <div className={styles.status} role="status">
          <span>{t("error")}</span>
          <button type="button" onClick={retry}>{t("retry")}</button>
        </div>
      )}
      <MapControls ready={status === "ready"} canZoomIn={zoom < 19} canZoomOut={zoom > 12} onZoomIn={zoomIn} onZoomOut={zoomOut} onCenter={center} />
    </>
  );
}
