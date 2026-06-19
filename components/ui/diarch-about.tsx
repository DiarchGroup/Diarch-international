"use client";

import { motion, useInView } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";

import homeabout1 from "@/public/homeabout1.jpg";
import homeabout2 from "@/public/homeabout2.jpg";


/* ---------------- types ---------------- */
interface AboutRow {
  kicker: string;
  title: string;
  body: string;
  stats: { value: string; label: string }[];
  image: StaticImageData;
  imageAlt: string;
}

const rows: AboutRow[] = [
  {
    kicker: "Who we are",
    title: "Rooted in trust, built for the world",
    body: "Diarch International is a global exports house bridging trusted producers and discerning markets. From farm to freight, we move goods across borders with reliability, transparency and care at every link of the chain.",
    stats: [
      { value: "40+", label: "Markets served" },
      { value: "12yr", label: "On the ground" },
    ],
    image: homeabout1,
    imageAlt: "Diarch produce ready for export",
  },
  {
    kicker: "How we work",
    title: "Quality you can trace, partners you can count on",
    body: "We work directly with growers and certified suppliers, controlling quality at the source. Every shipment is documented, inspected and tracked so our partners receive exactly what was promised, on time and in full.",
    stats: [
      { value: "100%", label: "Source-verified" },
      { value: "24/7", label: "Shipment tracking" },
    ],
    image: homeabout2,
    imageAlt: "Diarch logistics and quality control",
  },
];

/* ---------------- single row ---------------- */
const Row = ({ row, flip }: { row: AboutRow; flip: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16"
    >
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: flip ? 60 : -60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9, ease }}
        className={`relative ${flip ? "lg:order-2" : "lg:order-1"}`}
      >
        <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-20px_rgba(20,30,15,0.45)]">
          <Image
            src={row.image}
            alt={row.imageAlt}
            fill
            placeholder="blur"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
          />
          <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.5] mix-blend-overlay" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
      </motion.div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: flip ? -60 : 60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.1, ease }}
        className={`flex flex-col gap-6 ${flip ? "lg:order-1" : "lg:order-2"}`}
      >
        <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-black/45">
          <span className="h-px w-8 bg-black/30" />
          {row.kicker}
        </span>

        <h3 className="text-3xl font-medium leading-[0.95] tracking-[-0.04em] text-black sm:text-4xl md:text-[2.75rem]">
          {row.title}
        </h3>

        <p className="max-w-md text-sm leading-relaxed text-black/60 sm:text-base">
          {row.body}
        </p>

        <div className="mt-2 flex gap-10">
          {row.stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <span className="text-3xl font-medium tracking-tight text-black sm:text-4xl">
                {s.value}
              </span>
              <span className="mt-1 text-xs uppercase tracking-[0.15em] text-black/45">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

/* ---------------- section ---------------- */
const DiarchAbout = () => {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-10%" });

  return (
    <section
      className="relative w-full overflow-hidden px-4 py-24 sm:px-6 md:px-10 md:py-32"
      style={{ backgroundColor: "#E1E0CC" }}
    >
      {/* Section heading */}
      <div ref={headRef} className="mx-auto mb-20 max-w-6xl md:mb-28">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-medium uppercase tracking-[0.3em] text-black/45"
        >
          About Diarch
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-3xl text-4xl font-medium leading-[0.9] tracking-[-0.05em] text-black sm:text-5xl md:text-6xl"
        >
          A house built on borders, harvests and handshakes.
        </motion.h2>
      </div>

      {/* Alternating rows */}
      <div className="mx-auto flex max-w-6xl flex-col gap-24 md:gap-36">
        {rows.map((row, i) => (
          <Row key={row.title} row={row} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
};

export { DiarchAbout };
