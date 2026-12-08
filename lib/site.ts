/**
 * Who Maeosan is, in one place. The page metadata, sitemap, robots rules,
 * structured data, llms.txt and the footer all read from here, so the name,
 * address and profiles search engines and AI assistants see never disagree.
 */

const RAW_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://maeosan.com";

export const SITE = {
  name: "Maeosan",
  legalName: "Maeosan Pvt Ltd",
  /** Other names people search for. They all point at this one company. */
  alternateNames: ["Maeosan AI", "Maeosan CRM", "Maeosan Pvt Ltd", "maeosan.com"],
  url: RAW_URL.replace(/\/+$/, ""),
  email: "support@maeosan.com",
  tagline: "Give your company a memory",
  title: "Maeosan — Give your company a memory",
  /** One sentence that answers "what is Maeosan?" on its own. */
  summary:
    "Maeosan is an AI customer platform that keeps one living history for every customer and runs marketing, sales, support and renewals from it.",
  description:
    "Maeosan turns every email, call, meeting and ticket into one living story for each customer, then runs sales, outreach and support from it. Nobody starts over.",
  keywords: [
    "Maeosan",
    "Maeosan AI",
    "AI CRM",
    "customer memory",
    "customer history",
    "sales automation",
    "AI sales assistant",
    "customer support AI",
    "meeting notes AI",
    "revenue platform",
    "customer success software",
  ],
  logo: "/logo.png",
  locale: "en_US",
  social: {
    x: "https://x.com/maeosan",
    linkedin: "https://www.linkedin.com/company/maeosansi",
    instagram: "https://www.instagram.com/maeosansi",
    youtube: "https://www.youtube.com/@maeosan",
  },
  xHandle: "@maeosan",
  programs: [
    { name: "NVIDIA Inception Program", url: "https://www.nvidia.com/en-us/startups/" },
    { name: "AWS Startups", url: "https://aws.amazon.com/startups/" },
  ],
} as const;

export const SAME_AS = Object.values(SITE.social);

/** An absolute URL on this site, for structured data and feeds. */
export function abs(path = "/") {
  return `${SITE.url}${path === "/" ? "" : path}`;
}
