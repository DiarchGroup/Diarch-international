import type { Metadata } from "next";

import { DiarchHeroProducts } from "@/components/ui/diarch-hero-products";
import { DiarchPageHeader } from "@/components/ui/diarch-page-header";
import { DiarchProducts } from "@/components/ui/diarch-products";
import { DiarchSourcing } from "@/components/ui/diarch-sourcing";
import { DiarchFooter } from "@/components/ui/diarch-footer";

export const metadata: Metadata = {
  title: "Products · Diarch International",
  description: "Grains, produce, spices and pulses — sourced, graded and shipped to spec.",
};

export default function ProductsPage() {
  return (
    <>
      <DiarchHeroProducts />
      <DiarchProducts />
      <DiarchSourcing />
      <DiarchFooter />
    </>
  );
}
