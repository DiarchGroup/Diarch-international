import type { Metadata } from "next";

import { DiarchCategoryHeader } from "@/components/ui/diarch-category-header";
import { DiarchCategoryProducts } from "@/components/ui/diarch-category-products";
import { DiarchFooter } from "@/components/ui/diarch-footer";
import { pageMetadata, SITE_URL } from "@/lib/seo";

import productFoxnut from "@/public/productFoxnut.jpg";

export const metadata: Metadata = pageMetadata({
  title: "Indian Produce Exports",
  description: "Hand-popped makhana (foxnut) and other specialty produce exported from India to 40+ markets worldwide, source-verified and lab-tested.",
  path: "/products/produce",
  image: "/productFoxnut.jpg",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Indian Produce Exports",
  url: `${SITE_URL}/products/produce`,
  itemListElement: [
    {
      "@type": "Product",
      position: 1,
      name: "Foxnut",
      description: "Hand-popped makhana.",
      brand: { "@type": "Brand", name: "Diarch International" },
    },
  ],
};

export default function ProducePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DiarchCategoryHeader
        kicker="Products · Produce"
        title="Indian Produce Exports"
        intro="Hand-popped makhana and other specialty produce sourced direct from growers, graded and documented before every shipment leaves the warehouse."
      />
      <DiarchCategoryProducts
        products={[
          {
            src: productFoxnut,
            alt: "Indian foxnut (makhana) export by Diarch International",
            name: "Foxnut",
            tagline: "Hand-popped makhana",
          },
        ]}
      />
      <DiarchFooter />
    </>
  );
}
