import type { Metadata } from "next";

import { DiarchHeroProducts } from "@/components/ui/diarch-hero-products";
import { DiarchPageHeader } from "@/components/ui/diarch-page-header";
import { DiarchProducts } from "@/components/ui/diarch-products";
import { DiarchSourcing } from "@/components/ui/diarch-sourcing";
import { DiarchFooter } from "@/components/ui/diarch-footer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description: "Grains, produce, spices and pulses — sourced, graded and shipped to spec by Diarch International.",
  path: "/products",
  image: "/heroProducts.jpg",
});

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
