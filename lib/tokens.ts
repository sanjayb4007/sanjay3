/**
 * Single source of truth for the palette. `tailwind.config.ts` imports this,
 * and so does any component that must pass a colour into SVG. No component
 * ever writes a raw hex value.
 */

/**
 * Stage `text` tokens sit at >= 5.2:1 on their own tint, on white and on the
 * canvas. That is deliberate headroom over the 4.5:1 AA floor, so text still
 * passes mid-transition, when a fading element blends toward its background.
 */
export const STAGE_TOKENS = {
  listen: { solid: "#0081FB", tint: "#EAF4FF", text: "#0063C1" },
  win: { solid: "#6A5AE0", tint: "#F1EFFD", text: "#5F51CA" },
  reach: { solid: "#F0663E", tint: "#FFF0EA", text: "#A8472B" },
  care: { solid: "#0FA68E", tint: "#E7F6F2", text: "#0A7161" },
  grow: { solid: "#E9A214", tint: "#FDF5E3", text: "#875E0C" },
} as const;

export const CORE_TOKENS = {
  brand: "#0081FB",
  brandStrong: "#0073E0",
  brandDeep: "#0063C2",
  brandTint: "#EAF4FF",
  ink: "#1C2A33",
  /** The only safe colour for body text other than ink: 5.50:1 on white. */
  inkSoft: "#5B6B78",
  /** 3.69:1. Large text only (>= 24px), never a label, chip or eyebrow. */
  inkDim: "#788793",
  /** 2.52:1. Rules, dividers and fills. Never text, never a meaningful icon. */
  inkFaint: "#94A3AE",
  /** Deep rooms. White on navy is 16:1, brand-tint on navy 14:1. */
  navy: "#0A1E3B",
  navySoft: "#12305A",
  canvas: "#FBFCFE",
  surface: "#FFFFFF",
  rule: "#E4E9EE",
} as const;

export type StageToken = keyof typeof STAGE_TOKENS;
