import type { Metadata } from "next";
import { pageMeta, graph, webPageLd, breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { StagePanel } from "@/components/frame/StagePanel";
import { PHOTO_CREDITS } from "@/lib/credits";

const DESCRIPTION =
  "How Maeosan handles the information you give us during the private beta.";

export const metadata: Metadata = pageMeta({ title: "Privacy", description: DESCRIPTION, path: "/privacy" });

/** Scaffold. The full text lands in a later step. */
export default function Page() {
  return (
    <main id="main">
      <JsonLd
        data={graph(
          webPageLd({ path: "/privacy", name: "Privacy — Maeosan", description: DESCRIPTION }),
          breadcrumbLd([{ name: "Privacy", path: "/privacy" }]),
        )}
      />
      <StagePanel
        as="h1"
        tone="neutral"
        eyebrow="Legal"
        title="Privacy"
        sub="What we collect while Maeosan is in private beta, and what we do with it."
      >
        <div className="mt-10 max-w-copy">
          <p className="t-body text-ink-soft">
            Right now the only thing we collect is what you type into the waitlist form: your
            email address, and your role if you choose to give it. We use it to tell you when a
            spot opens. We do not sell it, and we do not share it for anyone else&rsquo;s marketing.
          </p>
          <p className="t-body mt-4 text-ink-soft">
            The form reaches our inbox through Web3Forms, an email delivery service that passes
            it on to us. This site sets no cookies and runs no analytics or advertising trackers.
            Your browser keeps a count of form sends for one hour, on your device only, so the
            form cannot be used to flood our inbox.
          </p>
          <p className="t-body mt-4 text-ink-soft">
            To see, correct or delete what we hold about you, email{" "}
            <a
              href="mailto:support@maeosan.com"
              className="font-medium text-brand-deep underline decoration-rule decoration-2 underline-offset-2 transition-colors duration-200 ease-brand hover:decoration-brand"
            >
              support@maeosan.com
            </a>
            .
          </p>

          {/*
            Appears only once lib/credits.ts has entries. Neither Unsplash nor
            Pexels requires attribution, but naming the photographer is the
            right thing to do when their work is on the homepage.
          */}
          {PHOTO_CREDITS.length > 0 ? (
            <>
              <h2 className="t-h3 mt-14 text-ink">Photo credits</h2>
              <p className="t-body mt-4 text-ink-soft">
                The people shown in Maeosan&rsquo;s product examples are fictional characters.
                The photographs are licensed stock, and the photographers are:
              </p>
              <ul className="mt-5 space-y-2.5">
                {PHOTO_CREDITS.map((credit) => (
                  <li key={credit.id} className="text-[16px] leading-snug text-ink-soft">
                    <a
                      href={credit.url}
                      rel="noreferrer nofollow"
                      className="font-medium text-brand-deep underline decoration-rule decoration-2 underline-offset-2 transition-colors duration-200 ease-brand hover:decoration-brand"
                    >
                      {credit.photographer}
                    </a>{" "}
                    on {credit.source}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </StagePanel>
    </main>
  );
}
