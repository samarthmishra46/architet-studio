"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { hero, tour } from "@/lib/content";

const SLIDE_MS = 4500;

export function VideoTour() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + tour.length) % tour.length), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  useEffect(() => {
    if (!open || paused) return;
    const t = setTimeout(() => go(1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [open, paused, index, go]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIndex(0);
          setPaused(false);
          setOpen(true);
        }}
        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-ink text-left"
        aria-label="Play the project walkthrough"
      >
        <Image
          src="/images/hero.jpg"
          alt="A hotel courtyard and pool at dusk"
          fill
          preload
          sizes="(min-width: 1024px) 580px, 100vw"
          className="object-cover opacity-70 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-80"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/20" />
        <span className="absolute inset-0 grid place-items-center">
          <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white shadow-xl transition-transform duration-300 group-hover:scale-110">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.2s]" />
            <svg viewBox="0 0 24 24" className="relative ml-1 h-6 w-6 fill-ink" aria-hidden>
              <path d="M8 5.5v13a.5.5 0 0 0 .77.42l10.2-6.5a.5.5 0 0 0 0-.84L8.77 5.08A.5.5 0 0 0 8 5.5Z" />
            </svg>
          </span>
        </span>
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-4 py-3 text-[11px] text-white/80">
          <span>{hero.videoCaption}</span>
          <span className="shrink-0 tabular-nums">0:{String(Math.round((tour.length * SLIDE_MS) / 1000)).padStart(2, "0")}</span>
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project walkthrough"
          className="fixed inset-0 z-50 flex flex-col bg-ink/95 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white/80 sm:px-8">
            <span className="text-[12px] uppercase tracking-[0.14em]">
              Walkthrough · {index + 1} / {tour.length}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full text-2xl leading-none hover:bg-white/10"
              aria-label="Close"
            >
              ×
            </button>
          </div>

          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            {tour.map((s, i) => (
              <div
                key={s.src}
                className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden={i !== index}
              >
                <Image
                  src={s.src}
                  alt={s.caption}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  style={
                    i === index && !paused
                      ? { animation: `kenburns ${SLIDE_MS + 1500}ms ease-out forwards` }
                      : undefined
                  }
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
              aria-label="Previous"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
              aria-label="Next"
            >
              →
            </button>
          </div>

          <div
            className="flex flex-col gap-3 px-5 pb-6 pt-4 sm:flex-row sm:items-center sm:justify-between sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-[14px] text-white/85">{tour[index].caption}</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="rounded-[3px] border border-white/20 px-3 py-1.5 text-[12px] text-white/80 hover:bg-white/10"
              >
                {paused ? "Play" : "Pause"}
              </button>
              <div className="flex gap-1.5">
                {tour.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-rust-light" : "w-1.5 bg-white/30 hover:bg-white/60"}`}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
