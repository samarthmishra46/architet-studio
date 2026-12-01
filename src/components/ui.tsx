import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] text-rust ${className}`}>
      {children}
    </p>
  );
}

export function CtaButton({
  children,
  href = "#book",
  size = "md",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const sizes = size === "sm" ? "px-4 py-2.5 text-[13px]" : "px-6 py-4 text-[15px]";
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-[3px] bg-rust font-semibold text-white shadow-[0_1px_0_rgba(0,0,0,0.08)] transition-colors hover:bg-rust-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust ${sizes} ${className}`}
    >
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
    </a>
  );
}

export function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`font-display text-[30px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[38px] ${className}`}
    >
      {children}
    </h2>
  );
}
