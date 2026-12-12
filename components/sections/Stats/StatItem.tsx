import Counter from "@/components/ui/Counter";
import type { StatItem as Stat } from "@/type/section";

export function StatItem({ stat }: { stat: Stat }) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="text-base font-medium text-white/80">{stat.label}</span>
      <span className="font-display text-4xl font-medium leading-[1.2] tracking-tight sm:text-5xl lg:text-[52px]"><Counter value={stat.value} /></span>
    </div>
  );
}
