"use client";

import { useId, useState } from "react";
import { motion } from "motion/react";
import { SectionHead } from "./kit";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { HOME_FAQ } from "@/lib/content/faq";



type QAItem = { q: string; a: string };

export function Faq({
  items = HOME_FAQ,
  title = "Questions, answered.",
  sub = "Anything else? Join the waitlist and ask us directly.",
  tinted = false,
}: {
  items?: QAItem[];
  title?: string;
  sub?: string;
  /** Sit on a light-blue room instead of white. */
  tinted?: boolean;
} = {}) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
      <div
        className={cn(
          "rounded-stage-sm py-16 lg:rounded-stage lg:py-24",
          tinted ? "bg-brand-tint" : "bg-surface ring-1 ring-inset ring-rule",
        )}
      >
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHead title={title} sub={sub} />
        </div>

        <ul className="space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={item.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.05 }}
                className={cn(
                  "rounded-2xl ring-1 ring-inset transition-colors duration-300",
                  isOpen
                    ? tinted
                      ? "bg-surface ring-brand"
                      : "bg-brand-tint ring-brand-tint"
                    : "bg-surface ring-rule hover:bg-canvas",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-4 px-6 py-5 text-left"
                >
                  <span className="flex-1 text-[17px] font-medium text-ink">{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-300",
                      isOpen ? "bg-brand-strong text-surface" : "bg-brand-tint text-brand-deep",
                    )}
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </motion.span>
                </button>
                {/* Every answer stays in the page, folded shut when closed, so
                    search engines and AI assistants can read all of them. */}
                <motion.div
                  id={`${uid}-${i}`}
                  initial={false}
                  animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="overflow-hidden"
                  inert={!isOpen}
                >
                  <p className="px-6 pb-6 text-[16px] leading-[1.6] text-ink-soft">{item.a}</p>
                </motion.div>
              </motion.li>
            );
          })}
        </ul>
      </div>
      </div>
      </div>
    </section>
  );
}
