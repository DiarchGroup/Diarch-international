import type { Metadata } from "next";

import { DiarchHeroMarkets } from "@/components/ui/diarch-hero-markets";
import { DiarchPageHeader } from "@/components/ui/diarch-page-header";
import { DiarchMarkets } from "@/components/ui/diarch-markets";
import { DiarchNetworkGlobe } from "@/components/ui/diarch-network-globe";
import { DiarchFooter } from "@/components/ui/diarch-footer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Export Markets",
  description: "Forty-plus destination markets across five continents, served reliably by Diarch International.",
  path: "/markets",
  image: "/heroMarkets.jpg",
});

export default function MarketsPage() {
  return (
    <>
      <DiarchHeroMarkets />
      <DiarchPageHeader
        kicker="Markets we serve"
        title="Trade that crosses borders"
        intro="From the Gulf to Europe, Asia, Africa and the Americas, our network moves goods across borders with reliability and transparency at every port of call."
      />
      <DiarchNetworkGlobe />
      <DiarchMarkets />
      <DiarchFooter />
    </>
  );
}
