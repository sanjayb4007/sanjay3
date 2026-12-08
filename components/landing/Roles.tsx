"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { StageToken } from "@/lib/tokens";
import { Icon, SectionHead } from "./kit";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Role = {
  name: string;
  tone: StageToken;
  headline: string;
  before: string[];
  after: string[];
};

const ROLES: Role[] = [
  {
    name: "Founders",
    tone: "listen",
    headline: "See every customer the way they see you: as one company.",
    before: [
      "Asking five people for one answer",
      "Finding out about churn at renewal",
      "Pipeline reviews built on guesses",
    ],
    after: [
      "One story for every customer",
      "Risk shows up months earlier",
      "Deals that update themselves",
    ],
  },
  {
    name: "Sales",
    tone: "win",
    headline: "Spend the week selling, not typing.",
    before: [
      "Most of the week lost to admin",
      "Call notes gone by Friday",
      "Cold outreach with no context",
    ],
    after: [
      "Notes, decisions and next steps captured",
      "Signals tell you when to reach out",
      "Follow-ups drafted, ready to approve",
    ],
  },
  {
    name: "Marketing",
    tone: "reach",
    headline: "Talk to the people who actually use and love the product.",
    before: [
      "Lists built from stale data",
      "Campaigns guessing who cares",
      "No view past the handoff",
    ],
    after: [
      "Prospects by job, industry and location",
      "Campaigns built from real usage",
      "Replies tracked through to revenue",
    ],
  },
  {
    name: "Support",
    tone: "care",
    headline: "Know the deal before you answer the ticket.",
    before: [
      "Customers explaining it all again",
      "No idea what sales promised",
      "The same question answered 100 times",
    ],
    after: [
      "Full history on every ticket",
      "Promises from the sale, right there",
      "Simple questions answered by AI",
    ],
  },
  {
    name: "Success",
    tone: "grow",
    headline: "Grow accounts before they ever think of leaving.",
    before: [
      "Churn discovered at renewal",
      "Usage lives in another tool",
      "Every QBR prepared from scratch",
    ],
    after: [
      "Health from response, risk and usage",
      "Expansion signals sent to the owner",
      "Every answer saved and reused",
    ],
  },
];

export function Roles() {
  const [active, setActive] = useState(0);
  const role = ROLES[active];

  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div className="rounded-stage-sm bg-surface ring-1 ring-inset ring-rule lg:rounded-stage">
          <div className="shell py-16 lg:py-24">
            <SectionHead
              center
              title="Built for every seat at the table."
              sub="One story, read by everyone who works with the customer. Pick a seat to see what changes."
            />

            <div
              role="tablist"
              aria-label="Teams"
              className="mx-auto mt-10 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-2xl bg-canvas p-1.5 ring-1 ring-inset ring-rule"
            >
              {ROLES.map((r, i) => (
                <button
                  key={r.name}
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                  className={cn(
                    "relative h-11 rounded-xl px-5 text-[15px] font-medium transition-colors duration-300",
                    active === i ? "text-surface" : "text-ink-soft hover:text-ink",
                  )}
                >
                  {active === i ? (
                    <motion.span
                      layoutId="role-pill"
                      className="absolute inset-0 rounded-xl bg-brand-strong"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative">{r.name}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={role.name}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="mt-12"
              >
                <p className="t-h3 mx-auto max-w-[24ch] text-center text-ink">{role.headline}</p>

                <div className="mt-10 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
                  <div className="rounded-mock bg-canvas p-6 ring-1 ring-inset ring-rule lg:p-8">
                    <p className="text-[14px] font-medium text-ink-soft">Before</p>
                    <ul className="mt-4 space-y-3">
                      {role.before.map((b, i) => (
                        <motion.li
                          key={b}
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, ease: EASE, delay: 0.1 + i * 0.07 }}
                          className="flex items-start gap-3 text-[16px] leading-[1.45] text-ink-soft"
                        >
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-canvas text-ink-soft ring-1 ring-inset ring-rule">
                            <Icon name="minus" size={14} />
                          </span>
                          {b}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-center">
                    <motion.span
                      initial={{ scale: 0.6, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 }}
                      className={cn(
                        "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-strong text-surface",
                      )}
                    >
                      <span className="inline-flex rotate-90 md:rotate-0">
                        <Icon name="arrow" size={20} />
                      </span>
                    </motion.span>
                  </div>

                  <div className="rounded-mock bg-brand-tint p-6 lg:p-8">
                    <p className="text-[14px] font-medium text-brand-deep">With Maeosan</p>
                    <ul className="mt-4 space-y-3">
                      {role.after.map((a, i) => (
                        <motion.li
                          key={a}
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, ease: EASE, delay: 0.25 + i * 0.07 }}
                          className="flex items-start gap-3 text-[16px] font-medium leading-[1.45] text-ink"
                        >
                          <span
                            className={cn(
                              "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-strong text-surface",
                            )}
                          >
                            <Icon name="check" size={14} />
                          </span>
                          {a}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
