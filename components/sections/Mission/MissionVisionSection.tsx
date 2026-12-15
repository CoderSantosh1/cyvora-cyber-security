import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MissionCard } from "./MissionCard";
import type { MissionData } from "@/type/section";

export default function MissionVisionSection({ data }: { data: MissionData }) {
  return (
    <Section bg="rings">
      <SectionHeader label={data.label} title={data.title} />
      <div className="mt-14 grid gap-6 lg:grid-cols-2">{data.cards.map((c, i) => <MissionCard key={c.title} c={c} i={i} />)}</div>
    </Section>
  );
}
