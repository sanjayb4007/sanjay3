import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Search engines and AI answer engines are welcome everywhere except the API:
 * being read by them is how "Maeosan" shows up in Google, Bing, ChatGPT,
 * Claude, Perplexity and Gemini answers.
 *
 * SEO-tool scrapers add load and copy the site for competitors without
 * sending anyone here, so they are asked to stay out. robots.txt is only a
 * request; the middleware turns away attack tools that ignore it.
 */
const SEARCH_AND_ANSWER_BOTS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "Applebot-Extended",
  "Yandex",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Amazonbot",
  "meta-externalagent",
  "cohere-ai",
];

const SCRAPERS = [
  "AhrefsBot",
  "SemrushBot",
  "MJ12bot",
  "DotBot",
  "BLEXBot",
  "PetalBot",
  "DataForSeoBot",
  "SeznamBot",
  "Bytespider",
  "serpstatbot",
  "MegaIndex",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: SEARCH_AND_ANSWER_BOTS, allow: "/", disallow: "/api/" },
      { userAgent: SCRAPERS, disallow: "/" },
      { userAgent: "*", allow: "/", disallow: "/api/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
