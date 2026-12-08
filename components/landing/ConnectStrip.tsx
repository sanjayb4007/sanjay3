"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import {
  AircallLogo,
  CalendlyLogo,
  GmailLogo,
  GoogleCalendarLogo,
  GoogleMeetLogo,
  WhatsAppLogo,
  ZoomLogo,
} from "./BrandLogos";
import { EASE } from "@/lib/motion";

const TOOLS: Array<{ name: string; line: string; Logo: (p: { size?: number }) => React.JSX.Element }> = [
  { name: "Gmail", line: "Every thread, filed to the right person and company.", Logo: GmailLogo },
  { name: "Google Calendar", line: "Every meeting, linked to its deal.", Logo: GoogleCalendarLogo },
  { name: "Calendly", line: "Every booking arrives with its context.", Logo: CalendlyLogo },
  { name: "Zoom", line: "Every call summarized, decisions kept.", Logo: ZoomLogo },
  { name: "Google Meet", line: "Every meeting note joins the story.", Logo: GoogleMeetLogo },
  { name: "Aircall", line: "Every phone call logged to the right account.", Logo: AircallLogo },
  { name: "WhatsApp", line: "Every chat lands in the same record.", Logo: WhatsAppLogo },
];

/**
 * Connect once. A short band: the heading, one row of tools, and a single
 * line that says what Maeosan keeps from whichever tool is in focus. It
 * cycles on its own while visible and follows the pointer on hover.
 */
export function ConnectStrip() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (reduced || !inView || hovering) return;
    const t = setInterval(() => setActive((a) => (a + 1) % TOOLS.length), 2400);
    return () => clearInterval(t);
  }, [reduced, inView, hovering]);

  const current = TOOLS[active];

  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div
          ref={ref}
          className="rounded-stage-sm bg-surface py-14 ring-1 ring-inset ring-rule lg:rounded-stage lg:py-20"
        >
          <div className="shell grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <motion.h2
              initial={{ opacity: 0, y: reduced ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="t-h2 max-w-[13ch] text-ink"
            >
              Connect once. <span className="text-brand-strong">Your history builds itself.</span>
            </motion.h2>

            <div onMouseLeave={() => setHovering(false)}>
              <ul className="flex flex-wrap items-end gap-x-6 gap-y-5 sm:gap-x-8">
                {TOOLS.map(({ name, Logo }, i) => {
                  const on = i === active;
                  return (
                    <motion.li
                      key={name}
                      initial={{ opacity: 0, y: reduced ? 0 : 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ type: "spring", stiffness: 240, damping: 20, delay: i * 0.07 }}
                    >
                      <button
                        type="button"
                        aria-label={name}
                        aria-pressed={on}
                        onMouseEnter={() => {
                          setHovering(true);
                          setActive(i);
                        }}
                        onFocus={() => setActive(i)}
                        onClick={() => setActive(i)}
                        className="block rounded-[14px] outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        <motion.span
                          animate={{
                            scale: on ? 1.18 : 1,
                            y: on && !reduced ? -6 : 0,
                            opacity: on ? 1 : 0.45,
                            filter: on ? "grayscale(0)" : "grayscale(0.6)",
                          }}
                          transition={{ type: "spring", stiffness: 320, damping: 22 }}
                          className="block"
                        >
                          <Logo size={48} />
                        </motion.span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-8 min-h-[56px]" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={current.name}
                    initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduced ? 0 : -10 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="text-[18px] leading-[1.5]"
                  >
                    <span className="font-medium text-ink">{current.name}.</span>{" "}
                    <span className="text-ink-soft">{current.line}</span>
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
