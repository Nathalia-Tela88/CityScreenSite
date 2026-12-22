import type { Metadata } from "next";
import * as React from "react";

import { SiteHeader } from "@/components/site/site-header";
import { PageTransition } from "@/components/site/page-transition";
import { SiteFooter } from "@/components/site/site-footer";

import { ResourcesContent } from "./resources-content";

export const metadata: Metadata = {
  title: "Recursos",
  description:
    "Guias técnicos dos engenheiros da CityScreen: pixel pitch e distância de visualização, nits e luminosidade exterior, graus de proteção IP, cargas elétricas e prazos de licenciamento em Portugal.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
      <ResourcesContent />
      </PageTransition>
      <SiteFooter />
    </>
  );
}
