"use client";

import { Fragment, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

/**
 * The turn from problem to answer, set as one short line on flat navy.
 * Words light up in reading order as you scroll through it. No box, no
 * picture: the sentence is the visual.
 */
const TEXT = "Your customer remembers everything. Now your company will too.";

// The second sentence lands in light blue.
const isMark = (i: number) => i >= 4;

export function Statement() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const words = TEXT.split(" ");

  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
        <div className="rounded-stage-sm bg-navy lg:rounded-stage">
          <div className="shell py-24 lg:py-36">
            <p
              ref={ref}
              className="mx-auto text-center text-[clamp(34px,4.4vw,64px)] font-medium leading-[1.08] tracking-[-0.04em]"
            >
              {words.map((w, i) => (
                <Fragment key={i}>
                <Word
                  word={w}
                  i={i}
                  n={words.length}
                  p={scrollYProgress}
                  mark={isMark(i)}
                  reduced={Boolean(reduced)}
                />
                {/* One sentence per line on wide screens. */}
                {" "}
                {i === 3 ? <br className="hidden md:block" /> : null}
                </Fragment>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Word({
  word,
  i,
  n,
  p,
  mark,
  reduced,
}: {
  word: string;
  i: number;
  n: number;
  p: MotionValue<number>;
  mark: boolean;
  reduced: boolean;
}) {
  const start = i / n;
  const end = Math.min(1, start + 1.5 / n);
  const opacity = useTransform(p, [start, end], reduced ? [1, 1] : [0.18, 1]);
  const y = useTransform(p, [start, end], reduced ? [0, 0] : [6, 0]);
  return (
    <motion.span
      style={{ opacity, y }}
      className={mark ? "inline-block text-[#7CC0FF]" : "inline-block text-surface"}
    >
      {word}
    </motion.span>
  );
}
