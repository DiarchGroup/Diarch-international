"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;
// const GREEN = "#3A5226";

const values: { title: string; body: string }[] = [
  { title: "Transparency", body: "Every shipment is documented end to end. Our partners always know exactly what they are getting." },
  { title: "Reliability", body: "We deliver what was promised, on time and in full — across borders and seasons." },
  { title: "Care", body: "From the grower to the port, we treat each link of the chain with the same diligence." },
];

const DiarchValues = () => {
  return (
    <section
      className="relative w-full overflow-hidden px-4 py-24 sm:px-6 md:px-10 md:py-32"
      style={{ backgroundColor: "#E1E0CC" }}
    >
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.4] mix-blend-overlay" />
      <div className="relative mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="max-w-2xl text-3xl font-medium leading-[0.95] tracking-[-0.04em] sm:text-4xl md:text-5xl"
          style={{ color: "#000000" }}
        >
          What holds the chain together
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              className="flex flex-col gap-3 border-t pt-6"
              style={{ borderColor: "rgba(225,224,204,0.2)" }}
            >
              <span className="text-2xl font-medium tracking-[-0.02em]" style={{ color: "#000000" }}>
                {v.title}
              </span>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.65)" }}>
                {v.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { DiarchValues };
