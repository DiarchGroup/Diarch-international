"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ClipboardCheck, Microscope, Truck } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;
const GREEN = "#3A5226";

const steps: { step: string; title: string; body: string; icon: React.ComponentType<{ className?: string }> }[] = [
  {
    step: "01",
    title: "Source verification",
    body: "Every grower and supplier is audited and onboarded before a single shipment. We control quality at origin.",
    icon: ShieldCheck,
  },
  {
    step: "02",
    title: "Pre-shipment inspection",
    body: "Each lot is graded, weighed and documented against the buyer's spec before it leaves the warehouse.",
    icon: ClipboardCheck,
  },
  {
    step: "03",
    title: "Lab testing",
    body: "Independent labs verify purity, moisture, pesticide residue and contaminants on a per-batch basis.",
    icon: Microscope,
  },
  {
    step: "04",
    title: "Tracked logistics",
    body: "Cold-chain and container conditions are monitored end to end, with full traceability to delivery.",
    icon: Truck,
  },
];

const certs = ["ISO 22000", "HACCP", "GlobalG.A.P.", "Organic (EU/USDA)", "Halal", "Phytosanitary"];

const DiarchQuality = () => {
  return (
    <section
      className="relative w-full overflow-hidden px-4 pb-28 pt-4 sm:px-6 md:px-10 md:pb-36"
      style={{ backgroundColor: "#E1E0CC" }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Process steps */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
                className="flex flex-col gap-4 rounded-[2rem] border p-8 md:p-10"
                style={{ borderColor: "rgba(58,82,38,0.25)" }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ backgroundColor: GREEN, color: "#E1E0CC" }}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-5xl font-medium tracking-tight text-black/15">{s.step}</span>
                </div>
                <h3 className="text-2xl font-medium tracking-[-0.03em] text-black sm:text-3xl">{s.title}</h3>
                <p className="max-w-sm text-sm leading-relaxed text-black/60">{s.body}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        {/* <div className="mt-16 rounded-[2rem] p-8 md:p-12" style={{ backgroundColor: GREEN }}>
          <span className="text-xs font-medium uppercase tracking-[0.25em]" style={{ color: "rgba(225,224,204,0.5)" }}>
            Certifications
          </span>
          <div className="mt-6 flex flex-wrap gap-3">
            {certs.map((c, i) => (
              <motion.span
                key={c}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
                className="rounded-full border px-5 py-2 text-sm"
                style={{ borderColor: "rgba(225,224,204,0.3)", color: "#E1E0CC" }}
              >
                {c}
              </motion.span>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
};

export { DiarchQuality };
