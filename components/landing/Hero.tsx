"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { WaitlistForm } from "@/components/ui/WaitlistForm";
import { Avatar, Icon, type IconName } from "./kit";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * The programs Maeosan is part of, shown with their own logos on white tiles
 * (the NVIDIA mark is black and would vanish on navy). Files in
 * public/partners, trimmed, 160px tall; w and h are their real pixel sizes.
 */
const PROGRAMS = [
  { name: "NVIDIA Inception Program", src: "/partners/nvidia-inception.png", w: 460, h: 160 },
  { name: "AWS Startups", src: "/partners/aws-startups.png", w: 605, h: 160 },
] as const;

type Line = {
  from: "customer" | "team";
  who: string;
  team?: string;
  when: string;
  channel: string;
  icon: IconName;
  text: string;
  recalled?: string;
  tone: string;
};

/**
 * One customer, six conversations, four different people on our side.
 * Every reply already knows what was said before, and says where it came from.
 */
const STORY: Line[] = [
  {
    from: "customer",
    who: "Priya Raman",
    when: "2 Mar",
    channel: "Email",
    icon: "mail",
    text: "We keep losing track of what we promise customers between teams.",
    tone: "",
  },
  {
    from: "team",
    who: "Maya Kim",
    team: "Sales",
    when: "9 Mar",
    channel: "Call",
    icon: "video",
    text: "So: SSO for every admin, 40 seats, live before your Q2 rollout.",
    recalled: "From her first email",
    tone: "bg-stage-win-tint text-stage-win-text",
  },
  {
    from: "customer",
    who: "Priya Raman",
    when: "20 Apr",
    channel: "Chat",
    icon: "chat",
    text: "Our admins can't sign in with SSO this morning.",
    tone: "",
  },
  {
    from: "team",
    who: "Lena Park",
    team: "Support",
    when: "20 Apr",
    channel: "Chat",
    icon: "chat",
    text: "On it. SSO was promised before rollout, so this jumps the queue.",
    recalled: "From the sales call, 9 Mar",
    tone: "bg-stage-care-tint text-stage-care-text",
  },
  {
    from: "customer",
    who: "Priya Raman",
    when: "12 Jun",
    channel: "Email",
    icon: "mail",
    text: "Two more teams want in. What would that look like?",
    tone: "",
  },
  {
    from: "team",
    who: "Ana Silva",
    team: "Success",
    when: "12 Jun",
    channel: "Email",
    icon: "mail",
    text: "Usage is up 38%, so here is a plan for 60 seats, SSO included.",
    recalled: "From usage and the contract",
    tone: "bg-stage-grow-tint text-stage-grow-text",
  },
];

const VISIBLE = 4;

export function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // As you leave the hero, the copy drifts up faster than the card: depth.
  const copyY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -140]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], reduced ? [1, 1] : [1, 0]);
  const cardY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -50]);
  const glowX = useTransform(scrollYProgress, [0, 1], ["70%", "40%"]);
  const background = useTransform(
    glowX,
    (x) =>
      `radial-gradient(60% 70% at ${x} 30%, rgba(0,129,251,0.45) 0%, rgba(0,129,251,0) 70%), radial-gradient(40% 50% at 10% 100%, rgba(106,90,224,0.35) 0%, rgba(106,90,224,0) 70%), linear-gradient(160deg, #0A1E3B 0%, #12305A 100%)`,
  );

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: reduced ? 0 : delay },
  });

  return (
    <section ref={ref} id="top" className="relative pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <motion.div
          style={{ background }}
          className="relative overflow-hidden rounded-stage-sm lg:rounded-stage"
        >
          <div className="shell grid grid-cols-1 items-center gap-12 pb-16 pt-9 lg:grid-cols-[1.4fr_1fr] lg:gap-14 lg:pb-24 lg:pt-12">
            <motion.div style={{ y: copyY, opacity: copyOpacity }} className="min-w-0">
              <motion.h1 {...rise(0)} className="t-h1 text-[clamp(40px,11.6vw,60px)] text-surface lg:text-[clamp(56px,5.8vw,78px)] xl:text-[clamp(72px,5.8vw,78px)]">
                One customer.
                <br />
                One story.
                <br />
                <span className="bg-gradient-to-r from-[#7CC0FF] to-[#B9AEFF] bg-clip-text text-transparent">
                  Never start over.
                </span>
              </motion.h1>
              <motion.p
                {...rise(0.12)}
                className="mt-6 max-w-[46ch] text-[18px] leading-[1.55] text-brand-tint [text-wrap:pretty] lg:text-[20px]"
              >
                Maeosan runs the whole customer journey, from first signal to renewal, as one flow
                that remembers everything your team has heard.
              </motion.p>
              <motion.ul {...rise(0.18)} aria-label="Programs we are part of" className="mt-6 flex flex-wrap items-center gap-2 sm:gap-2.5">
                {PROGRAMS.map((p) => (
                  <li
                    key={p.name}
                    className="flex h-[38px] items-center rounded-lg bg-surface px-2.5 sm:h-[44px] sm:px-3.5"
                  >
                    <Image
                      src={p.src}
                      alt={p.name}
                      width={p.w}
                      height={p.h}
                      priority
                      className="h-[20px] w-auto sm:h-[26px]"
                    />
                  </li>
                ))}
              </motion.ul>
              <motion.div {...rise(0.26)} className="mt-8 max-w-[540px]" id="join-hero">
                <WaitlistForm
                  source="hero"
                  onDark
                  microcopy="Early access for revenue teams. No spam, ever."
                />
              </motion.div>
            </motion.div>

            <motion.div
              className="min-w-0"
              style={{ y: cardY }}
              initial={{ opacity: 0, y: 40, rotateY: reduced ? 0 : -8 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 1, ease: EASE, delay: reduced ? 0 : 0.3 }}
            >
              <Conversation />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Conversation() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(reduced ? STORY.length : 1);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(
      () => setCount((c) => (c >= STORY.length + 2 ? 1 : c + 1)),
      2200,
    );
    return () => window.clearInterval(id);
  }, [reduced]);

  const shown = Math.min(count, STORY.length);
  const lines = STORY.slice(Math.max(0, shown - VISIBLE), shown);
  const repeats = 0;

  return (
    <div className="rounded-mock-lg bg-surface/10 p-2 ring-1 ring-inset ring-surface/15 backdrop-blur">
      <div className="rounded-mock bg-surface shadow-mock">
        <div className="flex items-center gap-3 border-b border-rule px-5 py-4">
          <Avatar name="Priya Raman" size={40} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[16px] font-medium text-ink">Priya Raman</p>
            <p className="truncate text-[13px] text-ink-soft">
              VP Operations, Northwind Freight
            </p>
          </div>
          <div className="text-right">
            <p className="tnum text-[20px] font-medium leading-none text-stage-care-text">
              {repeats}
            </p>
            <p className="mt-1 text-[11px] text-ink-soft">times repeated</p>
          </div>
        </div>

        <ul className="flex h-[420px] flex-col justify-end gap-3 overflow-hidden px-5 py-5">
          <AnimatePresence initial={false} mode="popLayout">
            {lines.map((l) => (
              <motion.li
                key={l.when + l.who + l.text}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className={cn("flex gap-2.5", l.from === "team" && "flex-row-reverse")}
              >
                <Avatar name={l.who} size={30} />
                <div
                  className={cn("max-w-[82%]", l.from === "team" ? "items-end text-right" : "")}
                >
                  <p className="text-[12px] text-ink-soft">
                    {l.from === "team" ? `${l.who}, ${l.team}` : l.who}
                    <span className="ml-1.5 inline-flex items-center gap-1 align-middle">
                      <Icon name={l.icon} size={12} />
                      {l.channel}, {l.when}
                    </span>
                  </p>
                  <div
                    className={cn(
                      "mt-1 inline-block rounded-2xl px-4 py-2.5 text-left text-[14px] leading-[1.45]",
                      l.from === "team"
                        ? "rounded-tr-md bg-brand-strong text-surface"
                        : "rounded-tl-md bg-canvas text-ink ring-1 ring-inset ring-rule",
                    )}
                  >
                    {l.text}
                  </div>
                  {l.recalled ? (
                    <motion.p
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.35, type: "spring", stiffness: 300, damping: 20 }}
                      className="mt-1.5 flex justify-end"
                    >
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium",
                          l.tone,
                        )}
                      >
                        <Icon name="spark" size={12} />
                        {l.recalled}
                      </span>
                    </motion.p>
                  ) : null}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
