"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AppFrame, Avatar, Icon, Pill, SectionHead, type IconName, type Tone } from "./kit";
import { CountUp } from "@/components/ui/CountUp";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Ticket = {
  org: string;
  who: string;
  subject: string;
  channel: string;
  icon: IconName;
  state: string;
  tone: Tone;
  age: string;
  fromSale: string[];
  fix: string[];
};

const TICKETS: Ticket[] = [
  {
    org: "Lumen Health",
    who: "Daniel Okafor",
    subject: "SSO login failing for admins",
    channel: "Email",
    icon: "mail",
    state: "Urgent",
    tone: "reach",
    age: "4 min",
    fromSale: [
      "SSO was promised before rollout on the 12 Nov call.",
      "120 seats, rollout starts Monday.",
    ],
    fix: ["Re-map the Okta admin group.", "Resend admin invites.", "Confirm with Ravi by email."],
  },
  {
    org: "Fieldstone Retail",
    who: "Aiko Tanaka",
    subject: "Can we pause two seats?",
    channel: "Chat",
    icon: "chat",
    state: "Renewal risk",
    tone: "grow",
    age: "18 min",
    fromSale: ["Usage down 22% this month.", "Renewal in 48 days, owner is Maya."],
    fix: ["Offer a seat swap instead of a pause.", "Loop in Maya before replying."],
  },
  {
    org: "Corvid Systems",
    who: "Lena Park",
    subject: "Export of last quarter's reports",
    channel: "Phone",
    icon: "phone",
    state: "Complex",
    tone: "win",
    age: "32 min",
    fromSale: ["New customer, kickoff on Monday.", "Bought the reporting add-on."],
    fix: ["Share the export guide.", "Book 15 minutes in kickoff to show scheduling."],
  },
];

const AUTO = [
  { q: "How do I add a teammate?", org: "Northwind Freight" },
  { q: "Where is my invoice?", org: "Brightpath Labs" },
  { q: "Change the billing email", org: "Harbor & Pine" },
];

export function SupportDesk() {
  const [active, setActive] = useState(0);
  const t = TICKETS[active];

  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
      <div className="rounded-stage-sm bg-surface ring-1 ring-inset ring-rule py-16 lg:py-24 lg:rounded-stage">
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
          <SectionHead
            title="Support that already knows the deal."
            sub="Every channel lands in one inbox. AI answers the simple questions. When it gets hard, a person takes over with the whole story and a suggested fix."
          />
          <div className="grid grid-cols-3 gap-4">
            {[
              { to: 71, suffix: "%", label: "solved by AI" },
              { to: 2, suffix: " min", label: "first reply" },
              { to: 0, suffix: "", label: "times asked twice" },
            ].map((s) => (
              <div key={s.label}>
                <p className="whitespace-nowrap text-[26px] font-medium sm:text-[32px] leading-none tracking-[-0.03em] text-ink">
                  <CountUp to={s.to} />
                  <span className="text-ink-dim">{s.suffix}</span>
                </p>
                <p className="mt-2 text-[13px] text-ink-soft">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mt-12"
        >
          <AppFrame crumb="Inbox" right={<Pill tone="care">All channels</Pill>}>
            <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              <div className="min-w-0 border-b border-rule lg:border-b-0 lg:border-r">
                <p className="px-5 pb-2 pt-4 text-[12px] font-medium text-ink-soft">
                  Needs a person
                </p>
                <ul>
                  {TICKETS.map((x, i) => (
                    <li key={x.subject}>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        aria-pressed={active === i}
                        className={cn(
                          "flex w-full items-center gap-3 border-t border-rule px-5 py-3.5 text-left transition-colors duration-200",
                          active === i ? "bg-stage-care-tint" : "hover:bg-canvas",
                        )}
                      >
                        <Icon name={x.icon} size={18} className="shrink-0 text-ink-soft" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[14px] font-medium text-ink">
                            {x.subject}
                          </span>
                          <span className="block truncate text-[12px] text-ink-soft">
                            {x.org}, via {x.channel}, {x.age} ago
                          </span>
                        </span>
                        <Pill tone={x.tone}>{x.state}</Pill>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 px-5 pb-2 pt-4 text-[12px] font-medium text-ink-soft">
                  Answered by AI today
                </p>
                <ul>
                  {AUTO.map((a) => (
                    <li
                      key={a.q}
                      className="flex items-center gap-3 border-t border-rule px-5 py-3"
                    >
                      <Icon name="check" size={18} className="shrink-0 text-stage-care-text" />
                      <span className="min-w-0 flex-1 truncate text-[14px] text-ink">{a.q}</span>
                      <span className="hidden truncate text-[12px] text-ink-soft sm:block">
                        {a.org}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0 bg-canvas p-5 sm:p-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={t.subject}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar name={t.who} size={40} />
                      <div className="min-w-0">
                        <p className="truncate text-[16px] font-medium text-ink">{t.subject}</p>
                        <p className="text-[13px] text-ink-soft">
                          {t.who}, {t.org}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-xl border border-rule bg-surface p-4">
                      <p className="text-[12px] font-medium text-stage-win-text">From the sale</p>
                      <ul className="mt-2 space-y-1.5">
                        {t.fromSale.map((f) => (
                          <li key={f} className="flex gap-2 text-[14px] leading-[1.45] text-ink">
                            <Icon name="doc" size={16} className="mt-0.5 shrink-0 text-ink-soft" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-3 rounded-xl border border-stage-care-solid/40 bg-stage-care-tint p-4">
                      <p className="flex items-center gap-1.5 text-[12px] font-medium text-stage-care-text">
                        <Icon name="spark" size={14} />
                        Suggested fix
                      </p>
                      <ol className="mt-2 space-y-1.5">
                        {t.fix.map((f, i) => (
                          <li key={f} className="flex gap-2.5 text-[14px] leading-[1.45] text-ink">
                            <span className="tnum mt-px inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-surface text-[12px] font-medium text-stage-care-text">
                              {i + 1}
                            </span>
                            {f}
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <span className="inline-flex h-10 items-center rounded-lg bg-brand-strong px-4 text-[14px] font-medium text-surface">
                        Take over
                      </span>
                      <span className="inline-flex h-10 items-center rounded-lg border border-rule bg-surface px-4 text-[14px] text-ink">
                        Apply the fix
                      </span>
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
