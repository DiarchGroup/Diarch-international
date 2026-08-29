import type { Metadata } from "next";

import { DiarchCategoryHeader } from "@/components/ui/diarch-category-header";
import { DiarchCategoryProducts } from "@/components/ui/diarch-category-products";
import { DiarchFooter } from "@/components/ui/diarch-footer";
import { pageMetadata, SITE_URL } from "@/lib/seo";

import productTurmeric from "@/public/productTurmeric.jpg";
import productChilli from "@/public/productChilli.jpg";
import productCumin from "@/public/productCumin.jpg";

export const metadata: Metadata = pageMetadata({
  title: "Indian Spice Exports",
  description: "High-curcumin turmeric, sun-dried red chilli and aromatic cumin exported from India to 40+ markets worldwide, source-verified and lab-tested.",
  path: "/products/spices",
  image: "/productTurmeric.jpg",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Indian Spice Exports",
  url: `${SITE_URL}/products/spices`,
  itemListElement: [
    { "@type": "Product", position: 1, name: "Turmeric", description: "High-curcumin, lab-tested.", brand: { "@type": "Brand", name: "Diarch International" } },
    { "@type": "Product", position: 2, name: "Red Chilli", description: "Sun-dried, vivid colour.", brand: { "@type": "Brand", name: "Diarch International" } },
    { "@type": "Product", position: 3, name: "Cumin", description: "Whole seed, aromatic.", brand: { "@type": "Brand", name: "Diarch International" } },
  ],
};

export default function SpicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DiarchCategoryHeader
        kicker="Products · Spices"
        title="Indian Spice Exports"
        intro="Turmeric, red chilli and cumin sourced from India's primary spice belts, graded and lab-tested for curcumin content, colour and aroma before export."
      />
      <DiarchCategoryProducts
        products={[
          { src: productTurmeric, alt: "Indian turmeric export by Diarch International", name: "Turmeric", tagline: "High-curcumin, lab-tested" },
          { src: productChilli, alt: "Indian red chilli export by Diarch International", name: "Red Chilli", tagline: "Sun-dried, vivid colour" },
          { src: productCumin, alt: "Indian cumin export by Diarch International", name: "Cumin", tagline: "Whole seed, aromatic" },
        ]}
      />
      <DiarchFooter />
    </>
  );
}
