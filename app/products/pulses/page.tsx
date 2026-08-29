import type { Metadata } from "next";

import { DiarchCategoryHeader } from "@/components/ui/diarch-category-header";
import { DiarchFooter } from "@/components/ui/diarch-footer";
import { pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Indian Pulses Exports",
  description: "Indian pulses sourced, graded and shipped to spec — source-verified quality with full shipment tracking to 40+ markets worldwide.",
  path: "/products/pulses",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Indian Pulses Exports",
  url: `${SITE_URL}/products/pulses`,
  itemListElement: [
    {
      "@type": "Product",
      position: 1,
      name: "Pulses",
      description: "Indian pulses, sourced and graded to spec.",
      brand: { "@type": "Brand", name: "Diarch International" },
    },
  ],
};

export default function PulsesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DiarchCategoryHeader
        kicker="Products · Pulses"
        title="Indian Pulses Exports"
        intro="Pulses sourced direct from growers and certified suppliers, quality-controlled at origin and shipped to spec — get in touch to discuss volumes and grades."
      />
      <section className="w-full px-4 pb-20 sm:px-6 md:px-10 md:pb-28" style={{ backgroundColor: "#E1E0CC" }}>
        <div className="mx-auto max-w-6xl">
          <p className="max-w-2xl text-base leading-relaxed text-black/60 md:text-lg">
            Diarch International sources pulses from certified suppliers across India&apos;s primary growing
            belts, grading and documenting every lot before it leaves the warehouse. Reach out to our trade
            desk for current varieties, grades and container availability.
          </p>
        </div>
      </section>
      <DiarchFooter />
    </>
  );
}
