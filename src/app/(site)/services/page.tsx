import type { Metadata } from "next";
import Image from "next/image";
import { ForYou } from "@/components/ForYou";
import { Reveal } from "@/components/Reveal";
import { CtaBand, PageIntro } from "@/components/site/blocks";
import { Container } from "@/components/ui";
import { servicesPage } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Architectural design, photo-real 3D renders and construction-ready drawings for Airbnbs, homestays and boutique stays, done the way hotels are planned.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow={servicesPage.eyebrow} title={servicesPage.title} lead={servicesPage.lead} />

      <section className="pb-20 sm:pb-24">
        <Container className="grid gap-6 md:grid-cols-3">
          {servicesPage.items.map((s, i) => (
            <Reveal key={s.title} delay={i * 110}>
              <article className="flex h-full flex-col overflow-hidden rounded-[3px] border border-line bg-white">
                <div className="relative aspect-[3/2] bg-stone">
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover" />
                  <span className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-[2px] bg-white font-display text-[13px] font-bold text-rust">
                    {i + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h2 className="font-display text-[21px] font-bold">{s.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{s.body}</p>
                  <ul className="mt-5 space-y-2.5">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[14px] leading-snug text-ink/70">
                        <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-rust" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="min-h-6 flex-1" />
                  <p className="border-t border-line pt-4 text-[13px] text-muted">{s.why}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>

      <div className="border-t border-line bg-white">
        <ForYou />
      </div>

      <CtaBand title={servicesPage.cta.title} body={servicesPage.cta.body} />
    </>
  );
}
