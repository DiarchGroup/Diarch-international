"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

interface CategoryHeaderProps {
  kicker: string;
  title: string;
  intro: string;
}

/* Same look as DiarchPageHeader, but renders the page's single H1 —
   used on routes that have no full-bleed hero section above them. */
const DiarchCategoryHeader = ({ kicker, title, intro }: CategoryHeaderProps) => {
  return (
    <section
      className="relative w-full overflow-hidden px-4 pb-12 pt-32 sm:px-6 md:px-10 md:pb-16 md:pt-40"
      style={{ backgroundColor: "#E1E0CC" }}
    >
      <div className="mx-auto max-w-6xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-xs font-medium uppercase tracking-[0.3em] text-black/45"
        >
          {kicker}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="mt-4 max-w-4xl text-4xl font-medium leading-[0.9] tracking-[-0.05em] text-black sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="mt-6 max-w-2xl text-sm leading-relaxed text-black/60 sm:text-base"
        >
          {intro}
        </motion.p>
      </div>
    </section>
  );
};

export { DiarchCategoryHeader };
