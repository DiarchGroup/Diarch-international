import type { Metadata } from "next";

import { DiarchCategoryHeader } from "@/components/ui/diarch-category-header";
import { DiarchCategoryProducts } from "@/components/ui/diarch-category-products";
import { DiarchFooter } from "@/components/ui/diarch-footer";
import { pageMetadata, SITE_URL } from "@/lib/seo";

import productRice from "@/public/productRice.jpg";

export const metadata: Metadata = pageMetadata({
  title: "Indian Grain Exports",
  description: "Long-grain rice milled to spec and exported from India to 40+ markets worldwide, source-verified and lab-tested.",
  path: "/products/grains",
  image: "/productRice.jpg",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Indian Grain Exports",
  url: `${SITE_URL}/products/grains`,
  itemListElement: [
    {
      "@type": "Product",
      position: 1,
      name: "Rice",
      description: "Long-grain rice, milled to spec.",
      brand: { "@type": "Brand", name: "Diarch International" },
    },
  ],
};

export default function GrainsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DiarchCategoryHeader
        kicker="Products · Grains"
        title="Indian Grain Exports"
        intro="Long-grain rice sourced from verified growers and milled to specification, backed by lab testing and full shipment tracking on every export order."
      />
      <DiarchCategoryProducts
        products={[
          {
            src: productRice,
            alt: "Indian rice export by Diarch International",
            name: "Rice",
            tagline: "Long-grain, milled to spec",
          },
        ]}
      />
      <DiarchFooter />
    </>
  );
}
