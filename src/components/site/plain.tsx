"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";

/* ---------------------------------------------------------------------------
   A trade term with its plain-language answer attached.

   The brief for this site is that someone who has never bought an LED screen
   has to be able to read it, while someone who installs them for a living
   still finds the real numbers. Those two pull in opposite directions in the
   copy: every figure that reassures the second reader is a word that loses
   the first one.

   This resolves the tension without writing two sites. The technical word
   stays exactly where it was — nothing is dumbed down, no figure is removed —
   and it carries its own explanation one tap away. The expert never opens it.
   The newcomer never has to leave the sentence to go and look something up.

   Why a button and not a `title` attribute: `title` does not open on touch,
   takes a second to appear, cannot be styled, and is skipped by several
   screen readers. On a page that is half spec sheet, that is precisely the
   audience this component exists for.
   --------------------------------------------------------------------------- */

/** Widest the panel is allowed to get, in px. Also used to place it. */
const PANEL_MAX = 320;
/** Gap between the term and the panel, and the panel and the viewport edge. */
const GAP = 10;
const MARGIN = 12;
/**
 * Rough panel height, used only to decide whether to hang the panel below the
 * term or above it. It never has to be accurate: when the panel goes above, it
 * is anchored by its *bottom* edge, so the real height can be anything and the
 * panel still grows away from the term rather than over it.
 */
const ROOM_NEEDED = 220;

type Placement = {
  left: number;
  width: number;
  /** Exactly one of these is set — whichever edge the panel is anchored by. */
  top?: number;
  bottom?: number;
};

export function Plain({
  term,
  children,
  className,
}: {
  /** Key into the glossary — see `src/lib/i18n/glossary.ts`. */
  term: string;
  /** The words as they read in the sentence. Defaults to the glossary term. */
  children?: React.ReactNode;
  className?: string;
}) {
  const { glossary } = useT();
  const entry = glossary[term];

  const [place, setPlace] = React.useState<Placement | null>(null);
  const [pinned, setPinned] = React.useState(false);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const wrapRef = React.useRef<HTMLSpanElement>(null);
  const panelId = React.useId();
  const open = place !== null;

  /**
   * The panel is portalled to <body> and positioned in viewport coordinates.
   *
   * It has to be, rather than sitting next to the term: several of the places
   * this component is used — the specification matrix most of all — live
   * inside an `overflow-x-auto` scroll container, and an absolutely positioned
   * child cannot escape one. Anchored in the flow, the panel was simply
   * sliced off at the table's edge.
   *
   * Everything here is computed, never measured, so the panel is correct on
   * its very first painted frame and there is no settling step.
   */
  const measure = React.useCallback((): Placement | null => {
    const button = buttonRef.current;
    if (!button) return null;

    const rect = button.getBoundingClientRect();
    const width = Math.min(PANEL_MAX, window.innerWidth - MARGIN * 2);

    // Centred on the term, then pulled back inside whichever edge it crosses.
    const left = Math.max(
      MARGIN,
      Math.min(
        rect.left + rect.width / 2 - width / 2,
        window.innerWidth - MARGIN - width,
      ),
    );

    return rect.bottom + GAP + ROOM_NEEDED < window.innerHeight
      ? { left, width, top: rect.bottom + GAP }
      : { left, width, bottom: window.innerHeight - rect.top + GAP };
  }, []);

  /**
   * Hover opens the panel; a click pins it open.
   *
   * Without the distinction the two gestures cancel each other for the one
   * group of users most likely to make both: a mouse user hovers the term,
   * the panel opens, they click to hold it still — and a plain toggle reads
   * that click as "it is open, so close it". The panel vanishes under the
   * cursor, which looks like a broken control rather than a deliberate one.
   *
   * Pinned, it survives the pointer leaving, and a second click releases it.
   */
  const show = React.useCallback(() => setPlace(measure()), [measure]);
  const hide = React.useCallback(() => {
    setPlace(null);
    setPinned(false);
  }, []);
  const toggle = React.useCallback(() => {
    if (pinned) {
      hide();
      return;
    }
    setPlace(measure());
    setPinned(true);
  }, [pinned, hide, measure]);

  React.useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
    };
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) hide();
    };
    // Viewport coordinates go stale the moment the page moves under them.
    const reposition = () => setPlace(measure());

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", reposition, true);
    window.addEventListener("resize", reposition);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", reposition, true);
      window.removeEventListener("resize", reposition);
    };
  }, [open, hide, measure]);

  // An unknown key must not swallow the sentence it was written into.
  if (!entry) return <>{children ?? term}</>;

  return (
    <span ref={wrapRef} className={cn("relative inline-block", className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        // The click is what actually has to work — touch has no hover at all.
        onClick={toggle}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") show();
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && !pinned) hide();
        }}
        onFocus={show}
        onBlur={hide}
        className={cn(
          "cursor-help underline decoration-dotted decoration-from-font underline-offset-4",
          "decoration-graphite-dim/70 transition-colors hover:decoration-signal",
          open ? "text-signal decoration-signal" : "text-inherit",
        )}
      >
        {children ?? entry.term}
      </button>

      {place &&
        createPortal(
          <div
            id={panelId}
            role="tooltip"
            style={{
              position: "fixed",
              left: place.left,
              top: place.top,
              bottom: place.bottom,
              width: place.width,
            }}
            className={cn(
              "z-[60] border border-seam-bright bg-cabinet-raised p-4 text-left",
              "shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)]",
            )}
          >
            <span
              aria-hidden
              className="absolute left-0 top-0 h-2 w-2 border-l border-t border-signal/70"
            />
            <p className="label-data text-signal">{entry.term}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-graphite">
              {entry.plain}
            </p>
          </div>,
          document.body,
        )}
    </span>
  );
}
