import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TeamCard } from "./TeamCard";
import type { TeamMember } from "@/type/section";

export default function RelatedTeamSection({ label, title, members }: { label: string; title: string; members: TeamMember[] }) {
  return (
    <Section bg="grid">
      <SectionHeader label={label} title={title} />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{members.map((m, i) => <TeamCard key={m.id} m={m} i={i} />)}</div>
    </Section>
  );
}
