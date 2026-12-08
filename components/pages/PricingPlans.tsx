"use client";

import Link from "next/link";
import { PRICING_FAQ } from "@/lib/content/faq";
import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/landing/kit";
import { JOIN_ANCHOR } from "@/lib/nav";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Plan = {
  name: string;
  who: string;
  price: string;
  priceNote: string;
  lead?: string;
  items: string[];
  featured?: boolean;
};

/**
 * No numbers yet, on purpose: prices are being set with the first customers.
 * Each plan says what it includes and how its price will be set.
 */
const PLANS: Plan[] = [
  {
    name: "Starter",
    who: "For founders and small teams finding their first customers.",
    price: "Beta price",
    priceNote: "shown to you before you pay anything",
    items: [
      "Connect email, calendar, calls and chat",
      "History built for every person and company",
      "Find prospects by job, industry and location",
      "Meeting notes with the decisions kept",
    ],
  },
  {
    name: "Team",
    who: "For revenue teams that sell, support and renew together.",
    price: "Founding price",
    priceNote: "shared before you commit",
    lead: "Everything in Starter, plus",
    items: [
      "Buying signals: funding, expansion, intent",
      "AI follow-ups you approve before sending",
      "Email campaigns with reply tracking",
      "One inbox, with AI answers and escalation",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    who: "For companies running the whole customer journey in one flow.",
    price: "Custom plan",
    priceNote: "built around your team's size and setup",
    lead: "Everything in Team, plus",
    items: [
      "Customer health: response, churn risk, usage",
      "Campaigns built from how customers use you",
      "Custom reports and automations",
      "Guided onboarding for your whole team",
    ],
  },
];

/** The three plans, made for the white Pricing hero. Team is the blue one. */
export function PlanCards() {
  const reduced = useReducedMotion();
  return (
    <div className="grid gap-4 text-left lg:grid-cols-3 lg:items-stretch lg:gap-5">
      {PLANS.map((p, i) => (
        <motion.article
          key={p.name}
          initial={{ opacity: 0, y: reduced ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: reduced ? 0 : 0.4 + i * 0.12 }}
          whileHover={reduced ? undefined : { y: -6 }}
          className={cn(
            "flex flex-col rounded-[24px] p-7 sm:p-8",
            p.featured ? "bg-brand-strong shadow-mock lg:-my-4 lg:py-12" : "bg-surface ring-1 ring-inset ring-rule",
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className={cn("text-[22px] font-medium tracking-[-0.02em]", p.featured ? "text-surface" : "text-ink")}>{p.name}</h2>
            {p.featured ? (
              <span className="rounded-md bg-surface px-2 py-1 text-[12px] font-medium text-brand-deep">Built for revenue teams</span>
            ) : null}
          </div>
          <p className={cn("mt-2 min-h-[48px] text-[15px] leading-[1.5]", p.featured ? "text-surface" : "text-ink-soft")}>{p.who}</p>

          <div className={cn("mt-6 border-t pt-6", p.featured ? "border-white/25" : "border-rule")}>
            <p className={cn("text-[clamp(30px,2.8vw,40px)] font-medium leading-none tracking-[-0.03em]", p.featured ? "text-surface" : "text-ink")}>
              {p.price}
            </p>
            <p className={cn("mt-2 text-[15px]", p.featured ? "text-surface" : "text-ink-soft")}>{p.priceNote}</p>
          </div>

          <div className="mt-7 flex-1">
            {p.lead ? <p className={cn("text-[14px] font-medium", p.featured ? "text-surface" : "text-ink")}>{p.lead}</p> : null}
            <ul className={cn("space-y-3", p.lead && "mt-3")}>
              {p.items.map((it) => (
                <li key={it} className="flex items-start gap-3">
                  <Icon name="check" size={18} className={cn("mt-0.5 shrink-0", p.featured ? "text-surface" : "text-brand-strong")} />
                  <span className={cn("text-[15px] leading-[1.5]", p.featured ? "text-surface" : "text-ink")}>{it}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href={JOIN_ANCHOR}
            className={cn(
              "mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl text-[16px] font-medium transition-colors duration-200 ease-brand",
              p.featured ? "bg-surface text-brand-deep hover:bg-brand-tint" : "bg-brand-tint text-brand-deep hover:bg-[#D6EAFF]",
            )}
          >
            Join the waitlist <Icon name="arrow" size={18} />
          </Link>
        </motion.article>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- matrix */

const MATRIX: Array<{ group: string; rows: Array<[string, boolean, boolean, boolean]> }> = [
  {
    group: "Foundation",
    rows: [
      ["Connect email, calendar, calls and chat", true, true, true],
      ["Auto-built history of people and companies", true, true, true],
      ["Reports and automations", false, true, true],
      ["Custom reports and automations", false, false, true],
    ],
  },
  {
    group: "Selling",
    rows: [
      ["Find prospects by job, industry, location", true, true, true],
      ["Meeting copilot", true, true, true],
      ["Deal manager with next steps", false, true, true],
      ["Buying signals", false, true, true],
      ["AI follow-ups you approve", false, true, true],
    ],
  },
  {
    group: "Marketing",
    rows: [
      ["Email campaigns with reply tracking", false, true, true],
      ["Campaigns built from product usage", false, false, true],
    ],
  },
  {
    group: "Support and success",
    rows: [
      ["Unified inbox", false, true, true],
      ["AI answers with escalation to a person", false, true, true],
      ["Learning knowledge", false, true, true],
      ["Customer health", false, false, true],
    ],
  },
];

function Mark({ on, featured }: { on: boolean; featured?: boolean }) {
  return on ? (
    <span
      className={cn(
        "inline-flex h-7 w-7 items-center justify-center rounded-lg",
        featured ? "bg-brand-strong text-surface" : "bg-surface text-brand-strong",
      )}
    >
      <Icon name="check" size={16} />
      <span className="sr-only">Included</span>
    </span>
  ) : (
    <span className="text-[18px] text-ink-faint" aria-label="Not included">
      –
    </span>
  );
}

export function PlanMatrix() {
  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div className="overflow-hidden rounded-stage-sm bg-brand-tint py-16 lg:rounded-stage lg:py-24">
          <div className="shell">
            <h2 className="t-h2 text-ink">Every feature, plan by plan.</h2>
            <div className="relative -mx-5 mt-12 overflow-x-auto px-5 sm:mx-0 sm:px-0">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#CFE3FA]">
                    <th className="w-1/2 py-4 text-[14px] font-medium text-ink-soft">Feature</th>
                    {PLANS.map((p) => (
                      <th
                        key={p.name}
                        className={cn(
                          "py-4 text-center text-[17px] font-medium",
                          p.featured ? "rounded-t-2xl bg-surface text-brand-deep" : "text-ink",
                        )}
                      >
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MATRIX.map((g) => (
                    <Fragment key={g.group}>
                      <tr>
                        <td colSpan={1} className="pb-3 pt-9 text-[15px] font-medium text-brand-deep">
                          {g.group}
                        </td>
                        <td />
                        <td className="bg-surface" />
                        <td />
                      </tr>
                      {g.rows.map(([label, a, b, c]) => (
                        <tr key={label} className="border-b border-[#CFE3FA]">
                          <td className="py-4 pr-6 text-[16px] text-ink">{label}</td>
                          <td className="py-4 text-center">
                            <Mark on={a} />
                          </td>
                          <td className="bg-surface py-4 text-center">
                            <Mark on={b} featured />
                          </td>
                          <td className="py-4 text-center">
                            <Mark on={c} />
                          </td>
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- questions */



export function PricingQuestions() {
  const reduced = useReducedMotion();
  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div className="rounded-stage-sm bg-surface py-16 ring-1 ring-inset ring-rule lg:rounded-stage lg:py-24">
          <div className="shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <h2 className="t-h2 text-ink">About pricing.</h2>
            <dl className="grid gap-x-12 sm:grid-cols-2">
              {PRICING_FAQ.map((item, i) => (
                <motion.div
                  key={item.q}
                  initial={{ opacity: 0, y: reduced ? 0 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.6, ease: EASE, delay: (i % 2) * 0.1 }}
                  className="border-t border-rule py-7"
                >
                  <dt className="text-[19px] font-medium tracking-[-0.01em] text-ink">{item.q}</dt>
                  <dd className="mt-2 text-[16px] leading-[1.6] text-ink-soft">{item.a}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
