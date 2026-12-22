import type { Metadata } from "next";

import { ServicePage } from "@/components/site/service-page";
import { PageTransition } from "@/components/site/page-transition";

export const metadata: Metadata = {
  title: "Visualização profissional",
  description:
    "LED de pitch fino a partir de 0,9 mm para salas de controlo e salas de reuniões. Superfícies COB flip-chip e GOB, com manutenção frontal e preparadas para funcionamento contínuo.",
};

export default function Page() {
  return (
    <PageTransition>
      <ServicePage slug="professional" />
    </PageTransition>
  );
}
