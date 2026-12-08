"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { EASE } from "@/lib/motion";

const ROWS: Array<{ tool: string; instead: string }> = [
  { tool: "CRM", instead: "A record of every person and company that builds itself" },
  { tool: "Prospect database", instead: "Prospects by job, industry and location, with buying signals" },
  { tool: "Sales engagement", instead: "Follow-ups and campaigns drafted by AI, sent when you approve" },
  { tool: "Meeting notes", instead: "Calls recorded and summarized, decisions kept on the deal" },
  { tool: "Help desk", instead: "One inbox for every channel, AI answers, people on the hard ones" },
  { tool: "Customer success", instead: "Health from response, churn risk and usage, before renewal" },
];

/**
 * What it replaces, for the buyer doing the maths. Flat navy, typographic
 * rows separated by hairlines. The big number counts the stack down from
 * eight tools to one as you scroll.
 */
export function ReplaceStack() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const count = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [8, 1], { clamp: true });
  const label = useTransform(count, (n) => String(Math.round(n)));
  const unit = useTransform(count, (n): string => (Math.round(n) === 1 ? "flow" : "tools"));

  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div className="rounded-stage-sm bg-navy lg:rounded-stage">
          <div ref={ref} className="shell grid gap-12 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-24">
            <div className="lg:sticky lg:top-[120px] lg:self-start">
              <p className="tnum flex items-baseline gap-3 text-surface">
                <motion.span className="text-[clamp(96px,12vw,160px)] font-medium leading-[0.9] tracking-[-0.05em]">
                  {label}
                </motion.span>
                <motion.span className="text-[28px] font-medium tracking-[-0.02em] text-[#7CC0FF]">
                  {unit}
                </motion.span>
              </p>
              <h2 className="t-h3 mt-8 max-w-[18ch] text-surface">
                One flow does the work of the whole stack.
              </h2>
              <p className="mt-5 max-w-[42ch] text-[17px] leading-[1.55] text-brand-tint/85">
                Teams without one platform juggle eight tools on average. Maeosan covers the job
                of each one, around a single shared memory.
              </p>
            </div>

            <ul>
              {ROWS.map((r, i) => (
                <motion.li
                  key={r.tool}
                  initial="hidden"
                  whileInView="shown"
                  viewport={{ once: true, amount: 0.8 }}
                  className="grid gap-2 border-t border-surface/15 py-7 last:border-b sm:grid-cols-[180px_1fr] sm:gap-8"
                >
                  <motion.p
                    variants={{
                      hidden: { opacity: 1 },
                      shown: { opacity: 0.45, transition: { duration: 0.6, delay: 0.25 } },
                    }}
                    className="text-[15px] font-medium text-brand-tint"
                  >
                    <span className="tnum mr-3 text-brand-tint/60">0{i + 1}</span>
                    <span className="line-through decoration-brand-tint/50">{r.tool}</span>
                  </motion.p>
                  <motion.p
                    variants={{
                      hidden: { opacity: 0, x: 30 },
                      shown: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE, delay: 0.1 } },
                    }}
                    className="text-[20px] font-medium leading-[1.35] tracking-[-0.015em] text-surface lg:text-[22px]"
                  >
                    {r.instead}
                  </motion.p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
