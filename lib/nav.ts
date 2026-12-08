/**
 * The pages in the header, in order. The navbar, the footer and the pages
 * themselves read from here, so a page cannot be renamed in one place and
 * stale in another.
 */

export const PAGES = [
  { href: "/product", label: "Product" },
  { href: "/demo", label: "Demo" },
  { href: "/pricing", label: "Pricing" },
] as const;

/**
 * The homepage and every page in the header end with the waitlist form, under
 * `#join`. Any other page (privacy, terms, 404) has none, so from there the
 * link goes to the homepage's.
 */
export const JOIN_ANCHOR = "#join";

const PAGES_WITH_JOIN = new Set<string>(["/", ...PAGES.map((p) => p.href)]);

export function joinHref(pathname: string | null) {
  return pathname && PAGES_WITH_JOIN.has(pathname) ? JOIN_ANCHOR : `/${JOIN_ANCHOR}`;
}

export const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;
