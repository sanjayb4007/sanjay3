"use client";

import { motion } from "motion/react";
import { EASE } from "@/lib/motion";
import type { StageToken } from "@/lib/tokens";
import { cn } from "@/lib/cn";

/* --------------------------------------------------------------------------
   Shared building blocks for the homepage. No eyebrows, no status dots:
   every label is a word in a pill, every heading stands on its own.
   -------------------------------------------------------------------------- */

export type Tone = StageToken | "neutral" | "brand";

const PILL: Record<Tone, string> = {
  listen: "bg-stage-listen-tint text-stage-listen-text",
  win: "bg-stage-win-tint text-stage-win-text",
  reach: "bg-stage-reach-tint text-stage-reach-text",
  care: "bg-stage-care-tint text-stage-care-text",
  grow: "bg-stage-grow-tint text-stage-grow-text",
  brand: "bg-brand-tint text-brand-deep",
  neutral: "bg-canvas text-ink-soft ring-1 ring-inset ring-rule",
};

export const FILL: Record<StageToken, string> = {
  listen: "bg-stage-listen-solid",
  win: "bg-stage-win-solid",
  reach: "bg-stage-reach-solid",
  care: "bg-stage-care-solid",
  grow: "bg-stage-grow-solid",
};

export const TINT: Record<StageToken, string> = {
  listen: "bg-stage-listen-tint",
  win: "bg-stage-win-tint",
  reach: "bg-stage-reach-tint",
  care: "bg-stage-care-tint",
  grow: "bg-stage-grow-tint",
};

/** The darkened text token used as a fill, so white on it always passes AA. */
export const STRONG: Record<StageToken, string> = {
  listen: "bg-stage-listen-text",
  win: "bg-stage-win-text",
  reach: "bg-stage-reach-text",
  care: "bg-stage-care-text",
  grow: "bg-stage-grow-text",
};

export const TEXT: Record<StageToken, string> = {
  listen: "text-stage-listen-text",
  win: "text-stage-win-text",
  reach: "text-stage-reach-text",
  care: "text-stage-care-text",
  grow: "text-stage-grow-text",
};

export function Pill({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded-md px-2 text-[12px] font-medium",
        PILL[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const AVATAR_TONES: StageToken[] = ["listen", "win", "reach", "care", "grow"];

export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
  const tone = AVATAR_TONES[name.length % AVATAR_TONES.length];
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-medium",
        TINT[tone],
        TEXT[tone],
      )}
    >
      {initials}
    </span>
  );
}

/** A product window: brand crumb on the left, optional actions on the right. */
export function AppFrame({
  crumb,
  right,
  children,
  className,
}: {
  crumb: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-mock border border-rule bg-surface shadow-mock",
        className,
      )}
    >
      <div className="flex h-12 items-center gap-2 border-b border-rule px-4 sm:px-5">
        <span className="text-[14px] font-medium tracking-[-0.02em] text-brand">maeosan</span>
        <span className="text-[14px] text-ink-faint">/</span>
        <span className="truncate text-[14px] text-ink-soft">{crumb}</span>
        {right ? <div className="ml-auto flex items-center gap-2">{right}</div> : null}
      </div>
      {children}
    </div>
  );
}

/**
 * Section heading. The words rise out of a mask one after another, the one
 * piece of type motion on the page, so it stays special.
 */
export function SectionHead({
  title,
  sub,
  center = false,
  className,
  invert = false,
}: {
  title: string;
  sub?: string;
  center?: boolean;
  className?: string;
  invert?: boolean;
}) {
  const words = title.split(" ");
  return (
    <div className={cn(center && "mx-auto text-center", "max-w-[760px]", className)}>
      <motion.h2
        className={cn("t-h2", invert ? "text-surface" : "text-ink")}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ staggerChildren: 0.045 }}
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "105%" },
                shown: { y: "0%", transition: { duration: 0.7, ease: EASE } },
              }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </motion.h2>
      {sub ? (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.25 }}
          className={cn(
            "mt-5 text-[18px] leading-[1.55] lg:text-[19px]",
            center && "mx-auto",
            "max-w-[56ch]",
            invert ? "text-brand-tint" : "text-ink-soft",
          )}
        >
          {sub}
        </motion.p>
      ) : null}
    </div>
  );
}

/* Icons: one stroke weight, one size grid. ------------------------------- */

const ICON_PATHS = {
  home: "M3 9.5 10 4l7 5.5V16a1 1 0 0 1-1 1h-3.5v-4.5h-5V17H4a1 1 0 0 1-1-1V9.5Z",
  leads: "M7 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 8a5 5 0 0 1 10 0M14 8.5a2.5 2.5 0 1 0 0-5M18 17a4 4 0 0 0-3-3.9",
  accounts: "M3 17V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v12M12 8h4a1 1 0 0 1 1 1v8M2 17h16M6 7.5h3M6 10.5h3M6 13.5h3",
  deals: "M3 6h14M3 10h14M3 14h9",
  inbox: "M3 11h4l1.5 2.5h3L13 11h4M4.5 4.5h11L17 11v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5l1.5-6.5Z",
  campaign: "M3 8v4l9 4V4L3 8Zm9 0h2a2 2 0 0 1 0 4h-2M5.5 12.8 7 17h2l-1-3.8",
  health: "M2 10h3.5L8 5l4 10 2.5-5H18",
  check: "M4.5 10.5 8 14l7.5-8",
  arrow: "M4 10h11m-4.5-4.5L15 10l-4.5 4.5",
  search: "M9 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm4.5-1.5L17 17",
  filter: "M3 5h14M6 10h8M8.5 15h3",
  spark: "M10 2.5v4M10 13.5v4M2.5 10h4M13.5 10h4M5 5l2.2 2.2M12.8 12.8 15 15M15 5l-2.2 2.2M7.2 12.8 5 15",
  mail: "M3 5h14v10H3V5Zm0 .5 7 5.5 7-5.5",
  phone: "M5 3h3l1.5 4-2 1.2a9 9 0 0 0 4.3 4.3L13 10.5l4 1.5v3a2 2 0 0 1-2 2A13 13 0 0 1 3 5a2 2 0 0 1 2-2Z",
  calendar: "M3.5 5.5h13v11h-13v-11ZM3.5 9h13M7 3.5v3M13 3.5v3",
  video: "M3 6h9v8H3V6Zm9 3 5-3v8l-5-3",
  chat: "M4 4h12v9H8l-4 3V4Z",
  ticket: "M3 6h14v3a1.5 1.5 0 0 0 0 3v3H3v-3a1.5 1.5 0 0 0 0-3V6Z",
  flag: "M4 17V3m0 1h10l-2 3.5 2 3.5H4",
  person: "M10 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 8a6 6 0 0 1 12 0",
  minus: "M5 10h10",
  doc: "M5 2.5h6.5L15 6v11.5H5V2.5ZM11 2.5V6.5h4M7.5 10h5M7.5 13h5",
} as const;

export type IconName = keyof typeof ICON_PATHS;

export function Icon({
  name,
  size = 18,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d={ICON_PATHS[name]}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A thin horizontal meter that fills when it scrolls into view. */
export function Meter({
  value,
  tone = "listen",
  delay = 0,
  className,
}: {
  value: number;
  tone?: StageToken;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={cn("block h-1.5 w-full overflow-hidden rounded-full bg-rule", className)}>
      <motion.span
        className={cn("block h-full origin-left rounded-full", FILL[tone])}
        style={{ width: `${value}%` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, ease: EASE, delay }}
      />
    </span>
  );
}

