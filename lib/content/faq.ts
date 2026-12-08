/**
 * Questions and answers shown on the site. The FAQ sections render them, and
 * the same text goes into the FAQPage structured data and llms.txt, so what
 * search engines and AI assistants read is exactly what visitors read.
 */

export type QA = { q: string; a: string };

export const HOME_FAQ: QA[] = [
  {
    q: "What is Maeosan?",
    a: "A customer memory company. Maeosan keeps one living story for every customer and runs marketing, selling, support and renewal from it, so nobody has to start over.",
  },
  {
    q: "Does my team have to type anything in?",
    a: "No. Connect email, calendar, calls and chat, and Maeosan builds the history of every person and company by itself.",
  },
  {
    q: "Will AI email my customers on its own?",
    a: "Never without you. AI writes the drafts and follow-ups, and a person approves each one before it is sent.",
  },
  {
    q: "What happens when the AI can't answer a ticket?",
    a: "Urgent or complex issues go straight to a person, with the full history and a suggested fix already in front of them.",
  },
  {
    q: "Is it only for sales teams?",
    a: "No. It is one flow for marketing, sales, support and customer success, all working from the same story.",
  },
  {
    q: "When can we start?",
    a: "Maeosan is in private beta. Join the waitlist and we will reach out with early access.",
  },
];

export const PRICING_FAQ: QA[] = [
  { q: "Why are there no prices yet?", a: "We are setting them with our first customers, so they fit how teams actually buy. You will see them before you pay anything." },
  { q: "When will we see prices?", a: "Before the beta ends, and always before you pay anything. People on the waitlist see them first." },
  { q: "Do you charge per seat?", a: "Plans are being shaped with early customers. Seat-by-seat pricing that splits teams apart is exactly what we want to avoid." },
  { q: "Can we move between plans?", a: "Yes. Your history stays in one place whichever plan you are on." },
];
