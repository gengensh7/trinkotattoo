import L from "leaflet";
import { useEffect, useRef, useState } from "react";
import { STUDIO_POSITION, STUDIO_ZOOM } from "./config";
import styles from "./map.module.css";

export function useLeafletMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [zoom, setZoom] = useState(STUDIO_ZOOM);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    setStatus("loading");
    const map = L.map(containerRef.current, {
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: window.matchMedia("(pointer: fine)").matches,
      touchZoom: false,
      doubleClickZoom: false,
      minZoom: 12,
      maxZoom: 19,
    }).setView(STUDIO_POSITION, STUDIO_ZOOM);
    mapRef.current = map;
    setZoom(STUDIO_ZOOM);

    let loadedTiles = 0;
    const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    });
    tiles.on("tileload", () => { loadedTiles += 1; setStatus("ready"); });
    tiles.on("load", () => { if (!loadedTiles) setStatus("error"); });
    tiles.addTo(map);
    const timeout = window.setTimeout(() => {
      if (!loadedTiles) setStatus("error");
    }, 15000);

    const icon = L.divIcon({
      className: styles.marker,
      html: '<span><img src="/logo.png" alt="" width="36" height="36" /></span>',
      iconSize: [56, 68],
      iconAnchor: [28, 68],
      tooltipAnchor: [0, -62],
    });
    const tooltip = document.createElement("span");
    tooltip.textContent = "TrinkoTattoo";
    L.marker(STUDIO_POSITION, { icon, title: "TrinkoTattoo", alt: "TrinkoTattoo", riseOnHover: true })
      .addTo(map)
      .bindTooltip(tooltip, { direction: "top", offset: [0, -4] });

    map.on("zoomend", () => setZoom(map.getZoom()));
    const observer = new ResizeObserver(() => map.invalidateSize({ pan: false }));
    observer.observe(containerRef.current);
    return () => {
      window.clearTimeout(timeout);
      observer.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, [attempt]);

  return {
    containerRef,
    status,
    zoom,
    retry: () => setAttempt((value) => value + 1),
    zoomIn: () => mapRef.current?.zoomIn(),
    zoomOut: () => mapRef.current?.zoomOut(),
    center: () => mapRef.current?.setView(STUDIO_POSITION, STUDIO_ZOOM),
  };
}
