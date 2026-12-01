"use client";

import { useEffect, useState } from "react";
import { brand, ctaLabel } from "@/lib/content";
import { Container, CtaButton } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled ? "bg-paper/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-paper"
      }`}
    >
      <Container className="flex h-[68px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-[3px] border border-ink/80 font-display text-[11px] font-bold tracking-wide">
            {brand.monogram}
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[14px] font-bold">{brand.name}</span>
            <span className="hidden text-[11px] text-muted sm:block">{brand.tagline}</span>
          </span>
        </a>
        <span className="hidden sm:block">
          <CtaButton size="sm">{ctaLabel}</CtaButton>
        </span>
        <span className="sm:hidden">
          <CtaButton size="sm">Book a call</CtaButton>
        </span>
      </Container>
    </header>
  );
}
