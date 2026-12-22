import type { Metadata } from "next";

import { ServicePage } from "@/components/site/service-page";
import { PageTransition } from "@/components/site/page-transition";

export const metadata: Metadata = {
  title: "LED comercial",
  description:
    "Paredes de montra, ecrãs voltados para a rua e LED transparente em vidro com até 85% de transparência, pensados para se integrarem no projeto da loja.",
};

export default function Page() {
  return (
    <PageTransition>
      <ServicePage slug="commercial" />
    </PageTransition>
  );
}
