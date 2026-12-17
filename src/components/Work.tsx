import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import type { PortfolioCopy } from "@/lib/portfolio-copy";

const works = [
  {
    id: "01",
    fallbackTitle: "\u00bfC\u00f3mo termina la gente haciendo atrocidades?",
    img: "https://portfolio-santiago-editor.vercel.app/images/work/work-01-720.webp",
    imgSrcSet: "https://portfolio-santiago-editor.vercel.app/images/work/work-01-480.webp 480w, https://portfolio-santiago-editor.vercel.app/images/work/work-01-720.webp 720w",
    youtubeId: "BEI3vLPDSS8",
    url: "https://youtu.be/BEI3vLPDSS8",
    localVideo: "https://portfolio-santiago-editor.vercel.app/videos/\u00bfC\u00f3mo termina la gente haciendo atrocidades.mp4",
  },
  {
    id: "02",
    fallbackTitle: "\u00bfVivimos en la peor \u00e9poca?",
    img: "https://portfolio-santiago-editor.vercel.app/images/work/work-02-720.webp",
    imgSrcSet: "https://portfolio-santiago-editor.vercel.app/images/work/work-02-480.webp 480w, https://portfolio-santiago-editor.vercel.app/images/work/work-02-720.webp 720w",
    youtubeId: "mJMmUKFH-0o",
    url: "https://www.youtube.com/watch?v=mJMmUKFH-0o",
  },
  {
    id: "03",
    fallbackTitle: "\u00bfQu\u00e9 es lo mejor que pod\u00e9s hacer por tu vida?",
    img: "https://portfolio-santiago-editor.vercel.app/images/work/work-03-720.webp",
    imgSrcSet: "https://portfolio-santiago-editor.vercel.app/images/work/work-03-480.webp 480w, https://portfolio-santiago-editor.vercel.app/images/work/work-03-720.webp 720w",
    youtubeId: "SQKv8kSexCY",
    start: 151,
    url: "https://www.youtube.com/watch?v=SQKv8kSexCY&t=151s",
  },
  {
    id: "04",
    fallbackTitle: "Cada generaci\u00f3n crey\u00f3 tener la raz\u00f3n. \u00bfY la nuestra?",
    img: "https://portfolio-santiago-editor.vercel.app/images/work/work-04-720.webp",
    imgSrcSet: "https://portfolio-santiago-editor.vercel.app/images/work/work-04-480.webp 480w, https://portfolio-santiago-editor.vercel.app/images/work/work-04-720.webp 720w",
    youtubeId: "EJ1lqJx5Y6E",
    start: 955,
    url: "https://www.youtube.com/watch?v=EJ1lqJx5Y6E&t=955s",
  },
  {
    id: "05",
    fallbackTitle: "\u00bfPor qu\u00e9 fracasar\u00edas si tuvieras \u00e9xito hoy?",
    img: "https://portfolio-santiago-editor.vercel.app/images/work/work-05-720.webp",
    imgSrcSet: "https://portfolio-santiago-editor.vercel.app/images/work/work-05-480.webp 480w, https://portfolio-santiago-editor.vercel.app/images/work/work-05-720.webp 720w",
    youtubeId: "duod8glfqno",
    start: 11,
    url: "https://www.youtube.com/watch?v=duod8glfqno&t=11s",
  },
  {
    id: "06",
    fallbackTitle: "\u00bfPor qu\u00e9 unos hicieron historia y otros fueron olvidados?",
    img: "https://portfolio-santiago-editor.vercel.app/images/work/work-06-720.webp",
    imgSrcSet: "https://portfolio-santiago-editor.vercel.app/images/work/work-06-480.webp 480w, https://portfolio-santiago-editor.vercel.app/images/work/work-06-720.webp 720w",
    youtubeId: "y04IHQ2P3gs",
    start: 169,
    url: "https://www.youtube.com/watch?v=y04IHQ2P3gs&t=169s",
  },
];

type WorkProps = {
  copy: PortfolioCopy["work"];
};

export function Work({ copy }: WorkProps) {
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const localizedWorks = works.map((work, index) => ({
    ...work,
    title: copy.items[index]?.title ?? work.fallbackTitle,
  }));
  const closePlayer = () => setSelectedWork(null);
  const selectWork = (work: WorkItem) => setSelectedWork(work);

  useEffect(() => {
    if (!selectedWork) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePlayer();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedWork]);

  return (
    <section
      id="work"
      className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-32"
      style={{ background: "oklch(1 0 0)" }}
    >
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-neutral-500">
            {copy.eyebrow}
          </p>
          <h2
            className="relative mx-auto mt-5 max-w-4xl text-[42px] font-semibold leading-[1.02] text-neutral-950 sm:text-[64px] md:text-[76px]"
            style={{
              filter:
                "drop-shadow(0 2px 0 oklch(1 0 0 / 0.7)) drop-shadow(0 26px 42px oklch(0 0 0 / 0.12))",
            }}
          >
            {copy.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg">
            {copy.intro}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {localizedWorks.map((work, index) => (
            <WorkCard
              key={work.id}
              work={work}
              index={index + 1}
              label={copy.watch}
              itemLabel={copy.itemLabel}
              onSelect={() => selectWork(work)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedWork && (
          <WorkPlayerModal
            work={selectedWork}
            copy={copy}
            onClose={closePlayer}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

type WorkItem = (typeof works)[number] & { title: string };

function WorkCard({
  work,
  index,
  label,
  itemLabel,
  onSelect,
}: {
  work: WorkItem;
  index: number;
  label: string;
  itemLabel: string;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative block w-full overflow-hidden rounded-[1.45rem] border border-neutral-200/80 bg-white p-3 text-left shadow-[0_24px_76px_-52px_oklch(0_0_0_/_0.42)] transition-all duration-500 hover:-translate-y-1 hover:border-neutral-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.78_0.13_60_/_0.55)] focus-visible:ring-offset-4"
    >
      <div className="relative aspect-video overflow-hidden rounded-[1.1rem] bg-[oklch(0.055_0.004_70)] shadow-[inset_0_0_0_1px_oklch(1_0_0_/_0.05)]">
        <img
          src={work.img}
          srcSet={work.imgSrcSet}
          sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1023px) calc(50vw - 44px), 390px"
          alt={work.title}
          width="720"
          height="405"
          className="relative z-10 h-full w-full object-cover transition duration-[900ms] ease-out group-hover:brightness-110"
          loading="lazy"
          decoding="async"
        />
        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/30 via-transparent to-black/8 opacity-90" />
        <span className="absolute left-4 top-4 z-30 rounded-full border border-white/16 bg-black/22 px-2.5 py-1 font-mono text-[11px] text-white/76 backdrop-blur-md">
          {String(index).padStart(2, "0")}
        </span>
      </div>

      <div className="flex min-h-[148px] flex-col justify-between gap-5 px-2 pb-2 pt-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[oklch(0.62_0.16_62)]">
            {itemLabel}
          </p>
          <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-neutral-950">
            {work.title}
          </h3>
        </div>

        <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[oklch(0.78_0.13_60_/_0.16)] bg-[oklch(0.78_0.13_60_/_0.1)] px-3 py-1.5 text-sm font-semibold text-[oklch(0.58_0.16_58)] transition-all group-hover:bg-[oklch(0.78_0.13_60_/_0.16)] group-hover:text-[oklch(0.5_0.15_54)]">
          {label}
          <ArrowIcon />
        </span>
      </div>
    </motion.button>
  );
}

function WorkPlayerModal({
  work,
  copy,
  onClose,
}: {
  work: WorkItem;
  copy: PortfolioCopy["work"];
  onClose: () => void;
}) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${copy.modalEyebrow}: ${work.title}`}
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-black px-4 py-5 text-white sm:px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
      onClick={onClose}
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
          onClick={onClose}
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
        <div className="overflow-hidden rounded-[1.4rem] bg-black shadow-[0_40px_120px_oklch(0_0_0_/_0.72)] ring-1 ring-white/12">
          {work.localVideo ? (
            <video
              src={work.localVideo}
              autoPlay
              playsInline
              controls
              className="mx-auto max-h-[82svh] w-full object-contain"
            />
          ) : (
            <div className="aspect-video w-full">
              <iframe
                src={buildEmbedUrl(work)}
                title={work.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          )}
        </div>
        <h3 className="mx-auto mt-4 max-w-4xl text-center text-lg font-semibold leading-snug text-white/92 sm:text-2xl">
          {work.title}
        </h3>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-4 pb-5 text-center sm:px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/34">
          {copy.modalFooter}
        </p>
      </div>
    </motion.div>
  );
}

function buildEmbedUrl(work: WorkItem) {
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });

  if (work.start) {
    params.set("start", String(work.start));
  }

  return `https://www.youtube.com/embed/${work.youtubeId}?${params.toString()}`;
}

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.2"
      className="transition-transform duration-300 group-hover:translate-x-1"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
