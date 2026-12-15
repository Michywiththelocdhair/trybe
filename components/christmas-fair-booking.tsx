"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import { Button } from "@/components/button";
import { Checkbox } from "@/components/form/checkbox";
import { Field } from "@/components/form/field";
import { TextInput } from "@/components/form/text-input";
import { startFamilyTicketCheckout } from "@/app/(site)/christmas-fair/actions";
import { FAIR, charityLine, formatPence } from "@/lib/christmas-fair/config";

const DONATION_OPTIONS = [0, 2, 5, 10];

export function ChristmasFairBooking({ familyTicketsRemaining, cancelled }: { familyTicketsRemaining: number; cancelled: boolean }) {
  return (
    <section className="flex min-w-0 flex-col gap-4 text-night">
      <div className="flex flex-col gap-6 rounded-[28px] border-2 border-[#452C86] bg-white p-5 sm:p-8 lg:p-9">
        <FreeTicketForm remaining={familyTicketsRemaining} cancelled={cancelled} />
      </div>
    </section>
  );
}

function FreeTicketForm({ remaining, cancelled }: { remaining: number; cancelled: boolean }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [people, setPeople] = useState(1);
  const [donationChoice, setDonationChoice] = useState<number | "custom">(0);
  const [customDonation, setCustomDonation] = useState("");
  const donationPounds = donationChoice === "custom" ? Math.max(0, Number.parseFloat(customDonation) || 0) : donationChoice;
  const donationPence = Math.round(donationPounds * 100);
  const donating = donationPence > 0;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (donating && donationPence < 100) {
      setError("Online donations need to be at least £1. Choose “No thanks” if you’d rather not donate.");
      return;
    }
    const data = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await startFamilyTicketCheckout(data);
      if (result.ok) window.location.assign(result.url);
      else setError(result.error);
    });
  }

  const soldOut = remaining < 1;
  const buttonLabel = soldOut ? "Tickets are all gone" : pending ? (donating ? "Starting your donation…" : "Booking…") : donating ? `Book and donate ${formatPence(donationPence)}` : "Book my free tickets";

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <div>
        <h2 className="m-0 text-[28px] font-extrabold">Book your free tickets</h2>
        <p className="m-0 mt-1 text-[18px] text-[color:var(--muted-plum)]">Entry is free. Just tell us who you are and how many of you are coming.</p>
      </div>
      {cancelled ? <p role="status" className="m-0 rounded-xl bg-[#F4E7F3] p-4 font-semibold">Donation cancelled, so your tickets haven’t been booked yet. You can book again below, with or without a donation.</p> : null}
      {error ? <p role="alert" className="m-0 rounded-xl bg-red-100 p-4 font-semibold text-red-900">{error}</p> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your full name" htmlFor="family-name"><TextInput id="family-name" name="familyName" autoComplete="name" required maxLength={100} /></Field>
        <Field label="Email address (your tickets go here)" htmlFor="family-email"><TextInput id="family-email" name="email" type="email" autoComplete="email" required maxLength={254} /></Field>
      </div>

      <Counter label="How many people are coming?" note={`Everyone, grown-ups and children. Up to ${FAIR.maxPeoplePerTicket}.`} value={people} onChange={setPeople} min={1} max={FAIR.maxPeoplePerTicket} />
      <input type="hidden" name="people" value={people} />

      <fieldset className="flex flex-col gap-3 rounded-[18px] border-2 border-[#F7C6DA] bg-[#FBF5EC] p-4 sm:p-5">
        <legend className="px-1 font-extrabold">Would you like to donate? <span className="font-semibold text-[color:var(--muted-plum)]">(optional)</span></legend>
        <p className="m-0 text-[15px]">Entry is free either way. Anything you give goes to {charityLine}.</p>
        <div className="flex flex-wrap gap-2">
          {DONATION_OPTIONS.map((amount) => (
            <button key={amount} type="button" aria-pressed={donationChoice === amount} onClick={() => setDonationChoice(amount)} className={`min-h-11 rounded-full border-2 px-5 font-extrabold ${donationChoice === amount ? "border-[#C8312B] bg-[#C8312B] text-white" : "border-[#D9C8E3] bg-white text-[#452C86]"}`}>
              {amount === 0 ? "No thanks" : `£${amount}`}
            </button>
          ))}
          <button type="button" aria-pressed={donationChoice === "custom"} onClick={() => setDonationChoice("custom")} className={`min-h-11 rounded-full border-2 px-5 font-extrabold ${donationChoice === "custom" ? "border-[#C8312B] bg-[#C8312B] text-white" : "border-[#D9C8E3] bg-white text-[#452C86]"}`}>Other amount</button>
        </div>
        {donationChoice === "custom" ? (
          <Field label="Donation (£)" htmlFor="donation">
            <TextInput id="donation" inputMode="decimal" type="text" pattern="[0-9]+(\.[0-9]{1,2})?" value={customDonation} onChange={(e) => setCustomDonation(e.currentTarget.value)} />
          </Field>
        ) : null}
        <input type="hidden" name="donation" value={(donationPence / 100).toFixed(2)} />
      </fieldset>

      <Checkbox id="family-agree" name="agreed" value="yes" required label={<span>I agree to Trybe’s <Link href="/terms" className="font-bold underline">Terms &amp; Conditions</Link> and have read the <Link href="/privacy" className="font-bold underline">Privacy Policy</Link>.</span>} />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#F7C6DA] pt-5">
        <span className="text-sm font-semibold text-[color:var(--muted-plum)]">{donating ? "You’ll make your donation securely with Stripe, then your tickets are emailed to you." : "Free. Your tickets are emailed to you straight away."}</span>
        <Button type="submit" disabled={pending || soldOut} className="min-h-14 bg-[#C8312B] px-7">{buttonLabel}</Button>
      </div>
    </form>
  );
}

function Counter({ label, note, value, onChange, min, max }: { label: string; note: string; value: number; onChange: (value: number) => void; min: number; max: number }) {
  return <div className="flex items-center justify-between gap-3 rounded-[16px] border-2 border-[#D9C8E3] bg-white p-4"><span className="flex flex-col"><strong className="text-[19px]">{label}</strong><span className="text-[15px] text-[color:var(--muted-plum)]">{note}</span></span><span className="flex shrink-0 items-center gap-2"><button type="button" aria-label="One fewer person" disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} className="flex size-11 items-center justify-center rounded-full border-2 border-[#452C86] bg-white text-[26px] font-extrabold text-[#452C86] disabled:opacity-40">−</button><span aria-live="polite" className="min-w-7 text-center font-black text-[30px]">{value}</span><button type="button" aria-label="One more person" disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))} className="flex size-11 items-center justify-center rounded-full border-0 bg-[#C8312B] text-[26px] font-extrabold text-white disabled:opacity-40">+</button></span></div>;
}
