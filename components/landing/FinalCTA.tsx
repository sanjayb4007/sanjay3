"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { WaitlistForm } from "@/components/ui/WaitlistForm";
import { EASE } from "@/lib/motion";
import { scrollToJoin } from "@/lib/join";

const PROGRAMS = [
  { name: "NVIDIA Inception Program", src: "/partners/nvidia-inception.png", w: 460, h: 160 },
  { name: "AWS Startups", src: "/partners/aws-startups.png", w: 605, h: 160 },
];

/** The last room: navy like the hero and footer, one line, one field, and the programs we are part of. */
export function FinalCTA() {
  // Arriving from another page with /#join: the browser's own jump happens
  // before the page has finished laying out, so land on the form once it has.
  useEffect(() => {
    if (window.location.hash !== "#join") return;
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => scrollToJoin());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section id="join" className="scroll-mt-[76px] pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div className="rounded-stage-sm bg-navy lg:rounded-stage">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="shell py-20 text-center lg:py-28"
          >
            <h2 className="t-h2 mx-auto max-w-[18ch] text-surface">
              Nobody on your team <span className="text-[#7CC0FF]">starts over again.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[44ch] text-[18px] leading-[1.55] text-brand-tint">
              Join the private beta.
            </p>
            <div className="mx-auto mt-9 max-w-[520px] text-left">
              <WaitlistForm source="footer" onDark microcopy="No spam, ever." />
            </div>
            <ul
              aria-label="Programs we are part of"
              className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
            >
              {PROGRAMS.map((p) => (
                <li key={p.name} className="flex h-[38px] items-center rounded-lg bg-surface px-2.5 sm:h-[44px] sm:px-3.5">
                  <Image src={p.src} alt={p.name} width={p.w} height={p.h} className="h-[20px] w-auto sm:h-[26px]" />
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
