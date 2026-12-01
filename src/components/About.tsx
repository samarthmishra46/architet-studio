import Image from "next/image";
import { about } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Container, Eyebrow, SectionTitle } from "./ui";

export function About() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.3fr] lg:gap-14">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-stone lg:aspect-auto lg:min-h-[560px]">
          <Image
            src={about.image.src}
            alt={about.image.alt}
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover grayscale-[15%]"
          />
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <SectionTitle className="mt-4 max-w-[560px]">{about.title}</SectionTitle>
            <p className="mt-6 max-w-[600px] text-[15px] leading-[1.75] text-ink/75">{about.body}</p>
          </Reveal>

          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-5">
            {about.projects.map((p, i) => (
              <Reveal key={p.type} delay={i * 100}>
                <figure className="group">
                  <div className="relative aspect-square overflow-hidden sm:aspect-[4/3] rounded-[3px] bg-stone">
                    <Image
                      src={p.image}
                      alt={p.type}
                      fill
                      sizes="(min-width: 640px) 220px, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="font-display text-[12px] font-bold sm:text-[14px]">{p.type}</p>
                    <p className="mt-1 text-[10px] uppercase sm:text-[11px] tracking-wide text-muted">{p.meta}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
