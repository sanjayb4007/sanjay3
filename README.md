# Maeosan — waitlist site

Waitlist site for Maeosan, a customer-memory platform. Next.js
App Router, TypeScript, Tailwind, `motion`. Every illustration and product
mock is built in code — there are no images in the repository.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Layout

```
app/
  layout.tsx              Outfit via next/font, metadata, navbar and footer
  page.tsx                the homepage: section order
  product/                every feature, grouped, with a scroll-spy index
  demo/                   animated films in a video player
  pricing/                beta plans, plan-by-plan table, pricing questions
  privacy/, terms/        legal pages
  not-found.tsx           404, with a way back home
  globals.css             type scale, reduced-motion fallbacks
  icon.png, apple-icon.png  favicons, made from the logo
  opengraph-image.tsx     1200x630 OG card, built with next/og
  api/waitlist/route.ts   POST endpoint
components/
  landing/                one file per homepage section, plus kit.tsx
  pages/                  PageHero, PricingPlans, and one folder per page
  frame/                  navbar, footer, announcement bar, StagePanel
  ui/                     buttons, counters, the waitlist form
lib/
  nav.ts                  the header pages, legal links, join link
  tokens.ts               the palette; tailwind.config.ts imports it
  motion.ts               one easing curve, shared variants
  waitlist/               zod schema, storage adapters, rate limiter
```

## Design tokens

`lib/tokens.ts` is the single source of truth. `tailwind.config.ts` imports it,
and so does any component that has to pass a colour into SVG, so no component
carries a raw hex value.

Each of the five lifecycle stages owns one colour and keeps it everywhere it
appears — tags, highlights, avatar clothing, chart spans.

### Contrast

The raw stage colours do not reach WCAG AA as text, so each stage carries a
darkened `text` token used for all stage-coloured text. `solid` is reserved for
fills, bars and meters.

| Stage | `solid` as text | `text` token | on its tint |
|---|---|---|---|
| Listen | 3.41 ✗ | `#0063C1` | 5.31 ✓ |
| Win | 4.46 ✗ | `#5F51CA` | 5.26 ✓ |
| Reach | 2.83 ✗ | `#A8472B` | 5.25 ✓ |
| Care | 2.75 ✗ | `#0A7161` | 5.32 ✓ |
| Grow | 2.01 ✗ | `#875E0C` | 5.32 ✓ |

The `text` tokens aim at 5.2:1 rather than the 4.5:1 AA floor. The headroom
matters because elements fade in: a token sitting at 4.51 blends below AA while
its opacity is still climbing.

White on `brand` (#0081FB) is 3.80:1, so filled buttons use `brand.strong`
(#0073E0, 4.64:1) and darken to `brand.deep` on hover. `ink.dim` (3.60:1 on
canvas) is used only for inactive headings at 24px and above, where AA-large
applies; `ink.faint` is decorative only.

The `maeosan` wordmark stays at `brand` (#0081FB), which is 3.70:1 on the
canvas. WCAG 1.4.3 exempts text that is part of a logo or brand name, so this
is intentional; automated scanners still flag it, which is why the Lighthouse
accessibility score lands at 96 rather than 100.

## Motion

One easing curve (`[0.22, 1, 0.36, 1]`), durations 0.5–0.8s, stagger 60–90ms.
Scroll reveals use `whileInView` with `once: true`, so nothing re-animates on a
second pass. The pinned flow and the page heroes are driven by `useScroll`.

`MotionProvider` wraps the app in `<MotionConfig reducedMotion="user">`. A CSS
media query alone is not enough, because Motion drives transforms from
JavaScript; the `MotionConfig` makes every motion component drop transforms and
keep opacity. Counters and the timed sequences additionally
check `useReducedMotion` and jump straight to their final state.

## Going live checklist

1. Put the project in a Git repository (GitHub) and import it into Vercel.
   `.env.local` is git-ignored, so the key never lands in the repository.
2. In Vercel > Settings > Environment Variables, add
   `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (and `NEXT_PUBLIC_SITE_URL` if the address
   is not https://maeosan.com). Redeploy after adding them.
3. Connect the domain `maeosan.com`, and set `www.maeosan.com` to redirect to it.
4. Turn on Vercel Firewall (Bot protection / Attack Challenge Mode) for floods.
5. Google Search Console: add the domain, put the code in
   `GOOGLE_SITE_VERIFICATION`, redeploy, verify, then submit
   `https://maeosan.com/sitemap.xml`. Do the same in Bing Webmaster Tools
   (`BING_SITE_VERIFICATION`); Bing also feeds ChatGPT search.
6. Send one test signup from the live site and confirm the email arrives.
7. Check that support@maeosan.com receives mail and that each social profile
   in `lib/site.ts` exists.

Known, accepted: `npm audit` reports postcss inside Next.js 15. It runs only
at build time on this project's own CSS, so it is not reachable from the live
site; it goes away with the Next.js 16 upgrade.

## Search, AI answers and security

**Search (SEO).** `lib/site.ts` holds the name, address, profiles and
descriptions; everything below reads from it.
- Every page has its own title, description, canonical link and link preview
  (`pageMeta` in `lib/seo.ts`).
- `/sitemap.xml` and `/robots.txt` are generated (`app/sitemap.ts`,
  `app/robots.ts`); `/manifest.webmanifest` for installs.
- Structured data (JSON-LD): Organization (with every alternate name and the
  social profiles as `sameAs`) and WebSite on every page; SoftwareApplication
  and FAQPage on the homepage; BreadcrumbList on the others; FAQPage on Pricing.
- Set `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` and submit
  `https://maeosan.com/sitemap.xml` in Google Search Console and Bing
  Webmaster Tools after the first deploy.

**AI answers (AEO / GEO).** `/llms.txt` is a plain brief of what Maeosan is,
built from the same content as the site. robots.txt welcomes the search and
AI answer crawlers (Google, Bing, ChatGPT, Claude, Perplexity, Apple) and asks
SEO scrapers to stay out. FAQ text lives in `lib/content/faq.ts`, and every
answer stays in the page HTML even while folded shut.

**Security.**
- `next.config.ts`: HSTS, no framing, no MIME sniffing, strict referrer, and
  camera, mic, location and similar features turned off, on every response.
- `middleware.ts`: a Content-Security-Policy with a fresh nonce per request,
  so injected scripts cannot run and the page can only talk to this site and
  Web3Forms; break-in probes (`/wp-admin`, `/.env`, `.php` and so on) get a
  404; attack tools and abusive scrapers get a 403. Pages therefore render per
  request rather than at build time.
- Waitlist: honeypot field, a 1.5 s minimum fill time, at most 5 sends per
  browser per hour, and `/api/waitlist` only accepts posts from this site.
- `/.well-known/security.txt` tells researchers where to report issues.
  Update its `Expires` date before 2027-12-08.

Network-level attacks (floods, large botnets) need the host's firewall:
turn on Vercel Firewall / Attack Challenge Mode, or put Cloudflare in front.

## Waitlist

### Web3Forms (live)

When `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is set, the form sends each signup
straight from the browser to Web3Forms (`lib/waitlist/web3forms.ts`), which
emails it to the key's inbox, with the visitor's address as reply-to. Web3Forms
only accepts browser-side submissions on its free plan, so the key is public by
design and can only deliver to your own inbox. Keep it in `.env.local`
(git-ignored) and in the host's env settings, never in the code. The hidden
honeypot still applies: a bot that fills it sees success and nothing is sent.
With the key set, `/api/waitlist` below is not used, so its rate limit and
work-email check do not apply.

### Built-in route (fallback when no Web3Forms key is set)

`POST /api/waitlist` with `{ email, role?, source: "hero" | "footer" }`.

- Validated server-side with zod; the address is trimmed and lower-cased.
- Honeypot field `company_website`. A filled honeypot gets a plain `200` and is
  never stored, so a bot learns nothing.
- Fixed-window rate limit, 6 requests per IP per 10 minutes, held in process
  memory. Move it to a shared store before running more than one instance.
- Duplicate addresses are accepted and de-duplicated rather than rejected.

### Storage adapters

`lib/waitlist/store.ts` picks an adapter from `WAITLIST_STORE`. The default
appends to `data/waitlist.json` (git-ignored) and is meant for development.
`supabase`, `resend` and `airtable` are stubs that throw until implemented, so
a half-configured deployment fails loudly instead of dropping signups.

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | unset | Web3Forms key; set = signups go to Web3Forms |
| `WAITLIST_STORE` | unset | `supabase` \| `resend` \| `airtable`; unset = JSON file |
| `WAITLIST_WORK_EMAIL_ONLY` | `false` | `true` rejects free-mail domains |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | — | Supabase adapter |
| `RESEND_API_KEY`, `RESEND_AUDIENCE_ID` | — | Resend adapter |
| `AIRTABLE_TOKEN`, `AIRTABLE_BASE_ID`, `AIRTABLE_TABLE` | — | Airtable adapter |

Copy `.env.example` to `.env.local` to start.

## Page frame

Every page is built from the same chrome, mounted once in `app/layout.tsx`:
announcement bar, navbar, the page's rooms, then the footer.

| Component | Notes |
| --- | --- |
| `frame/AnnouncementBar` | Scrolls away; only the navbar under it is sticky. |
| `frame/Navbar` | Sticky. Links to the four pages and marks the current one; a sheet on mobile. |
| `frame/Footer` | Navy. Two link columns, driven by `lib/nav.ts`. |
| `frame/StagePanel` | A colour-coded room, used by the legal pages and the 404. |
| `pages/PageHero` | The hero every inner page opens with, in its own theme: `sky` (Product), `lilac` (Demo, flat), `paper` (Pricing). The homepage keeps navy. The only places with a gradient. |
| `landing/FinalCTA` | Closes every page. Carries `id="join"`, the target of every join link. |

`lib/nav.ts` is the single source for the information architecture: the
navbar, the mobile sheet and the footer all read `PAGES` from it. Every "Join
the waitlist" link goes to `#join` on the page you are on (the closing form);
on `/privacy` and `/terms`, which have no form, it goes to `/#join`.

A room is a section inset 12px from the viewport (24px from `lg`) with a large
radius. Rooms are wrapped in `ScrollRoom`, which grows them into place as they
scroll in. Pinned and sticky sections are never wrapped: a transformed ancestor
breaks `position: sticky`.

## Pages

Each page has its own layout, so no two read the same.

- **Home** (`app/page.tsx`, `components/landing/`). In the order a visitor asks
  their questions: what it is, why it matters, how it works, what it does, who
  it is for, how it differs, and how to get in. The five-stage flow pins while
  you scroll, the Statement lights its words in reading order, and the stack
  section counts eight tools down to one.
- **Product** (`components/pages/product/`). A hero map whose five stages light
  in turn, then six animated scenes (`FeatureScenes.tsx`), one per part of the
  product. Each plays a small screen on a loop while visible; the feature
  names beside it light up in step, and clicking one jumps the screen there.
  A sticky bar of the six parts follows the scroll. Then a navy room on what
  the AI does and what people decide.
- **Demo** (`components/pages/demo/Films.tsx`). Animated films in a real
  video player: play and pause, a chapter timeline you can click, the time
  and captions. Each film is scenes drawn on a fixed 960x540 canvas and
  scaled to the player, so it is composed the same on every screen. The hero
  plays one customer's year in 36 seconds; below, four short films (a sales
  call, a support fix, renewals, a new lead) play in one big player. Films
  start when mostly on screen and stop when they leave; under reduced motion
  they wait for the play button.
- **Pricing** (`components/pages/PricingPlans.tsx`). No numbers yet and nothing
  free: Starter has a beta price, Team a founding price, Enterprise a custom
  plan, each shown before anyone pays. The plan table scrolls sideways on phones;
  its wrapper is `relative` so the visually hidden "Included" labels inside it
  are clipped too, and cannot widen the page.
One palette. Navy sets the rhythm; between navy rooms, rooms alternate flat
white and flat light blue, and the five stage colours appear only as small
accents. Scroll-linked motion is switched off under `prefers-reduced-motion`.

## Photographs

The site currently ships no photographs. `scripts/process-images.mjs`
(`npm run images`) is kept for when licensed portraits are added to
`public/people/raw/` and scenes to `public/scenes/raw/`; `lib/credits.ts`
lists photographers and fills the credits block on `/privacy` (empty today).

## Accessibility

- Semantic landmarks, one `<h1>`, labelled inputs, 2px brand focus ring at 2px
  offset.
- Product mocks are `aria-hidden` and each carries a short visually-hidden
  description of what it shows, so the page reads without them.
- The mobile stage switcher is a real tab list with `role="tab"` /
  `role="tabpanel"` and arrow-free keyboard access via tab stops.

## Notes

- The logo is `public/logo.png` (trimmed, 256px), made from
  `public/Logo Transparent.png` along with `app/icon.png` and
  `app/apple-icon.png`. Regenerate all three with `sharp` if the logo changes.
- The homepage hero shows the NVIDIA Inception Program
  and AWS Startups, with their logos from `public/partners/`; edit `PROGRAMS` in
  `components/landing/Hero.tsx`.
- `app/opengraph-image.tsx` fetches the Outfit TTF at build
  time, because `next/og` cannot use `next/font`. If the fetch fails the images
  still render in the fallback face rather than failing the build.
- Everyone and every company on the site is fictional. The two statistics
  footnoted to Salesforce are the only outside claims.
