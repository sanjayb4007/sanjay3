"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Wordmark } from "@/components/ui/Wordmark";
import { LinkButton } from "@/components/ui/Button";
import { JOIN_ANCHOR, PAGES, joinHref } from "@/lib/nav";
import { EASE } from "@/lib/motion";
import { onJoinClick, scrollToJoin } from "@/lib/join";
import { cn } from "@/lib/cn";

/**
 * One row of page links; the current page is marked. On a phone the links
 * fold into a sheet.
 */
/** The menu's exit animation (0.25s) plus a frame. */
const SHEET_CLOSE_MS = 300;

export function Navbar() {
  const [sheet, setSheet] = useState(false);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const join = joinHref(pathname);

  // Land on the waitlist form. The open menu is part of the sticky header and
  // pushes the page down, so close it first and scroll once it has gone.
  const goJoin = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!sheet) return onJoinClick(e);
    e.preventDefault();
    setSheet(false);
    window.setTimeout(() => {
      if (!scrollToJoin()) window.location.assign(`/${JOIN_ANCHOR}`);
    }, SHEET_CLOSE_MS);
  };

  // A navigation always closes the sheet.
  useEffect(() => setSheet(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheet(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // The sheet covers the page, so the page behind it must not scroll.
  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheet]);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={cn(
          "border-b bg-surface transition-colors duration-200 ease-brand",
          scrolled || sheet ? "border-rule" : "border-transparent",
        )}
      >
        <nav className="shell flex h-[64px] items-center gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]" aria-label="Main">
          <Link href="/" className="flex items-center justify-self-start rounded-md text-[24px] leading-none min-[360px]:text-[27px] lg:text-[30px]" aria-label="Maeosan, home">
            <Wordmark />
          </Link>

          <ul className="hidden items-center gap-1 justify-self-center lg:flex">
            {PAGES.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  aria-current={pathname === s.href ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-[44px] items-center rounded-lg px-4 text-[15px] font-medium transition-colors duration-200 ease-brand",
                    pathname === s.href
                      ? "bg-brand-tint text-brand-deep"
                      : "text-ink-soft hover:bg-brand-tint hover:text-brand-deep",
                  )}
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-2 justify-self-end">
            <LinkButton href={join} onClick={goJoin} size="sm" className="hidden sm:inline-flex">
              Join the waitlist
            </LinkButton>
            <LinkButton href={join} onClick={goJoin} size="sm" className="sm:hidden">
              Join
            </LinkButton>
            <button
              type="button"
              aria-expanded={sheet}
              aria-controls="nav-sheet"
              aria-label={sheet ? "Close menu" : "Open menu"}
              onClick={() => setSheet((v) => !v)}
              className="-mr-1 flex h-11 w-11 items-center justify-center rounded-lg text-ink lg:hidden"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                {sheet ? (
                  <path d="M5 5l12 12M17 5 5 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                ) : (
                  <path d="M3 7h16M3 15h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {sheet ? (
          <motion.div
            id="nav-sheet"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="max-h-[calc(100dvh-64px)] overflow-y-auto border-b border-rule bg-surface lg:hidden"
          >
            <ul className="shell py-3">
              {PAGES.map((s) => (
                <li key={s.href} className="border-b border-rule last:border-b-0">
                  <Link
                    href={s.href}
                    onClick={() => setSheet(false)}
                    aria-current={pathname === s.href ? "page" : undefined}
                    className={cn("block py-4 text-center text-[18px] font-medium", pathname === s.href ? "text-brand-deep" : "text-ink")}
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
