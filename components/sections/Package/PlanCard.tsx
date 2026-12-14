import Link from "next/link";
import { Check } from "@/components/ui/Icons";
import { delay } from "@/components/ui/delay";
import type { Plan } from "@/type/section";

export function PlanCard({ p, i, price, ctaUrl }: { p: Plan; i: number; price: string | null; ctaUrl: string }) {
  return (
    <div style={delay(i * 100)}
      className={`reveal relative flex flex-col gap-6 rounded-[24px] border p-6 transition-all duration-500 hover:-translate-y-2 sm:p-7 ${p.popular ? "border-cyan/60 bg-[linear-gradient(180deg,rgba(0,225,230,.16),rgba(23,27,36,.95)_70%)] shadow-[0_0_70px_-25px_rgba(0,225,230,.7)]" : "border-white/[0.08] bg-panel/90"}`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-2xl font-medium">{p.name}</h3>
        {p.popular && <span className="rounded-full bg-[#ff3b4a] px-3.5 py-1.5 text-xs font-bold text-white">Most Popular</span>}
      </div>
      <p className="min-h-[48px] text-[15px] leading-6 text-muted">{p.desc}</p>
      <div className="flex items-baseline gap-2 border-b border-white/10 pb-6">
        <span className="font-display text-[40px] leading-none font-medium tracking-tight tabular-nums">{price ?? "Custom"}</span>
        {price && <span className="text-sm text-muted">/month</span>}
      </div>
      <ul className="flex flex-1 flex-col gap-3.5">
        {p.features.map((f) => (<li key={f} className="flex items-center gap-3 text-[15px]"><span className="grid size-[22px] shrink-0 place-items-center rounded-full bg-cyan/20 text-cyan"><Check className="size-3" /></span>{f}</li>))}
      </ul>
      <Link href={ctaUrl} className={`rounded-full px-6 py-3.5 text-center text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${p.popular ? "bg-cyan text-ink hover:shadow-[0_8px_30px_-6px_rgba(0,225,230,.7)]" : "border border-white/30 text-white hover:border-cyan hover:text-cyan"}`}>
        {price ? "Choose Plan" : "Talk to Sales"}
      </Link>
    </div>
  );
}
