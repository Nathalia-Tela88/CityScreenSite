import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";

import { series, seriesBySlug } from "@/lib/series";
import { servicesByLocale } from "@/lib/i18n/services";
import { seriesCopyByLocale } from "@/lib/i18n/series";
import { SeriesPage } from "@/components/site/series-page";
import { PageTransition } from "@/components/site/page-transition";

/** All twelve series are known at build time, so all twelve prerender. */
export function generateStaticParams() {
  return series.map((s) => ({ series: s.slug }));
}

/** Nothing outside that list is a real product, so anything else 404s. */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ series: string }>;
}): Promise<Metadata> {
  const { series: slug } = await params;
  const item = seriesBySlug[slug];
  if (!item) return {};

  // The site opens in European Portuguese, so search results and the tab
  // title describe the series in Portuguese too.
  const platform = servicesByLocale.pt.find((s) => s.slug === item.platform);
  return {
    title: item.name,
    description:
      seriesCopyByLocale.pt[slug]?.summary ??
      `${item.name}, uma série da plataforma ${platform?.name ?? "LED"} da CityScreen. Ficha técnica a pedido.`,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ series: string }>;
}) {
  const { series: slug } = await params;
  const item = seriesBySlug[slug];
  if (!item) notFound();

  return (
    <PageTransition>
      <SeriesPage item={item} />
    </PageTransition>
  );
}
