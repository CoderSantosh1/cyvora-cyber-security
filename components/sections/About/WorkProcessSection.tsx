import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StepCard } from "./StepCard";
import type { WorkProcessData } from "@/type/section";

export default function WorkProcessSection({ data }: { data: WorkProcessData }) {
  return (
    <Section bg="rings">
      <SectionHeader label={data.label} title={data.title} text={data.description} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">{data.steps.map((s, i) => <StepCard key={s.number} step={s} i={i} />)}</div>
    </Section>
  );
}
