"use client";

import { motion } from "framer-motion";
import { Download, Leaf, MapPin, ScrollText } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;
const GREEN = "#3A5226";

const pillars: {
  title: string;
  body: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    title: "Sourced at origin",
    body: "We buy direct from growers and cooperatives across India's primary belts — selecting each region for the crop it does best. No middle layers, no blended provenance.",
    icon: MapPin,
  },
  {
    title: "Authenticity guaranteed",
    body: "Every lot carries documented traceability from farm to container — origin, harvest, grade and batch. What is on the spec sheet is what ships.",
    icon: ScrollText,
  },
  {
    title: "Natural, never adulterated",
    body: "Single-origin, single-crop product. Independent labs verify purity, moisture and residue per batch so colour, aroma and potency are the real thing.",
    icon: Leaf,
  },
];

const DiarchSourcing = () => {
  return (
    <section
      className="relative w-full overflow-hidden px-4 py-20 sm:px-6 md:px-10 md:py-28"
      style={{ backgroundColor: "#E1E0CC" }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-black/50">
            Sourcing &amp; authenticity
          </span>
          <h2
            className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl"
            style={{ color: "#000000" }}
          >
            Honest product, traceable to the farm.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-black/60 md:text-lg">
            Diarch International controls quality where it begins — at the source.
            We work hand in hand with the farmers who grow our grains, produce,
            spices and pulses, then grade, test and document every lot before it
            leaves the country. The result is product you can sell with
            confidence: authentic, single-origin and exactly to spec.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
                className="flex flex-col gap-4 rounded-[2rem] border p-8"
                style={{ borderColor: "rgba(58,82,38,0.25)" }}
              >
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: GREEN, color: "#E1E0CC" }}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-2xl font-medium tracking-[-0.03em] text-black">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-black/60">{p.body}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Catalog download */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] p-8 md:flex-row md:items-center md:p-12"
          style={{ backgroundColor: GREEN }}
        >
          <div>
            <h3
              className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl"
              style={{ color: "#E1E0CC" }}
            >
              Full product catalog
            </h3>
            <p className="mt-2 max-w-md text-sm" style={{ color: "rgba(225,224,204,0.7)" }}>
              Grades, specifications, packaging and origin details for our complete
              range — in one document.
            </p>
          </div>
          <a
            href="/diarch-catalog.pdf"
            download
            className="inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform hover:scale-105"
            style={{ backgroundColor: "#E1E0CC", color: GREEN }}
          >
            <Download className="h-4 w-4" />
            Download catalog (PDF)
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export { DiarchSourcing };
export default DiarchSourcing;
