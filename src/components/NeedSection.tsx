import { motion } from "framer-motion";

import type { PortfolioCopy } from "@/lib/portfolio-copy";

type NeedSectionProps = {
  copy: PortfolioCopy["need"];
};

export function NeedSection({ copy }: NeedSectionProps) {
  return (
    <section
      className="relative -mt-16 overflow-hidden px-5 pb-24 pt-36 text-neutral-950 sm:px-6 sm:pb-32 sm:pt-44"
      style={{
        background: "linear-gradient(180deg, oklch(1 0 0) 0%, oklch(0.992 0 0) 100%)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28"
        style={{
          background:
            "linear-gradient(180deg, oklch(1 0 0 / 0.96), oklch(1 0 0 / 0))",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 100%, oklch(1 0 0 / 0.86), transparent 42%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-neutral-500">
            {copy.eyebrow}
          </p>
          <h2 className="mt-5 text-[42px] font-semibold leading-[1.02] text-neutral-950 sm:text-[64px] md:text-[76px]">
            {copy.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
            {copy.intro}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[1.75rem] border border-neutral-200/80 bg-white/78 p-7 shadow-[0_24px_78px_-52px_oklch(0_0_0_/_0.28)] backdrop-blur-md sm:p-9"
        >
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.78 0.13 60 / 0.42), transparent)",
            }}
          />
          <p className="text-3xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
            {copy.accent}
          </p>
          <div className="mt-8 grid gap-3">
            {copy.points.map((point, index) => (
              <div
              key={point}
                className="flex items-center gap-4 rounded-2xl border border-neutral-200/80 bg-white/70 px-4 py-4"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[oklch(0.78_0.13_60_/_0.12)] font-mono text-xs font-semibold text-[oklch(0.58_0.16_58)]">
                  0{index + 1}
                </span>
                <p className="font-medium text-neutral-800">{point}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
