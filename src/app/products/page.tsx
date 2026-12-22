import type { Metadata } from "next";
import * as React from "react";

import { SiteHeader } from "@/components/site/site-header";
import { PageTransition } from "@/components/site/page-transition";
import { SiteFooter } from "@/components/site/site-footer";

import { ProductsContent } from "./products-content";

export const metadata: Metadata = {
  title: "Produtos",
  description:
    "Quatro plataformas LED, do pitch fino P0,9 mm ao exterior P10 mm. Especificações publicadas completas para instalações profissionais, comerciais, de aluguer e DOOH.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
      <ProductsContent />
      </PageTransition>
      <SiteFooter />
    </>
  );
}
