import type { StageKey } from "./cast";

/**
 * Tailwind cannot build class names at runtime, so every stage style is
 * enumerated here. One stage owns one colour everywhere it appears.
 */
type StageClasses = {
  text: string;
  tintBg: string;
  solidBg: string;
  /**
   * The darkened `text` token used as a FILL. White on a stage `solid` ranges
   * from 2.18:1 (Grow) to 5.06:1 (Win), so a solid fill cannot carry white
   * text across all five. This one clears 5.7:1 on every stage.
   */
  textBg: string;
  solidText: string;
  solidBorder: string;
  ring: string;
};

export const STAGE_CLASS: Record<StageKey, StageClasses> = {
  listen: {
    text: "text-stage-listen-text",
    textBg: "bg-stage-listen-text",
    tintBg: "bg-stage-listen-tint",
    solidBg: "bg-stage-listen-solid",
    solidText: "text-stage-listen-solid",
    solidBorder: "border-stage-listen-solid",
    ring: "ring-stage-listen-solid",
  },
  win: {
    text: "text-stage-win-text",
    textBg: "bg-stage-win-text",
    tintBg: "bg-stage-win-tint",
    solidBg: "bg-stage-win-solid",
    solidText: "text-stage-win-solid",
    solidBorder: "border-stage-win-solid",
    ring: "ring-stage-win-solid",
  },
  reach: {
    text: "text-stage-reach-text",
    textBg: "bg-stage-reach-text",
    tintBg: "bg-stage-reach-tint",
    solidBg: "bg-stage-reach-solid",
    solidText: "text-stage-reach-solid",
    solidBorder: "border-stage-reach-solid",
    ring: "ring-stage-reach-solid",
  },
  care: {
    text: "text-stage-care-text",
    textBg: "bg-stage-care-text",
    tintBg: "bg-stage-care-tint",
    solidBg: "bg-stage-care-solid",
    solidText: "text-stage-care-solid",
    solidBorder: "border-stage-care-solid",
    ring: "ring-stage-care-solid",
  },
  grow: {
    text: "text-stage-grow-text",
    textBg: "bg-stage-grow-text",
    tintBg: "bg-stage-grow-tint",
    solidBg: "bg-stage-grow-solid",
    solidText: "text-stage-grow-solid",
    solidBorder: "border-stage-grow-solid",
    ring: "ring-stage-grow-solid",
  },
};
