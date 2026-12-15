import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AwardCard } from "./AwardCard";
import type { AwardsData } from "@/type/section";

export default function AwardsSection({ data }: { data: AwardsData }) {
  return (
    <Section bg="shield">
      <SectionHeader label={data.label} title={data.title} />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((a, i) => <AwardCard key={a.title} a={a} i={i} />)}</div>
    </Section>
  );
}
