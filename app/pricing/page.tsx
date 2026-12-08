import type { Metadata } from "next";
import { pageMeta, graph, webPageLd, breadcrumbLd, faqLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PRICING_FAQ } from "@/lib/content/faq";
import { PageHero } from "@/components/pages/PageHero";
import { PlanCards, PlanMatrix, PricingQuestions } from "@/components/pages/PricingPlans";
import { ScrollRoom } from "@/components/landing/ScrollRoom";
import { FinalCTA } from "@/components/landing/FinalCTA";

const DESCRIPTION =
  "Maeosan plans during the private beta: prices are being set with our first customers and shown to you before you pay anything.";

export const metadata: Metadata = pageMeta({ title: "Pricing", description: DESCRIPTION, path: "/pricing" });

export default function Page() {
  return (
    <main id="main">
      <JsonLd
        data={graph(
          webPageLd({ path: "/pricing", name: "Pricing — Maeosan", description: DESCRIPTION }),
          breadcrumbLd([{ name: "Pricing", path: "/pricing" }]),
          faqLd(PRICING_FAQ, "/pricing"),
        )}
      />
      <PageHero
        theme="paper"
        layout="stacked"
        title={
          <>
            Simple plans. <span className="hero-accent">Beta prices.</span>
          </>
        }
        sub="We are setting prices with our first customers. Join the waitlist and you will see them before you pay anything."
        secondary={{ href: "/product", label: "See every feature" }}
      >
        <PlanCards />
      </PageHero>
      <ScrollRoom>
        <PlanMatrix />
      </ScrollRoom>
      <ScrollRoom>
        <PricingQuestions />
      </ScrollRoom>
      <FinalCTA />
    </main>
  );
}
