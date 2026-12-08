"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Avatar, Icon, STRONG, TEXT, TINT } from "@/components/landing/kit";
import { GmailLogo, WhatsAppLogo, ZoomLogo } from "@/components/landing/BrandLogos";
import type { StageKey } from "@/lib/cast";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

/* ==========================================================================
   Films. Each one is a short animated video drawn in code: scenes on a fixed
   960x540 canvas, scaled to fit the player, so the picture is composed the
   same on a phone as on a monitor. The player has the controls a video has:
   play and pause, a chapter timeline you can click, the time, and captions.
   Everything shown is a sample story with fictional people.
   ========================================================================== */

type FilmScene = {
  title: string;
  caption: string;
  ms: number;
  /** Background of the whole picture for this scene. */
  bg: string;
  render: (p: number) => React.ReactNode;
};

export type Film = {
  id: string;
  title: string;
  blurb: string;
  stage: StageKey;
  scenes: FilmScene[];
};

/* ------------------------------------------------------------ primitives */

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const typed = (t: string, p: number, a: number, b: number) => t.slice(0, Math.round(t.length * span(p, a, b)));
const count = (from: number, to: number, p: number, a: number, b: number) =>
  Math.round(from + (to - from) * span(p, a, b));

function In({
  show,
  children,
  className,
  x = 0,
  y = 28,
}: {
  show: boolean;
  children: React.ReactNode;
  className?: string;
  x?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={false}
      animate={show ? { opacity: 1, x: 0, y: 0, scale: 1 } : { opacity: 0, x, y, scale: 0.97 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Voice bars that move while someone is speaking. */
function Speaking({ active, tone = "listen" }: { active: boolean; tone?: StageKey }) {
  return (
    <span className="ml-auto flex h-10 items-end gap-1.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span
          key={i}
          className={cn("block w-2 rounded-sm", STRONG[tone])}
          animate={active ? { height: [10, 34, 16, 28, 12] } : { height: 8 }}
          transition={active ? { duration: 0.9, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" } : { duration: 0.3 }}
        />
      ))}
    </span>
  );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-[28px] bg-surface p-9 shadow-mock", className)}>{children}</div>;
}

function Chip({ tone, children, className }: { tone: StageKey; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[22px] font-medium", TINT[tone], TEXT[tone], className)}>
      {children}
    </span>
  );
}

/** The big date on the left of every chapter in the overview film. */
function Dateline({ p, label, date, tone }: { p: number; label: string; date: string; tone: StageKey }) {
  return (
    <div>
      <In show={p >= 0.01}>
        <p className={cn("text-[30px] font-medium", TEXT[tone])}>{label}</p>
      </In>
      <In show={p >= 0.03}>
        <p className="mt-2 text-[118px] font-medium leading-[0.95] tracking-[-0.05em] text-ink">{date}</p>
      </In>
    </div>
  );
}

const Split = ({ children }: { children: React.ReactNode }) => (
  <div className="absolute inset-0 grid grid-cols-[300px_1fr] items-center gap-12 px-16 pt-10">{children}</div>
);
const Center = ({ children }: { children: React.ReactNode }) => (
  <div className="absolute inset-0 flex items-center justify-center px-20 pt-10">{children}</div>
);

/* ===================================================== the overview film */

const QUOTE = "We can’t roll out in Europe without EU data residency.";

export const OVERVIEW: Film = {
  id: "year",
  title: "One customer, one year",
  blurb: "Northwind Freight, from the first call to the renewal.",
  stage: "listen",
  scenes: [
    {
      title: "Mar 4 · Discovery call",
      caption: "Priya says what matters on the very first call. Maeosan keeps it, word for word.",
      ms: 7000,
      bg: "bg-stage-listen-tint",
      render: (p) => (
        <Split>
          <Dateline p={p} label="Discovery call" date="Mar 4" tone="listen" />
          <In show={p >= 0.05} x={60} y={0}>
            <Card>
              <div className="flex items-center gap-4">
                <ZoomLogo size={40} />
                <span className="text-[26px] text-ink">Priya Raman · Daniel</span>
                <Speaking active={p > 0.08 && p < 0.62} />
              </div>
              <p className="mt-7 min-h-[136px] text-[38px] font-medium leading-[1.22] tracking-[-0.02em] text-ink">
                “{typed(QUOTE, p, 0.1, 0.58)}”
              </p>
              <In show={p >= 0.66} className="mt-5">
                <Chip tone="listen">
                  <Icon name="check" size={22} /> Saved to Northwind’s story
                </Chip>
              </In>
            </Card>
          </In>
        </Split>
      ),
    },
    {
      title: "Mar 19 · Proposal",
      caption: "Daniel puts the promise in writing. The deal moves forward without anyone updating it.",
      ms: 7000,
      bg: "bg-stage-win-tint",
      render: (p) => (
        <Split>
          <Dateline p={p} label="Proposal" date="Mar 19" tone="win" />
          <In show={p >= 0.05} x={60} y={0}>
            <Card>
              <p className="text-[24px] text-ink-soft">Order form · Northwind Freight</p>
              <ul className="mt-5 space-y-3 text-[28px] text-ink">
                <li>240 seats · $86,400 a year</li>
                <li>Start in Hamburg, then Europe</li>
                <motion.li
                  initial={false}
                  animate={{ backgroundColor: p >= 0.3 ? "#F1EFFD" : "rgba(241,239,253,0)" }}
                  transition={{ duration: 0.5 }}
                  className="-mx-3 rounded-xl px-3 py-1 font-medium text-stage-win-text"
                >
                  §7.2 EU data residency included
                </motion.li>
              </ul>
              <div className="mt-8 grid grid-cols-4 gap-2">
                {["Discovery", "Proposal", "Negotiation", "Won"].map((s, i) => (
                  <div key={s}>
                    <span className="block h-3 overflow-hidden rounded bg-rule">
                      <motion.span
                        className="block h-full origin-left bg-stage-win-solid"
                        initial={false}
                        animate={{ scaleX: p >= 0.45 + i * 0.15 && i < 2 ? 1 : 0 }}
                        transition={{ duration: 0.6, ease: EASE }}
                      />
                    </span>
                    <span className="mt-2 block text-[18px] text-ink-soft">{s}</span>
                  </div>
                ))}
              </div>
            </Card>
          </In>
        </Split>
      ),
    },
    {
      title: "May 6 · Onboarding",
      caption: "Mei opens the account already knowing the promise, the people and the plan.",
      ms: 7000,
      bg: "bg-surface",
      render: (p) => (
        <Split>
          <Dateline p={p} label="Onboarding" date="May 6" tone="listen" />
          <In show={p >= 0.05} x={60} y={0}>
            <Card className="ring-1 ring-rule">
              <div className="flex items-center gap-4">
                <Avatar name="Mei Lin" size={52} />
                <span className="text-[26px] text-ink">Brief for Mei, written by Maeosan</span>
              </div>
              <ul className="mt-6 space-y-3">
                {[
                  "Promised: EU data residency, §7.2",
                  "Champion: Priya Raman, Head of Operations",
                  "Start with Hamburg, 40 seats",
                ].map((t, i) => (
                  <In key={t} show={p >= 0.15 + i * 0.13} x={-30} y={0}>
                    <p className="flex items-center gap-3 text-[27px] text-ink">
                      <Icon name="check" size={24} className="shrink-0 text-stage-listen-text" />
                      {t}
                    </p>
                  </In>
                ))}
              </ul>
              <In show={p >= 0.62} className="mt-7">
                <p className="text-[56px] font-medium leading-none tracking-[-0.04em] text-stage-listen-text">
                  {count(0, 40, p, 0.62, 0.85)} <span className="text-[26px] text-ink-soft">seats live</span>
                </p>
              </In>
            </Card>
          </In>
        </Split>
      ),
    },
    {
      title: "Aug 12 · Support",
      caption: "Priya asks support for the thing Daniel promised in March. The answer is already there.",
      ms: 7500,
      bg: "bg-stage-care-tint",
      render: (p) => (
        <Split>
          <Dateline p={p} label="Support" date="Aug 12" tone="care" />
          <div className="space-y-5">
            <In show={p >= 0.05} x={60} y={0}>
              <div className="flex items-center gap-4 rounded-[24px] bg-surface px-7 py-5 shadow-mock">
                <WhatsAppLogo size={36} />
                <p className="text-[26px] text-ink">“Can you switch on EU residency for Hamburg?”</p>
              </div>
            </In>
            <In show={p >= 0.3} x={60} y={0}>
              <Card className="p-7">
                <p className="flex items-center gap-2 text-[22px] font-medium text-stage-care-text">
                  <Icon name="spark" size={22} /> What Maeosan found
                </p>
                <p className="mt-3 text-[26px] text-ink">Promised by Daniel on the Mar 4 call. Contract §7.2.</p>
                <p className="mt-1 text-[26px] text-ink">Fix: enable region eu-central.</p>
              </Card>
            </In>
            <In show={p >= 0.66}>
              <Chip tone="care" className="text-[28px]">
                <Icon name="check" size={26} /> Resolved in {count(0, 3, p, 0.66, 0.82)} min
              </Chip>
            </In>
          </div>
        </Split>
      ),
    },
    {
      title: "Nov 2 · Renewal",
      caption: "Aisha walks into the renewal knowing everything. Northwind stays, and grows.",
      ms: 7500,
      bg: "bg-stage-grow-tint",
      render: (p) => (
        <Split>
          <Dateline p={p} label="Renewal" date="Nov 2" tone="grow" />
          <In show={p >= 0.05} x={60} y={0}>
            <Card>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-[22px] text-ink-soft">Health</p>
                  <p className="text-[96px] font-medium leading-none tracking-[-0.05em] text-stage-grow-text">
                    {count(0, 86, p, 0.08, 0.4)}
                  </p>
                </div>
                <div>
                  <p className="text-[22px] text-ink-soft">Seats</p>
                  <p className="text-[96px] font-medium leading-none tracking-[-0.05em] text-ink">
                    {p >= 0.5 ? count(240, 300, p, 0.5, 0.68) : 240}
                  </p>
                </div>
              </div>
              <In show={p >= 0.6} className="mt-6">
                <Chip tone="grow">+60 seats for the Lisbon team</Chip>
              </In>
              <In show={p >= 0.78} className="mt-6">
                <p className="text-[34px] font-medium tracking-[-0.02em] text-ink">Renewed. Nobody started over.</p>
              </In>
            </Card>
          </In>
        </Split>
      ),
    },
  ],
};

/* ========================================================== short films */

export const SHORTS: Film[] = [
  {
    id: "call",
    title: "The call that writes itself",
    blurb: "A sales call becomes decisions, a deal update and a follow-up.",
    stage: "win",
    scenes: [
      {
        title: "Recording",
        caption: "Daniel takes the call. Maeosan listens and writes it down as it happens.",
        ms: 6000,
        bg: "bg-stage-win-tint",
        render: (p) => (
          <Center>
            <Card className="w-[760px]">
              <div className="flex items-center gap-4">
                <span className="rounded-lg bg-stage-win-text px-3 py-1 text-[20px] font-medium text-surface">REC</span>
                <span className="text-[26px] tabular-nums text-ink">00:{String(count(0, 42, p, 0, 1)).padStart(2, "0")}</span>
                <Speaking active={p < 0.9} tone="win" />
              </div>
              <div className="mt-7 space-y-4">
                {[
                  ["Priya", "We need EU data residency before we sign."],
                  ["Daniel", "It’s included. I’ll put it in the contract."],
                ].map(([who, line], i) => (
                  <In key={who} show={p >= 0.1 + i * 0.35}>
                    <p className="text-[20px] text-ink-soft">{who}</p>
                    <p className="text-[30px] text-ink">{typed(line, p, 0.1 + i * 0.35, 0.4 + i * 0.35)}</p>
                  </In>
                ))}
              </div>
            </Card>
          </Center>
        ),
      },
      {
        title: "Decisions kept",
        caption: "The call ends. What was decided is pulled out and filed on the deal.",
        ms: 6000,
        bg: "bg-surface",
        render: (p) => (
          <Center>
            <Card className="w-[760px] ring-1 ring-rule">
              <p className="text-[26px] font-medium text-stage-win-text">Decisions kept</p>
              <ul className="mt-5 space-y-3">
                {["EU data residency is a must", "Promise: residency in §7.2", "Start: Hamburg, 40 seats"].map((t, i) => (
                  <In key={t} show={p >= 0.1 + i * 0.18} x={-50} y={0}>
                    <Chip tone="win" className="text-[26px]">
                      <Icon name="check" size={24} /> {t}
                    </Chip>
                  </In>
                ))}
              </ul>
              <In show={p >= 0.72} className="mt-7">
                <p className="text-[26px] text-ink">Deal moved to <span className="font-medium text-stage-win-text">Proposal</span>. Next step: send the order form.</p>
              </In>
            </Card>
          </Center>
        ),
      },
      {
        title: "Follow-up",
        caption: "A follow-up is drafted from the call. Daniel reads it and says yes.",
        ms: 6500,
        bg: "bg-stage-win-tint",
        render: (p) => (
          <Center>
            <Card className="w-[760px]">
              <p className="flex items-center gap-3 text-[22px] text-ink-soft">
                <GmailLogo size={28} /> To Priya Raman
              </p>
              <p className="mt-5 min-h-[150px] text-[28px] leading-[1.4] text-ink">
                {typed("Hi Priya, thanks for today. EU data residency is included and written into clause 7.2. Shall we plan Hamburg for early May?", p, 0.05, 0.6)}
              </p>
              <motion.span
                initial={false}
                animate={{ scale: p >= 0.7 && p < 0.74 ? 0.94 : 1 }}
                className={cn(
                  "mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[24px] font-medium transition-colors duration-300",
                  p >= 0.72 ? "bg-stage-win-tint text-stage-win-text" : "bg-stage-win-text text-surface",
                )}
              >
                {p >= 0.72 ? (
                  <>
                    <Icon name="check" size={22} /> Sent by Daniel
                  </>
                ) : (
                  "Approve and send"
                )}
              </motion.span>
            </Card>
          </Center>
        ),
      },
    ],
  },
  {
    id: "fix",
    title: "Three minutes to fixed",
    blurb: "An urgent ticket reaches the right person, already briefed.",
    stage: "care",
    scenes: [
      {
        title: "It arrives",
        caption: "Messages from every channel land in one inbox. One of them is urgent.",
        ms: 6000,
        bg: "bg-stage-care-tint",
        render: (p) => (
          <Center>
            <div className="w-[760px] space-y-4">
              {[
                { who: "Harbor & Pine", t: "Can we change our billing email?", icon: "mail" as const },
                { who: "Brightpath Labs", t: "How do I export last month’s report?", icon: "chat" as const },
                { who: "Lumen Health", t: "SSO is failing for all our admins.", icon: "phone" as const, urgent: true },
              ].map((m, i) => (
                <In key={m.who} show={p >= 0.05 + i * 0.2} x={80} y={0}>
                  <div className="flex items-center gap-5 rounded-[22px] bg-surface px-7 py-5 shadow-mock">
                    <Icon name={m.icon} size={30} className="text-ink-soft" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[20px] text-ink-soft">{m.who}</p>
                      <p className="text-[27px] text-ink">{m.t}</p>
                    </div>
                    {m.urgent && p >= 0.7 ? (
                      <motion.span
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="rounded-lg bg-stage-reach-tint px-3 py-1 text-[20px] font-medium text-stage-reach-text"
                      >
                        Urgent · to Tomás
                      </motion.span>
                    ) : null}
                  </div>
                </In>
              ))}
            </div>
          </Center>
        ),
      },
      {
        title: "Tomás is briefed",
        caption: "Before Tomás opens it, Maeosan has found what changed and how to fix it.",
        ms: 6500,
        bg: "bg-surface",
        render: (p) => (
          <Center>
            <Card className="w-[760px] ring-1 ring-rule">
              <p className="flex items-center gap-3 text-[26px] font-medium text-stage-care-text">
                <Icon name="spark" size={26} /> Brief for Tomás
              </p>
              <In show={p >= 0.12} className="mt-5">
                <p className="text-[28px] text-ink">Their Okta admin group changed on Tuesday.</p>
              </In>
              <In show={p >= 0.35} className="mt-4">
                <p className="text-[28px] text-ink">
                  Suggested fix: {typed("re-map the group, then resend the admin invites.", p, 0.35, 0.75)}
                </p>
              </In>
              <In show={p >= 0.8} className="mt-6">
                <Chip tone="care">From the Tuesday change log</Chip>
              </In>
            </Card>
          </Center>
        ),
      },
      {
        title: "Fixed",
        caption: "Tomás applies the fix and replies. Lumen is back in three minutes.",
        ms: 6000,
        bg: "bg-stage-care-tint",
        render: (p) => (
          <Center>
            <div className="text-center">
              <p className="text-[150px] font-medium leading-none tracking-[-0.06em] text-stage-care-text tabular-nums">
                {count(0, 3, p, 0.05, 0.55)}:{String(count(0, 2, p, 0.05, 0.55)).padStart(2, "0")}
              </p>
              <In show={p >= 0.6} className="mt-6">
                <Chip tone="care" className="text-[30px]">
                  <Icon name="check" size={28} /> Resolved. Reply sent to Lumen.
                </Chip>
              </In>
            </div>
          </Center>
        ),
      },
    ],
  },
  {
    id: "renew",
    title: "Know who to call first",
    blurb: "Health, risk and growth across every account, sorted for you.",
    stage: "grow",
    scenes: [
      {
        title: "Every account",
        caption: "Health is read from usage, replies and tickets, for every account at once.",
        ms: 6000,
        bg: "bg-stage-grow-tint",
        render: (p) => <Accounts p={p} risk={false} grow={false} />,
      },
      {
        title: "A risk",
        caption: "Lumen’s usage has dropped by a third. They move to the top of the list.",
        ms: 6000,
        bg: "bg-stage-grow-tint",
        render: (p) => <Accounts p={1} risk={p >= 0.15} grow={false} />,
      },
      {
        title: "A chance to grow",
        caption: "Northwind’s Lisbon team keeps asking for access. An offer is drafted for your approval.",
        ms: 6500,
        bg: "bg-surface",
        render: (p) => (
          <Center>
            <div className="w-[780px] space-y-5">
              <Accounts p={1} risk grow={p >= 0.1} inline />
              <In show={p >= 0.45} y={40}>
                <div className="flex items-center gap-4 rounded-[22px] bg-stage-grow-tint px-7 py-5">
                  <Icon name="doc" size={30} className="text-stage-grow-text" />
                  <p className="text-[26px] text-ink">Offer for +60 seats drafted · waiting for you</p>
                </div>
              </In>
            </div>
          </Center>
        ),
      },
    ],
  },
  {
    id: "signal",
    title: "From signal to meeting",
    blurb: "A funding round, a personal note, and an intro call booked.",
    stage: "reach",
    scenes: [
      {
        title: "A signal",
        caption: "Brightwater Logistics raises a round. Maeosan notices the moment it happens.",
        ms: 5500,
        bg: "bg-stage-reach-tint",
        render: (p) => (
          <Center>
            <In show={p >= 0.05} y={60}>
              <div className="flex w-[760px] items-center gap-6 rounded-[28px] bg-surface p-9 shadow-mock">
                <span className="inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-stage-reach-tint text-stage-reach-text">
                  <Icon name="flag" size={40} />
                </span>
                <div>
                  <p className="text-[22px] text-ink-soft">Buying signal · just now</p>
                  <p className="text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-ink">Brightwater Logistics raised a Series B</p>
                </div>
              </div>
            </In>
          </Center>
        ),
      },
      {
        title: "A note",
        caption: "A personal note to Lena is drafted. You read it, and approve it.",
        ms: 6500,
        bg: "bg-surface",
        render: (p) => (
          <Center>
            <Card className="w-[760px] ring-1 ring-rule">
              <p className="flex items-center gap-3 text-[22px] text-ink-soft">
                <GmailLogo size={28} /> To Lena Vogt, Head of Operations
              </p>
              <p className="mt-5 min-h-[150px] text-[28px] leading-[1.4] text-ink">
                {typed("Hi Lena, congratulations on the Series B. Teams growing this fast usually lose track of who promised what. Worth 20 minutes next week?", p, 0.05, 0.65)}
              </p>
              <In show={p >= 0.75}>
                <Chip tone="reach">
                  <Icon name="check" size={22} /> Approved and sent
                </Chip>
              </In>
            </Card>
          </Center>
        ),
      },
      {
        title: "A meeting",
        caption: "Lena replies the same day. The intro call books itself into both calendars.",
        ms: 6000,
        bg: "bg-stage-reach-tint",
        render: (p) => (
          <Center>
            <div className="w-[760px] space-y-5">
              <In show={p >= 0.05} x={-60} y={0}>
                <div className="rounded-[24px] bg-surface px-8 py-6 shadow-mock">
                  <p className="text-[20px] text-ink-soft">Lena Vogt</p>
                  <p className="text-[30px] text-ink">“Thursday works. Talk then.”</p>
                </div>
              </In>
              <In show={p >= 0.4} x={60} y={0}>
                <div className="flex items-center gap-6 rounded-[24px] bg-stage-reach-text px-8 py-6 text-surface">
                  <Icon name="calendar" size={40} />
                  <div>
                    <p className="text-[22px] opacity-90">Booked</p>
                    <p className="text-[34px] font-medium tracking-[-0.02em]">Thu 10:00 · Intro call with Brightwater</p>
                  </div>
                </div>
              </In>
            </div>
          </Center>
        ),
      },
    ],
  },
];

function Accounts({ p, risk, grow, inline = false }: { p: number; risk: boolean; grow: boolean; inline?: boolean }) {
  const rows = [
    { name: "Lumen Health", health: 41, bad: true },
    { name: "Northwind Freight", health: 86, up: true },
    { name: "Kestrel Health", health: 72 },
  ];
  const list = (
    <Card className={cn("w-[780px]", inline && "p-7")}>
      <ul className="space-y-6">
        {rows.map((r, i) => {
          const tone: StageKey = r.bad && risk ? "reach" : "grow";
          return (
            <li key={r.name}>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[28px] font-medium text-ink">{r.name}</span>
                {r.bad && risk ? (
                  <motion.span initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-lg bg-stage-reach-tint px-3 py-1 text-[20px] font-medium text-stage-reach-text">
                    Churn risk · usage down 30%
                  </motion.span>
                ) : r.up && grow ? (
                  <motion.span initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-lg bg-stage-grow-tint px-3 py-1 text-[20px] font-medium text-stage-grow-text">
                    Ready to grow · Lisbon asked 3 times
                  </motion.span>
                ) : (
                  <span className={cn("text-[28px] font-medium tabular-nums", TEXT[tone])}>{count(0, r.health, p, 0.1 + i * 0.1, 0.6 + i * 0.1)}</span>
                )}
              </div>
              <span className="mt-3 block h-3 overflow-hidden rounded bg-rule">
                <motion.span
                  className={cn("block h-full origin-left", r.bad && risk ? "bg-stage-reach-solid" : "bg-stage-grow-solid")}
                  style={{ width: `${r.health}%` }}
                  initial={false}
                  animate={{ scaleX: span(p, 0.1 + i * 0.1, 0.6 + i * 0.1) }}
                  transition={{ duration: 0.3 }}
                />
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
  return inline ? list : <Center>{list}</Center>;
}

/* ================================================================ player */

const W = 960;
const H = 540;

const fmt = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export const filmLength = (f: Film) => fmt(f.scenes.reduce((n, s) => n + s.ms, 0));

/**
 * A video player for a film. It starts on its own when it is mostly on
 * screen and stops when it leaves, unless the viewer paused it; under
 * reduced motion it waits for the play button.
 */
export function Player({ film, loop = false, className }: { film: Film; loop?: boolean; className?: string }) {
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { amount: 0.5 });
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [scale, setScale] = useState(1);
  const userPaused = useRef(false);

  const starts = film.scenes.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + film.scenes[i - 1].ms], []);
  const total = film.scenes.reduce((n, s) => n + s.ms, 0);
  const ended = elapsed >= total;
  let idx = 0;
  starts.forEach((s, i) => {
    if (elapsed >= s) idx = i;
  });
  const scene = film.scenes[Math.min(idx, film.scenes.length - 1)];
  const p = clamp((elapsed - starts[idx]) / scene.ms);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    // clientWidth is the layout width, unaffected by any scroll-driven scale
    // on an ancestor. Measure now, then on every resize.
    const measure = () => setScale(el.clientWidth / W);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;
    if (inView && !userPaused.current && !ended) setPlaying(true);
    if (!inView) setPlaying(false);
  }, [inView, reduced, ended]);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const d = now - last;
      last = now;
      setElapsed((e) => (loop ? (e + d) % total : Math.min(total, e + d)));
    }, 50);
    return () => window.clearInterval(id);
  }, [playing, loop, total]);

  useEffect(() => {
    if (ended) setPlaying(false);
  }, [ended]);

  const toggle = () => {
    if (ended) {
      setElapsed(0);
      userPaused.current = false;
      setPlaying(true);
      return;
    }
    userPaused.current = playing;
    setPlaying(!playing);
  };

  const seek = (i: number) => {
    setElapsed(starts[i] + 1);
    if (!playing && !reduced) {
      userPaused.current = false;
      setPlaying(true);
    }
  };

  return (
    <div ref={wrap} className={cn("rounded-[28px] bg-surface p-2.5 shadow-mock ring-1 ring-rule sm:p-3", className)}>
      <div
        ref={stage}
        role="img"
        aria-label={`${film.title}. ${scene.title}. ${scene.caption}`}
        className={cn("relative aspect-video overflow-hidden rounded-[20px] transition-colors duration-700", scene.bg)}
      >
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
          <div className="absolute left-16 right-16 top-9 z-10 flex items-center justify-between">
            <span className="flex items-center gap-3 text-[22px] font-semibold tracking-[-0.02em] text-[#1C2A33]">
              <Image src="/logo.png" alt="" width={34} height={34} />
              maeosan
            </span>
            <span className="rounded-lg bg-surface/80 px-3 py-1 text-[18px] text-ink-soft">Sample story</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${film.id}-${idx}`}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="absolute inset-0"
            >
              {scene.render(p)}
            </motion.div>
          </AnimatePresence>
        </div>

        {ended ? (
          <button
            type="button"
            onClick={toggle}
            className="absolute inset-0 z-20 flex items-center justify-center bg-ink/40 text-surface"
          >
            <span className="inline-flex items-center gap-2 rounded-xl bg-surface px-5 py-3 text-[16px] font-medium text-ink">
              <Replay /> Watch again
            </span>
          </button>
        ) : null}
      </div>

      <div className="flex items-center gap-3 px-1.5 pb-1 pt-3 sm:gap-4 sm:px-2">
        <button
          type="button"
          onClick={toggle}
          aria-label={ended ? "Watch again" : playing ? "Pause" : "Play"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-surface transition-colors duration-200 hover:bg-brand-deep"
        >
          {ended ? <Replay /> : playing ? <Pause /> : <Play />}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <p className="truncate text-[14px] font-medium text-ink sm:text-[15px]">{scene.title}</p>
            <p className="shrink-0 text-[13px] tabular-nums text-ink-soft">
              {fmt(elapsed)} / {fmt(total)}
            </p>
          </div>
          <div className="mt-2 flex gap-1">
            {film.scenes.map((s, i) => {
              const fill = clamp((elapsed - starts[i]) / s.ms);
              return (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => seek(i)}
                  aria-label={`Chapter ${i + 1}: ${s.title}`}
                  aria-current={i === idx ? "step" : undefined}
                  style={{ flexGrow: s.ms }}
                  className="group relative h-5 basis-0"
                >
                  <span className="absolute inset-x-0 top-1/2 block h-1.5 -translate-y-1/2 overflow-hidden rounded-sm bg-rule transition-[height] group-hover:h-2.5">
                    <span
                      className={cn("block h-full origin-left", STRONG[film.stage])}
                      style={{ transform: `scaleX(${fill})` }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <p className="min-h-[3.2em] px-2 pb-1 pt-2 text-[15px] leading-[1.55] text-ink-soft sm:text-[16px]">{scene.caption}</p>
    </div>
  );
}

const Play = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M6 4.5v11l9-5.5-9-5.5Z" fill="currentColor" />
  </svg>
);
const Pause = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5.5 4.5h3v11h-3zM11.5 4.5h3v11h-3z" fill="currentColor" />
  </svg>
);
const Replay = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4 10a6 6 0 1 0 1.8-4.3M4 3.5v3h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ================================================================ library */

/** The short films: a list to pick from, and one big player. */
export function FilmLibrary() {
  const [id, setId] = useState(SHORTS[0].id);
  const film = SHORTS.find((f) => f.id === id) ?? SHORTS[0];
  const top = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div className="rounded-stage-sm bg-surface py-16 ring-1 ring-inset ring-rule lg:rounded-stage lg:py-24">
          <div className="shell">
            <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <h2 className="t-h2 text-ink">Short films for the job you do.</h2>
              <p className="max-w-[44ch] text-[18px] leading-[1.55] text-ink-soft lg:pb-2">
                Under twenty seconds each. Pick one and watch a single moment, start to finish.
              </p>
            </div>

            <div ref={top} className="mt-12 grid scroll-mt-[80px] gap-6 lg:grid-cols-[1.45fr_0.55fr] lg:gap-8">
              <Player key={film.id} film={film} />
              <ul className="grid gap-2 md:grid-cols-2 lg:grid-cols-1 lg:content-start">
                {SHORTS.map((f) => {
                  const on = f.id === film.id;
                  return (
                    <li key={f.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => {
                          setId(f.id);
                          if (window.innerWidth < 1024) top.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
                        }}
                        className={cn(
                          "flex w-full items-center gap-4 rounded-2xl p-3 text-left transition-colors duration-300",
                          on ? TINT[f.stage] : "hover:bg-canvas",
                        )}
                      >
                        <span
                          className={cn(
                            "relative flex aspect-video w-[96px] shrink-0 items-center justify-center rounded-xl",
                            on ? STRONG[f.stage] : TINT[f.stage],
                          )}
                        >
                          <span className={cn("inline-flex", on ? "text-surface" : TEXT[f.stage])}>
                            <Play />
                          </span>
                        </span>
                        <span className="min-w-0">
                          <span className={cn("block text-[16px] font-medium leading-[1.3]", on ? TEXT[f.stage] : "text-ink")}>{f.title}</span>
                          <span className="mt-0.5 block text-[13px] leading-[1.45] text-ink-soft">{f.blurb}</span>
                          <span className="mt-1 block text-[12px] tabular-nums text-ink-soft">{filmLength(f)}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
