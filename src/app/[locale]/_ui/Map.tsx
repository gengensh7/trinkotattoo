"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { MapAddressCard } from "./map/MapAddressCard";
import { MapSkeleton } from "./map/MapSkeleton";
import styles from "./map/map.module.css";

const LeafletMap = dynamic(() => import("./map/LeafletMap"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

export function Map({ label }: { label: string }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px" });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.card}>
      <div ref={viewportRef} className={styles.viewport} role="region" aria-label={label}>
        {visible ? <LeafletMap /> : <MapSkeleton />}
      </div>
      <MapAddressCard />
    </div>
  );
}
