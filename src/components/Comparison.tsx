"use client";

import Image from "next/image";
import { useState } from "react";
import { comparison } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Container, SectionTitle } from "./ui";

export function Comparison() {
  const [mode, setMode] = useState<"side" | "slider">("side");
  const [pos, setPos] = useState(50);

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle>{comparison.title}</SectionTitle>
          <div className="inline-flex rounded-[3px] border border-line bg-white p-1 text-[12px]">
            {(["side", "slider"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-[2px] px-3 py-1.5 font-medium transition-colors ${
                  mode === m ? "bg-ink text-white" : "text-muted hover:text-ink"
                }`}
              >
                {m === "side" ? "Side by side" : "Compare slider"}
              </button>
            ))}
          </div>
        </Reveal>

        {mode === "side" ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[comparison.render, comparison.built].map((img, i) => (
              <Reveal key={img.src} delay={i * 120}>
                <figure>
                  <div className="relative aspect-[3/2] overflow-hidden rounded-[3px] bg-stone">
                    <Image src={img.src} alt={img.caption} fill sizes="(min-width: 768px) 580px, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3 text-[13px] font-semibold">{img.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-8">
            <div className="relative aspect-[16/9] select-none overflow-hidden rounded-[3px] bg-stone">
              <Image src={comparison.built.src} alt={comparison.built.caption} fill sizes="100vw" className="object-cover" />
              <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                <Image src={comparison.render.src} alt={comparison.render.caption} fill sizes="100vw" className="object-cover" />
              </div>
              <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
                <span className="absolute top-1/2 left-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[13px] font-bold text-ink shadow-lg">
                  ↔
                </span>
              </div>
              <span className="absolute left-3 top-3 rounded-[2px] bg-ink/75 px-2 py-1 text-[11px] font-semibold text-white">
                {comparison.render.caption}
              </span>
              <span className="absolute right-3 top-3 rounded-[2px] bg-ink/75 px-2 py-1 text-[11px] font-semibold text-white">
                {comparison.built.caption}
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label="Drag to compare render and built room"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        )}

        <p className="mt-6 flex items-start gap-2 text-[12px] text-muted">
          <span className="mt-[3px] inline-block h-2.5 w-2.5 shrink-0 border border-muted" />
          {comparison.note}
        </p>
      </Container>
    </section>
  );
}
