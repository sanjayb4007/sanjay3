import type { Metadata } from "next";
import { pageMeta, graph, webPageLd, breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { ProductMap, Trust } from "@/components/pages/product/ProductPage";
import { FeatureScenes } from "@/components/pages/product/FeatureScenes";
import { ScrollRoom } from "@/components/landing/ScrollRoom";
import { FinalCTA } from "@/components/landing/FinalCTA";

const DESCRIPTION =
  "Everything Maeosan does, from finding prospects to renewals: connected tools, auto-built history, meetings, deals, campaigns, support and customer health.";

export const metadata: Metadata = pageMeta({ title: "Product", description: DESCRIPTION, path: "/product" });

export default function Page() {
  return (
    <main id="main">
      <JsonLd
        data={graph(
          webPageLd({ path: "/product", name: "Product — Maeosan", description: DESCRIPTION }),
          breadcrumbLd([{ name: "Product", path: "/product" }]),
        )}
      />
      <PageHero
        theme="sky"
        title={
          <>
            Everything you need, <span className="hero-accent">in one flow.</span>
          </>
        }
        sub="Find people, win deals, stay in touch, answer customers and grow accounts. Every feature works from the same customer story."
        secondary={{ href: "/demo", label: "Watch the demo" }}
      >
        <ProductMap />
      </PageHero>
      <FeatureScenes />
      <ScrollRoom>
        <Trust />
      </ScrollRoom>
      <FinalCTA />
    </main>
  );
}
