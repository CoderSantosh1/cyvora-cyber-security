"use client";
import { useState } from "react";
import { Arrow } from "@/components/ui/Icons";
import type { ContactFormData } from "@/type/section";

const field = "h-14 w-full rounded-2xl border border-white/10 bg-ink px-5 text-base text-white outline-none transition-colors placeholder:text-muted focus:border-cyan";

export default function ContactFormSection({ data }: { data: ContactFormData }) {
  const [sent, setSent] = useState(false);
  if (sent) return (
    <div className="grid min-h-[420px] place-items-center rounded-[24px] border border-cyan/40 bg-panel p-10 text-center">
      <div className="animate-fade-up"><div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-cyan text-3xl text-ink">✓</div>
        <h3 className="font-display text-2xl font-semibold">{data.successTitle}</h3><p className="mt-3 text-muted">{data.successText}</p></div>
    </div>);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="reveal flex flex-col gap-4 rounded-[24px] border border-white/10 bg-panel p-6 sm:p-10">
      <div className="grid gap-4 sm:grid-cols-2">
        <input required name="name" placeholder={data.namePlaceholder} aria-label="Full name" className={field} />
        <input required type="email" name="email" placeholder={data.emailPlaceholder} aria-label="Work email" className={field} />
        <input name="phone" placeholder={data.phonePlaceholder} aria-label="Phone" className={field} />
        <input name="company" placeholder={data.companyPlaceholder} aria-label="Company" className={field} />
      </div>
      <select name="service" aria-label="Service" defaultValue="" className={field}>
        <option value="" disabled>{data.servicePlaceholder}</option>
        {data.services.map((o) => <option key={o}>{o}</option>)}
      </select>
      <textarea required name="message" rows={5} placeholder={data.messagePlaceholder} aria-label="Message" className={`${field} h-auto py-4`} />
      <button type="submit" className="group inline-flex h-14 items-center justify-center gap-2.5 self-start rounded-full bg-cyan px-8 font-semibold text-ink transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-6px_rgba(0,225,230,.7)]">{data.buttonText} <Arrow className="size-[18px] transition-transform group-hover:translate-x-1" /></button>
    </form>
  );
}
