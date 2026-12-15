import { delay } from "@/components/ui/delay";
import type { Partner } from "@/type/section";

export function PartnerCard({ p, i }: { p: Partner; i: number }) {
  return (
    <article style={delay((i % 3) * 100)} className="reveal flex flex-col gap-4 rounded-[22px] border border-white/10 bg-panel p-7 transition-all duration-500 hover:-translate-y-2 hover:border-cyan/50">
      <div className="flex items-center gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan to-blue-500 font-display text-2xl font-bold text-ink">{p.name[0]}</span>
        <div><h3 className="font-display text-xl font-semibold">{p.name}</h3><p className="text-sm font-medium text-cyan">{p.type}</p></div>
      </div>
      <p className="text-[15px] leading-7 text-muted">{p.text}</p>
    </article>
  );
}
