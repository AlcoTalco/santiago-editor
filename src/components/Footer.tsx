import type { PortfolioCopy } from "@/lib/portfolio-copy";

type FooterProps = {
  copy: PortfolioCopy["footer"];
};

export function Footer({ copy }: FooterProps) {
  return (
    <footer
      className="relative overflow-hidden text-neutral-950"
      style={{ background: "oklch(1 0 0)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0 0 0 / 0.06), transparent)" }}
      />
      <div className="relative mx-auto flex max-w-6xl items-center justify-center px-6 py-14">
        <a
          href="https://www.instagram.com/santiagocuestiona"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-neutral-800 transition-colors hover:text-neutral-950"
        >
          <span className="relative">
            {copy.instagram}
            <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[oklch(0.58_0.16_58)] transition-all duration-300 group-hover:w-full" />
          </span>
        </a>
      </div>
    </footer>
  );
}
