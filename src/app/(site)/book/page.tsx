import type { Metadata } from "next";
import { Booking } from "@/components/Booking";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/Reveal";
import { Container, Eyebrow } from "@/components/ui";
import { bookPage } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a consultation",
  description:
    "Book a 30-minute video consultation with architect Vibhor Garg about your Airbnb, homestay or boutique stay.",
};

export default function BookPage() {
  return (
    <>
      <section className="pb-14 pt-12 sm:pb-16 sm:pt-20">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal>
            <Eyebrow>{bookPage.eyebrow}</Eyebrow>
            <h1 className="mt-5 font-display text-[38px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-[52px]">
              {bookPage.title}
            </h1>
            <p className="mt-6 max-w-[580px] text-[17px] leading-[1.65] text-ink/75">{bookPage.lead}</p>
          </Reveal>
          <Reveal delay={100}>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 border-t-2 border-ink/80 pt-6 text-[14px]">
              {bookPage.facts.map((f) => (
                <div key={f.term} className="contents">
                  <dt className="font-display font-bold">{f.term}</dt>
                  <dd className="leading-relaxed text-ink/70">{f.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      <Booking />
      <Faq />
    </>
  );
}
