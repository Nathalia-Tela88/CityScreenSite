import type { Metadata } from "next";

import { ServicePage } from "@/components/site/service-page";
import { PageTransition } from "@/components/site/page-transition";

export const metadata: Metadata = {
  title: "Outdoors DOOH",
  description:
    "Superfícies de publicidade exterior a 10 000 nits, seladas a IP65 e classificadas de −30 °C a +60 °C. Especificadas como ativos de receita, com registos de emissão programática.",
};

export default function Page() {
  return (
    <PageTransition>
      <ServicePage slug="dooh" />
    </PageTransition>
  );
}
