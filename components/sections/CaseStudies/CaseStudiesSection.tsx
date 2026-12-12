import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "@/components/ui/Section";
import { CaseGrid } from "./CaseGrid";
import type { CaseStudyListingData } from "@/type/section";

export default function CaseStudiesSection({ data }: { data: CaseStudyListingData }) {
  return (
    <Section bg="hex">
      <SectionHeader label={data.label} title={data.title} text={data.description} />
      <div className="mt-14 lg:mt-16"><CaseGrid cases={data.cases} /></div>
    </Section>
  );
}
