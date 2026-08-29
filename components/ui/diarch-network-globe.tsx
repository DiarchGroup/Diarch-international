"use client";

import { motion } from "framer-motion";

import Globe from "@/components/ui/lightswind-globe";

const EASE = [0.16, 1, 0.3, 1] as const;

/* Brand palette as hex; the globe normalizes these internally. */
const GREEN = "#3A5226"; // markers
const SAGE = "#C7C8B3"; // land base so it reads on cream
const CREAM = "#E1E0CC"; // glow

const lanes: { lane: string; detail: string }[] = [
  { lane: "India → Europe", detail: "London · Rotterdam · Hamburg" },
  { lane: "India → Asia", detail: "Singapore · Port Klang · Hai Phong" },
  { lane: "India → Africa", detail: "Mombasa · Lagos · Alexandria" },
  { lane: "India → USA", detail: "New York · Santos · Montréal" },
];

const DiarchNetworkGlobe = () => {
  return (
    <section
      className="relative w-full overflow-hidden px-4 pb-28 pt-4 sm:px-6 md:px-10 md:pb-36"
      style={{ backgroundColor: "#E1E0CC" }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* Left — context + lanes */}
        <div className="order-2 md:order-1">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-xs font-medium uppercase tracking-[0.3em] text-black/65"
          >
            Live network
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="mt-4 max-w-md text-3xl font-medium leading-[0.95] tracking-[-0.04em] text-black sm:text-4xl md:text-5xl"
          >
            One hub, every shore
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="mt-5 max-w-md text-sm leading-relaxed text-black/60 sm:text-base"
          >
            Our network of routes connects India to over 40 key markets across the globe, with more on the way. Each lane is a direct connection, without middlemen or detours, so you can count on reliability and transparency at every port of call. 
          </motion.p>

          <div className="mt-9 flex flex-col">
            {lanes.map((l, i) => (
              <motion.div
                key={l.lane}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
                className="flex items-center justify-between gap-4 border-t py-4"
                style={{ borderColor: "rgba(58,82,38,0.2)" }}
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-base font-medium tracking-[-0.01em] text-black">
                    {l.lane}
                  </span>
                  <span className="text-xs text-black/50">{l.detail}</span>
                </div>
                <span
                  aria-hidden
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: "#3A5226" }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right — globe */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
          className="order-1 w-full md:order-2"
        >
          <div className="mx-auto flex w-full max-w-lg items-center justify-center">
            <Globe
              className="max-w-105 max-h-105"
              theta={0.4}
              markerColor={GREEN}
              baseColor={SAGE}
              glowColor={CREAM}
              dark={0}
              mapBrightness={6}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export { DiarchNetworkGlobe };
