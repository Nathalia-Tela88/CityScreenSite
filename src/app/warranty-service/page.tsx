import type { Metadata } from "next";
import * as React from "react";

import { SiteHeader } from "@/components/site/site-header";
import { PageTransition } from "@/components/site/page-transition";
import { SiteFooter } from "@/components/site/site-footer";

import { WarrantyContent } from "./warranty-content";

export const metadata: Metadata = {
  title: "Garantia e assistência",
  description:
    "Garantia de cinco anos em peças e mão de obra, peças em stock em Setúbal e um relatório completo após cada intervenção.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
      <WarrantyContent />
      </PageTransition>
      <SiteFooter />
    </>
  );
}
