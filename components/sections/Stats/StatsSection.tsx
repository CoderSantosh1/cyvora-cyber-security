import { Section } from "@/components/ui/Section";
import { StatsRow } from "./StatsRow";
import type { StatsData } from "@/type/section";

export default function StatsSection({ data, className }: { data: StatsData; className?: string }) {
  return <Section className={className}><StatsRow stats={data.stats} /></Section>;
}
