import type { Metadata } from "next";
import { pageMeta, graph, webPageLd, breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { FilmLibrary, OVERVIEW, Player } from "@/components/pages/demo/Films";
import { ScrollRoom } from "@/components/landing/ScrollRoom";
import { FinalCTA } from "@/components/landing/FinalCTA";

const DESCRIPTION =
  "Watch Maeosan work: one customer's whole year in 36 seconds, then short films of a sales call, a support fix, a renewal and a new lead.";

export const metadata: Metadata = pageMeta({ title: "Demo", description: DESCRIPTION, path: "/demo" });

export default function Page() {
  return (
    <main id="main">
      <JsonLd
        data={graph(
          webPageLd({ path: "/demo", name: "Demo — Maeosan", description: DESCRIPTION }),
          breadcrumbLd([{ name: "Demo", path: "/demo" }]),
        )}
      />
      <PageHero
        theme="lilac"
        layout="center"
        title={
          <>
            Watch Maeosan <span className="hero-accent">at work.</span>
          </>
        }
        sub="One customer, one whole year, told in 36 seconds. Then pick a short film for the job you do."
        secondary={{ href: "/product", label: "See every feature" }}
      >
        <Player film={OVERVIEW} loop />
      </PageHero>
      <ScrollRoom>
        <FilmLibrary />
      </ScrollRoom>
      <FinalCTA />
    </main>
  );
}
