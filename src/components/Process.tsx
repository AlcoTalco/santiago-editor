import { motion } from "framer-motion";

import type { PortfolioCopy } from "@/lib/portfolio-copy";

type ProcessProps = {
  copy: PortfolioCopy["process"];
};

export function Process({ copy }: ProcessProps) {
  return (
    <section
      id="process"
      className="relative overflow-hidden px-6 py-24 text-white sm:py-32"
      style={{ background: "var(--gradient-ink)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, oklch(0.78 0.13 60 / 0.16), transparent 54%), linear-gradient(90deg, oklch(0 0 0 / 0.24), transparent 50%, oklch(0 0 0 / 0.24))",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[oklch(0.78_0.13_60)]">
              {copy.eyebrow}
            </p>
            <h2 className="font-display mt-5 text-[44px] leading-[1.04] text-white sm:text-[68px]">
              {copy.title}
            </h2>
          </div>

          <div className="grid gap-3">
            {copy.steps.map((step, index) => (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.65, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4 rounded-[1.25rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm sm:grid-cols-[80px_1fr] sm:p-6"
              >
                <p className="font-mono text-sm text-[oklch(0.78_0.13_60)]">0{index + 1}</p>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/56">{step.body}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
