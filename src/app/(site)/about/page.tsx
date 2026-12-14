import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/site/blocks";
import { Container, CtaButton, Eyebrow, SectionTitle } from "@/components/ui";
import { about, ctaLabelLong, finalCta } from "@/lib/content";
import { aboutPage, BOOK_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Vibhor Garg",
  description:
    "Vibhor Garg has designed hotels for close to 15 years. Architect's Studio brings the same method to Airbnbs, homestays and boutique stays of up to 25 rooms.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pb-20 pt-12 sm:pb-24 sm:pt-20">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.2fr] lg:gap-16">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-stone lg:aspect-auto lg:min-h-[600px]">
            <Image
              src={aboutPage.image.src}
              alt={aboutPage.image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover grayscale-[15%]"
            />
          </Reveal>

          <Reveal className="flex flex-col justify-center" delay={100}>
            <Eyebrow>{aboutPage.eyebrow}</Eyebrow>
            <h1 className="mt-5 font-display text-[38px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-[50px]">
              {aboutPage.title}
            </h1>
            <p className="mt-6 text-[17px] leading-[1.65] text-ink/80">{aboutPage.lead}</p>
            {aboutPage.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-[15px] leading-[1.75] text-ink/70">
                {p}
              </p>
            ))}
            <div>
              <CtaButton href={BOOK_HREF} className="mt-8">
                {ctaLabelLong}
              </CtaButton>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionTitle>{aboutPage.principlesTitle}</SectionTitle>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {aboutPage.principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 90} className="bg-white p-7">
                <p className="font-display text-[13px] font-bold tabular-nums text-rust">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-display text-[17px] font-bold">{p.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-ink/70">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionTitle>{aboutPage.workTitle}</SectionTitle>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {about.projects.map((p, i) => (
              <Reveal key={p.type} delay={i * 100}>
                <figure className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-stone">
                    <Image
                      src={p.image}
                      alt={p.type}
                      fill
                      sizes="(min-width: 640px) 380px, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="font-display text-[15px] font-bold">{p.type}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-wide text-muted">{p.meta}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[12px] text-muted">{aboutPage.workNote}</p>
        </Container>
      </section>

      <CtaBand title={finalCta.title} body={finalCta.body} />
    </>
  );
}
