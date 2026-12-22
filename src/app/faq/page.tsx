import type { Metadata } from "next";
import * as React from "react";

import { SiteHeader } from "@/components/site/site-header";
import { PageTransition } from "@/components/site/page-transition";
import { SiteFooter } from "@/components/site/site-footer";

import { FaqContent } from "./faq-content";

export const metadata: Metadata = {
  title: "Perguntas frequentes",
  description:
    "Licenciamento, prazos, software de conteúdos, garantia, financiamento e engenharia: as perguntas a que os engenheiros da CityScreen respondem em cada levantamento na região de Setúbal.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
      <FaqContent />
      </PageTransition>
      <SiteFooter />
    </>
  );
}
