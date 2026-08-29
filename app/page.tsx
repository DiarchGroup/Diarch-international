import type { Metadata } from "next";

import { DiarchHero } from "@/components/ui/diarch-hero";
import { DiarchAbout } from "@/components/ui/diarch-about";
import { DiarchValues } from "@/components/ui/diarch-values";
import { DiarchFooter } from "@/components/ui/diarch-footer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Diarch International | Indian Agri-Commodity Exporter — Grains, Spices, Pulses",
  description:
    "Diarch International exports grains, spices, pulses, and produce from India to 40+ markets worldwide — source-verified quality with full shipment tracking.",
  path: "/",
  image: "/farm.jpg",
});

export default function Home() {
  return (
    <>
      <DiarchHero />
      <DiarchAbout />
      <DiarchValues />
      <DiarchFooter />
    </>
  );
}
