import { delay } from "@/components/ui/delay";
import type { StatItem } from "@/type/section";

export function ResultCard({ result, i }: { result: StatItem; i: number }) {
  return (
    <div style={delay(i * 120)} className="reveal rounded-[22px] border border-cyan/30 bg-panel p-8 text-center"><div className="font-display text-5xl font-semibold text-cyan">{result.value}</div><div className="mt-2 text-muted">{result.label}</div></div>
  );
}
