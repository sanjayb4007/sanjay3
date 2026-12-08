import type { Config } from "tailwindcss";
import { CORE_TOKENS, STAGE_TOKENS } from "./lib/tokens";

/**
 * Accessibility note: the raw stage `solid` colours do not reach WCAG AA as
 * text (Listen 3.41:1, Reach 2.83:1, Care 2.75:1, Grow 2.01:1 on their own
 * tints). Each stage therefore carries a darkened `text` token (>= 4.5:1 on
 * both its tint and white), which is what all stage-coloured TEXT uses.
 * `solid` is reserved for fills, bars and meters.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: CORE_TOKENS.brand,
          // White on #0081FB is only 3.80:1, so filled buttons use `strong`
          // (4.64:1) and darken to `deep` on hover.
          strong: CORE_TOKENS.brandStrong,
          deep: CORE_TOKENS.brandDeep,
          tint: CORE_TOKENS.brandTint,
        },
        ink: {
          DEFAULT: CORE_TOKENS.ink,
          soft: CORE_TOKENS.inkSoft,
          dim: CORE_TOKENS.inkDim, // large inactive text only (>= 24px), 3.25:1
          faint: CORE_TOKENS.inkFaint, // decorative only, 2.52:1
        },
        navy: { DEFAULT: CORE_TOKENS.navy, soft: CORE_TOKENS.navySoft },
        canvas: CORE_TOKENS.canvas,
        surface: CORE_TOKENS.surface,
        rule: CORE_TOKENS.rule,
        stage: STAGE_TOKENS,
      },
      fontFamily: { sans: ["var(--font-outfit)", "system-ui", "sans-serif"] },
      borderRadius: {
        tag: "8px",
        mock: "22px",
        "mock-lg": "28px",
        // The StagePanel room. 40px at full size; tighter on small screens,
        // where a 40px curve eats most of a 328px-wide card.
        stage: "40px",
        "stage-sm": "28px",
      },
      boxShadow: {
        mock: "0 1px 2px rgba(28,42,51,.06), 0 12px 32px -12px rgba(28,42,51,.14)",
        "mock-sm": "0 1px 2px rgba(28,42,51,.06), 0 6px 16px -8px rgba(28,42,51,.12)",
        nav: "0 1px 2px rgba(28,42,51,.04), 0 8px 24px -16px rgba(28,42,51,.18)",
      },
      maxWidth: { shell: "1240px", copy: "60ch" },
      transitionTimingFunction: { brand: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};

export default config;
