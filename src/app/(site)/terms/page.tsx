import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui";
import { PRICE, PRICE_WITH_GST } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms, refunds and privacy",
  description: "Consultation terms and conditions, refund policy and privacy policy for Architect's Studio.",
};

// Working draft pending legal review. Replace every [PLACEHOLDER] before going live.

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-8">
      <h2 className="font-display text-[22px] font-bold">{title}</h2>
      <div className="mt-4 space-y-3 text-[15px] leading-[1.75] text-ink/75">{children}</div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <div className="pb-24 pt-12 sm:pt-20">
      <Container className="max-w-[860px]">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-5 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[46px]">
          Consultation Terms and Conditions
        </h1>
        <p className="mt-4 text-[13px] text-muted">
          Effective date: [DATE]. These terms are a working draft pending legal review.
        </p>

        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2 text-[13px]">
          {[
            ["#refunds", "Refunds and cancellation"],
            ["#privacy", "Privacy and your data"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-[3px] border border-line bg-white px-3 py-2 font-semibold hover:border-ink">
              {label}
            </a>
          ))}
        </nav>

        <div className="mt-12 space-y-10">
          <Section title="1. Who we are and these terms">
            <p>
              These Terms apply to every paid consultation booked with Architect&apos;s Studio, the architecture
              practice of Vibhor Garg, operated by [LEGAL ENTITY NAME], [REGISTERED ADDRESS], GSTIN [GSTIN]. By
              completing payment you accept these Terms, including the refund terms in section 4. You must be at least
              18 years old. Any design, drawing or construction work after the consultation needs a separate written
              agreement.
            </p>
          </Section>

          <Section title="2. The consultation">
            <p>
              A one-to-one video call of up to 30 minutes with Vibhor Garg, conducted under the name Architect&apos;s
              Studio. It is advisory only and does not include drawings, 3D renders, site visits, cost estimates you can
              rely on, or appointment as your architect. Guidance is based on the information you provide. We do not
              guarantee bookings, occupancy, revenue, cost, timelines or approvals.
            </p>
          </Section>

          <Section title="3. Booking, payment and invoices">
            <p>
              The fee is {PRICE} plus 18% GST ({PRICE_WITH_GST} in total), payable in full at booking. We collect your
              full name, phone number, email address (if you give one) and payment reference. Payments are processed by
              [PAYMENT GATEWAY]; we do not store card, UPI PIN or bank login details. You will receive a confirmation
              and a GST invoice.
            </p>
          </Section>

          <Section id="refunds" title="4. Refunds, cancellation and technical issues">
            <ul className="list-disc space-y-2 pl-5">
              <li>Once you have attended the consultation, the fee is non-refundable.</li>
              <li>
                If you cannot attend for logistical or other reasons, you may request a refund at [EMAIL] before the
                start time. Each request is reviewed, and any refund is subject to company approval.
              </li>
              <li>Refunds are not processed automatically on a cancellation request.</li>
              <li>If a network or technical problem interrupts the call, we will arrange a callback wherever required.</li>
              <li>You may ask to reschedule at least 24 hours before the start time, subject to availability.</li>
              <li>If we cancel for any other reason, you may choose a new slot or a full refund.</li>
            </ul>
          </Section>

          <Section title="5. Your responsibilities, intellectual property and confidentiality">
            <p>
              Give accurate details and share only information you are authorised to share. Neither party records the
              call without consent. Your materials stay yours; sketches and ideas we share stay ours and may not be used
              for construction without written agreement. We keep your property information confidential.
            </p>
          </Section>

          <Section id="privacy" title="6. Privacy and your data">
            <p>
              We process personal data under applicable Indian law, including the Digital Personal Data Protection Act,
              2023. We use your details only to deliver your consultation, issue invoices, handle refunds and callbacks,
              keep required records and contact you about your booking. We do not sell your data. You may ask to
              access, correct or erase it, or withdraw consent, by contacting our Grievance Officer.
            </p>
          </Section>

          <Section title="7. Limitation of liability">
            <p>
              To the extent the law allows, our total liability is limited to the fee you paid, and we are not liable
              for indirect loss. Nothing limits your rights under the Consumer Protection Act, 2019.
            </p>
          </Section>

          <Section title="8. General terms and contact">
            <p>
              These Terms are governed by the laws of India; courts at [CITY] have jurisdiction, subject to consumer
              protection law. Contact: [EMAIL] · [PHONE]. Grievance Officer: [NAME], [EMAIL].
            </p>
          </Section>
        </div>
      </Container>
    </div>
  );
}
