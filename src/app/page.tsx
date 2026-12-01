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

export default function Home() {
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
