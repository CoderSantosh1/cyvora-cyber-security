import { delay } from "@/components/ui/delay";
import type { Award } from "@/type/section";

export function AwardCard({ a, i }: { a: Award; i: number }) {
  return (
    <article style={delay((i % 3) * 100)} className="reveal group flex flex-col gap-4 rounded-[22px] border border-white/10 bg-panel p-7 transition-all duration-500 hover:-translate-y-2 hover:border-cyan/50">
      <div className="flex items-center justify-between">
        <span className="grid size-14 place-items-center rounded-2xl border border-cyan/40 bg-cyan/10 text-cyan transition-transform duration-500 group-hover:rotate-6">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-7"><path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H4c0 3 1.5 5 4 5M16 6h4c0 3-1.5 5-4 5M12 13v4M8 21h8M9 21c0-2.5 1-4 3-4s3 1.5 3 4" /></svg>
        </span>
        <span className="font-display text-2xl font-semibold text-cyan">{a.year}</span>
      </div>
      <h3 className="font-display text-xl font-semibold">{a.title}</h3>
      <p className="text-sm font-medium text-white/70">{a.by}</p>
      <p className="text-[15px] leading-7 text-muted">{a.text}</p>
    </article>
  );
}
