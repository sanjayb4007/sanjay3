"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "./Button";
import { EASE } from "@/lib/motion";
import { ROLE_OPTIONS } from "@/lib/waitlist/schema";
import { WEB3FORMS_KEY, sendToWeb3Forms } from "@/lib/waitlist/web3forms";
import { cn } from "@/lib/cn";

type Status = "idle" | "loading" | "done" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** A person cannot read the form, type an address and press join this fast. */
const MIN_FILL_MS = 1500;
/** Sends allowed from one browser per hour, so one visitor cannot flood the inbox. */
const MAX_SENDS_PER_HOUR = 5;
const SENDS_KEY = "maeosan-waitlist-sends";

function recentSends(): number[] {
  try {
    const raw = JSON.parse(localStorage.getItem(SENDS_KEY) ?? "[]");
    const hourAgo = Date.now() - 60 * 60 * 1000;
    return Array.isArray(raw) ? raw.filter((t): t is number => typeof t === "number" && t > hourAgo) : [];
  } catch {
    return [];
  }
}

function noteSend() {
  try {
    localStorage.setItem(SENDS_KEY, JSON.stringify([...recentSends(), Date.now()]));
  } catch {
    // Private mode or storage full: the cap simply does not apply.
  }
}

const FIELD =
  "h-[54px] w-full rounded-xl border border-rule bg-surface px-4 text-[16px] text-ink placeholder:text-ink-soft focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-0 transition-colors duration-200 ease-brand";

export function WaitlistForm({
  source,
  withRole = false,
  microcopy,
  className,
  onDark = false,
}: {
  /** Lightens the note under the field for a navy or blue room. */
  onDark?: boolean;
  source: "hero" | "footer";
  withRole?: boolean;
  microcopy: string;
  className?: string;
}) {
  const uid = useId();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const shownAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (value.length > 254 || !EMAIL_RE.test(value)) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }
    // Bots fill the hidden field, or submit faster than anyone can type.
    // Look done, send nothing, give them nothing to learn from.
    if (honey || Date.now() - shownAt.current < MIN_FILL_MS) {
      setStatus("done");
      return;
    }
    if (recentSends().length >= MAX_SENDS_PER_HOUR) {
      setStatus("error");
      setMessage("Too many attempts. Try again in an hour.");
      return;
    }
    const safeRole = withRole && (ROLE_OPTIONS as readonly string[]).includes(role) ? role : undefined;
    setStatus("loading");
    setMessage("");
    try {
      if (WEB3FORMS_KEY) {
        const sent = await sendToWeb3Forms({ email: value, role: safeRole, source });
        if (!sent.ok) {
          setStatus("error");
          setMessage(sent.error);
          return;
        }
        noteSend();
        setStatus("done");
        return;
      }
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email: value,
          source,
          ...(safeRole ? { role: safeRole } : {}),
          company_website: honey,
        }),
      });
      const data: { error?: string } = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Try again.");
        return;
      }
      setStatus("done");
    } catch {
      setStatus("error");
      setMessage("Network error. Try again.");
    }
  }

  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <motion.p
            key="done"
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center rounded-tag bg-stage-care-tint px-4 py-3.5 text-[16px] font-medium text-stage-care-text"
          >
            You&rsquo;re on the list. We&rsquo;ll be in touch.
          </motion.p>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={false}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.35, ease: EASE } }}
          >
            <div
              className={cn(
                "flex flex-col gap-2.5",
                withRole ? "sm:flex-row sm:items-center" : "sm:flex-row"
              )}
            >
              <div className={cn("flex-1", withRole && "sm:min-w-[240px]")}>
                <label htmlFor={`${uid}-email`} className="sr-only">
                  Work email
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Work email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  aria-invalid={status === "error" || undefined}
                  aria-describedby={`${uid}-note`}
                  className={cn(FIELD, status === "error" && "border-stage-reach-solid")}
                />
              </div>

              {withRole ? (
                <div className="sm:w-[180px]">
                  <label htmlFor={`${uid}-role`} className="sr-only">
                    Your role
                  </label>
                  <select
                    id={`${uid}-role`}
                    name="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className={cn(FIELD, "cursor-pointer appearance-none bg-no-repeat pr-10")}
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' fill='none' stroke='%235B6B78' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                      backgroundPosition: "right 16px center",
                    }}
                  >
                    <option value="">Role</option>
                    {ROLE_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}

              {/* Honeypot: off-screen, not announced, never focusable. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor={`${uid}-company-website`}>Company website</label>
                <input
                  id={`${uid}-company-website`}
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                />
              </div>

              <Button type="submit" size="lg" disabled={status === "loading"} className="shrink-0">
                {status === "loading" ? "Joining…" : "Join the waitlist"}
              </Button>
            </div>

            <p
              id={`${uid}-note`}
              className={cn(
                "mt-3 text-[14px]",
                status === "error"
                  ? cn("font-medium", onDark ? "text-stage-reach-tint" : "text-stage-reach-text")
                  : onDark
                    ? "text-brand-tint"
                    : "text-ink-soft"
              )}
              role={status === "error" ? "alert" : undefined}
            >
              {status === "error" ? message : microcopy}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
