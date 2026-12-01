import { faqs } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Container, SectionTitle } from "./ui";

export function Faq() {
  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <Container className="max-w-[880px]">
        <Reveal>
          <SectionTitle>Questions</SectionTitle>
        </Reveal>
        <div className="mt-8">
          {faqs.map((f) => (
            <details key={f.q} open className="group border-b border-line py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-[15px] font-bold">
                {f.q}
                <span
                  aria-hidden
                  className="mt-0.5 text-[18px] font-normal leading-none text-muted transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[760px] text-[14px] leading-[1.7] text-ink/70">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
