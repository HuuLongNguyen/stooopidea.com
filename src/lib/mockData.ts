// mockData.ts — used only as a typed reference / local fallback.
// The canonical data lives in Supabase (see supabase/schema.sql).

// Re-export the DB product type as the canonical Product type used throughout the UI.
export type { DbProduct as Product } from "@/lib/supabase";

// The svg_key values that exist in ProductSvg.tsx
export const SVG_KEYS = [
  "robot-crying",
  "empty-canvas",
  "blockchain-todo",
  "confused-pet",
  "sad-cart",
  "napkin-math",
] as const;

export type SvgKey = (typeof SVG_KEYS)[number];

/** Pick a random SVG key — used when submitting a new project. */
export function randomSvgKey(): SvgKey {
  return SVG_KEYS[Math.floor(Math.random() * SVG_KEYS.length)];
}
