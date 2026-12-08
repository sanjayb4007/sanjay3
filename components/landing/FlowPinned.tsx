"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import type { StageToken } from "@/lib/tokens";
import { AppFrame, Avatar, FILL, Icon, Pill, SectionHead, STRONG, TEXT, TINT } from "./kit";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Step = {
  key: StageToken;
  name: string;
  title: string;
  body: string;
  crumb: string;
  Panel: () => React.JSX.Element;
};

/* ---------------------------------------------------------------- panels */

function ListenPanel() {
  const rows = [
    { name: "Priya Raman", org: "Northwind Freight", from: "Email thread", n: "34 messages" },
    { name: "Daniel Okafor", org: "Lumen Health", from: "Zoom call", n: "42 min, summarized" },
    { name: "Sofia Marquez", org: "Brightpath Labs", from: "Calendar", n: "Demo booked Thu" },
    { name: "Tom Hendricks", org: "Kestrel Logistics", from: "Slack Connect", n: "New contact" },
  ];
  return (
    <div className="p-5">
      <div className="grid grid-cols-3 gap-3">
        {[
          ["People found", "1,284"],
          ["Companies", "312"],
          ["Typed by hand", "0"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-rule p-3.5">
            <p className="text-[12px] text-ink-soft">{k}</p>
            <p className="tnum mt-1 text-[22px] font-medium tracking-[-0.02em] text-ink">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[13px] font-medium text-ink-soft">Captured in the last hour</p>
      <ul className="mt-2 divide-y divide-rule rounded-xl border border-rule">
        {rows.map((r) => (
          <li key={r.name} className="flex items-center gap-3 px-3.5 py-3">
            <Avatar name={r.name} size={30} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-medium text-ink">{r.name}</p>
              <p className="truncate text-[12px] text-ink-soft">{r.org}</p>
            </div>
            <Pill tone="listen">{r.from}</Pill>
            <span className="hidden w-[130px] text-right text-[12px] text-ink-soft sm:block">
              {r.n}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WinPanel() {
  const steps = ["Discovery", "Demo", "Proposal", "Negotiation", "Closed"];
  return (
    <div className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[17px] font-medium text-ink">Lumen Health, 120 seats</p>
          <p className="text-[13px] text-ink-soft">Owner Maya Kim, close date 30 Jan</p>
        </div>
        <p className="tnum text-[22px] font-medium tracking-[-0.02em] text-ink">$86,400</p>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-1.5">
        {steps.map((s, i) => (
          <div key={s}>
            <span className={cn("block h-1.5 rounded-full", i < 3 ? FILL.win : "bg-rule")} />
            <p className={cn("mt-1.5 text-[11px]", i === 2 ? "font-medium text-ink" : "text-ink-soft")}>
              {s}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl border border-rule p-4">
        <p className="flex items-center gap-2 text-[13px] font-medium text-ink">
          <Icon name="video" size={16} className="text-stage-win-text" />
          Pricing call, Tuesday, 42 min
        </p>
        <p className="mt-3 text-[12px] font-medium text-ink-soft">Decisions</p>
        <ul className="mt-1.5 space-y-1.5 text-[14px] text-ink">
          <li className="flex gap-2">
            <Icon name="check" size={16} className="mt-0.5 shrink-0 text-stage-care-text" />
            Annual billing, starting February
          </li>
          <li className="flex gap-2">
            <Icon name="check" size={16} className="mt-0.5 shrink-0 text-stage-care-text" />
            SSO required before rollout
          </li>
        </ul>
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-stage-win-tint p-4">
        <Icon name="flag" size={18} className="shrink-0 text-stage-win-text" />
        <p className="flex-1 text-[14px] text-ink">
          <span className="font-medium">Next step:</span> send security docs to their IT lead.
        </p>
        <span className="inline-flex h-8 items-center rounded-lg bg-stage-win-text px-3 text-[13px] font-medium text-surface">
          Do it
        </span>
      </div>
    </div>
  );
}

function ReachPanel() {
  const drafts = [
    { to: "Priya Raman", subj: "Congrats on the Series B", tone: "Ready" },
    { to: "Sofia Marquez", subj: "The 3-minute ROI view", tone: "Ready" },
    { to: "Tom Hendricks", subj: "Intro via Lena at Corvid", tone: "Needs a look" },
  ];
  return (
    <div className="p-5">
      <div className="grid grid-cols-3 gap-3">
        {[
          ["Sent", "1,920"],
          ["Opened", "61%"],
          ["Replied", "14%"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-rule p-3.5">
            <p className="text-[12px] text-ink-soft">{k}</p>
            <p className="tnum mt-1 text-[22px] font-medium tracking-[-0.02em] text-ink">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[13px] font-medium text-ink-soft">Waiting for your approval</p>
      <ul className="mt-2 divide-y divide-rule rounded-xl border border-rule">
        {drafts.map((d) => (
          <li key={d.to} className="flex items-center gap-3 px-3.5 py-3">
            <Icon name="mail" size={18} className="shrink-0 text-stage-reach-text" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-medium text-ink">{d.subj}</p>
              <p className="truncate text-[12px] text-ink-soft">To {d.to}</p>
            </div>
            <Pill tone={d.tone === "Ready" ? "care" : "grow"}>{d.tone}</Pill>
            <span className="inline-flex h-8 items-center rounded-lg bg-brand-strong px-3 text-[13px] font-medium text-surface">
              Approve
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CarePanel() {
  const tickets = [
    { who: "Northwind Freight", what: "How do I add a teammate?", ch: "Chat", state: "Answered by AI", tone: "care" as const },
    { who: "Lumen Health", what: "SSO login failing for admins", ch: "Email", state: "Escalated", tone: "reach" as const },
    { who: "Brightpath Labs", what: "Invoice address change", ch: "Email", state: "Answered by AI", tone: "care" as const },
  ];
  return (
    <div className="p-5">
      <ul className="divide-y divide-rule rounded-xl border border-rule">
        {tickets.map((t) => (
          <li key={t.what} className="flex items-center gap-3 px-3.5 py-3">
            <Icon name="ticket" size={18} className="shrink-0 text-stage-care-text" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-medium text-ink">{t.what}</p>
              <p className="truncate text-[12px] text-ink-soft">
                {t.who}, via {t.ch}
              </p>
            </div>
            <Pill tone={t.tone}>{t.state}</Pill>
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-xl border border-stage-care-solid/40 bg-stage-care-tint p-4">
        <p className="text-[13px] font-medium text-stage-care-text">Brief for Lena, who takes over</p>
        <ul className="mt-2 space-y-1.5 text-[14px] leading-[1.45] text-ink">
          <li>SSO was promised before rollout on the 12 Nov pricing call.</li>
          <li>Their IdP is Okta. Admin group mapping is missing.</li>
          <li>
            <span className="font-medium">Suggested fix:</span> re-map the admin group, then
            resend the invite.
          </li>
        </ul>
      </div>
    </div>
  );
}

function GrowPanel() {
  const accounts = [
    { name: "Northwind Freight", health: 91, usage: [40, 52, 58, 66, 74, 88], tone: "care" as const, label: "Expand" },
    { name: "Lumen Health", health: 78, usage: [50, 54, 51, 60, 62, 65], tone: "listen" as const, label: "Healthy" },
    { name: "Fieldstone Retail", health: 42, usage: [70, 66, 58, 51, 46, 40], tone: "reach" as const, label: "At risk" },
  ];
  return (
    <div className="p-5">
      <ul className="space-y-3">
        {accounts.map((a) => (
          <li key={a.name} className="flex items-center gap-4 rounded-xl border border-rule p-3.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-medium text-ink">{a.name}</p>
              <p className="tnum text-[12px] text-ink-soft">Health {a.health} of 100</p>
            </div>
            <div className="flex h-10 items-end gap-1" aria-hidden="true">
              {a.usage.map((u, i) => (
                <span
                  key={i}
                  className={cn("w-2.5 rounded-sm", FILL[a.tone])}
                  style={{ height: `${u}%`, opacity: 0.45 + i * 0.11 }}
                />
              ))}
            </div>
            <Pill tone={a.tone} className="w-[72px] justify-center">
              {a.label}
            </Pill>
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-xl bg-stage-grow-tint p-4">
        <p className="text-[13px] font-medium text-stage-grow-text">Saved answers this month</p>
        <p className="mt-1 text-[14px] text-ink">
          <span className="tnum font-medium">186</span> new answers learned. First reply time
          down to <span className="tnum font-medium">2 min</span>.
        </p>
      </div>
    </div>
  );
}

const STEPS: Step[] = [
  {
    key: "listen",
    name: "Listen",
    title: "It listens",
    body: "Every email, meeting and call becomes part of one history. Nobody fills in a form.",
    crumb: "People",
    Panel: ListenPanel,
  },
  {
    key: "win",
    name: "Sell",
    title: "It helps you sell",
    body: "Meetings are recorded and summarized. Deals update themselves and show the next step to close.",
    crumb: "Deals / Lumen Health",
    Panel: WinPanel,
  },
  {
    key: "reach",
    name: "Reach",
    title: "It reaches more people",
    body: "AI writes the follow-ups. You approve before anything is sent, so it still sounds like you.",
    crumb: "Campaigns",
    Panel: ReachPanel,
  },
  {
    key: "care",
    name: "Care",
    title: "It takes care of customers",
    body: "One inbox for every channel. Simple questions are answered. Hard ones go to a person, briefed.",
    crumb: "Inbox",
    Panel: CarePanel,
  },
  {
    key: "grow",
    name: "Grow",
    title: "It learns and grows the account",
    body: "Every answer is saved. Health and usage decide who marketing talks to next, and the loop starts again.",
    crumb: "Health",
    Panel: GrowPanel,
  },
];

/* ------------------------------------------------------------- section */

export function FlowPinned() {
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length)));
    setIndex((cur) => (cur === next ? cur : next));
  });

  const step = STEPS[index];

  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div className="rounded-stage-sm bg-surface ring-1 ring-inset ring-rule lg:rounded-stage">
          <div className="shell pt-16 lg:pt-24">
            <SectionHead
              title="One flow, from first signal to renewal."
              sub="Five stages, one memory. What support learns reaches sales. What customers use decides who marketing talks to next."
            />
          </div>

          {/* Desktop: the room pins and the panel changes as you scroll. */}
          <div ref={track} className="relative hidden lg:block" style={{ height: "420vh" }}>
            <div className="sticky top-[64px] flex h-[calc(100vh-64px)] items-center">
              <div className="shell grid w-full grid-cols-[0.85fr_1.25fr] items-center gap-14">
                <div>
                  <ol className="space-y-2">
                    {STEPS.map((s, i) => {
                      const on = i === index;
                      return (
                        <li
                          key={s.key}
                          className={cn(
                            "rounded-2xl px-5 py-4 transition-colors duration-500 ease-brand",
                            on ? "bg-brand-tint" : "bg-transparent",
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={cn(
                                "tnum inline-flex h-7 w-7 items-center justify-center rounded-lg text-[13px] font-medium transition-colors duration-500",
                                on ? cn(STRONG[s.key], "text-surface") : "bg-canvas text-ink-soft ring-1 ring-inset ring-rule",
                              )}
                            >
                              {i + 1}
                            </span>
                            <p
                              className={cn(
                                "text-[20px] font-medium tracking-[-0.02em] transition-colors duration-500",
                                on ? "text-ink" : "text-ink-dim",
                              )}
                            >
                              {s.title}
                            </p>
                          </div>
                          <motion.div
                            initial={false}
                            animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pl-10 pt-2 text-[16px] leading-[1.5] text-ink-soft">
                              {s.body}
                            </p>
                          </motion.div>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className={cn("rounded-mock-lg p-6 transition-colors duration-700 ease-brand", TINT[step.key])}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={step.key}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -30, scale: 0.98 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <AppFrame
                        crumb={step.crumb}
                        right={<Pill tone={step.key}>{step.name}</Pill>}
                      >
                        <step.Panel />
                      </AppFrame>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile and tablet: the same five, stacked. */}
          <div className="shell space-y-10 pb-16 pt-12 lg:hidden">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "tnum inline-flex h-7 w-7 items-center justify-center rounded-lg text-[13px] font-medium text-surface",
                      STRONG[s.key],
                    )}
                  >
                    {i + 1}
                  </span>
                  <p className={cn("text-[20px] font-medium", TEXT[s.key])}>{s.title}</p>
                </div>
                <p className="mt-2 text-[16px] leading-[1.5] text-ink-soft">{s.body}</p>
                <div className={cn("mt-5 rounded-mock p-3 sm:p-5", TINT[s.key])}>
                  <AppFrame crumb={s.crumb}>
                    <s.Panel />
                  </AppFrame>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
