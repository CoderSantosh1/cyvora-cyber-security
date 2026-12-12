import { StatsRow } from "@/components/sections/Stats/StatsRow";
import type { StatItem } from "@/type/section";

export function HeroStats({ stats }: { stats: StatItem[] }) {
  return <div className="mt-14 border-t border-white/15 pt-8 lg:mt-20"><StatsRow stats={stats} /></div>;
}
