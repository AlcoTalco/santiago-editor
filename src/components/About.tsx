import { motion } from "framer-motion";

import type { PortfolioCopy } from "@/lib/portfolio-copy";

type AboutProps = {
  copy: PortfolioCopy["about"];
};

export function About({ copy }: AboutProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-24 text-neutral-950 sm:py-32"
      style={{ background: "var(--gradient-light)" }}
    >
      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-neutral-500">{copy.eyebrow}</p>
          <h2 className="font-display mt-5 text-[44px] leading-[1.04] text-gradient-ink sm:text-[68px]">
            {copy.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[1.75rem] border border-neutral-200/80 bg-white/72 p-7 shadow-[0_22px_70px_-45px_oklch(0_0_0_/_0.36)] backdrop-blur-md sm:p-9"
        >
          <p className="text-base leading-8 text-neutral-600 sm:text-lg">{copy.body}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {copy.points.map((point) => (
              <span
                key={point}
                className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700"
              >
                {point}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
