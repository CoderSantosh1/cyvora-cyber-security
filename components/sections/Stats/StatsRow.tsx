import { StatItem } from "./StatItem";
import type { StatItem as Stat } from "@/type/section";

export function StatsRow({ stats }: { stats: Stat[] }) {
  return <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">{stats.map((s) => <StatItem key={s.label} stat={s} />)}</div>;
}
