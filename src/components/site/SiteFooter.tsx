import Link from "next/link";
import { brand, footer } from "@/lib/content";
import { BOOK_HREF, contact, nav } from "@/lib/site";
import { Container } from "../ui";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white/65">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-[3px] border border-white/70 font-display text-[11px] font-bold tracking-wide text-white">
              {brand.monogram}
            </span>
            <span className="font-display text-[16px] font-bold text-white">{brand.name}</span>
          </div>
          <p className="mt-4 max-w-[340px] text-[13px] leading-relaxed">
            {brand.tagline}. Design, 3D renders and construction-ready drawings for stays of 1–25 rooms.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2.5 text-[14px]">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">Studio</p>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="w-fit hover:text-white">
              {item.label}
            </Link>
          ))}
          <Link href={BOOK_HREF} className="w-fit hover:text-white">
            Book a consultation
          </Link>
        </nav>

        <div className="flex flex-col gap-2.5 text-[14px]">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">Contact</p>
          <span>{contact.email}</span>
          <span>{contact.phone}</span>
          <span>{contact.address}</span>
        </div>
      </Container>

      <Container className="flex flex-col gap-3 border-t border-white/10 py-6 text-[11px] text-white/45 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <span>{footer.legal}</span>
        <nav aria-label="Legal" className="flex gap-5">
          {footer.links.map((l) => (
            <Link key={l.label} href={l.href} className="underline underline-offset-2 hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
