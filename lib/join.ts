import { JOIN_ANCHOR } from "./nav";

const ID = JOIN_ANCHOR.slice(1);

let stopRunning: (() => void) | null = null;

/**
 * Scrolls to wherever `target()` says, easing out over `ms`. The target is
 * read again every frame, so anything that shifts the page on the way cannot
 * make it land short or long. Any wheel, touch or key from the visitor stops
 * it and leaves them where they are.
 */
function glideTo(target: () => number, ms: number) {
  stopRunning?.();
  const from = window.scrollY;
  const t0 = performance.now();
  let raf = 0;
  const stop = () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
    stopRunning = null;
  };
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / ms);
    const eased = 1 - Math.pow(1 - p, 3);
    window.scrollTo({ top: from + (target() - from) * eased, behavior: "instant" });
    if (p < 1) raf = requestAnimationFrame(step);
    else stop();
  };
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);
  stopRunning = stop;
  raf = requestAnimationFrame(step);
}

/**
 * Brings the page's waitlist section into view and puts the cursor in its
 * email field. Returns false when the page has no waitlist section.
 *
 * A plain `#join` link is not enough here: on the homepage it would
 * smooth-scroll some 13,000px through pinned sections, and it does nothing
 * when the mobile menu has locked the page. So the page jumps to just above
 * the form and only the last stretch is animated.
 */
export function scrollToJoin(): boolean {
  const el = document.getElementById(ID);
  if (!el) return false;

  // The mobile menu locks the page while open; it is closing now anyway.
  document.body.style.overflow = "";

  el.querySelector<HTMLInputElement>('input[type="email"]')?.focus({ preventScroll: true });
  if (window.location.hash !== JOIN_ANCHOR) {
    history.replaceState(history.state, "", JOIN_ANCHOR);
  }

  const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const target = () => el.getBoundingClientRect().top + window.scrollY - offset;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || document.hidden) {
    window.scrollTo({ top: target(), behavior: "instant" });
    return true;
  }

  const runway = window.innerHeight * 0.6;
  const gap = target() - window.scrollY;
  if (Math.abs(gap) > runway) {
    window.scrollTo({ top: target() - Math.sign(gap) * runway, behavior: "instant" });
  }
  glideTo(target, 450);
  return true;
}

/**
 * Click handler for every "Join the waitlist" link outside the forms: scroll
 * to this page's waitlist section, or go to the homepage's when this page has
 * none (privacy, terms, 404).
 */
export function onJoinClick(e: React.MouseEvent<HTMLAnchorElement>) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (!scrollToJoin()) window.location.assign(`/${JOIN_ANCHOR}`);
}
