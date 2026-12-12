import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TeamCard } from "./TeamCard";
import type { TeamData } from "@/type/section";

export default function TeamSection({ data }: { data: TeamData }) {
  return (
    <Section>
      <SectionHeader label={data.label} title={data.title} />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.members.map((m, i) => <TeamCard key={m.name} m={m} i={i} image={data.image} />)}</div>
    </Section>
  );
}
