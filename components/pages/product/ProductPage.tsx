"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

/* ----------------------------------------------------------- hero visual */

const MAP = [
  { stage: "Listen", tone: "bg-stage-listen-solid", tint: "bg-stage-listen-tint", text: "text-stage-listen-text", items: ["Connect tools", "Auto-built history", "Find prospects"] },
  { stage: "Win", tone: "bg-stage-win-solid", tint: "bg-stage-win-tint", text: "text-stage-win-text", items: ["Buying signals", "Meeting copilot", "Deal manager"] },
  { stage: "Reach", tone: "bg-stage-reach-solid", tint: "bg-stage-reach-tint", text: "text-stage-reach-text", items: ["AI follow-ups", "Email campaigns", "Reply tracking"] },
  { stage: "Care", tone: "bg-stage-care-solid", tint: "bg-stage-care-tint", text: "text-stage-care-text", items: ["Unified inbox", "AI answers", "Suggested fix"] },
  { stage: "Grow", tone: "bg-stage-grow-solid", tint: "bg-stage-grow-tint", text: "text-stage-grow-text", items: ["Learning knowledge", "Customer health", "Usage campaigns"] },
];

/** Five stages, one row each; the light walks down the flow and starts again. */
export function ProductMap() {
  const reduced = useReducedMotion();
  const [on, setOn] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setOn((n) => (n + 1) % MAP.length), 1800);
    return () => clearInterval(t);
  }, [reduced]);

  return (
    <div className="rounded-[24px] bg-surface p-3 shadow-mock sm:p-4">
      {MAP.map((row, i) => {
        const lit = i === on;
        return (
          <div
            key={row.stage}
            className={cn(
              "flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors duration-500 ease-brand",
              lit ? row.tint : "bg-transparent",
            )}
          >
            <span className={cn("h-9 w-1.5 shrink-0 rounded-full transition-opacity duration-500", row.tone, lit ? "opacity-100" : "opacity-30")} />
            <span className={cn("w-16 shrink-0 text-[16px] font-medium transition-colors duration-500", lit ? row.text : "text-ink")}>
              {row.stage}
            </span>
            <span className="flex min-w-0 flex-wrap gap-1.5">
              {row.items.map((it) => (
                <span
                  key={it}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-[13px] font-medium transition-colors duration-500",
                    lit ? "bg-surface text-ink" : "bg-canvas text-ink-soft",
                  )}
                >
                  {it}
                </span>
              ))}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------------- trust */

const TRUST = [
  { n: "01", title: "Nothing sends without a person.", line: "AI drafts the follow-ups and the campaigns. Someone on your team approves each one." },
  { n: "02", title: "Every field shows its source.", line: "A date, a promise, a phone number: each one links back to the email or call it came from." },
  { n: "03", title: "Hard problems go to humans.", line: "Urgent or complex tickets skip the AI and land with a person, already briefed." },
];

export function Trust() {
  const reduced = useReducedMotion();
  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div className="rounded-stage-sm bg-navy py-16 lg:rounded-stage lg:py-24">
          <div className="shell">
            <h2 className="t-h2 max-w-[16ch] text-surface">
              AI does the work. <span className="text-[#7CC0FF]">People make the calls.</span>
            </h2>
            <div className="mt-14 divide-y divide-white/15 border-y border-white/15">
              {TRUST.map((t, i) => (
                <motion.div
                  key={t.n}
                  initial={{ opacity: 0, x: reduced ? 0 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                  className="grid gap-4 py-8 lg:grid-cols-[90px_1fr_1fr] lg:items-baseline lg:gap-10 lg:py-10"
                >
                  <span className="tnum text-[18px] font-medium text-[#7CC0FF]">{t.n}</span>
                  <p className="text-[clamp(24px,2.4vw,34px)] font-medium leading-[1.15] tracking-[-0.03em] text-surface">{t.title}</p>
                  <p className="text-[17px] leading-[1.6] text-brand-tint">{t.line}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
