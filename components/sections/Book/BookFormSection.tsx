"use client";
import { useState } from "react";
import { Arrow, Check } from "@/components/ui/Icons";
import type { BookFormData } from "@/type/section";

const field = "h-14 w-full rounded-2xl border border-white/10 bg-ink px-5 text-base text-white outline-none transition-colors placeholder:text-muted focus:border-cyan";

export default function BookFormSection({ data }: { data: BookFormData }) {
  const { slots, areas } = data;
  const [slot, setSlot] = useState(slots[0]);
  const [picked, setPicked] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const today = new Date().toISOString().split("T")[0];
  const toggle = (a: string) => setPicked((p) => (p.includes(a) ? p.filter((x) => x !== a) : [...p, a]));

  if (done) return (
    <div className="grid min-h-[480px] place-items-center rounded-[24px] border border-cyan/40 bg-panel p-10 text-center">
      <div className="animate-fade-up"><div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-cyan text-3xl text-ink">✓</div>
        <h3 className="font-display text-2xl font-semibold">{data.successTitle}</h3>
        <p className="mt-3 text-muted">{data.successText.replace("{slot}", slot)}</p></div>
    </div>);

  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="reveal flex flex-col gap-6 rounded-[24px] border border-white/10 bg-panel p-6 sm:p-10">
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder="Full name" aria-label="Full name" className={field} />
        <input required type="email" placeholder="Work email" aria-label="Work email" className={field} />
        <input required placeholder="Company" aria-label="Company" className={field} />
        <select aria-label="Team size" defaultValue="" required className={field}>
          <option value="" disabled>Team size</option>
          {data.teamSizes.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <p className="mb-3 text-sm font-medium text-white/80">{data.areaTitle}</p>
        <div className="flex flex-wrap gap-2.5">
          {areas.map((a) => { const on = picked.includes(a); return (
            <button type="button" key={a} onClick={() => toggle(a)} aria-pressed={on} className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${on ? "border-cyan bg-cyan text-ink" : "border-white/15 hover:border-cyan/60"}`}>{on && <Check />}{a}</button>); })}
        </div>
      </div>
      <div>
        <p className="mb-3 text-sm font-medium text-white/80">{data.dateTitle}</p>
        <input required type="date" min={today} aria-label="Preferred date" className={`${field} mb-4 [color-scheme:dark]`} />
        <div className="flex flex-wrap gap-2.5">
          {slots.map((s) => (<button type="button" key={s} onClick={() => setSlot(s)} aria-pressed={slot === s} className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${slot === s ? "border-cyan bg-cyan/15 text-cyan" : "border-white/15 hover:border-cyan/60"}`}>{s}</button>))}
        </div>
      </div>
      <button type="submit" className="group inline-flex h-14 items-center justify-center gap-2.5 self-start rounded-full bg-cyan px-8 font-semibold text-ink transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-6px_rgba(0,225,230,.7)]">{data.buttonText} <Arrow className="size-[18px] transition-transform group-hover:translate-x-1" /></button>
    </form>
  );
}
