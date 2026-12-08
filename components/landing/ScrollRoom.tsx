"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Rooms grow into place as they arrive: a little smaller and lower while they
 * enter from the bottom of the screen, full size by the time they settle.
 * Not used on the pinned sections, whose sticky stage must not be scaled.
 */
export function ScrollRoom({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0.92, 1]);
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], reduced ? [1, 1] : [0.4, 1]);

  return (
    <motion.div ref={ref} style={{ scale, y, opacity, transformOrigin: "50% 0%" }}>
      {children}
    </motion.div>
  );
}
