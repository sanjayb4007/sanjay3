import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { Outfit } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { AnnouncementBar } from "@/components/frame/AnnouncementBar";
import { Navbar } from "@/components/frame/Navbar";
import { Footer } from "@/components/frame/Footer";
import { CORE_TOKENS } from "@/lib/tokens";
import { SITE } from "@/lib/site";
import { graph, organizationLd, pageMeta, websiteLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-outfit",
  adjustFontFallback: true,
});

const verification: Metadata["verification"] = {
  // Set these in the host's env settings once Search Console / Bing
  // Webmaster Tools give you a code; nothing is printed while they are empty.
  google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  other: process.env.BING_SITE_VERIFICATION
    ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
    : undefined,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  ...pageMeta({ description: SITE.description, path: "/" }),
  title: {
    default: SITE.title,
    template: `%s — ${SITE.name}`,
  },
  applicationName: SITE.name,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  category: "Business software",
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification,
};

export const viewport: Viewport = {
  themeColor: CORE_TOKENS.canvas,
  colorScheme: "light",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Render per request: middleware.ts gives every page a fresh script nonce,
  // and a page built ahead of time could not carry it.
  await connection();

  return (
    <html lang="en" className={outfit.variable}>
      <body className="font-sans">
        <JsonLd data={graph(organizationLd(), websiteLd())} />
        {/* The navbar is a dozen links deep; keyboard users get a way past it. */}
        <a
          href="#main"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[60] focus-visible:inline-flex focus-visible:h-11 focus-visible:items-center focus-visible:rounded-xl focus-visible:bg-surface focus-visible:px-4 focus-visible:text-[15px] focus-visible:font-medium focus-visible:text-brand-deep focus-visible:shadow-nav"
        >
          Skip to content
        </a>


        <MotionProvider>
          <AnnouncementBar />
          <Navbar />
          {/* The top half of the gutter every room sits in. */}
          <div className="pt-2 lg:pt-3">{children}</div>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
