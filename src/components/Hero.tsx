import { AnimatePresence, motion } from "framer-motion";
import { Home } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type { Language, PortfolioCopy } from "@/lib/portfolio-copy";

const reelSrc = "https://portfolio-santiago-editor.vercel.app/videos/portfolio-terminado.mp4";
const reelPoster = "https://portfolio-santiago-editor.vercel.app/images/hero/reel-poster-1280.webp";
const reelPosterSrcSet =
  "https://portfolio-santiago-editor.vercel.app/images/hero/reel-poster-640.webp 640w, https://portfolio-santiago-editor.vercel.app/images/hero/reel-poster-1280.webp 1280w";

type HeroProps = {
  copy: PortfolioCopy["hero"];
  nav: PortfolioCopy["nav"];
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export function Hero({ copy, nav, language, onLanguageChange }: HeroProps) {
  const reelVideoRef = useRef<HTMLVideoElement>(null);
  const [isReelOpen, setIsReelOpen] = useState(false);
  const [reelError, setReelError] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navItems = [
    { label: nav.work, href: "#work" },
    { label: nav.services, href: "#services" },
    { label: nav.contact, href: "#contact" },
  ];

  const playReel = () => {
    setReelError(false);
    setIsReelOpen(true);
  };

  const closeReel = () => {
    reelVideoRef.current?.pause();
    setIsReelOpen(false);
  };

  useEffect(() => {
    if (!isReelOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeReel();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    requestAnimationFrame(() => {
      void reelVideoRef.current?.play().catch(() => undefined);
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isReelOpen]);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 18);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden grain"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, oklch(0 0 0 / 0.58), transparent 24%, transparent 76%, oklch(0 0 0 / 0.58)), radial-gradient(ellipse at 50% 42%, oklch(0.78 0.13 60 / 0.2), transparent 58%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-32"
        style={{ background: "linear-gradient(180deg, oklch(0 0 0 / 0.7), transparent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[300px]"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, oklch(0.18 0.035 58 / 0.18) 32%, oklch(0.66 0.09 66 / 0.22) 62%, var(--cream) 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[-120px] h-[360px] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 28%, oklch(0.78 0.13 60 / 0.24), transparent 58%)",
        }}
      />

      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 sm:px-4 ${
            isScrolled
              ? "border border-white/14 bg-neutral-950/45 shadow-[0_18px_60px_oklch(0_0_0_/_0.22)] backdrop-blur-2xl"
              : "border border-white/8 bg-white/[0.025] backdrop-blur-sm"
          }`}
        >
          <a
            href="#home"
            aria-label={nav.home}
            className="grid h-10 w-10 place-items-center rounded-full border border-[oklch(0.78_0.13_60_/_0.28)] bg-[oklch(0.78_0.13_60_/_0.08)] text-[oklch(0.78_0.13_60)] shadow-[0_0_28px_oklch(0.78_0.13_60_/_0.18)] transition-all hover:-translate-y-0.5 hover:border-[oklch(0.78_0.13_60_/_0.55)] hover:bg-[oklch(0.78_0.13_60_/_0.14)] hover:shadow-[0_0_40px_oklch(0.78_0.13_60_/_0.28)]"
          >
            <Home size={18} strokeWidth={2.1} />
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative text-sm font-medium text-white/72 transition-colors hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[oklch(0.78_0.13_60)] opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="grid grid-cols-2 rounded-full border border-white/10 bg-black/12 p-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/52 backdrop-blur-md">
              {(["en", "es"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onLanguageChange(item)}
                  className={`rounded-full px-2.5 py-1.5 transition-all ${
                    language === item
                      ? "bg-[oklch(0.78_0.13_60_/_0.18)] text-[oklch(0.86_0.12_70)] shadow-[0_0_18px_oklch(0.78_0.13_60_/_0.16)]"
                      : "hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <a
              href="#contact"
              className="rounded-full border border-white/12 bg-white/[0.035] px-4 py-2.5 text-sm font-semibold text-white/84 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[oklch(0.78_0.13_60_/_0.45)] hover:text-white sm:px-5"
            >
              {nav.cta}
            </a>
          </div>
        </div>
      </header>

      <div className="pointer-events-none absolute left-6 top-[48%] z-10 hidden -translate-y-1/2 xl:block">
        <p className="font-mono text-xs uppercase leading-6 tracking-[0.24em] text-[oklch(0.78_0.13_60_/_0.48)]">
          {copy.sideLeft.map((item) => (
            <span key={item}>
              {item}
              <br />
            </span>
          ))}
        </p>
        <p className="mt-6 max-w-[180px] font-mono text-[11px] leading-5 text-white/18">
          render.timeline(&#123;
          <br />
          &nbsp;&nbsp;pace: "sharp",
          <br />
          &nbsp;&nbsp;audio: "clean"
          <br />
          &#125;)
        </p>
      </div>

      <div className="pointer-events-none absolute right-6 top-[48%] z-10 hidden -translate-y-1/2 text-right xl:block">
        <p className="font-mono text-xs uppercase leading-6 tracking-[0.24em] text-[oklch(0.78_0.13_60_/_0.48)]">
          {copy.sideRight.map((item) => (
            <span key={item}>
              {item}
              <br />
            </span>
          ))}
        </p>
        <p className="mt-6 max-w-[190px] font-mono text-[11px] leading-5 text-white/18">
          cut_01.mov
          <br />
          color.pass
          <br />
          final_export.mp4
        </p>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-6 pt-24 sm:px-6 sm:pt-28 lg:px-8">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[oklch(0.78_0.13_60_/_0.2)] bg-black/20 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[oklch(0.78_0.13_60)] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rotate-45 bg-current" />
          {copy.badge}
        </div>

        <h1 className="relative mt-4 overflow-visible pb-[0.18em] font-display text-center text-[52px] leading-[1.04] text-white sm:text-[86px] md:text-[116px] xl:text-[132px]">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 blur-3xl opacity-70"
            style={{
              background:
                "radial-gradient(ellipse at center, oklch(0.85 0.14 65 / 0.48), oklch(0.78 0.13 60 / 0.16) 42%, transparent 72%)",
            }}
          />
          <span className="inline-block overflow-visible pb-[0.28em]">
            <span
              className="relative inline-block overflow-visible pb-[0.18em] pr-[0.03em] text-gradient-light"
              style={{
                filter:
                  "drop-shadow(0 1px 0 oklch(1 0 0 / 0.46)) drop-shadow(0 0 44px oklch(0.9 0.13 70 / 0.42)) drop-shadow(0 0 112px oklch(0.78 0.13 60 / 0.34))",
              }}
            >
              {copy.title}
            </span>
          </span>
        </h1>

        <p className="mx-auto -mt-1 max-w-xl text-center text-sm font-light tracking-tight text-white/58 sm:text-base">
          {copy.subtitle}
        </p>

        <div className="group relative mx-auto mt-5 aspect-video w-full max-w-5xl">
          <div
            aria-hidden
            className="absolute -inset-x-10 -bottom-12 h-36 rounded-full blur-3xl opacity-80 transition-opacity duration-700 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(closest-side, oklch(0.78 0.13 60 / 0.42), oklch(0.97 0.018 78 / 0.12) 56%, transparent)",
            }}
          />
          <div
            className="relative h-full w-full overflow-hidden rounded-[1.6rem] ring-1 ring-[oklch(0.78_0.13_60_/_0.32)] transition-transform duration-700 group-hover:scale-[1.008]"
            style={{ boxShadow: "var(--shadow-hero)" }}
          >
            <img
              src={reelPoster}
              srcSet={reelPosterSrcSet}
              sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1280px) calc(100vw - 48px), 1024px"
              width="1280"
              height="720"
              alt="Santiago Editor reel preview"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
            <button
              type="button"
              aria-label={copy.playLabel}
              onClick={playReel}
              className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white sm:h-20 sm:w-20"
              style={{ boxShadow: "0 10px 40px oklch(0 0 0 / 0.4)" }}
            >
              <svg width="22" height="26" viewBox="0 0 22 26" fill="none" aria-hidden>
                <path d="M21 11.27a2 2 0 0 1 0 3.46L4 24.66A2 2 0 0 1 1 22.93V3.07A2 2 0 0 1 4 1.34L21 11.27Z" fill="#0a0a0a" />
              </svg>
            </button>
          </div>
        </div>

        <div className="mx-auto mt-3 hidden w-full max-w-5xl grid-cols-3 text-[11px] uppercase tracking-[0.18em] text-white/36 sm:grid">
          <p className="text-left">
            <span className="text-[oklch(0.78_0.13_60)]">.</span> {copy.metadataLeft}
          </p>
          <p className="text-center font-mono">
            {copy.metadataCenter}
          </p>
          <p className="text-right">
            {copy.metadataRight}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {isReelOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Santiago Editor reel fullscreen player"
            className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-black px-4 py-5 text-white sm:px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
            onClick={closeReel}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, oklch(0.78 0.13 60 / 0.16), transparent 58%), linear-gradient(180deg, oklch(0 0 0 / 0.55), oklch(0 0 0 / 0.96))",
              }}
            />

            <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[oklch(0.78_0.13_60)]">
                  {copy.modalEyebrow}
                </p>
                <p className="mt-1 hidden text-xs text-white/42 sm:block">
                  {copy.modalHint}
                </p>
              </div>
              <button
                type="button"
                onClick={closeReel}
                className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/88 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/16 hover:text-white"
              >
                {copy.modalExit}
              </button>
            </div>

            <motion.div
              className="relative z-0 w-full max-w-7xl"
              initial={{ scale: 0.76, y: 46, filter: "blur(10px)" }}
              animate={{ scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ scale: 0.84, y: 28, filter: "blur(8px)" }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              {reelError ? (
                <div className="relative mx-auto aspect-video max-h-[82svh] w-full overflow-hidden rounded-[1.4rem] bg-black shadow-[0_40px_120px_oklch(0_0_0_/_0.72)] ring-1 ring-white/12">
                  <img
                    src={reelPoster}
                    srcSet={reelPosterSrcSet}
                    sizes="100vw"
                    width="1280"
                    height="720"
                    alt=""
                    className="h-full w-full object-cover opacity-45"
                  />
                  <p className="absolute inset-0 grid place-items-center px-6 text-center text-sm font-medium text-white/88 sm:text-base">
                    {copy.videoError}
                  </p>
                </div>
              ) : (
                <video
                  ref={reelVideoRef}
                  src={reelSrc}
                  poster={reelPoster}
                  preload="metadata"
                  autoPlay
                  playsInline
                  controls
                  onError={() => setReelError(true)}
                  className="mx-auto max-h-[82svh] w-full rounded-[1.4rem] object-contain shadow-[0_40px_120px_oklch(0_0_0_/_0.72)] ring-1 ring-white/12"
                />
              )}
            </motion.div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-4 pb-5 text-center sm:px-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/34">
                {copy.modalFooter}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
