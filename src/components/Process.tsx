import { process } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Container, Eyebrow, SectionTitle } from "./ui";

export function Process() {
  return (
    <section className="bg-ink py-20 text-white sm:py-24">
      <Container>
        <Reveal className="max-w-[680px]">
          <Eyebrow className="text-rust-light">{process.eyebrow}</Eyebrow>
          <SectionTitle className="mt-4">{process.title}</SectionTitle>
          <p className="mt-5 text-[15px] leading-[1.7] text-white/70">{process.body}</p>
        </Reveal>

        <div className="mt-12 grid border border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 100}
              className="border-white/10 p-6 transition-colors hover:bg-white/[0.03] sm:p-7 [&:not(:last-child)]:border-b sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:[&:not(:last-child)]:border-r"
            >
              <p className="font-display text-[28px] font-bold text-rust-light">{i + 1}</p>
              <h3 className="mt-5 font-display text-[16px] font-bold">{s.title}</h3>
              <p className="mt-3 text-[13px] leading-[1.7] text-white/65">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
