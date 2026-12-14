"use client";
import { delay } from "@/components/ui/delay";

export function FaqItem({ q, a, open, onToggle, i }: { q: string; a: string; open: boolean; onToggle: () => void; i: number }) {
  return (
    <div style={delay(i * 80)} className={`reveal rounded-2xl border transition-colors duration-300 ${open ? "border-cyan/40 bg-panel-2" : "border-white/[0.07] bg-panel/90"}`}>
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
        <span className="font-display text-lg font-medium">{q}</span>
        <span className={`grid size-9 shrink-0 place-items-center rounded-full text-xl leading-none transition-all duration-300 ${open ? "bg-cyan text-ink" : "bg-white/10 text-white"}`}>{open ? "−" : "+"}</span>
      </button>
      <div className={`grid transition-all duration-500 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden"><p className="px-6 pb-6 text-[15px] leading-7 text-muted">{a}</p></div>
      </div>
    </div>
  );
}
