import Image from "next/image";
import Link from "next/link";
import { Comparison } from "@/components/Comparison";
import { Process } from "@/components/Process";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/site/blocks";
import { RoomDrawing } from "@/components/site/RoomDrawing";
import { Container, CtaButton, Eyebrow, SectionTitle } from "@/components/ui";
import { ctaLabelLong } from "@/lib/content";
import { BOOK_HREF, home } from "@/lib/site";

export default function HomePage() {
  const { hero, creds, problem, audience, gallery, cta } = home;

  return (
    <>
      {/* Hero */}
      <section className="pb-16 pt-10 sm:pb-20 sm:pt-16">
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="max-w-[540px]">
            <Eyebrow className="max-w-[440px] leading-relaxed">{hero.eyebrow}</Eyebrow>
            <h1 className="mt-5 font-display text-[40px] font-bold leading-[1.04] tracking-[-0.03em] sm:text-[54px]">
              {hero.title}
            </h1>
            <p className="mt-6 text-[16px] leading-[1.65] text-ink/75">{hero.body}</p>
            <CtaButton href={BOOK_HREF} className="mt-8">
              {ctaLabelLong}
            </CtaButton>
            <p className="mt-4 max-w-[440px] text-[12px] leading-relaxed text-muted">{hero.note}</p>
          </div>
          <Reveal>
            <RoomDrawing />
          </Reveal>
        </Container>
      </section>

      {/* Credentials */}
      <section className="border-y border-line bg-white">
        <Container className="grid grid-cols-2 gap-x-6 gap-y-8 py-9 lg:grid-cols-4">
          {creds.map((c) => (
            <div key={c.value}>
              <p className="font-display text-[22px] font-bold tracking-[-0.02em] sm:text-[26px]">{c.value}</p>
              <p className="mt-1 max-w-[230px] text-[12px] leading-snug text-muted">{c.label}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* The problem */}
      <section className="py-20 sm:py-24">
        <Container>
          <Reveal className="max-w-[720px]">
            <Eyebrow>{problem.eyebrow}</Eyebrow>
            <SectionTitle className="mt-4">{problem.title}</SectionTitle>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[3px] border border-line bg-line md:grid-cols-2">
            {[problem.usual, problem.hotel].map((col, ci) => (
              <Reveal key={col.title} delay={ci * 120} className={ci ? "bg-white p-7 sm:p-9" : "bg-sand p-7 sm:p-9"}>
                <h3 className="font-display text-[19px] font-bold">{col.title}</h3>
                <ol className="mt-5 space-y-4">
                  {col.steps.map((s, i) => (
                    <li key={s} className="flex gap-4 text-[15px] leading-relaxed text-ink/75">
                      <span
                        className={`pt-0.5 font-display text-[13px] font-bold tabular-nums ${ci ? "text-rust" : "text-muted"}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* How the render matches the room */}
      <Process />

      {/* Who it's for */}
      <section className="py-20 sm:py-24">
        <Container>
          <Reveal className="max-w-[720px]">
            <Eyebrow>{audience.eyebrow}</Eyebrow>
            <SectionTitle className="mt-4">{audience.title}</SectionTitle>
          </Reveal>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {audience.items.map((a, i) => (
              <Reveal key={a.title} delay={i * 100}>
                <div className={`border-t-2 pt-5 ${a.soon ? "border-line" : "border-ink/80"}`}>
                  <h3 className="font-display text-[17px] font-bold">
                    {a.title}
                    {a.soon && (
                      <span className="ml-2 align-middle rounded-[2px] bg-sand px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                        Soon
                      </span>
                    )}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-ink/70">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section className="border-y border-line bg-white py-20 sm:py-24">
        <Container>
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>{gallery.eyebrow}</Eyebrow>
              <SectionTitle className="mt-4">{gallery.title}</SectionTitle>
            </div>
            <Link href="/services" className="text-[14px] font-semibold text-rust underline underline-offset-4">
              See the services →
            </Link>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {gallery.items.map((g, i) => (
              <Reveal key={g.src} delay={i * 100}>
                <figure className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-stone">
                    <Image
                      src={g.src}
                      alt={g.caption}
                      fill
                      sizes="(min-width: 768px) 380px, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-3 text-[13px] leading-snug text-ink/75">{g.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Render vs built */}
      <Comparison />

      <CtaBand title={cta.title} body={cta.body} />
    </>
  );
}
