import Link from "next/link";
import { JoinLink } from "@/components/ui/JoinLink";
import { Wordmark } from "@/components/ui/Wordmark";
import { LEGAL_LINKS, PAGES } from "@/lib/nav";
import { SITE } from "@/lib/site";

const EMAIL = SITE.email;

const SOCIAL = [
  {
    href: SITE.social.x,
    name: "X",
    icon: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    ),
  },
  {
    href: SITE.social.linkedin,
    name: "LinkedIn",
    icon: (
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.71h.05A4.17 4.17 0 0 1 16.6 8.7c3.6 0 4.4 2.3 4.4 5.3V21h-4v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9z" />
    ),
  },
  {
    href: SITE.social.instagram,
    name: "Instagram",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.4" cy="6.6" r="1.3" />
      </>
    ),
  },
  {
    href: SITE.social.youtube,
    name: "YouTube",
    icon: (
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    ),
  },
];

const linkClass = "link-mark text-[14.5px] text-surface/85";

export function Footer() {
  return (
    <footer className="px-3 pb-3 lg:px-6 lg:pb-6">
      <div className="rounded-stage-sm bg-navy pb-10 pt-16 lg:rounded-stage lg:pt-20">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="max-w-[34ch]">
              <Link href="/" className="inline-flex items-center rounded-md text-[32px] leading-none" aria-label="Maeosan, home">
                <Wordmark className="!text-surface" />
              </Link>
              <p className="t-body mt-4 text-brand-tint">A customer memory company. Nobody has to start over.</p>

              {/* Support, written out in full so it can be copied as well as clicked. */}
              <a
                href={`mailto:${EMAIL}`}
                className="mt-6 inline-flex h-12 items-center gap-3 rounded-xl px-4 text-[15px] font-medium text-surface ring-1 ring-inset ring-surface/20 transition-colors duration-200 ease-brand hover:bg-brand-tint hover:text-brand-deep hover:ring-brand-tint"
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 5h14v10H3V5Zm0 .5 7 5.5 7-5.5" />
                </svg>
                {EMAIL}
              </a>
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-10 sm:grid-cols-3">
              <div>
                <h2 className="text-[14px] font-medium text-brand-tint">Explore</h2>
                <ul className="mt-4 flex flex-col">
                  {PAGES.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className={linkClass}>
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-[14px] font-medium text-brand-tint">Maeosan</h2>
                <ul className="mt-4 flex flex-col">
                  <li>
                    <JoinLink className={linkClass}>Join the waitlist</JoinLink>
                  </li>
                  {LEGAL_LINKS.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={linkClass}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h2 className="text-[14px] font-medium text-brand-tint">Follow</h2>
                {/* Logos only: each brand's mark already says which it is. */}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {SOCIAL.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Maeosan on ${s.name}`}
                        title={s.name}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-surface ring-1 ring-inset ring-surface/20 transition-colors duration-200 ease-brand hover:bg-brand-tint hover:text-brand-deep hover:ring-brand-tint"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          {s.icon}
                        </svg>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-surface/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13.5px] text-brand-tint">© 2026 Maeosan Pvt Ltd. All rights reserved.</p>
            {/* The people in the product examples are characters, not customers.
                Saying so once, plainly, is worth more than a disclaimer nobody reads. */}
            <p className="text-[12.5px] leading-relaxed text-brand-tint/80">
              Every person and company named on this site is fictional.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
