"use client";

import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { booking, PRICE_WITH_GST } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Container, SectionTitle } from "./ui";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const BOOKING_WINDOW_DAYS = 60;

type Ymd = { y: number; m: number; d: number };

const toKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const fromKey = (key: string): Ymd => {
  const [y, m, d] = key.split("-").map(Number);
  return { y, m: m - 1, d };
};
const toDate = ({ y, m, d }: Ymd) => new Date(y, m, d);

// "Today" only exists on the client; the server renders a neutral placeholder.
const noopSubscribe = () => () => {};
function useTodayKey() {
  return useSyncExternalStore(noopSubscribe, () => toKey(new Date()), () => null);
}

function isBookable(date: Date, today: Date) {
  const diff = Math.round((date.getTime() - today.getTime()) / 86_400_000);
  return diff >= 1 && diff <= BOOKING_WINDOW_DAYS && date.getDay() !== 0; // no Sundays
}

function firstBookable(today: Date) {
  const d = new Date(today);
  do d.setDate(d.getDate() + 1);
  while (!isBookable(d, today));
  return d;
}

const fmtLong = (d: Date) =>
  d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long" });
const fmtShort = (d: Date) =>
  d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

export function Booking() {
  const todayKey = useTodayKey();

  return (
    <section id="book" className="bg-sand py-20 sm:py-24">
      <Container>
        <Reveal className="text-center">
          <SectionTitle>{booking.title}</SectionTitle>
          <p className="mt-3 text-[14px] text-muted">{booking.subtitle}</p>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-[900px] overflow-hidden rounded-md border border-line bg-white shadow-[0_20px_60px_-30px_rgba(27,28,30,0.25)] md:grid-cols-[0.85fr_1.15fr]">
          <aside className="border-b border-line p-7 md:border-b-0 md:border-r">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-stone font-display text-[14px] font-bold text-ink/60">
              VG
            </span>
            <p className="mt-4 text-[12px] text-muted">{booking.host}</p>
            <h3 className="mt-1 font-display text-[20px] font-bold leading-snug">{booking.event}</h3>
            <ul className="mt-4 space-y-2 text-[13px] text-ink/75">
              {booking.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] text-muted">{booking.timezone}</p>
          </aside>

          <div className="p-6 sm:p-7">
            {todayKey ? (
              <Scheduler today={toDate(fromKey(todayKey))} />
            ) : (
              <div className="h-[520px] animate-pulse rounded bg-sand" />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Scheduler({ today }: { today: Date }) {
  const defaultDate = useMemo(() => firstBookable(today), [today]);
  const [selected, setSelected] = useState<Date>(defaultDate);
  const [view, setView] = useState({ y: defaultDate.getFullYear(), m: defaultDate.getMonth() });
  const [slot, setSlot] = useState<string>(booking.slots[1]);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);

  const cells = useMemo(() => {
    const first = new Date(view.y, view.m, 1);
    const offset = (first.getDay() + 6) % 7; // Monday-first
    const days = new Date(view.y, view.m + 1, 0).getDate();
    return [
      ...Array.from({ length: offset }, () => null),
      ...Array.from({ length: days }, (_, i) => new Date(view.y, view.m, i + 1)),
    ];
  }, [view]);

  const lastBookable = new Date(today);
  lastBookable.setDate(lastBookable.getDate() + BOOKING_WINDOW_DAYS);
  const canPrev = view.y > today.getFullYear() || view.m > today.getMonth();
  const canNext =
    view.y < lastBookable.getFullYear() ||
    (view.y === lastBookable.getFullYear() && view.m < lastBookable.getMonth());

  const shiftMonth = (dir: number) =>
    setView(({ y, m }) => {
      const d = new Date(y, m + dir, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "Enter a valid WhatsApp number.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email or leave it blank.";
    setErrors(next);
    if (Object.keys(next).length === 0) setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-rust/10 text-2xl text-rust">✓</span>
        <h4 className="mt-5 font-display text-[22px] font-bold">You&apos;re booked, {form.name.split(" ")[0]}.</h4>
        <p className="mt-2 text-[14px] text-ink/70">
          {fmtLong(selected)} at {slot} IST · 30 min video call
        </p>
        <p className="mt-4 max-w-[340px] text-[13px] leading-relaxed text-muted">
          A WhatsApp message is on its way to {form.phone}, asking for your floor plan or 4–5 photos of the property.
        </p>
        <button
          type="button"
          onClick={() => setConfirmed(false)}
          className="mt-6 text-[13px] font-semibold text-rust underline underline-offset-4"
        >
          Change booking
        </button>
      </div>
    );
  }

  const monthLabel = new Date(view.y, view.m, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  return (
    <form onSubmit={submit} noValidate>
      {/* Calendar */}
      <div className="flex items-center justify-between">
        <p className="font-display text-[14px] font-bold">{monthLabel}</p>
        <div className="flex gap-1.5">
          {[
            { dir: -1, label: "Previous month", icon: "‹", enabled: canPrev },
            { dir: 1, label: "Next month", icon: "›", enabled: canNext },
          ].map((b) => (
            <button
              key={b.dir}
              type="button"
              disabled={!b.enabled}
              onClick={() => shiftMonth(b.dir)}
              aria-label={b.label}
              className="grid h-8 w-8 place-items-center rounded-full border border-line text-[16px] text-ink/70 transition-colors hover:bg-sand disabled:opacity-30 disabled:hover:bg-transparent"
            >
              {b.icon}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((w) => (
          <span key={w} className="pb-2 text-[11px] text-muted">
            {w}
          </span>
        ))}
        {cells.map((date, i) => {
          if (!date) return <span key={`e${i}`} />;
          const ok = isBookable(date, today);
          const isSel = toKey(date) === toKey(selected);
          return (
            <button
              key={toKey(date)}
              type="button"
              disabled={!ok}
              onClick={() => setSelected(date)}
              aria-pressed={isSel}
              aria-label={fmtLong(date)}
              className={`mx-auto grid h-9 w-full max-w-[44px] place-items-center rounded-[3px] text-[13px] tabular-nums transition-colors ${
                isSel
                  ? "bg-rust font-bold text-white"
                  : ok
                    ? "border border-line font-semibold hover:border-rust hover:text-rust"
                    : "text-ink/25"
              }`}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      {/* Time slots */}
      <div className="mt-6 border-t border-line pt-5">
        <p className="text-[13px] font-semibold">Available on {fmtLong(selected)}</p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {booking.slots.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSlot(s)}
              aria-pressed={slot === s}
              className={`rounded-[3px] border px-2 py-2.5 text-[13px] font-semibold transition-colors ${
                slot === s ? "border-ink bg-ink text-white" : "border-line hover:border-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="mt-6">
        <p className="text-[13px] font-semibold">Your details</p>
        <div className="mt-3 space-y-3">
          <Field
            label="Full name"
            value={form.name}
            error={errors.name}
            autoComplete="name"
            onChange={(v) => setForm((f) => ({ ...f, name: v }))}
          />
          <Field
            label="Phone number (WhatsApp)"
            type="tel"
            value={form.phone}
            error={errors.phone}
            autoComplete="tel"
            placeholder="+91"
            onChange={(v) => setForm((f) => ({ ...f, phone: v }))}
          />
          <Field
            label="Email (optional)"
            type="email"
            value={form.email}
            error={errors.email}
            autoComplete="email"
            onChange={(v) => setForm((f) => ({ ...f, email: v }))}
          />
        </div>
      </div>

      <div className="mt-5 rounded-[3px] bg-sand p-4 text-[12px] leading-relaxed text-ink/75">
        {booking.policy}{" "}
        <a href="#faq" className="font-semibold text-rust underline underline-offset-2">
          Read the full refund policy.
        </a>
      </div>

      <button
        type="submit"
        className="mt-4 w-full rounded-[3px] bg-rust px-4 py-4 text-[14px] font-semibold text-white transition-colors hover:bg-rust-dark"
      >
        Pay {PRICE_WITH_GST} and confirm {fmtShort(selected)}, {slot}
      </button>
      <p className="mt-3 text-[11px] leading-relaxed text-muted">{booking.fineprint}</p>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-[12px] text-muted">{label}</span>
      <input
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={`mt-1 block w-full rounded-[3px] border bg-white px-3 py-2.5 text-[14px] outline-none transition-colors placeholder:text-ink/30 focus:border-ink ${
          error ? "border-rust" : "border-line"
        }`}
      />
      {error && <span className="mt-1 block text-[12px] text-rust">{error}</span>}
    </label>
  );
}
