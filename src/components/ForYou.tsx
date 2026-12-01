import { forYou } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Container, SectionTitle } from "./ui";

export function ForYou() {
  return (
    <section className="py-20 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal>
          <SectionTitle>{forYou.title}</SectionTitle>
        </Reveal>
        <div>
          <ol>
            {forYou.items.map((item, i) => (
              <Reveal key={item} delay={i * 90}>
                <li className="flex gap-6 border-b border-line py-5 first:pt-1">
                  <span className="pt-0.5 font-display text-[13px] font-bold tabular-nums text-rust">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[16px] leading-relaxed">{item}</span>
                </li>
              </Reveal>
            ))}
          </ol>
          <p className="mt-6 text-[13px] text-muted">{forYou.note}</p>
        </div>
      </Container>
    </section>
  );
}
