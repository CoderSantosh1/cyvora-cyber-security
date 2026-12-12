import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PerkCard } from "./PerkCard";
import type { CareerPerksData } from "@/type/section";

export default function CareerIntroSection({ data }: { data: CareerPerksData }) {
  return (
    <Section>
      <SectionHeader label={data.label} title={data.title} />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{data.items.map((p, i) => <PerkCard key={p} text={p} i={i} />)}</div>
    </Section>
  );
}
