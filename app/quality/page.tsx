import type { Metadata } from "next";

import { DiarchHeroQuality } from "@/components/ui/diarch-hero-quality";
import { DiarchPageHeader } from "@/components/ui/diarch-page-header";
import { DiarchQuality } from "@/components/ui/diarch-quality";
import { DiarchFooter } from "@/components/ui/diarch-footer";

export const metadata: Metadata = {
  title: "Quality · Diarch International",
  description: "Source-verified, lab-tested and tracked end to end. Quality you can trace.",
};

export default function QualityPage() {
  return (
    <>
      <DiarchHeroQuality />
      <DiarchPageHeader
        kicker="Quality & assurance"
        title="Quality you can trace"
        intro="Quality is controlled at the source and verified at every step. From farm audits to lab testing and tracked logistics, every shipment is documented, inspected and accountable."
      />
      <DiarchQuality />
      <DiarchFooter />
    </>
  );
}
