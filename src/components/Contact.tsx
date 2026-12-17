"use client";

import { motion } from "framer-motion";
import { useState } from "react";

import type { PortfolioCopy } from "@/lib/portfolio-copy";

type ContactProps = {
  copy: PortfolioCopy["contact"];
};

export function Contact({ copy }: ContactProps) {
  const [copied, setCopied] = useState(false);
  
  const handleEmailClick = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent propagation of the click
    try {
      await navigator.clipboard.writeText("demo@example.invalid");
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2500); // 2.5 seconds as proposed in the plan
    } catch (err) {
      console.error("Failed to copy email: ", err);
    }
  };

  return (
    <section id="contact" className="relative px-4 pb-20 pt-8" style={{ background: "oklch(1 0 0)", perspective: "1200px" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ rotateX: -3, scale: 1.01, transition: { duration: 0.4, ease: "easeOut" } }}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-white px-8 py-20 sm:px-16 sm:py-28"
        style={{
          boxShadow:
            "0 1px 2px oklch(0 0 0 / 0.04), 0 30px 60px -20px oklch(0 0 0 / 0.12), 0 60px 120px -40px oklch(0 0 0 / 0.18)",
          border: "1px solid oklch(0 0 0 / 0.04)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* subtle inner highlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, oklch(0 0 0 / 0.08), transparent)" }}
        />

        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">
            {copy.eyebrow}
          </p>
          <h2 className="font-display mt-5 text-[44px] leading-[1] sm:text-[72px] md:text-[88px] text-gradient-ink">
            {copy.titleLine1}<br />
            {copy.titleLine2}{" "}
            <span className="font-serif-italic font-normal" style={{ letterSpacing: "-0.03em" }}>
              {copy.titleAccent}
            </span>
          </h2>

          <div className="mt-12 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row">
            <a
              href="https://www.instagram.com/santiagocuestiona"
              target="_blank" rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
              style={{ background: "var(--gradient-cta)", boxShadow: "var(--shadow-cta)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              {copy.instagram}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
            <button
              type="button"
              onClick={handleEmailClick}
              className={`inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-8 py-4 text-base font-semibold text-neutral-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-900 ${copied ? "bg-neutral-900 text-white" : ""}`}
            >
              {copied ? copy.emailCopied : copy.email}
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
