"use client";

import { useState, type CSSProperties } from "react";
import { Plus } from "lucide-react";
import { productById, countInRoom, roomBySlug } from "@/data/catalog";

export type Zone = {
  slug: string;
  points: string;
  label: { x: number; y: number };
};

export type Hotspot = {
  id: string;
  x: number;
  y: number;
};

/* ------------------------------------------------------------------ *
 * Room zones on the cutaway house render (percent coordinates).
 * ------------------------------------------------------------------ */
export const HERO_ZONES: Zone[] = [
  { slug: "home-office", points: "10,16 36,12.5 36,42 10,46", label: { x: 9, y: 6 } },
  { slug: "gaming-room", points: "37,13.5 58,16 58,45 37,43", label: { x: 38, y: 6.5 } },
  { slug: "outdoor", points: "70,29 99,33 99,55 70,50", label: { x: 74, y: 21 } },
  { slug: "living-room", points: "7,46 34,43 34,81 7,85", label: { x: 6, y: 38 } },
  { slug: "kitchen", points: "35,44 61,47 61,85 35,81", label: { x: 37, y: 36.5 } },
  { slug: "bedroom", points: "62,50 92,53 92,91 62,85", label: { x: 64, y: 43 } },
];

export const HERO_HOTSPOTS: Hotspot[] = [
  { id: "p-macbook", x: 16.5, y: 27.5 },
  { id: "p-monitor", x: 20.5, y: 24.5 },
  { id: "p-keyboard", x: 21, y: 30.5 },
  { id: "p-lights", x: 47, y: 21 },
  { id: "p-gamingpc", x: 56, y: 29 },
  { id: "p-tv", x: 21.5, y: 53 },
  { id: "p-speaker", x: 15, y: 54 },
  { id: "p-coffee", x: 43, y: 60 },
  { id: "p-smart-speaker", x: 84, y: 67 },
  { id: "p-outdoor-cam", x: 88, y: 27 },
];

export const ROOM_HOTSPOTS: Record<string, Hotspot[]> = {
  "home-office": [
    { id: "p-macbook", x: 41.5, y: 35 },
    { id: "p-monitor", x: 53, y: 34 },
    { id: "p-keyboard", x: 51, y: 44.5 },
    { id: "p-mouse", x: 57, y: 43.5 },
    { id: "p-headphones", x: 63, y: 39.5 },
    { id: "p-smart-speaker", x: 69, y: 43 },
    { id: "p-lights", x: 37, y: 29 },
    { id: "p-purifier", x: 78, y: 47 },
  ],
  "living-room": [
    { id: "p-tv", x: 32, y: 28 },
    { id: "p-speaker", x: 16, y: 47 },
    { id: "p-smart-speaker", x: 42.5, y: 31 },
    { id: "p-camera", x: 11, y: 19 },
    { id: "p-purifier", x: 54, y: 36 },
  ],
  "gaming-room": [
    { id: "p-monitor", x: 47.5, y: 32 },
    { id: "p-gamingpc", x: 61, y: 31 },
    { id: "p-keyboard", x: 46, y: 43 },
    { id: "p-mouse", x: 54, y: 41 },
    { id: "p-lights", x: 35, y: 25 },
    { id: "p-headphones", x: 28, y: 44 },
  ],
  kitchen: [
    { id: "p-coffee", x: 40, y: 42 },
    { id: "p-smart-speaker", x: 62, y: 48 },
    { id: "p-speaker", x: 22, y: 52 },
    { id: "p-camera", x: 78, y: 26 },
  ],
  bedroom: [
    { id: "p-lights", x: 30, y: 30 },
    { id: "p-smart-speaker", x: 62, y: 48 },
    { id: "p-purifier", x: 22, y: 60 },
    { id: "p-headphones", x: 70, y: 56 },
    { id: "p-camera", x: 80, y: 28 },
  ],
  outdoor: [
    { id: "p-outdoor-cam", x: 72, y: 28 },
    { id: "p-speaker", x: 45, y: 52 },
    { id: "p-party", x: 63, y: 58 },
    { id: "p-camera", x: 25, y: 38 },
  ],
};

type HouseMapProps = {
  image: string;
  zones?: Zone[];
  hotspots?: Hotspot[];
  onZoneClick?: (slug: string) => void;
  onHotspotClick?: (id: string) => void;
  activeZone?: string | null;
  compact?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function HouseMap({
  image,
  zones = [],
  hotspots = [],
  onZoneClick,
  onHotspotClick,
  activeZone = null,
  compact = false,
  className = "",
  style,
}: HouseMapProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const shown = hovered ?? activeZone;

  return (
    <div className={`relative select-none ${className}`} style={style}>
      <img
        src={image}
        alt="Isometric cutaway model of the TECHVERSE smart home"
        className="w-full h-full object-contain mix-blend-multiply"
        draggable={false}
      />

      {/* room zones */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        {zones.map((zone) => (
          <polygon
            key={zone.slug}
            points={zone.points}
            className="zone-shape"
            data-active={shown === zone.slug}
            onMouseEnter={() => setHovered(zone.slug)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onZoneClick?.(zone.slug)}
          />
        ))}
      </svg>

      {/* room plaques */}
      {zones.map((zone) => {
        const room = roomBySlug(zone.slug);
        if (!room) return null;
        return (
          <div
            key={zone.slug}
            className="zone-label absolute z-20"
            style={{
              left: `${zone.label.x}%`,
              top: `${zone.label.y}%`,
              opacity: shown === zone.slug ? 1 : undefined,
              transform: shown === zone.slug ? "none" : undefined,
            }}
          >
            <div className="flex items-stretch">
              <span
                className="w-[2px] rounded-full"
                style={{ background: room.ink }}
              />
              <div
                className="pl-2.5 pr-3 py-1.5 rounded-r-[10px] shadow-[0_10px_30px_-18px_rgba(20,27,52,0.65)] backdrop-blur-sm"
                style={{ background: "rgba(255,255,255,0.94)" }}
              >
                <p className="label text-ink whitespace-nowrap">{room.name}</p>
                <p className="label tnum text-slate-ink whitespace-nowrap mt-0.5">
                  {String(countInRoom(zone.slug)).padStart(2, "0")} products
                </p>
              </div>
            </div>
          </div>
        );
      })}

      {/* product hotspots */}
      {hotspots.map((spot) => {
        const product = productById(spot.id);
        if (!product) return null;
        return (
          <button
            key={spot.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onHotspotClick?.(spot.id);
            }}
            className="group absolute z-30 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            aria-label={`Preview ${product.name}`}
          >
            <span
              className={`relative flex items-center justify-center rounded-full bg-white text-blue ring-1 ring-blue/45 shadow-[0_10px_24px_-12px_rgba(20,27,52,0.7)] transition-transform duration-200 group-hover:scale-125 group-hover:ring-blue ${
                compact ? "h-5 w-5" : "h-6 w-6 hotspot-pulse"
              }`}
            >
              <Plus strokeWidth={2.6} className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} />
            </span>
            {!compact ? (
              <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[10px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {product.name.split(" ").slice(0, 3).join(" ")}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
