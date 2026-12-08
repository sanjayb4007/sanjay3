/**
 * Fixed-window limiter held in module memory. Enough for a single-instance
 * waitlist; move it to a shared store if the app ever runs on more than one
 * instance.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const MAX_KEYS = 10_000;

const hits = new Map<string, { count: number; resetAt: number }>();

export function allow(key: string, now = Date.now()): boolean {
  const entry = hits.get(key);
  if (!entry || now > entry.resetAt) {
    if (hits.size > MAX_KEYS) hits.clear();
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_PER_WINDOW) return false;
  entry.count += 1;
  return true;
}
