"use client";

import Image from "next/image";
import * as React from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Frame } from "@/lib/series";
import type { FrameCopy } from "@/lib/i18n/frames";
import { useT } from "@/lib/i18n";
import { Display, Eyebrow, Section } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { Segmented } from "@/components/site/controls";

type Reading = "simple" | "technical";
const READING_KEY = "cs-captions";
const READING_EVENT = "cs-captions-change";

/* How many frames get a full row before the rest fold into a thumbnail grid.
   A series with one frame more than this keeps it as a row: a grid of a
   single tile would read as a mistake, not as a gallery. */
const LEAD_ROWS = 3;

/* The reading lives in localStorage so it follows the visitor from series to
   series. Read through useSyncExternalStore: the server renders the short
   reading, and the client takes over the stored one without a second pass. */
function subscribeReading(onChange: () => void) {
  window.addEventListener(READING_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(READING_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
function readReading(): Reading {
  return window.localStorage.getItem(READING_KEY) === "technical"
    ? "technical"
    : "simple";
}
function useReading() {
  const reading = React.useSyncExternalStore(
    subscribeReading,
    readReading,
    (): Reading => "simple",
  );
  const setReading = React.useCallback((next: string) => {
    window.localStorage.setItem(
      READING_KEY,
      next === "technical" ? "technical" : "simple",
    );
    window.dispatchEvent(new Event(READING_EVENT));
  }, []);
  return [reading, setReading] as const;
}

/**
 * The manufacturer's product presentation, one series at a time.
 *
 * LAMPRO and Unilumin both present a product as a deck: the cabinet first,
 * then the two or three things that actually decide a specification, then the
 * installed evidence. That sequence is worth keeping — it is the order a buyer
 * asks questions in — so the frames arrive in it and this component does not
 * re-sort them.
 *
 * What it does not keep is the deck's own styling. A slide is built to be
 * projected at a trade stand: full-bleed artwork, the claim burned into the
 * image, no way in for anything the reseller needs to say. Here the artwork is
 * mounted as a plate and the claim is set beside it as type, in the site's own
 * voice, so a caption can carry the manufacturer's qualifier — "on LSK2.8",
 * "optional", "P2.6" — that the slide leaves off.
 *
 * Frames alternate sides down the page. Not for variety: the eye needs the
 * caption column to move, or eleven stacked rows of image-then-text read as a
 * single scrolling image and the captions stop being read at about frame four.
 *
 * Two readers come to these pages: a client choosing a screen, and an
 * engineer specifying one. The captions open in the short, plain reading and
 * a switch above the frames restores the full technical captions; the choice
 * is remembered between pages. Any frame opens full size, because several of
 * the decks are wide strips whose small print cannot be read at column width.
 *
 * A long deck does not get a long page. The first frames — the cabinet and
 * what decides a specification — keep their full rows; the supporting views
 * after them fold into a compact grid, each tile opening the same full-size
 * viewer with its caption. Nothing is dropped, it is one click further away.
 */
export function SeriesPresentation({
  frames,
  copy,
  name,
}: {
  frames: Frame[];
  copy?: FrameCopy[];
  name: string;
}) {
  const { t } = useT();
  const [reading, choose] = useReading();
  const [open, setOpen] = React.useState<number | null>(null);

  if (frames.length === 0) return null;

  const folded = frames.length > LEAD_ROWS + 1;
  const lead = folded ? frames.slice(0, LEAD_ROWS) : frames;
  const rest = folded ? frames.slice(LEAD_ROWS) : [];
  // Three across when the tiles fill whole rows of three, otherwise two: an
  // empty cell at the end of the grid would show as a grey block.
  const threeUp = rest.length % 3 === 0;

  return (
    <Section className="py-20 md:py-28">
      <div className="max-w-2xl">
        <Eyebrow>{t.seriesPage.presentationEyebrow}</Eyebrow>
        <Display as="h2" size="md" className="mt-6">
          {name}
        </Display>
        <p className="mt-5 text-base text-graphite">
          {t.seriesPage.presentationLede}
        </p>
      </div>

      <div className="mt-10 flex items-center gap-4">
        <span className="label-data text-graphite-dim">
          {t.seriesPage.viewLabel}
        </span>
        <Segmented
          label={t.seriesPage.viewLabel}
          value={reading}
          onChange={choose}
          options={[
            {
              value: "simple",
              label: t.seriesPage.viewSimple,
              title: t.seriesPage.viewSimple,
            },
            {
              value: "technical",
              label: t.seriesPage.viewTechnical,
              title: t.seriesPage.viewTechnical,
            },
          ]}
        />
      </div>

      <div className="mt-8 flex flex-col gap-px border border-seam bg-seam md:mt-10">
        {lead.map((frame, i) => (
          <FrameRow
            key={frame.src}
            frame={frame}
            copy={copy?.[i]}
            index={i}
            name={name}
            reading={reading}
            onOpen={() => setOpen(i)}
          />
        ))}

        {rest.length > 0 && (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 bg-cabinet px-7 py-5 md:px-9">
              <h3 className="font-display text-lg font-medium text-filament md:text-xl">
                {t.seriesPage.moreViews}{" "}
                <span className="label-data tabular text-graphite-dim">
                  +{rest.length}
                </span>
              </h3>
              <p className="label-data text-graphite-dim">
                {t.seriesPage.moreViewsHint}
              </p>
            </div>
            <div
              className={cn(
                "grid grid-cols-2 gap-px bg-seam",
                threeUp ? "lg:grid-cols-3" : "lg:grid-cols-2",
              )}
            >
              {rest.map((frame, j) => {
                const i = LEAD_ROWS + j;
                const last = j === rest.length - 1;
                return (
                  <FrameTile
                    key={frame.src}
                    frame={frame}
                    copy={copy?.[i]}
                    index={i}
                    name={name}
                    reading={reading}
                    onOpen={() => setOpen(i)}
                    // An odd tile out spans the row on two columns rather
                    // than leaving a gap; on three it is already a full row.
                    className={cn(
                      last &&
                        rest.length % 2 === 1 &&
                        (threeUp ? "col-span-2 lg:col-span-1" : "col-span-2"),
                    )}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>

      {open !== null && (
        <FrameViewer
          frames={frames}
          copy={copy}
          name={name}
          index={open}
          reading={reading}
          onIndex={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </Section>
  );
}

function FrameRow({
  frame,
  copy,
  index,
  name,
  reading,
  onOpen,
}: {
  frame: Frame;
  copy?: FrameCopy;
  index: number;
  name: string;
  reading: Reading;
  onOpen: () => void;
}) {
  const { t } = useT();
  const flipped = index % 2 === 1;

  return (
    <Reveal delay={0.04}>
      <article
        className={cn(
          "grid grid-cols-1 gap-px bg-seam",
          // The caption column swaps sides on odd rows. `lg:` and not `md:`:
          // below that width the two tracks are stacked anyway and the order
          // utilities would only move the caption above its own picture.
          // The picture keeps the wide track on both sides: the order swaps,
          // so the track widths swap with it, or every flipped row would put
          // the artwork in the caption's narrow column.
          flipped
            ? "lg:grid-cols-[0.75fr_1.25fr]"
            : "lg:grid-cols-[1.25fr_0.75fr]",
        )}
      >
        {/* The frame. Its plate holds the ground the artwork was drawn for, in
            both themes — see plate-dark / plate-light in globals.css. Without
            that, half of these captions are invisible in one theme or the
            other, and they are the half carrying the figures. */}
        <button
          type="button"
          onClick={onOpen}
          aria-label={`${t.seriesPage.enlarge}: ${copy ? copy.title : name}`}
          className={cn(
            "group relative flex cursor-zoom-in items-center justify-center",
            frame.bleed ? "overflow-hidden" : "p-6 md:p-10",
            frame.tone === "dark" ? "plate-dark" : "plate-light",
            flipped && "lg:order-2",
          )}
        >
          <Image
            src={frame.src}
            alt={
              copy
                ? `${name} — ${copy.title}`
                : `${name} — ${t.seriesPage.renderNote}`
            }
            width={1600}
            height={1100}
            quality={90}
            sizes="(min-width: 1024px) 62vw, 100vw"
            // Frame 1 is what the page is opened to look at; the rest are
            // below the fold on every viewport this renders at.
            priority={index === 0}
            loading={index === 0 ? undefined : "lazy"}
            className={cn(
              "transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.015] motion-reduce:transition-none",
              frame.bleed
                ? "h-full w-full object-cover"
                : "h-auto max-h-[32rem] w-full object-contain",
            )}
          />
          <span
            aria-hidden
            className="label-data absolute right-3 bottom-3 flex items-center gap-1.5 border border-white/15 bg-black/60 px-2 py-1 text-white/85 backdrop-blur-sm transition-opacity group-hover:opacity-100 lg:opacity-0 lg:group-focus-visible:opacity-100"
          >
            <Maximize2 className="size-3" />
            {t.seriesPage.enlarge}
          </span>
        </button>

        <div
          className={cn(
            "flex flex-col justify-center bg-cabinet p-7 md:p-9",
            flipped && "lg:order-1",
          )}
        >
          <span className="label-data tabular text-graphite-dim">
            {String(index + 1).padStart(2, "0")}
          </span>
          {copy ? (
            <>
              <h3 className="rule-left mt-5 font-display text-xl font-medium text-filament md:text-2xl">
                {reading === "simple" ? copy.plainTitle : copy.title}
              </h3>
              <p className="mt-4 text-base text-graphite">
                {reading === "simple" ? copy.plain : copy.body}
              </p>
            </>
          ) : (
            /* A series whose captions have not been written yet still shows
               its deck. Saying so is better than captioning the frame with a
               guess at what the manufacturer meant by it. */
            <p className="mt-5 text-base text-graphite-dim">
              {t.seriesPage.frameUncaptioned}
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
}

/** A folded frame: the picture on its plate and its heading, nothing else. */
function FrameTile({
  frame,
  copy,
  index,
  name,
  reading,
  onOpen,
  className,
}: {
  frame: Frame;
  copy?: FrameCopy;
  index: number;
  name: string;
  reading: Reading;
  onOpen: () => void;
  className?: string;
}) {
  const { t } = useT();
  const title = copy
    ? reading === "simple"
      ? copy.plainTitle
      : copy.title
    : name;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${t.seriesPage.enlarge}: ${title}`}
      className={cn(
        "group flex cursor-zoom-in flex-col bg-cabinet text-left",
        className,
      )}
    >
      <span
        className={cn(
          "relative block aspect-[4/3] w-full overflow-hidden",
          frame.tone === "dark" ? "plate-dark" : "plate-light",
        )}
      >
        <Image
          src={frame.src}
          alt=""
          fill
          quality={90}
          loading="lazy"
          sizes="(min-width: 1024px) 30vw, 50vw"
          className={cn(
            "transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03] motion-reduce:transition-none",
            frame.bleed ? "object-cover" : "object-contain p-4 md:p-6",
          )}
        />
        <span
          aria-hidden
          className="absolute right-2 bottom-2 flex size-7 items-center justify-center border border-white/15 bg-black/60 text-white/85 backdrop-blur-sm"
        >
          <Maximize2 className="size-3.5" />
        </span>
      </span>
      <span className="flex items-baseline gap-3 px-5 py-4 md:px-6">
        <span className="label-data tabular text-graphite-dim">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-sm text-filament md:text-base">{title}</span>
      </span>
    </button>
  );
}

/**
 * A frame at full size, over the page. Several decks are wide strips with
 * their figures set small; at column width they are pictures, here they can be
 * read. Arrow keys step through the series, Escape closes.
 */
function FrameViewer({
  frames,
  copy,
  name,
  index,
  reading,
  onIndex,
  onClose,
}: {
  frames: Frame[];
  copy?: FrameCopy[];
  name: string;
  index: number;
  reading: Reading;
  onIndex: (next: number) => void;
  onClose: () => void;
}) {
  const { t } = useT();
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const count = frames.length;
  const frame = frames[index];
  const c = copy?.[index];
  const step = React.useCallback(
    (by: number) => onIndex((index + by + count) % count),
    [index, count, onIndex],
  );

  React.useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, step]);

  const title = c ? (reading === "simple" ? c.plainTitle : c.title) : name;
  const body = c ? (reading === "simple" ? c.plain : c.body) : undefined;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${name} — ${title}`}
      className="fixed inset-0 z-[100] flex flex-col bg-[#05060a]/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-white/80 md:px-8">
        <span className="label-data tabular">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="label-data flex items-center gap-1.5 border border-white/20 px-3 py-1.5 hover:bg-white/10"
        >
          <X className="size-3.5" />
          {t.seriesPage.closeViewer}
        </button>
      </div>

      <div className="relative min-h-0 flex-1 px-4 md:px-20">
        <div
          className={cn(
            "relative h-full w-full",
            frame.tone === "light" && "plate-light",
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            key={frame.src}
            src={frame.src}
            alt={`${name} — ${title}`}
            fill
            quality={90}
            sizes="100vw"
            className={cn("object-contain", frame.tone === "light" && "p-4")}
          />
        </div>
        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="‹"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute top-1/2 left-2 flex size-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/50 text-white hover:bg-white/10 md:left-6"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="›"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute top-1/2 right-2 flex size-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/50 text-white hover:bg-white/10 md:right-6"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      <div
        className="mx-auto w-full max-w-3xl px-4 py-5 text-center md:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-display text-lg text-white">{title}</p>
        {body && <p className="mt-2 text-sm text-white/70">{body}</p>}
      </div>
    </div>
  );
}
