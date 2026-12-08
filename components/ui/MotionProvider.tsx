"use client";

import { MotionConfig } from "motion/react";
import { EASE, DUR } from "@/lib/motion";

/**
 * `reducedMotion="user"` makes every motion component on the page skip
 * transform and layout animations when the visitor asks for reduced motion,
 * keeping opacity only. The CSS media query cannot do this on its own,
 * because Motion drives transforms from JavaScript rather than CSS.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: DUR.base, ease: EASE }}>
      {children}
    </MotionConfig>
  );
}
