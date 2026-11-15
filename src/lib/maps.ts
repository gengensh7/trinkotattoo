const studioDestination = "TrinkoTattoo, Strada Tighina 65, Chișinău, Moldova";

export const STUDIO_MAP_URL =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(studioDestination)}`;

export const DIRECTIONS_URL =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(studioDestination)}`;
