"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Icon } from "@/components/landing/kit";
import { JOIN_ANCHOR } from "@/lib/nav";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * The opening room of every inner page. Each page picks its own theme, so no
 * two open the same way, and the homepage keeps navy for itself:
 *
 * - sky:   light blue, dark type. Calm, for the Product page.
 * - lilac: flat pale violet, no gradient, dark type. For the Tour.
 * - paper: white, dark type, blue accents. Plain, for Pricing.
 *
 * The Tour also gets its own layout, "search": the title, then the demo,
 * with the buttons underneath it, like a search page.
 *
 * Wrap the highlighted words of a title in `<span className="hero-accent">`;
 * the theme decides their colour.
 */
export type HeroTheme = "sky" | "lilac" | "paper";

const THEMES: Record<
  HeroTheme,
  {
    room: string;
    bg: (x: string) => string;
    title: string;
    sub: string;
    primary: string;
    secondary: string;
  }
> = {
  sky: {
    room: "[&_.hero-accent]:text-brand-strong",
    bg: (x) =>
      `radial-gradient(50% 70% at ${x} 30%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 70%), linear-gradient(180deg, #DCEEFF 0%, #EEF6FF 100%)`,
    title: "text-ink",
    sub: "text-ink-soft",
    primary: "bg-brand-strong text-surface hover:bg-brand-deep",
    secondary: "text-ink ring-1 ring-inset ring-ink/15 hover:bg-white/70",
  },
  lilac: {
    room: "[&_.hero-accent]:text-stage-win-text",
    bg: () => "#F1EFFD",
    title: "text-ink",
    sub: "text-ink-soft",
    primary: "bg-stage-win-text text-surface hover:bg-[#4B3FB0]",
    secondary: "text-ink ring-1 ring-inset ring-ink/15 hover:bg-white/70",
  },
  paper: {
    room: "ring-1 ring-inset ring-rule [&_.hero-accent]:text-brand-strong",
    bg: (x) =>
      `radial-gradient(45% 55% at ${x} 0%, rgba(0,129,251,0.10) 0%, rgba(0,129,251,0) 70%), linear-gradient(180deg, #FFFFFF 0%, #F5F7FA 100%)`,
    title: "text-ink",
    sub: "text-ink-soft",
    primary: "bg-brand-strong text-surface hover:bg-brand-deep",
    secondary: "text-ink ring-1 ring-inset ring-rule hover:bg-canvas",
  },
};

export function PageHero({
  title,
  sub,
  theme,
  layout = "split",
  secondary,
  children,
}: {
  title: React.ReactNode;
  sub: string;
  theme: HeroTheme;
  /**
   * split:   copy beside the visual.
   * center:  centred copy, the visual underneath.
   * stacked: title on the left, sub and buttons on the right, visual below.
   * search:  centred title, the visual straight under it, buttons last.
   */
  layout?: "split" | "center" | "stacked" | "search";
  secondary?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const t = THEMES[theme];
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -60]);
  const lightX = useTransform(scrollYProgress, [0, 1], layout === "split" ? ["75%", "45%"] : ["50%", "50%"]);
  const background = useTransform(lightX, (x) => t.bg(x));

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: reduced ? 0 : delay },
  });

  const search = layout === "search";
  const center = layout === "center" || search;
  const stacked = layout === "stacked";

  const buttons = (
    <motion.div {...rise(0.18)} className={cn("mt-9 flex flex-wrap items-center gap-3", center && "justify-center", stacked && "mt-7", search && "mt-2")}>
      <Link
        href={JOIN_ANCHOR}
        className={cn(
          "inline-flex h-12 items-center gap-2 rounded-xl px-5 text-[16px] font-medium transition-colors duration-200 ease-brand",
          t.primary,
        )}
      >
        Join the waitlist <Icon name="arrow" size={18} />
      </Link>
      {secondary ? (
        <Link
          href={secondary.href}
          className={cn(
            "inline-flex h-12 items-center rounded-xl px-5 text-[16px] font-medium transition-colors duration-200 ease-brand",
            t.secondary,
          )}
        >
          {secondary.label}
        </Link>
      ) : null}
    </motion.div>
  );

  const subText = (
    <motion.p
      {...rise(0.1)}
      className={cn(
        "text-[18px] leading-[1.55] lg:text-[20px]",
        t.sub,
        !stacked && "mt-6 max-w-[50ch]",
        center && "mx-auto",
        stacked && "max-w-[44ch]",
      )}
    >
      {sub}
    </motion.p>
  );

  return (
    <section ref={ref} className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <motion.div style={{ background }} className={cn("overflow-hidden rounded-stage-sm lg:rounded-stage", t.room)}>
          <div
            className={cn(
              "shell py-16 lg:py-24",
              layout === "split" && "grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14",
            )}
          >
            {stacked ? (
              <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
                <motion.h1 {...rise(0)} className={cn("t-h1 text-[clamp(44px,6vw,88px)]", t.title)}>
                  {title}
                </motion.h1>
                <div className="lg:pb-3">
                  {subText}
                  {buttons}
                </div>
              </div>
            ) : (
              <div className={cn(center && "mx-auto max-w-[860px] text-center")}>
                <motion.h1 {...rise(0)} className={cn("t-h1 text-[clamp(40px,5.2vw,74px)]", t.title)}>
                  {title}
                </motion.h1>
                {subText}
                {search ? null : buttons}
              </div>
            )}

            {children ? (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: reduced ? 0 : 0.25 }}
                style={{ y: visualY }}
                className={cn(
                  "min-w-0",
                  center && !search && "mx-auto mt-14 max-w-[1080px] lg:mt-16",
                  search && "mx-auto mt-10 max-w-[1080px] lg:mt-12",
                  stacked && "mt-14 lg:mt-20",
                )}
              >
                {children}
              </motion.div>
            ) : null}
            {search ? buttons : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
