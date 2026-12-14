import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { CtaBand, PageIntro } from "@/components/site/blocks";
import { WalkAway } from "@/components/WalkAway";
import { Container } from "@/components/ui";
import { finalCta } from "@/lib/content";
import { processPage } from "@/lib/site";

export const metadata: Metadata = {
  title: "Process",
  description:
    "From a 30-minute consultation to construction-ready drawings: how Architect's Studio takes your property from brief to build, one 3D model at a time.",
};

export default function ProcessPage() {
  return (
    <>
      <PageIntro eyebrow={processPage.eyebrow} title={processPage.title} lead={processPage.lead} />

      <section className="pb-20 sm:pb-24">
        <Container>
          <ol className="relative max-w-[820px] border-l border-stone">
            {processPage.steps.map((s, i) => (
              <li key={s.title} className="relative pb-12 pl-10 last:pb-0 sm:pl-14">
                <span
                  aria-hidden
                  className="absolute -left-[7px] top-1.5 h-[13px] w-[13px] border-2 border-rust bg-paper"
                />
                <Reveal delay={i * 60}>
                  <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-rust">
                    Step {i + 1}
                  </p>
                  <h2 className="mt-2 font-display text-[22px] font-bold sm:text-[26px]">{s.title}</h2>
                  <p className="mt-3 max-w-[620px] text-[15px] leading-[1.75] text-ink/70">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <WalkAway />

      <CtaBand title={finalCta.title} body="Every project starts with step one: a 30-minute consultation." />
    </>
  );
}
