import type { Metadata } from "next";
import * as React from "react";

import { SiteHeader } from "@/components/site/site-header";
import { PageTransition } from "@/components/site/page-transition";
import { SiteFooter } from "@/components/site/site-footer";

import { GalleryContent } from "./gallery-content";

export const metadata: Metadata = {
  title: "Galeria de projetos",
  description:
    "Instalações LED em Portugal: fachadas multimédia, salas de controlo, montras transparentes, palcos de festivais e redes de painéis publicitários à beira da estrada.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
      <GalleryContent />
      </PageTransition>
      <SiteFooter />
    </>
  );
}
