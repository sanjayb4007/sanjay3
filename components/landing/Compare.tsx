"use client";

import { motion } from "motion/react";
import { Icon, SectionHead } from "./kit";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Mark = "yes" | "part" | "no";

const COLS = ["Maeosan", "AI CRMs", "Sales platforms", "Service tools", "Legacy suites"];

const ROWS: Array<{ label: string; marks: Mark[] }> = [
  { label: "History that builds itself", marks: ["yes", "yes", "part", "no", "part"] },
  { label: "Prospects and buying signals", marks: ["yes", "part", "yes", "no", "part"] },
  { label: "Meeting notes and deal updates", marks: ["yes", "yes", "yes", "no", "part"] },
  { label: "Outreach you approve", marks: ["yes", "part", "yes", "no", "part"] },
  { label: "Support inbox and AI answers", marks: ["yes", "no", "no", "yes", "part"] },
  { label: "Health, churn and renewal", marks: ["yes", "no", "no", "part", "part"] },
  { label: "One record from signal to renewal", marks: ["yes", "no", "no", "no", "no"] },
];

function MarkCell({ m, ours }: { m: Mark; ours: boolean }) {
  if (m === "yes")
    return (
      <span
        className={cn(
          "inline-flex h-7 w-7 items-center justify-center rounded-lg",
          ours ? "bg-brand-strong text-surface" : "bg-brand-tint text-brand-deep",
        )}
      >
        <Icon name="check" size={16} />
        <span className="sr-only">Yes</span>
      </span>
    );
  if (m === "part")
    return <span className="text-[13px] text-ink-soft">Partly</span>;
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center text-ink-faint">
      <Icon name="minus" size={16} />
      <span className="sr-only">No</span>
    </span>
  );
}

export function Compare() {
  return (
    <section className="pb-3 lg:pb-6">
      <div className="px-3 lg:px-6">
      <div className="rounded-stage-sm bg-brand-tint py-16 lg:rounded-stage lg:py-24">
      <div className="shell">
        <SectionHead
          title="Most tools stop at the close. We keep going."
          sub="CRMs never see support. Support tools never see the deal. Big suites own both, in separate products. Maeosan was built as one flow from day one."
        />

        {/* The scroll box, not each row, watches for the table coming into view.
            Rows are wider than a phone (they scroll sideways), and phone browsers
            don't reliably report table rows as visible, so rows follow this box. */}
        <motion.div
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-mock border border-rule bg-surface"
        >
          <table className="w-full min-w-[620px] text-left lg:min-w-[760px]">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 w-[150px] bg-surface px-4 py-5 text-[13px] font-medium text-ink-soft shadow-[1px_0_0_theme(colors.rule)] sm:px-6 lg:static lg:w-[34%] lg:shadow-none">
                  What it covers
                </th>
                {COLS.map((c, i) => (
                  <th
                    key={c}
                    className={cn(
                      "px-3 py-5 text-center text-[14px] font-medium",
                      i === 0 ? "bg-brand-tint text-brand-deep" : "text-ink-soft",
                    )}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r, ri) => (
                <motion.tr
                  key={r.label}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    shown: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: EASE, delay: ri * 0.05 },
                    },
                  }}
                  className="border-t border-rule"
                >
                  <td className="sticky left-0 z-10 bg-surface px-4 py-4 text-[14px] leading-[1.35] text-ink shadow-[1px_0_0_theme(colors.rule)] sm:px-6 sm:text-[15px] lg:static lg:shadow-none">
                    {r.label}
                  </td>
                  {r.marks.map((m, i) => (
                    <td
                      key={i}
                      className={cn("px-3 py-4 text-center", i === 0 && "bg-brand-tint/60")}
                    >
                      <MarkCell m={m} ours={i === 0} />
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
      </div>
      </div>
    </section>
  );
}
