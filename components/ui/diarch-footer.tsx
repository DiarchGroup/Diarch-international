"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Globe } from "lucide-react";
import Link from "next/link";

const CREAM = "#E1E0CC";
const GREEN = "#3A5226";

const navGroups: { heading: string; links: string[] }[] = [
  { heading: "Company", links: ["About", "Markets", "Quality"] },
  { heading: "Products", links: ["Grains", "Produce", "Spices", "Pulses"] },
  { heading: "Connect", links: ["Contact"] },
];

/* Map known links to real routes; everything else stays on the page. */
const routes: Record<string, string> = {
  About: "/about",
  Markets: "/markets",
  Quality: "/quality",
  Contact: "/contact",
  Grains: "/products/grains",
  Produce: "/products/produce",
  Spices: "/products/spices",
  Pulses: "/products/pulses",
};

/* Decorative tropical leaf */
const Leaf = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 160" className={className} fill="none" aria-hidden>
    <path
      d="M50 158C50 158 8 120 8 64C8 24 50 2 50 2C50 2 92 24 92 64C92 120 50 158 50 158Z"
      fill={GREEN}
      opacity="0.9"
    />
    <path d="M50 150V14" stroke={CREAM} strokeWidth="2" strokeOpacity="0.35" />
    {[30, 55, 80, 105, 130].map((y) => (
      <g key={y} stroke={CREAM} strokeWidth="1.5" strokeOpacity="0.25">
        <path d={`M50 ${y} L${50 - (y / 4)} ${y + 14}`} />
        <path d={`M50 ${y} L${50 + (y / 4)} ${y + 14}`} />
      </g>
    ))}
  </svg>
);

const DiarchFooter = () => {
  return (
    <footer className="relative w-full overflow-hidden" style={{ backgroundColor: CREAM }}>
      {/* Organic green hill top */}
      <div className="relative">
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="block h-[120px] w-full sm:h-[160px] md:h-[220px]"
        >
          <path
            d="M0,220 L0,140 C160,70 320,60 480,100 C620,135 700,90 860,70 C1010,52 1120,120 1280,110 C1350,106 1400,90 1440,80 L1440,220 Z"
            fill={GREEN}
          />
        </svg>

        {/* Leaves at edges, straddling the hillline */}
        <Leaf className="absolute -left-4 bottom-2 h-28 w-16 -rotate-[18deg] sm:h-36 sm:w-20 md:h-48 md:w-28" />
        <Leaf className="absolute left-16 bottom-6 hidden h-20 w-12 rotate-[12deg] sm:block md:h-28 md:w-16" />
        <Leaf className="absolute -right-4 bottom-2 h-28 w-16 rotate-[18deg] sm:h-36 sm:w-20 md:h-48 md:w-28" />
        <Leaf className="absolute right-20 bottom-6 hidden h-20 w-12 -rotate-[12deg] sm:block md:h-28 md:w-16" />
      </div>

      {/* Footer body */}
      <div className="relative px-4 pb-10 pt-8 sm:px-6 md:px-10 md:pt-12" style={{ backgroundColor: GREEN }}>
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.4] mix-blend-overlay" />

        <div className="relative mx-auto max-w-6xl">
          {/* Top: wordmark + nav */}
          <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
            <div className="max-w-sm">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl font-medium tracking-[-0.05em] sm:text-5xl"
                style={{ color: CREAM }}
              >
                Diarch
              </motion.h2>
              <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(225,224,204,0.6)" }}>
                A global exports house connecting trusted producers with markets worldwide.
              </p>
              <div className="mt-6 flex flex-col gap-1 text-sm" style={{ color: "rgba(225,224,204,0.6)" }}>
                <span>Plot No 12, Community Center, Okhla Phase One, New Delhi 110020, India</span>
                <a href="tel:+919229266955" className="hover:underline" style={{ color: "rgba(225,224,204,0.8)" }}>
                  +91 92292 66955
                </a>
                <a href="mailto:info@diarchinternational.com" className="hover:underline" style={{ color: "rgba(225,224,204,0.8)" }}>
                  info@diarchinternational.com
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-14">
              {navGroups.map((group) => (
                <div key={group.heading} className="flex flex-col gap-3">
                  <span className="text-xs font-medium uppercase tracking-[0.2em]" style={{ color: "rgba(225,224,204,0.45)" }}>
                    {group.heading}
                  </span>
                  {group.links.map((link) => (
                    <Link
                      key={link}
                      href={routes[link] ?? "#"}
                      className="group inline-flex items-center gap-1 text-sm transition-colors"
                      style={{ color: "rgba(225,224,204,0.8)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = CREAM)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(225,224,204,0.8)")}
                    >
                      {link}
                      <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="my-8 h-px w-full" style={{ backgroundColor: "rgba(225,224,204,0.15)" }} />

          {/* Bottom bar */}
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <span className="text-xs" style={{ color: "rgba(225,224,204,0.5)" }}>
              © 2026 Diarch International · Cultivating trade across borders
            </span>
            <button
              className="group inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs transition-colors"
              style={{ borderColor: "rgba(225,224,204,0.25)", color: "rgba(225,224,204,0.8)" }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = CREAM)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(225,224,204,0.25)")}
            >
              <Globe className="h-3.5 w-3.5" />
              English
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export { DiarchFooter };
