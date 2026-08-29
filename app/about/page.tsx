import type { Metadata } from "next";

import { DiarchHeroAbout } from "@/components/ui/diarch-hero-about";
import { DiarchPageHeader } from "@/components/ui/diarch-page-header";
import { DiarchFooter } from "@/components/ui/diarch-footer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Diarch International — Indian Agri-Commodity Exporter",
  description:
    "Diarch International is a Delhi-based agri-commodity exports house shipping grains, spices, pulses, and produce to 40+ markets worldwide.",
  path: "/about",
  image: "/heroAbout.jpg",
});

export default function AboutPage() {
  return (
    <>
      <DiarchHeroAbout />
      <DiarchPageHeader
        kicker="Who we are"
        title="A house built on borders, harvests and handshakes"
        intro="Diarch International is a global exports house bridging trusted Indian producers and discerning markets. From farm to freight, we move grains, spices, pulses and produce across borders with reliability, transparency and care at every link of the chain."
      />
      <section className="w-full px-4 pb-24 sm:px-6 md:px-10 md:pb-32" style={{ backgroundColor: "#E1E0CC" }}>
        <div className="mx-auto max-w-6xl border-t border-black/10 pt-10">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-black/65">
            Head office
          </span>
          <div className="mt-4 flex flex-col gap-1 text-base text-black sm:text-lg">
            <span>Diarch International, Plot No 12, Community Center, Okhla Phase One, New Delhi 110020, India</span>
            <span>
              <a href="tel:+919229266955" className="hover:underline">+91 92292 66955</a>
              {" · "}
              <a href="mailto:info@diarchinternational.com" className="hover:underline">info@diarchinternational.com</a>
            </span>
          </div>
        </div>
      </section>
      <DiarchFooter />
    </>
  );
}
