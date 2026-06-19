"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;
const GREEN = "#3A5226";

const regions: { name: string; countries: string; share: string }[] = [
  { name: "Middle East", countries: "UAE · Saudi Arabia · Qatar · Oman", share: "32%" },
  { name: "Europe", countries: "UK · Netherlands · Germany · Spain", share: "26%" },
  { name: "South & East Asia", countries: "Singapore · Malaysia · Vietnam", share: "21%" },
  { name: "Africa", countries: "Kenya · Nigeria · Egypt · South Africa", share: "13%" },
  { name: "Americas", countries: "USA · Canada · Brazil", share: "8%" },
];

const stats: { value: string; label: string }[] = [
  { value: "40+", label: "Destination markets" },
  { value: "120k", label: "Tonnes shipped / yr" },
  { value: "18", label: "Active port lanes" },
  { value: "99.2%", label: "On-time delivery" },
];

const DiarchMarkets = () => {
  return (
    <section
      className="relative w-full overflow-hidden px-4 pb-28 pt-4 sm:px-6 md:px-10 md:pb-36"
      style={{ backgroundColor: "#E1E0CC" }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Stat band */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] md:grid-cols-4"
          style={{ backgroundColor: "rgba(58,82,38,0.18)" }}>
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
              className="flex flex-col gap-1 p-8"
              style={{ backgroundColor: "#E1E0CC" }}
            >
              <span className="text-4xl font-medium tracking-tight text-black sm:text-5xl">{s.value}</span>
              <span className="text-xs uppercase tracking-[0.15em] text-black/45">{s.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Regions list */}
        <div className="mt-16">
          <h2 className="mb-8 text-2xl font-medium tracking-[-0.03em] text-black sm:text-3xl">
            Where our goods land
          </h2>
          <div className="flex flex-col">
            {regions.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
                className="flex items-center justify-between gap-4 border-t py-6"
                style={{ borderColor: "rgba(58,82,38,0.2)" }}
              >
                <div className="flex flex-col gap-1">
                  <span className="text-xl font-medium tracking-[-0.02em] text-black sm:text-2xl">{r.name}</span>
                  <span className="text-sm text-black/50">{r.countries}</span>
                </div>
                <span
                  className="shrink-0 rounded-full px-4 py-1.5 text-sm font-medium"
                  style={{ backgroundColor: GREEN, color: "#E1E0CC" }}
                >
                  {r.share}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { DiarchMarkets };
