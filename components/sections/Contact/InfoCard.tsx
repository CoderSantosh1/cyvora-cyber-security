import { delay } from "@/components/ui/delay";
import type { InfoItem } from "@/type/section";

export function InfoCard({ item, i }: { item: InfoItem; i: number }) {
  return (
    <div style={delay(i * 100)} className="reveal rounded-2xl border border-white/10 bg-panel p-6 transition-colors hover:border-cyan/40">
      <div className="text-sm font-medium text-cyan">{item.title}</div><div className="mt-2 text-lg">{item.value}</div>
    </div>
  );
}
