"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";
import { useInView, revealClass } from "@/components/site/reveal";
import { Display, Eyebrow, Lede, Section } from "@/components/site/primitives";

/* ---------------------------------------------------------------------------
   The three questions a buyer can answer without knowing anything about LED.

   Everything else on this page — the pitch figures, the nit ranges, the
   ingress ratings — is downstream of these three answers. A customer who
   runs a shop or a parish hall cannot tell us a pitch, and should not have
   to: they can tell us how far away people stand, whether it is going
   outside, and whether it stays up. From those three we can specify the
   wall ourselves.

   So this section sits above the specification matrix rather than below it.
   The matrix is still there, in full, for the reader who wants it — but it
   is no longer the first thing a non-technical buyer meets, which is what it
   used to be, and which is what sent them away.

   Deliberately: no figures, no units, and no trade words anywhere in the
   copy for this section. If one creeps in, it belongs in the glossary and
   wrapped in <Plain>, not here.
   --------------------------------------------------------------------------- */

type Segment = { d: string; delay: number };

/**
 * One drawing per question, in the same hairline language as the delivery
 * stages — `pathLength={1}` so a single dash rule drives every path, and a
 * non-scaling stroke so the weight matches the seams at any size.
 */
const DRAWINGS: Segment[][] = [
  // 01 — Distance: a wall, a dimension line, a person standing back from it.
  [
    { d: "M2 56h116", delay: 0 },
    { d: "M6 8h18v48H6z", delay: 0.1 },
    { d: "M12 8v48M18 8v48", delay: 0.22 },
    { d: "M6 24h18M6 40h18", delay: 0.3 },
    { d: "M30 32h56", delay: 0.46 },
    { d: "M30 32l6-4M30 32l6 4M86 32l-6-4M86 32l-6 4", delay: 0.6 },
    { d: "M104.5 24a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0", delay: 0.74 },
    { d: "M100 28.5v14M94 33h12M100 42.5l-5.5 13.5M100 42.5l5.5 13.5", delay: 0.84 },
  ],
  // 02 — Outside: sun and rain on one side, a sealed box shedding both.
  [
    { d: "M40 58h74", delay: 0 },
    { d: "M30 18a8 8 0 1 1-16 0 8 8 0 1 1 16 0", delay: 0.1 },
    { d: "M22 4v3M22 29v3M8 18h3M33 18h3M12.5 8.5l2 2M31.5 27.5l-2-2", delay: 0.24 },
    { d: "M50 6l-3 9M62 3l-3 9M74 7l-3 9", delay: 0.4 },
    { d: "M46 24h58v34H46z", delay: 0.54 },
    { d: "M51 29h48v24H51z", delay: 0.68 },
    { d: "M106 30c4 3 4 7 0 10", delay: 0.82 },
  ],
  // 03 — Staying or travelling: a wall bolted to a building, a case on wheels.
  [
    { d: "M2 56h116", delay: 0 },
    { d: "M8 56V14h32v42", delay: 0.1 },
    { d: "M14 20h20v18H14z", delay: 0.24 },
    { d: "M20 20v18M28 20v18", delay: 0.34 },
    { d: "M56 14v38", delay: 0.46 },
    { d: "M72 30h34v20H72z", delay: 0.58 },
    { d: "M72 37h34", delay: 0.68 },
    { d: "M84 26h10v4", delay: 0.76 },
    { d: "M81 53a3 3 0 1 1-6 0 3 3 0 1 1 6 0M106 53a3 3 0 1 1-6 0 3 3 0 1 1 6 0", delay: 0.86 },
  ],
];

function Drawing({ index }: { index: number }) {
  const { ref, inView } = useInView<SVGSVGElement>();
  const segments = DRAWINGS[index % DRAWINGS.length];

  return (
    <svg
      ref={ref}
      viewBox="0 0 120 64"
      fill="none"
      aria-hidden
      className="h-16 w-auto stroke-seam-bright transition-colors duration-300 group-hover:stroke-signal"
      strokeWidth={1.5}
      strokeLinecap="square"
    >
      {segments.map((segment) => (
        <path
          key={segment.d}
          d={segment.d}
          pathLength={1}
          vectorEffect="non-scaling-stroke"
          className={inView ? "path-draw" : undefined}
          style={
            inView
              ? { animationDelay: `${segment.delay}s` }
              : { strokeDasharray: 1, strokeDashoffset: 1 }
          }
        />
      ))}
    </svg>
  );
}

function ChoiceCard({
  index,
  question,
  body,
}: {
  index: number;
  question: string;
  body: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={inView ? { animationDelay: `${index * 0.09}s` } : undefined}
      className={cn(
        revealClass(inView),
        "group flex flex-col bg-cabinet p-7 transition-colors duration-300 hover:bg-cabinet-raised md:p-9",
      )}
    >
      <div className="flex items-start justify-between gap-6">
        <Drawing index={index} />
        <span className="tabular text-sm text-graphite-dim">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="rule-left mt-8 font-display text-xl font-medium text-filament md:text-2xl">
        {question}
      </h3>
      <p className="mt-4 text-base leading-relaxed text-graphite">{body}</p>
    </div>
  );
}

export function Choices() {
  const { t } = useT();

  return (
    <Section className="py-20 md:py-28">
      <div className="max-w-3xl">
        <Eyebrow>{t.choices.eyebrow}</Eyebrow>
        <Display as="h2" size="lg" delay={0.08} className="mt-6">
          {t.choices.heading}
        </Display>
        <Lede delay={0.16} className="mt-6 max-w-2xl">
          {t.choices.body}
        </Lede>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-px border border-seam bg-seam md:grid-cols-3">
        {t.choices.items.map((item, index) => (
          <ChoiceCard
            key={item.question}
            index={index}
            question={item.question}
            body={item.body}
          />
        ))}
      </div>

      <p className="mt-10 max-w-2xl text-base text-graphite">
        {t.choices.close}
      </p>
    </Section>
  );
}
