import { Hero } from "@/components/landing/Hero";
import { ConnectStrip } from "@/components/landing/ConnectStrip";
import { Problem } from "@/components/landing/Problem";
import { Statement } from "@/components/landing/Statement";
import { FlowPinned } from "@/components/landing/FlowPinned";
import { LeadsWorkspace } from "@/components/landing/LeadsWorkspace";
import { SupportDesk } from "@/components/landing/SupportDesk";
import { ReplaceStack } from "@/components/landing/ReplaceStack";
import { Roles } from "@/components/landing/Roles";
import { Compare } from "@/components/landing/Compare";
import { Faq } from "@/components/landing/Faq";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { ScrollRoom } from "@/components/landing/ScrollRoom";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqLd, graph, softwareLd, webPageLd } from "@/lib/seo";
import { HOME_FAQ } from "@/lib/content/faq";
import { SITE } from "@/lib/site";

/**
 * The overview, in the order a buyer asks: what is it, what is wrong today,
 * what is the answer, how does it work, what does it replace, is it for me,
 * how is it different, how do I get in. Each header page goes deeper.
 *
 * Navy sets the rhythm: the hero, the Statement, ReplaceStack and the
 * footer. Between them, rooms alternate flat white and light blue.
 *
 * Statement, Flow and ReplaceStack are never wrapped in ScrollRoom: they run
 * their own scroll motion or a sticky column, which a scaled ancestor breaks.
 */
export default function Home() {
  return (
    <main id="main">
      <JsonLd
        data={graph(
          webPageLd({ path: "/", name: SITE.title, description: SITE.description }),
          softwareLd(),
          faqLd(HOME_FAQ, "/"),
        )}
      />
      <Hero />
      <ScrollRoom>
        <ConnectStrip />
      </ScrollRoom>
      <ScrollRoom>
        <Problem />
      </ScrollRoom>
      <Statement />
      <FlowPinned />
      <ScrollRoom>
        <LeadsWorkspace />
      </ScrollRoom>
      <ScrollRoom>
        <SupportDesk />
      </ScrollRoom>
      <ReplaceStack />
      <ScrollRoom>
        <Roles />
      </ScrollRoom>
      <ScrollRoom>
        <Compare />
      </ScrollRoom>
      <ScrollRoom>
        <Faq />
      </ScrollRoom>
      <FinalCTA />
    </main>
  );
}
