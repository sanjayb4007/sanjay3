"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import { AppFrame, Avatar, FILL, Icon, Pill, TEXT, TINT, type IconName } from "@/components/landing/kit";
import { GmailLogo, GoogleCalendarLogo, WhatsAppLogo, ZoomLogo } from "@/components/landing/BrandLogos";
import type { StageKey } from "@/lib/cast";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

/* ==========================================================================
   Every feature, shown working rather than listed. Each part of the product
   is a scene: a small screen that plays out what the feature does, on a loop,
   while it is on screen. The feature names beside it light up in step with
   the screen, and clicking one jumps the screen to that moment.
   ========================================================================== */

type Feature = { icon: IconName; name: string; line: string };

/** Steps through 0..steps-1 while visible, holds the last step, then loops. */
function useLoop(steps: number, ms = 1300) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduced || !inView) return;
    const last = step === steps - 1;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % steps), step === 0 ? 700 : last ? 3200 : ms);
    return () => window.clearTimeout(t);
  }, [step, inView, reduced, steps, ms]);

  return { ref, step: reduced ? steps - 1 : step, setStep };
}

const rowIn = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.45, ease: EASE },
};

function Count({ to }: { to: number }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? to : 0);
  useEffect(() => {
    if (reduced) return setN(to);
    const c = animate(0, to, { duration: 1.2, ease: EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [to, reduced]);
  return <>{n}</>;
}

/* ------------------------------------------------------------ foundation */

const SOURCES = [
  { name: "Gmail", Logo: GmailLogo, row: "34 emails", detail: "last on Aug 13" },
  { name: "Google Calendar", Logo: GoogleCalendarLogo, row: "6 meetings", detail: "next on Nov 2" },
  { name: "Zoom", Logo: ZoomLogo, row: "4 calls", detail: "summaries kept" },
  { name: "WhatsApp", Logo: WhatsAppLogo, row: "12 chats", detail: "last on Aug 12" },
];

function FoundationDemo({ step }: { step: number }) {
  const shown = SOURCES.slice(0, Math.min(step, SOURCES.length));
  return (
    <div className="grid min-h-[380px] grid-cols-[52px_1fr] gap-4 p-4 sm:grid-cols-[60px_1fr] sm:gap-6 sm:p-6">
      <ul className="space-y-3">
        {SOURCES.map((s, i) => {
          const on = i < step;
          const now = i === step - 1;
          return (
            <motion.li
              key={s.name}
              animate={{ scale: now ? 1.1 : 1, opacity: on ? 1 : 0.35 }}
              transition={{ duration: 0.4, ease: EASE }}
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-xl bg-surface ring-1 ring-inset sm:h-14 sm:w-14",
                now ? "ring-2 ring-stage-listen-solid" : "ring-rule",
              )}
            >
              <s.Logo size={24} />
              <span className="sr-only">{s.name}</span>
            </motion.li>
          );
        })}
      </ul>
      <div className="min-w-0 rounded-2xl border border-rule p-4">
        <div className="flex items-center gap-3">
          <Avatar name="Priya Raman" size={40} />
          <div className="min-w-0">
            <p className="truncate text-[16px] font-medium text-ink">Priya Raman</p>
            <p className="truncate text-[13px] text-ink-soft">Head of Operations · Northwind Freight</p>
          </div>
        </div>
        <ul className="mt-4">
          <AnimatePresence initial={false}>
            {shown.map((s) => (
              <motion.li key={s.name} {...rowIn} className="flex items-center gap-3 border-t border-rule py-2.5">
                <s.Logo size={16} />
                <span className="text-[14px] font-medium text-ink">{s.row}</span>
                <span className="ml-auto truncate text-[13px] text-ink-soft">{s.detail}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <AnimatePresence>
          {step >= 5 ? (
            <motion.div {...rowIn} className="mt-3 flex flex-wrap gap-2">
              <Pill tone="listen">Report: renewal pipeline, updated</Pill>
              <Pill tone="neutral">Automation: follow up after demos</Pill>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- marketing */

const PROSPECTS = [
  { n: "Lena Vogt", c: "Brightwater Logistics", job: true, ind: true, loc: true },
  { n: "Omar Haddad", c: "Halden Robotics", job: true, ind: false, loc: true },
  { n: "Grace Liu", c: "Pelican Pay", job: false, ind: false, loc: true },
  { n: "Jonas Meyer", c: "Kessel Cargo", job: true, ind: true, loc: true },
  { n: "Rui Costa", c: "Tessel Bio", job: true, ind: false, loc: false },
  { n: "Anna Berg", c: "Nordlys Freight", job: true, ind: true, loc: true },
];
const FILTERS = ["Head of Operations", "Logistics", "Europe"];

function MarketingDemo({ step }: { step: number }) {
  const list = PROSPECTS.filter(
    (p) => (step < 1 || p.job) && (step < 2 || p.ind) && (step < 3 || p.loc),
  );
  return (
    <div className="min-h-[380px] p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <Icon name="search" size={18} className="text-ink-soft" />
        {FILTERS.map((f, i) => (
          <motion.span
            key={f}
            animate={{ opacity: step > i ? 1 : 0.4 }}
            className={cn(
              "rounded-lg px-2.5 py-1 text-[13px] font-medium transition-colors duration-300",
              step > i ? "bg-stage-reach-tint text-stage-reach-text" : "bg-canvas text-ink-soft",
            )}
          >
            {f}
          </motion.span>
        ))}
        <span className="ml-auto text-[13px] text-ink-soft tabular-nums">{list.length} people</span>
      </div>
      <ul className="mt-4">
        <AnimatePresence initial={false}>
          {list.map((p, i) => (
            <motion.li
              key={p.n}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="flex items-center gap-3 border-b border-rule py-2.5 last:border-b-0"
            >
              <Avatar name={p.n} size={32} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-medium text-ink">{p.n}</span>
                <span className="block truncate text-[12px] text-ink-soft">{p.c}</span>
              </span>
              {step >= 4 && i < 2 ? <Pill tone="reach">Replied</Pill> : step >= 4 ? <Pill>Sent</Pill> : null}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <AnimatePresence>
        {step >= 4 ? (
          <motion.div key="sent" {...rowIn} className="mt-4 rounded-xl bg-stage-reach-tint p-3 text-[13px] text-ink">
            Campaign “EU rollout” sent Tue 9:00 · <span className="font-medium">2 replies</span>
          </motion.div>
        ) : null}
        {step >= 5 ? (
          <motion.div key="next" {...rowIn} className="mt-2 rounded-xl bg-canvas p-3 text-[13px] text-ink">
            Next: a campaign for the 41 customers who export reports every week.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* --------------------------------------------------------- before a sale */

const SIGNALS = [
  { icon: "flag" as IconName, text: "Brightwater Logistics raised a Series B", time: "2h ago" },
  { icon: "leads" as IconName, text: "Halden Robotics is hiring 6 sales reps", time: "Today" },
  { icon: "search" as IconName, text: "Orvane Systems read your pricing page 4 times", time: "Today" },
];
const DRAFT = [
  "Hi Lena, congratulations on the Series B.",
  "Teams growing this fast usually lose track of who promised what. Maeosan keeps it in one place.",
  "Worth 20 minutes next week?",
];

function PreSaleDemo({ step }: { step: number }) {
  return (
    <div className="min-h-[420px] p-4 sm:p-6">
      <ul>
        <AnimatePresence initial={false}>
          {SIGNALS.slice(0, Math.min(step, 3)).map((s, i) => (
            <motion.li
              key={s.text}
              {...rowIn}
              className={cn(
                "mb-2 flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-500",
                step >= 4 && i === 0 ? "bg-stage-listen-tint" : "bg-canvas",
              )}
            >
              <Icon name={s.icon} size={18} className="shrink-0 text-stage-listen-text" />
              <span className="min-w-0 flex-1 text-[14px] text-ink">{s.text}</span>
              <span className="shrink-0 text-[12px] text-ink-soft">{s.time}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <AnimatePresence>
        {step >= 4 ? (
          <motion.div {...rowIn} className="mt-4 rounded-2xl border border-rule p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[13px] text-ink-soft">
                To <span className="text-ink">Lena Vogt</span>
              </p>
              <Pill tone={step >= 5 ? "listen" : "neutral"}>{step >= 5 ? "Approved by you" : "Drafted by AI"}</Pill>
            </div>
            <div className="mt-3 space-y-2 text-[14px] leading-[1.5] text-ink">
              {DRAFT.map((l, i) => (
                <motion.p
                  key={l}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: 0.2 + i * 0.25 }}
                >
                  {l}
                </motion.p>
              ))}
            </div>
            <motion.div
              animate={{ scale: step >= 5 ? [1, 0.95, 1] : 1 }}
              transition={{ duration: 0.35 }}
              className={cn(
                "mt-4 inline-flex h-9 items-center gap-2 rounded-lg px-3 text-[13px] font-medium transition-colors duration-300",
                step >= 5 ? "bg-stage-listen-tint text-stage-listen-text" : "bg-stage-listen-text text-surface",
              )}
            >
              {step >= 5 ? (
                <>
                  <Icon name="check" size={14} /> Sent · watching for a reply
                </>
              ) : (
                "Approve and send"
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* --------------------------------------------------------- during a sale */

const TRANSCRIPT = [
  { who: "Priya", text: "We can’t roll out in Europe without EU data residency.", kept: "EU data residency is a must" },
  { who: "Daniel", text: "That’s included. I’ll put it in the contract.", kept: "Promise: residency in §7.2" },
  { who: "Priya", text: "Then let’s start with Hamburg, about 40 seats.", kept: "Start: Hamburg, 40 seats" },
];
const DEAL_STEPS = ["Discovery", "Proposal", "Negotiation", "Won"];

function InSaleDemo({ step }: { step: number }) {
  const lines = TRANSCRIPT.slice(0, Math.min(step, 3));
  const current = step >= 5 ? 2 : step >= 4 ? 1 : 0;
  return (
    <div className="min-h-[420px] p-4 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
        <div>
          <Pill tone="win">Recording · Mar 4 call</Pill>
          <ul className="mt-3 space-y-2">
            <AnimatePresence initial={false}>
              {lines.map((l) => (
                <motion.li key={l.text} {...rowIn} className="rounded-xl bg-canvas px-3 py-2">
                  <span className="block text-[12px] font-medium text-ink-soft">{l.who}</span>
                  <span className="block text-[14px] leading-[1.45] text-ink">{l.text}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
        <div className="rounded-xl bg-stage-win-tint p-3">
          <p className="text-[13px] font-medium text-stage-win-text">Decisions kept</p>
          <ul className="mt-2 space-y-1.5">
            <AnimatePresence initial={false}>
              {lines.map((l) => (
                <motion.li
                  key={l.kept}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE, delay: 0.35 }}
                  className="flex gap-1.5 text-[13px] leading-[1.4] text-ink"
                >
                  <Icon name="check" size={14} className="mt-0.5 shrink-0 text-stage-win-text" />
                  {l.kept}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
      <div className="mt-6 border-t border-rule pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[14px] font-medium text-ink">Northwind Freight · $86,400</p>
          <p className="text-[12px] text-ink-soft">Updated by Maeosan</p>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {DEAL_STEPS.map((d, i) => (
            <div key={d}>
              <span className="block h-2 overflow-hidden rounded-sm bg-rule">
                <motion.span
                  className="block h-full origin-left bg-stage-win-solid"
                  animate={{ scaleX: i <= current ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              </span>
              <span className={cn("mt-1.5 block truncate text-[12px]", i === current ? "font-medium text-stage-win-text" : "text-ink-soft")}>
                {d}
              </span>
            </div>
          ))}
        </div>
        <AnimatePresence mode="wait">
          {step >= 4 ? (
            <motion.p key={current} {...rowIn} className="mt-3 text-[13px] text-ink">
              Next step: {current === 2 ? "send the order form to Priya" : "send the proposal with clause 7.2"}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- support */

const TICKETS = [
  { ch: "Email", icon: "mail" as IconName, who: "Harbor & Pine", text: "Can we change our billing email?" },
  { ch: "Chat", icon: "chat" as IconName, who: "Brightpath Labs", text: "How do I export last month’s report?" },
  { ch: "WhatsApp", icon: "phone" as IconName, who: "Lumen Health", text: "SSO is failing for all our admins. Urgent.", urgent: true },
];

function SupportDemo({ step }: { step: number }) {
  return (
    <div className="min-h-[420px] p-4 sm:p-6">
      <p className="text-[13px] text-ink-soft">Inbox · every channel</p>
      <ul className="mt-3">
        <AnimatePresence initial={false}>
          {TICKETS.slice(0, Math.min(step, 3)).map((t) => {
            const answered = !t.urgent && step >= 4;
            const escalated = t.urgent && step >= 5;
            return (
              <motion.li key={t.who} {...rowIn} className="flex items-center gap-3 border-b border-rule py-3 last:border-b-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-canvas text-ink-soft">
                  <Icon name={t.icon} size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] text-ink-soft">
                    {t.who} · {t.ch}
                  </span>
                  <span className="block truncate text-[14px] text-ink">{t.text}</span>
                </span>
                <AnimatePresence mode="wait">
                  {answered ? (
                    <motion.span key="a" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                      <Pill tone="care">Answered by AI</Pill>
                    </motion.span>
                  ) : escalated ? (
                    <motion.span key="e" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                      <Pill tone="reach">To Tomás</Pill>
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      <AnimatePresence>
        {step >= 6 ? (
          <motion.div {...rowIn} className="mt-4 rounded-xl bg-stage-care-tint p-4">
            <p className="flex items-center gap-2 text-[13px] font-medium text-stage-care-text">
              <Icon name="spark" size={14} /> Tomás is briefed
            </p>
            <p className="mt-1.5 text-[14px] leading-[1.5] text-ink">
              Their Okta admin group changed on Tuesday. Suggested fix: re-map the group, then resend the admin
              invites.
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ grow */

const ACCOUNTS = [
  { name: "Northwind Freight", health: 86, tone: "grow" as StageKey },
  { name: "Kestrel Health", health: 72, tone: "grow" as StageKey },
  { name: "Lumen Health", health: 41, tone: "reach" as StageKey },
];

function GrowDemo({ step }: { step: number }) {
  return (
    <div className="min-h-[380px] p-4 sm:p-6">
      <ul className="space-y-4">
        {ACCOUNTS.map((a, i) => (
          <li key={a.name}>
            <div className="flex items-center justify-between gap-3">
              <span className="truncate text-[14px] font-medium text-ink">{a.name}</span>
              <span className={cn("text-[14px] font-medium tabular-nums", TEXT[a.tone])}>
                {step >= 1 ? a.health : "–"}
              </span>
            </div>
            <span className="mt-2 block h-2 overflow-hidden rounded-sm bg-rule">
              <motion.span
                className={cn("block h-full origin-left", FILL[a.tone])}
                style={{ width: `${a.health}%` }}
                animate={{ scaleX: step >= 1 ? 1 : 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
              />
            </span>
            <AnimatePresence>
              {step >= 2 && i === 2 ? (
                <motion.div key="risk" {...rowIn} className="mt-2">
                  <Pill tone="reach">Churn risk · usage down 30%</Pill>
                </motion.div>
              ) : null}
              {step >= 3 && i === 0 ? (
                <motion.div key="grow" {...rowIn} className="mt-2">
                  <Pill tone="grow">Ready to grow · Lisbon asked 3 times</Pill>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {step >= 4 ? (
          <motion.div {...rowIn} className="mt-6 flex items-center gap-4 rounded-xl bg-stage-grow-tint p-4">
            <span className="text-[36px] font-medium leading-none tracking-[-0.04em] text-stage-grow-text tabular-nums">
              <Count to={128} />
            </span>
            <span className="text-[14px] leading-[1.45] text-ink">
              answers saved this quarter, reused by support and sales.
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* ================================================================ scenes */

type Scene = {
  id: string;
  nav: string;
  stage: StageKey;
  crumb: string;
  title: string;
  sub: string;
  features: Feature[];
  steps: number;
  /** Which feature each step of the screen is showing. */
  featureAt: number[];
  Demo: (p: { step: number }) => React.JSX.Element;
};

const SCENES: Scene[] = [
  {
    id: "foundation",
    nav: "Foundation",
    stage: "listen",
    crumb: "People / Priya Raman",
    title: "Connect once. The history writes itself.",
    sub: "Every email, meeting, call and chat files itself under the right person and company.",
    features: [
      { icon: "mail", name: "Connect tools", line: "Email, calendar, calls and chat, connected once." },
      { icon: "accounts", name: "Auto-built history", line: "People, companies and conversations, captured on their own." },
      { icon: "doc", name: "Reports and automations", line: "Clone a ready one, or build your own." },
    ],
    steps: 6,
    featureAt: [0, 0, 1, 1, 1, 2],
    Demo: FoundationDemo,
  },
  {
    id: "marketing",
    nav: "Marketing",
    stage: "reach",
    crumb: "Prospects",
    title: "Find the right people. Reach them personally.",
    sub: "Narrow thousands of contacts to the few who fit, then send something that sounds like you.",
    features: [
      { icon: "search", name: "Find prospects", line: "Search by job, industry and location." },
      { icon: "campaign", name: "Email campaigns", line: "Schedule them, then track every reply." },
      { icon: "spark", name: "Targeted marketing", line: "Campaigns built from how customers use you." },
    ],
    steps: 6,
    featureAt: [0, 0, 0, 0, 1, 2],
    Demo: MarketingDemo,
  },
  {
    id: "pre-sale",
    nav: "Before the sale",
    stage: "listen",
    crumb: "Signals",
    title: "Know when to reach out. Let AI write it.",
    sub: "Maeosan spots the moment a company is ready, drafts the note, and waits for your yes.",
    features: [
      { icon: "flag", name: "Buying signals", line: "Funding, hiring and intent, as they happen." },
      { icon: "mail", name: "Draft follow-ups", line: "AI writes them. You approve before anything is sent." },
    ],
    steps: 6,
    featureAt: [0, 0, 0, 0, 1, 1],
    Demo: PreSaleDemo,
  },
  {
    id: "in-sale",
    nav: "During the sale",
    stage: "win",
    crumb: "Deals / Northwind Freight",
    title: "Meetings take their own notes. Deals keep up.",
    sub: "What was said becomes what was decided, and the deal moves without anyone updating it.",
    features: [
      { icon: "video", name: "Meeting copilot", line: "Records, summarizes and keeps the decisions." },
      { icon: "deals", name: "Deal manager", line: "Updates itself and shows the next step to close." },
    ],
    steps: 6,
    featureAt: [0, 0, 0, 0, 1, 1],
    Demo: InSaleDemo,
  },
  {
    id: "support",
    nav: "Support",
    stage: "care",
    crumb: "Inbox",
    title: "One inbox. AI takes the simple ones.",
    sub: "Questions from every channel land together. The easy ones get answered, the hard ones go to a person who already knows the story.",
    features: [
      { icon: "inbox", name: "Unified inbox", line: "Email, chat and WhatsApp in one place." },
      { icon: "chat", name: "AI answers", line: "Simple questions and tickets, handled." },
      { icon: "person", name: "Escalate", line: "Urgent or complex issues go straight to a person." },
      { icon: "check", name: "Suggested fix", line: "The person who takes over is briefed by AI." },
    ],
    steps: 7,
    featureAt: [0, 0, 0, 0, 1, 2, 3],
    Demo: SupportDemo,
  },
  {
    id: "grow",
    nav: "Retain and grow",
    stage: "grow",
    crumb: "Accounts / Health",
    title: "See who’s happy, who’s at risk, who wants more.",
    sub: "Health, usage and what customers ask for, read together, so you call the right account first.",
    features: [
      { icon: "health", name: "Customer health", line: "Response, churn risk and usage, tracked together." },
      { icon: "doc", name: "Learning knowledge", line: "Every answer is saved, so the next one is faster." },
    ],
    steps: 5,
    featureAt: [0, 0, 0, 0, 1],
    Demo: GrowDemo,
  },
];

function SceneBlock({ s, i, onSeen }: { s: Scene; i: number; onSeen: (id: string) => void }) {
  const reduced = useReducedMotion();
  const spy = useRef<HTMLDivElement>(null);
  const seen = useInView(spy, { margin: "-45% 0px -50% 0px" });
  useEffect(() => {
    if (seen) onSeen(s.id);
  }, [seen, s.id, onSeen]);

  const { ref, step, setStep } = useLoop(s.steps);
  const activeFeature = s.featureAt[step];
  const flip = i % 2 === 1;

  return (
    <div
      ref={spy}
      id={s.id}
      className="grid scroll-mt-[140px] items-center gap-10 border-t border-rule py-14 first:border-t-0 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20"
    >
      <motion.div
        initial={{ opacity: 0, x: reduced ? 0 : flip ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: EASE }}
        className={cn(flip && "lg:order-2")}
      >
        <h3 className="t-h3 text-[clamp(28px,2.8vw,40px)] text-ink">{s.title}</h3>
        <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.6] text-ink-soft">{s.sub}</p>
        <ul className="mt-8 space-y-1.5">
          {s.features.map((f, k) => {
            const on = k === activeFeature;
            return (
              <li key={f.name}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setStep(s.featureAt.indexOf(k) === 0 ? 1 : s.featureAt.indexOf(k))}
                  className={cn(
                    "flex w-full gap-3.5 rounded-2xl px-4 py-3 text-left transition-colors duration-500 ease-brand",
                    on ? TINT[s.stage] : "hover:bg-canvas",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-500",
                      on ? cn("bg-surface", TEXT[s.stage]) : "bg-canvas text-ink-soft",
                    )}
                  >
                    <Icon name={f.icon} size={19} />
                  </span>
                  <span>
                    <span className={cn("block text-[17px] font-medium tracking-[-0.01em]", on ? TEXT[s.stage] : "text-ink")}>
                      {f.name}
                    </span>
                    <span className="mt-0.5 block text-[15px] leading-[1.5] text-ink-soft">{f.line}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </motion.div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: reduced ? 1 : 0.94, y: reduced ? 0 : 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: EASE }}
        className={cn("min-w-0 rounded-[28px] p-3 sm:p-5", TINT[s.stage], flip && "lg:order-1")}
        aria-hidden="true"
      >
        <AppFrame crumb={s.crumb}>
          <s.Demo step={step} />
        </AppFrame>
      </motion.div>
    </div>
  );
}

export function FeatureScenes() {
  const [active, setActive] = useState(SCENES[0].id);
  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div className="rounded-stage-sm bg-surface pt-16 ring-1 ring-inset ring-rule lg:rounded-stage lg:pt-24">
          <div className="shell">
            <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <h2 className="t-h2 text-ink">See every feature at work.</h2>
              <p className="max-w-[44ch] text-[18px] leading-[1.55] text-ink-soft lg:pb-2">
                Six parts, one customer story. Each screen plays on its own as you scroll. Tap a feature to jump
                to it.
              </p>
            </div>
          </div>

          <nav
            aria-label="Parts of the product"
            className="sticky top-[64px] z-20 mt-10 border-y border-rule bg-surface/95 backdrop-blur"
          >
            <ul className="shell flex gap-1.5 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {SCENES.map((s) => (
                <li key={s.id} className="shrink-0">
                  <a
                    href={`#${s.id}`}
                    aria-current={active === s.id ? "true" : undefined}
                    className={cn(
                      "block rounded-xl px-3.5 py-2 text-[15px] font-medium transition-colors duration-300",
                      active === s.id ? cn(TINT[s.stage], TEXT[s.stage]) : "text-ink-soft hover:text-ink",
                    )}
                  >
                    {s.nav}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="shell overflow-x-clip pb-4 lg:pb-8">
            {SCENES.map((s, i) => (
              <SceneBlock key={s.id} s={s} i={i} onSeen={setActive} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
