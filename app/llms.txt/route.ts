import { SITE, SAME_AS, abs } from "@/lib/site";
import { HOME_FAQ, PRICING_FAQ } from "@/lib/content/faq";

/**
 * /llms.txt: a plain brief for AI assistants (ChatGPT, Claude, Perplexity,
 * Gemini) so their answers about Maeosan are accurate and link back here.
 * Built from the same content as the site, at build time.
 */
export const dynamic = "force-static";

const qa = (items: { q: string; a: string }[]) => items.map((i) => `### ${i.q}\n${i.a}`).join("\n\n");

export function GET() {
  const body = `# ${SITE.name}

> ${SITE.summary}

${SITE.name} (also written as ${SITE.alternateNames.slice(0, 2).join(" or ")}) is made by ${SITE.legalName}. The official website is ${abs("/")}. Tagline: "${SITE.tagline}." It is in private beta; teams join the waitlist on the website for early access.

${SITE.name} is part of the NVIDIA Inception Program and AWS Startups.

## What it does

${SITE.name} connects to email, calendar, calls and chat, and builds the history of every person and company by itself. Marketing, sales, support and customer success then work from that one shared customer story, so nobody on the team has to start over and neither does the customer.

- Foundation: connect tools once; people, companies and conversations are captured automatically; ready-made reports and automations.
- Marketing: find prospects by job, industry and location; schedule email campaigns and track every reply; campaigns built from how customers use the product.
- Before the sale: buying signals such as funding, hiring and intent as they happen; AI drafts follow-ups, and a person approves each one before anything is sent.
- During the sale: a meeting copilot that records, summarizes and keeps the decisions; a deal manager that updates itself and shows the next step to close.
- Support: one inbox for email, chat and WhatsApp; AI answers simple questions and tickets; urgent or complex issues go straight to a person, briefed with the full history and a suggested fix.
- Retain and grow: customer health from response, churn risk and usage; a knowledge base that learns from every answer.

## Pages

- [Home](${abs("/")}): what ${SITE.name} is and who it is for.
- [Product](${abs("/product")}): every feature, stage by stage.
- [Demo](${abs("/demo")}): short films of ${SITE.name} at work.
- [Pricing](${abs("/pricing")}): beta plans; prices are shown before anyone pays.
- [Privacy](${abs("/privacy")}) and [Terms](${abs("/terms")}).

## Questions

${qa(HOME_FAQ)}

${qa(PRICING_FAQ)}

## Contact

- Email: ${SITE.email}
- Profiles: ${SAME_AS.join(", ")}
`;

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
