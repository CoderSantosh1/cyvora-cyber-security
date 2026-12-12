import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ValueCard } from "./ValueCard";
import type { ValuesData } from "@/type/section";

export default function ValuesSection({ data }: { data: ValuesData }) {
  return (
    <Section>
      <SectionHeader label={data.label} title={data.title} />
      <div className="mt-14 grid gap-6 md:grid-cols-3">{data.items.map((v, i) => <ValueCard key={v.title} item={v} i={i} />)}</div>
    </Section>
  );
}
