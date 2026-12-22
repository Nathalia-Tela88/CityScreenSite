import type { Metadata } from "next";

import { ServicePage } from "@/components/site/service-page";
import { PageTransition } from "@/components/site/page-transition";

export const metadata: Metadata = {
  title: "LED de aluguer",
  description:
    "Cabinetes LED de aluguer com fecho rápido que sobem a prumo, assentam planos e desmontam em minutos. Estruturas preparadas para curvatura, fechos sem ferramenta e caminhos de dados redundantes.",
};

export default function Page() {
  return (
    <PageTransition>
      <ServicePage slug="rental" />
    </PageTransition>
  );
}
