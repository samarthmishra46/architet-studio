import { walkAway } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Container, SectionTitle } from "./ui";

export function WalkAway() {
  return (
    <section className="border-y border-line bg-white py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionTitle>{walkAway.title}</SectionTitle>
        </Reveal>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {walkAway.columns.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <div className="border-t-2 border-ink/80 pt-5">
                <h3 className="font-display text-[15px] font-bold">{c.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-ink/70">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
