"use client";

import { motion } from "motion/react";
import { CountUp } from "@/components/ui/CountUp";
import { SectionHead } from "./kit";
import { EASE } from "@/lib/motion";

const STATS = [
  {
    to: 56,
    suffix: "%",
    line: "of customers often repeat themselves to different people.",
    source: "Salesforce",
  },
  {
    to: 8,
    suffix: "",
    line: "tools, on average, for sales teams without one platform.",
    source: "Salesforce",
  },
  {
    to: 40,
    suffix: "%",
    line: "of a rep's week is spent actually selling.",
    source: "Salesforce",
  },
  {
    to: 22.5,
    suffix: "%",
    decimals: 1,
    line: "of B2B contact data goes out of date every year.",
    source: "Industry research",
  },
];

const TEAMS = ["Marketing", "Sales", "Onboarding", "Support", "Renewal"];

export function Problem() {
  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div className="rounded-stage-sm bg-brand-tint lg:rounded-stage">
          <div className="shell py-16 lg:py-24">
            <SectionHead
              title="Your customer talks to one company. You answer as five."
              sub="Every team got its own tool, and every tool keeps its own small piece of the customer. Each handoff is a place where what they said gets lost."
            />

            <div className="mt-12 flex flex-wrap gap-2.5">
              {TEAMS.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
                  className="inline-flex h-11 items-center gap-2.5 rounded-xl border border-rule bg-surface pl-4 pr-2 text-[15px] text-ink"
                >
                  {t}
                  <span className="rounded-md bg-stage-reach-tint px-2 py-1 text-[12px] font-medium text-stage-reach-text">
                    {i === 0 ? "first ask" : `asked again`}
                  </span>
                </motion.span>
              ))}
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.line}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
                  className="flex flex-col rounded-2xl bg-surface p-6 shadow-mock-sm ring-1 ring-inset ring-rule"
                >
                  <p className="t-stat text-[56px] text-ink lg:text-[64px]">
                    <CountUp
                      to={s.to}
                      delay={i * 0.1}
                      format={(n) => (s.decimals ? n.toFixed(1) : String(Math.round(n)))}
                    />
                    <span className="text-ink-dim">{s.suffix}</span>
                  </p>
                  <p className="mt-4 flex-1 text-[16px] leading-[1.5] text-ink">{s.line}</p>
                  <p className="mt-5 text-[13px] text-ink-soft">Source: {s.source}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
