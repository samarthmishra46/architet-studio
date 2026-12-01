import { ctaLabelLong, hero } from "@/lib/content";
import { Container, CtaButton, Eyebrow } from "./ui";
import { VideoTour } from "./VideoTour";

export function Hero() {
  return (
    <section id="top" className="pb-16 pt-10 sm:pb-20 sm:pt-16">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.02fr] lg:gap-14">
        <div className="max-w-[520px]">
          <Eyebrow className="max-w-[440px] leading-relaxed">{hero.eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-[480px] font-display text-[40px] font-bold leading-[1.04] tracking-[-0.03em] sm:text-[54px]">
            {hero.title}
          </h1>
          <p className="mt-6 text-[16px] leading-[1.65] text-ink/75">{hero.body}</p>
          <CtaButton className="mt-8">{ctaLabelLong}</CtaButton>
          <p className="mt-4 max-w-[440px] text-[12px] leading-relaxed text-muted">{hero.note}</p>
        </div>
        <VideoTour />
      </Container>
    </section>
  );
}
