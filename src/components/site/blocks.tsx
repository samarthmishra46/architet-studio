import type { ReactNode } from "react";
import { ctaLabelLong } from "@/lib/content";
import { BOOK_HREF } from "@/lib/site";
import { Reveal } from "../Reveal";
import { Container, CtaButton, Eyebrow } from "../ui";

/** The opening block of an inner page: eyebrow, H1, lead paragraph. */
export function PageIntro({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="pb-14 pt-12 sm:pb-16 sm:pt-20">
      <Container>
        <Reveal className="max-w-[760px]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-display text-[38px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-[52px]">
            {title}
          </h1>
          {lead && <p className="mt-6 max-w-[620px] text-[17px] leading-[1.65] text-ink/75">{lead}</p>}
          {children}
        </Reveal>
      </Container>
    </section>
  );
}

/** Dark, centred call to action that sends visitors to the booking page. */
export function CtaBand({ title, body }: { title: string; body: string }) {
  return (
    <section className="bg-ink text-white">
      <Container className="py-20 text-center sm:py-24">
        <Reveal>
          <h2 className="font-display text-[32px] font-bold tracking-[-0.02em] sm:text-[44px]">{title}</h2>
          <p className="mx-auto mt-4 max-w-[520px] text-[15px] text-white/65">{body}</p>
          <CtaButton href={BOOK_HREF} className="mt-8 bg-rust-light hover:bg-rust">
            {ctaLabelLong}
          </CtaButton>
        </Reveal>
      </Container>
    </section>
  );
}
