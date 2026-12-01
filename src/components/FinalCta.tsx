import { ctaLabelLong, finalCta, footer } from "@/lib/content";
import { Container, CtaButton } from "./ui";

export function FinalCta() {
  return (
    <footer className="bg-ink text-white">
      <Container className="py-24 text-center">
        <h2 className="font-display text-[34px] font-bold tracking-[-0.02em] sm:text-[46px]">{finalCta.title}</h2>
        <p className="mt-4 text-[15px] text-white/65">{finalCta.body}</p>
        <CtaButton className="mt-8 bg-rust-light hover:bg-rust">{ctaLabelLong}</CtaButton>
      </Container>
      <Container className="flex flex-col gap-3 border-t border-white/10 py-6 text-[11px] text-white/45 sm:flex-row sm:items-center sm:gap-6">
        <span>{footer.legal}</span>
        <nav className="flex gap-5">
          {footer.links.map((l) => (
            <a key={l.label} href={l.href} className="underline underline-offset-2 hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
