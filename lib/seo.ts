import type { Metadata } from "next";
import { SITE, SAME_AS, abs } from "./site";
import type { QA } from "./content/faq";

/**
 * Metadata for one page: title, description, its canonical address, and the
 * link preview for social apps and chat apps. Next replaces a parent's
 * openGraph and twitter blocks wholesale, so every page sets its own.
 */
export function pageMeta({
  title,
  description,
  path,
}: {
  /** Omit on the homepage to use the full brand title. */
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const full = title ? `${title} — ${SITE.name}` : SITE.title;
  // The card drawn by app/opengraph-image.tsx; named here because a page
  // that sets its own openGraph block would otherwise lose it.
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: SITE.title };
  return {
    title: title ?? { absolute: SITE.title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: SITE.name,
      locale: SITE.locale,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: SITE.xHandle,
      creator: SITE.xHandle,
      title: full,
      description,
      images: [image],
    },
  };
}

/* ---------------------------------------------------- structured data */

type Json = Record<string, unknown>;

const ORG_ID = abs("/#organization");
const SITE_ID = abs("/#website");

/** The company: what Google's knowledge panel and AI assistants key on. */
export function organizationLd(): Json {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    alternateName: [...SITE.alternateNames],
    url: abs("/"),
    logo: {
      "@type": "ImageObject",
      url: abs(SITE.logo),
      width: 256,
      height: 256,
    },
    image: abs(SITE.logo),
    description: SITE.summary,
    slogan: SITE.tagline,
    email: SITE.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: SITE.email,
      availableLanguage: ["English"],
    },
    sameAs: SAME_AS,
    memberOf: SITE.programs.map((p) => ({ "@type": "Organization", name: p.name, url: p.url })),
  };
}

export function websiteLd(): Json {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    name: SITE.name,
    alternateName: [...SITE.alternateNames],
    url: abs("/"),
    description: SITE.description,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/** The product itself, so "what is Maeosan" has a typed answer. */
export function softwareLd(): Json {
  return {
    "@type": "SoftwareApplication",
    "@id": abs("/#software"),
    name: SITE.name,
    alternateName: "Maeosan AI",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Customer relationship management",
    operatingSystem: "Web",
    url: abs("/"),
    description: SITE.description,
    featureList: [
      "Customer history built automatically from email, calendar, calls and chat",
      "AI-drafted follow-ups that a person approves before sending",
      "Meeting recording, summaries and decisions",
      "Deal manager that updates itself",
      "Prospect search and email campaigns",
      "Support inbox where AI answers simple tickets and hands complex ones to people",
      "Customer health and renewal signals",
    ],
    publisher: { "@id": ORG_ID },
  };
}

export function webPageLd({ path, name, description }: { path: string; name: string; description: string }): Json {
  return {
    "@type": "WebPage",
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

export function faqLd(items: QA[], path: string): Json {
  return {
    "@type": "FAQPage",
    "@id": `${abs(path)}#faq`,
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

/** Wraps nodes in one @graph so they can point at each other by @id. */
export function graph(...nodes: Json[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
