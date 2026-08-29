"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

interface PageHeaderProps {
  kicker: string;
  title: string;
  intro: string;
}

/* Shared cream intro band used at the top of every interior page. */
const DiarchPageHeader = ({ kicker, title, intro }: PageHeaderProps) => {
  return (
    <section
      className="relative w-full overflow-hidden px-4 pb-12 pt-24 sm:px-6 md:px-10 md:pb-16 md:pt-32"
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

        {/* h2: the page's H1 is set by its hero section above this header. */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="mt-4 max-w-4xl text-4xl font-medium leading-[0.9] tracking-[-0.05em] text-black sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h2>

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

export { DiarchPageHeader, EASE };
