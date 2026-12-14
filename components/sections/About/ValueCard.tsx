import { delay } from "@/components/ui/delay";
import type { ValueItem } from "@/type/section";

export function ValueCard({ item, i }: { item: ValueItem; i: number }) {
  return (
    <div style={delay(i * 120)} className="reveal rounded-[22px] border border-white/10 bg-panel p-8 transition-all duration-500 hover:-translate-y-2 hover:border-cyan/40">
      <span className="font-display text-5xl font-bold text-cyan/30">0{i + 1}</span>
      <h3 className="mt-4 font-display text-2xl font-semibold">{item.title}</h3><p className="mt-3 leading-7 text-muted">{item.text}</p>
    </div>
  );
}
