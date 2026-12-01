import { stats } from "@/lib/content";
import { Container } from "./ui";

export function Stats() {
  return (
    <section className="border-y border-line bg-white">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-8 py-9 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.value}>
            <p className="font-display text-[22px] font-bold tracking-[-0.02em] sm:text-[26px]">{s.value}</p>
            <p className="mt-1 max-w-[230px] text-[12px] leading-snug text-muted">{s.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
