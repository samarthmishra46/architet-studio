import type { Metadata } from "next";
import { About } from "@/components/About";
import { Booking } from "@/components/Booking";
import { Comparison } from "@/components/Comparison";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { ForYou } from "@/components/ForYou";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Stats } from "@/components/Stats";
import { WalkAway } from "@/components/WalkAway";

// Ad landing page (Facebook / Instagram / Google traffic). It has no site
// navigation on purpose: every link on it leads to the booking form below.
export const metadata: Metadata = {
  title: { absolute: "Book a consultation with Vibhor Garg — Architect's Studio" },
  description:
    "Book a 30-minute consultation with Vibhor Garg, an architect who has designed hotels for close to 15 years. See your property exactly as guests will see it, before you build it.",
};

export default function ConsultationLanding() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <ForYou />
        <About />
        <Process />
        <Comparison />
        <WalkAway />
        <Booking />
        <Faq />
      </main>
      <FinalCta />
    </>
  );
}
