import { JoinLink } from "@/components/ui/JoinLink";


/**
 * The thin bar above the navbar. White on brand-deep is 5.89:1, so the whole
 * line clears AA rather than relying on the text being large.
 *
 * It scrolls away with the page: only the navbar under it is sticky, which
 * keeps the sticky header one row tall on a phone.
 */
export function AnnouncementBar() {
  return (
    <JoinLink
      className="group block bg-brand-deep text-surface transition-colors duration-200 ease-brand hover:bg-brand-strong"
    >
      <p className="shell flex min-h-[40px] flex-wrap items-center justify-center gap-x-2 gap-y-0.5 py-2 text-center text-[13.5px] leading-snug">
        <span>Maeosan is in private beta.</span>
        <span className="inline-flex items-center gap-1 font-medium">
          Join the waitlist
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="transition-transform duration-200 ease-brand group-hover:translate-x-0.5"
          >
            <path
              d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </p>
    </JoinLink>
  );
}
