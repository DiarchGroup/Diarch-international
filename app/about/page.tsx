import type { Metadata } from "next";

import { DiarchHero } from "@/components/ui/diarch-hero";
import { DiarchAbout } from "@/components/ui/diarch-about";
import { DiarchValues } from "@/components/ui/diarch-values";
import { DiarchFooter } from "@/components/ui/diarch-footer";

export const metadata: Metadata = {
  title: "About · Diarch International",
  description: "A global exports house rooted in trust, built for the world.",
};

export default function AboutPage() {
  return (
    <>
      <DiarchHero />
      <DiarchAbout />
      <DiarchValues />
      <DiarchFooter />
    </>
  );
}
