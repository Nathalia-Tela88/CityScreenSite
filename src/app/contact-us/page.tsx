import type { Metadata } from "next";
import * as React from "react";

import { SiteHeader } from "@/components/site/site-header";
import { PageTransition } from "@/components/site/page-transition";
import { SiteFooter } from "@/components/site/site-footer";

import { ContactContent } from "./contact-content";

export const metadata: Metadata = {
  title: "Contactos",
  description:
    "Envie à CityScreen a morada do local e a aplicação. Recebe uma proposta carimbada, com preço fixo e data de entrega, em cinco dias úteis.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
      <ContactContent />
      </PageTransition>
      <SiteFooter />
    </>
  );
}
