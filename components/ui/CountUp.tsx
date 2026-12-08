"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

/** Close enough to the shared cubic-bezier [0.22, 1, 0.36, 1] for numerals. */
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function CountUp({
  to,
  from = 0,
  duration = 1.2,
  format,
  className,
  delay = 0,
}: {
  to: number;
  from?: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(reduced ? to : from);

  // Jumped past without ever intersecting (anchor link, restored scroll):
  // show the final value rather than a stuck zero.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().bottom < 0) setValue(to);
  }, [to]);

  useEffect(() => {
    if (!seen) return;
    if (reduced) {
      setValue(to);
      return;
    }
    let raf = 0;
    let start = 0;
    const run = (now: number) => {
      if (!start) start = now;
      const elapsed = (now - start) / 1000 - delay;
      if (elapsed < 0) {
        raf = requestAnimationFrame(run);
        return;
      }
      const t = Math.min(1, elapsed / duration);
      setValue(from + (to - from) * easeOut(t));
      if (t < 1) raf = requestAnimationFrame(run);
      else setValue(to);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduced, to, from, duration, delay]);

  const text = format ? format(value) : String(Math.round(value));
  return (
    <span ref={ref} className={cn("tnum", className)}>
      {text}
    </span>
  );
}
