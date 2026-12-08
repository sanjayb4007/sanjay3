import type { StageKey } from "@/lib/cast";
import { STAGE_CLASS } from "@/lib/stageClasses";
import { cn } from "@/lib/cn";

export type PanelTone = StageKey | "brand" | "neutral";

const TONE_BG: Record<"brand" | "neutral", string> = {
  brand: "bg-brand-tint",
  neutral: "bg-surface",
};

const TONE_TEXT: Record<"brand" | "neutral", string> = {
  brand: "text-brand-deep",
  neutral: "text-ink-soft",
};

function toneClasses(tone: PanelTone) {
  if (tone === "brand" || tone === "neutral") {
    return { bg: TONE_BG[tone], eyebrow: TONE_TEXT[tone] };
  }
  return { bg: STAGE_CLASS[tone].tintBg, eyebrow: STAGE_CLASS[tone].text };
}

export type StagePanelProps = {
  tone: PanelTone;
  eyebrow?: string;
  title: React.ReactNode;
  /** Twenty-two words is the ceiling. */
  sub?: React.ReactNode;
  /** Ordinary content, inside the room. */
  children?: React.ReactNode;
  /**
   * Product UI. This is the signature move: it hangs past the room's bottom
   * edge onto the canvas, so the interface looks like it is coming out of the
   * page rather than sitting in a box.
   */
  media?: React.ReactNode;
  /** How far the media hangs out, in px. The house range is 60 to 100. */
  overflow?: number;
  /**
   * The hero uses h1; every other room on a page uses h2. "none" renders
   * `title` as given, for a caller that supplies its own heading element.
   */
  as?: "h1" | "h2" | "none";
  id?: string;
  className?: string;
  /** Centre the header text, for full-width statement rooms. */
  centered?: boolean;
};

/**
 * A colour-coded room, inset from the viewport edge.
 *
 * The site is built from these: each one is a single moment of the customer
 * story, and its colour is that moment's stage. The inset (12px, 24px from
 * `lg`) is deliberate — the canvas showing around every room is what stops a
 * page of full-bleed sections reading as a stack of unrelated bands.
 */
export function StagePanel({
  tone,
  eyebrow,
  title,
  sub,
  children,
  media,
  overflow = 80,
  as: Heading = "h2",
  id,
  className,
  centered = false,
}: StagePanelProps) {
  const c = toneClasses(tone);
  const hasMedia = Boolean(media);

  return (
    // pb matches the side inset, so the canvas gutter around every room is even.
    <section id={id} className={cn("relative pb-3 lg:pb-6", className)}>
      <div className="px-3 lg:px-6">
        {/*
          No overflow-hidden, or the media could not break the edge.
          `flow-root` matters as much: the room has no bottom padding, so
          without a block formatting context the media's negative bottom
          margin would collapse through the room instead of shortening it,
          and the overhang would silently be zero.
        */}
        <div className={cn("relative flow-root rounded-stage-sm lg:rounded-stage", c.bg)}>
          <div
            className={cn(
              "mx-auto w-full max-w-shell px-5 pt-14 sm:px-8 lg:px-10 lg:pt-20",
              !hasMedia && "pb-14 lg:pb-20",
            )}
          >
            {/*
              A div, not a <header>. Chrome exposes a nested <header> as a
              second `banner` landmark beside the site header, and a page must
              only have one. The heading already gives this block its structure.
            */}
            <div className={cn(centered && "mx-auto text-center")}>
              {eyebrow ? <p className={cn("t-eyebrow", c.eyebrow)}>{eyebrow}</p> : null}
              {Heading === "none" ? (
                title
              ) : (
                <Heading className={cn(Heading === "h1" ? "t-h1" : "t-h2", eyebrow && "mt-3")}>
                  {title}
                </Heading>
              )}
              {sub ? (
                <p className={cn("t-body mt-5 max-w-copy text-ink-soft", centered && "mx-auto")}>
                  {sub}
                </p>
              ) : null}
            </div>

            {children}
          </div>

          {hasMedia ? (
            <div
              className="mx-auto w-full max-w-shell px-5 pt-12 sm:px-8 lg:px-10 lg:pt-16"
              style={{ marginBottom: -overflow }}
            >
              {media}
            </div>
          ) : null}
        </div>
      </div>

      {/* Reserves the space the media is hanging in, so the next room clears it. */}
      {hasMedia ? <div aria-hidden="true" style={{ height: overflow }} /> : null}
    </section>
  );
}
