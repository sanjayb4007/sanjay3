"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AppFrame, Avatar, Icon, Meter, Pill, SectionHead, type Tone } from "./kit";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Lead = {
  name: string;
  title: string;
  company: string;
  industry: string;
  city: string;
  signal: string;
  signalTone: Tone;
  score: number;
  stage: string;
  why: string;
  lastTouch: string;
  next: string;
};

const LEADS: Lead[] = [
  {
    name: "Priya Raman",
    title: "VP Operations",
    company: "Northwind Freight",
    industry: "Logistics",
    city: "Austin",
    signal: "Raised Series B",
    signalTone: "listen",
    score: 92,
    stage: "New",
    why: "Raised $40M yesterday and posted 12 ops roles. Matches your best customers on size and stack.",
    lastTouch: "Met your CEO at FreightTech, March",
    next: "Intro email drafted. Mentions the FreightTech chat.",
  },
  {
    name: "Daniel Okafor",
    title: "Head of RevOps",
    company: "Lumen Health",
    industry: "Healthcare",
    city: "Chicago",
    signal: "Hiring 6 SDRs",
    signalTone: "win",
    score: 87,
    stage: "Working",
    why: "Growing the sales team fast. Two people from Lumen opened last week's campaign.",
    lastTouch: "Downloaded the security guide, 3 days ago",
    next: "Follow-up drafted with the SOC 2 summary attached.",
  },
  {
    name: "Sofia Marquez",
    title: "CFO",
    company: "Brightpath Labs",
    industry: "Software",
    city: "Denver",
    signal: "Pricing page, 3 visits",
    signalTone: "reach",
    score: 81,
    stage: "Working",
    why: "Three pricing visits this week from the finance team. Budget cycle starts in January.",
    lastTouch: "Replied to the Q3 newsletter",
    next: "Short ROI note drafted for review.",
  },
  {
    name: "Tom Hendricks",
    title: "Director of Sales",
    company: "Kestrel Logistics",
    industry: "Logistics",
    city: "Atlanta",
    signal: "Opened new office",
    signalTone: "care",
    score: 76,
    stage: "New",
    why: "New Atlanta office with a 20-person sales floor. Similar to Northwind a year ago.",
    lastTouch: "No contact yet",
    next: "Find a warm path. Two of your customers know him.",
  },
  {
    name: "Aiko Tanaka",
    title: "COO",
    company: "Fieldstone Retail",
    industry: "Retail",
    city: "Seattle",
    signal: "Evaluating vendors",
    signalTone: "grow",
    score: 71,
    stage: "Nurture",
    why: "Comparing tools on review sites. Fieldstone churned from a competitor in 2025.",
    lastTouch: "Webinar attendee, October",
    next: "Add to the retail ops campaign.",
  },
];

const TABS = [
  { label: "All leads", count: 248 },
  { label: "Hot", count: 31 },
  { label: "Signals this week", count: 12 },
];

const FILTERS = ["Job: VP and above", "Industry: Logistics, Health", "Location: United States"];

export function LeadsWorkspace() {
  const [active, setActive] = useState(0);
  const [tab, setTab] = useState(0);
  const lead = LEADS[active];

  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
      <div className="rounded-stage-sm bg-surface ring-1 ring-inset ring-rule py-16 lg:py-24 lg:rounded-stage">
      <div className="shell">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
          <SectionHead
            title="Know who to talk to next, and why."
            sub="Find prospects by job, industry and location. Maeosan ranks them by fit and fresh buying signals, then tells you the reason in one line."
          />
          <div className="flex flex-wrap gap-2 lg:justify-end">
            <Pill tone="listen">Funding</Pill>
            <Pill tone="win">Hiring</Pill>
            <Pill tone="reach">Intent</Pill>
            <Pill tone="care">Expansion</Pill>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mt-12"
        >
          <AppFrame
            crumb="Leads"
            right={
              <span className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-brand-strong px-3 text-[13px] font-medium text-surface">
                <Icon name="spark" size={14} />
                Find lookalikes
              </span>
            }
          >
            <div className="flex flex-wrap items-center gap-2 border-b border-rule px-4 py-3 sm:px-5">
              <div
                role="tablist"
                aria-label="Lead views"
                className="flex max-w-full gap-1 overflow-x-auto [scrollbar-width:none]"
              >
                {TABS.map((t, i) => (
                  <button
                    key={t.label}
                    role="tab"
                    aria-selected={tab === i}
                    onClick={() => setTab(i)}
                    className={cn(
                      "inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3 text-[14px] transition-colors duration-200",
                      tab === i
                        ? "bg-brand-tint font-medium text-brand-deep"
                        : "text-ink-soft hover:bg-canvas",
                    )}
                  >
                    {t.label}
                    <span className="tnum text-[12px]">{t.count}</span>
                  </button>
                ))}
              </div>
              <div className="ml-auto hidden flex-wrap gap-2 md:flex">
                {FILTERS.map((f) => (
                  <span
                    key={f}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-rule px-2.5 text-[13px] text-ink-soft"
                  >
                    <Icon name="filter" size={14} />
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              {/* The scroll box, not each row, watches for the table coming into view.
                  Rows are wider than a phone (they scroll sideways), and phone browsers
                  don't reliably report table rows as visible, so rows follow this box. */}
              <motion.div
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.15 }}
                className="min-w-0 overflow-x-auto overflow-y-hidden overscroll-x-contain"
              >
                <table className="w-full min-w-[620px] whitespace-nowrap text-left">
                  <thead>
                    <tr className="text-[12px] text-ink-soft">
                      <th className="px-5 py-3 font-medium">Lead</th>
                      <th className="px-3 py-3 font-medium">Company</th>
                      <th className="px-3 py-3 font-medium">Signal</th>
                      <th className="w-[120px] px-3 py-3 font-medium">Fit</th>
                      <th className="px-5 py-3 font-medium">Stage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LEADS.map((l, i) => (
                      <motion.tr
                        key={l.name}
                        variants={{
                          hidden: { opacity: 0, x: -24 },
                          shown: {
                            opacity: 1,
                            x: 0,
                            transition: { duration: 0.55, ease: EASE, delay: 0.15 + i * 0.07 },
                          },
                        }}
                        onClick={() => setActive(i)}
                        aria-selected={active === i}
                        className={cn(
                          "cursor-pointer border-t border-rule transition-colors duration-200",
                          active === i ? "bg-brand-tint/60" : "hover:bg-canvas",
                        )}
                      >
                        <td className="px-5 py-3.5">
                          <button
                            type="button"
                            onClick={() => setActive(i)}
                            className="flex items-center gap-3 rounded-md text-left"
                          >
                            <Avatar name={l.name} size={34} />
                            <span>
                              <span className="block text-[14px] font-medium text-ink">
                                {l.name}
                              </span>
                              <span className="block text-[13px] text-ink-soft">{l.title}</span>
                            </span>
                          </button>
                        </td>
                        <td className="px-3 py-3.5">
                          <span className="block text-[14px] text-ink">{l.company}</span>
                          <span className="block text-[13px] text-ink-soft">
                            {l.industry}, {l.city}
                          </span>
                        </td>
                        <td className="px-3 py-3.5">
                          <Pill tone={l.signalTone}>{l.signal}</Pill>
                        </td>
                        <td className="px-3 py-3.5">
                          <span className="flex items-center gap-2">
                            <span className="tnum w-6 text-[13px] font-medium text-ink">
                              {l.score}
                            </span>
                            <Meter value={l.score} tone="listen" delay={0.3 + i * 0.07} />
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <Pill>{l.stage}</Pill>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>

              <div className="border-t border-rule bg-canvas p-5 lg:border-l lg:border-t-0">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={lead.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar name={lead.name} size={44} />
                      <div>
                        <p className="text-[17px] font-medium text-ink">{lead.name}</p>
                        <p className="text-[13px] text-ink-soft">
                          {lead.title}, {lead.company}
                        </p>
                      </div>
                    </div>

                    <dl className="mt-5 space-y-4">
                      <div>
                        <dt className="text-[12px] font-medium text-ink-soft">Why now</dt>
                        <dd className="mt-1 text-[14px] leading-[1.5] text-ink">{lead.why}</dd>
                      </div>
                      <div>
                        <dt className="text-[12px] font-medium text-ink-soft">Last touch</dt>
                        <dd className="mt-1 text-[14px] text-ink">{lead.lastTouch}</dd>
                      </div>
                    </dl>

                    <div className="mt-5 rounded-xl border border-rule bg-surface p-4">
                      <p className="flex items-center gap-1.5 text-[12px] font-medium text-brand-deep">
                        <Icon name="spark" size={14} />
                        Suggested next step
                      </p>
                      <p className="mt-1.5 text-[14px] leading-[1.5] text-ink">{lead.next}</p>
                      <div className="mt-4 flex gap-2">
                        <span className="inline-flex h-9 items-center rounded-lg bg-brand-strong px-3.5 text-[13px] font-medium text-surface">
                          Approve
                        </span>
                        <span className="inline-flex h-9 items-center rounded-lg border border-rule px-3.5 text-[13px] text-ink">
                          Edit draft
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </AppFrame>
        </motion.div>
      </div>
      </div>
      </div>
    </section>
  );
}
