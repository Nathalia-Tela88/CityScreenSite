import type { Metadata } from "next";
import * as React from "react";

import { SiteHeader } from "@/components/site/site-header";
import { PageTransition } from "@/components/site/page-transition";
import { SiteFooter } from "@/components/site/site-footer";

import { AboutContent } from "./about-content";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "A CityScreen mantém em casa a engenharia estrutural, o fabrico, a instalação e o comissionamento, em todo o país.",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
      <AboutContent />
      </PageTransition>
      <SiteFooter />
    </>
  );
}
