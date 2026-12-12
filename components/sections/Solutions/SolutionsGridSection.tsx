import { Section } from "@/components/ui/Section";
import { SolutionCard } from "./SolutionCard";
import type { SolutionListingData } from "@/type/section";

export default function SolutionsGridSection({ data }: { data: SolutionListingData }) {
  return (
    <Section>
      <div className="grid gap-6 lg:grid-cols-3">{data.solutions.map((s, i) => <SolutionCard key={s.id} s={s} i={i} linkText={data.linkText} />)}</div>
    </Section>
  );
}
