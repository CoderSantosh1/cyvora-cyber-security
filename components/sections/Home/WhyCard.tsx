import { Icon } from "@/components/ui/Icons";
import { delay } from "@/components/ui/delay";
import type { WhyItem } from "@/type/section";

export function WhyCard({ w, i }: { w: WhyItem; i: number }) {
  return (
    <div style={delay((i % 3) * 100)} className="reveal group flex flex-col gap-4 rounded-[20px] border border-white/10 bg-ink/55 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan/50">
      <span className="grid size-14 place-items-center rounded-2xl border border-cyan/40 bg-cyan/10 transition-transform duration-500 group-hover:rotate-6"><Icon name={w.icon} className="size-7" /></span>
      <h3 className="font-display text-xl font-semibold">{w.title}</h3>
      <p className="text-[15px] leading-7 text-white/65">{w.text}</p>
    </div>
  );
}
