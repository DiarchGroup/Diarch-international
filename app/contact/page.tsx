import type { Metadata } from "next";

import { DiarchHeroContact } from "@/components/ui/diarch-hero-contact";
import { DiarchPageHeader } from "@/components/ui/diarch-page-header";
import { DiarchContact } from "@/components/ui/diarch-contact";
import { DiarchFooter } from "@/components/ui/diarch-footer";

export const metadata: Metadata = {
  title: "Contact · Diarch International",
  description: "Tell us what you need to move and where. We respond within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <DiarchHeroContact />
      <DiarchPageHeader
        kicker="Get in touch"
        title="Let's move something"
        intro="Whether you are sourcing a single container or building a year-round supply line, our trade desk is ready to help."
      />
      <DiarchContact />
      <DiarchFooter />
    </>
  );
}
