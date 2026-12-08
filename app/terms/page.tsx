import type { Metadata } from "next";
import { pageMeta, graph, webPageLd, breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { StagePanel } from "@/components/frame/StagePanel";

const DESCRIPTION =
  "The terms that cover this website and the Maeosan private beta waitlist.";

export const metadata: Metadata = pageMeta({ title: "Terms", description: DESCRIPTION, path: "/terms" });

/** Scaffold. The full text lands in a later step. */
export default function Page() {
  return (
    <main id="main">
      <JsonLd
        data={graph(
          webPageLd({ path: "/terms", name: "Terms — Maeosan", description: DESCRIPTION }),
          breadcrumbLd([{ name: "Terms", path: "/terms" }]),
        )}
      />
      <StagePanel as="h1" tone="neutral" eyebrow="Legal" title="Terms" sub="The terms that cover this site and the private beta waitlist.">
        <div className="mt-10 max-w-copy">
          <p className="t-body text-ink-soft">This site describes a product in private beta. Nothing on it is a contract or an offer, and the features shown may change before general release. Joining the waitlist places you under no obligation and guarantees no particular start date.</p>
        </div>
      </StagePanel>
    </main>
  );
}
