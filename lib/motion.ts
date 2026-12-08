import type { Transition, Variants } from "motion/react";

/** The single easing curve used across the whole site. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DUR = { fast: 0.5, base: 0.65, slow: 0.8 } as const;

export const ease: Transition = { duration: DUR.base, ease: EASE };

/** Shared viewport config for scroll reveals: fires once, never on every pass. */
export const inView = { once: true, amount: 0.35 } as const;
export const inViewLoose = { once: true, amount: 0.2 } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: ease },
};

export const fadeUpSmall: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: DUR.fast, ease: EASE } },
};

export const stagger = (staggerChildren = 0.07, delayChildren = 0): Variants => ({
  hidden: {},
  shown: { transition: { staggerChildren, delayChildren } },
});

/** Tags "stamp" in rather than sliding. */
export const stamp: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  shown: { opacity: 1, scale: 1, transition: { duration: DUR.fast, ease: EASE } },
};
