import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { JobCard } from "./JobCard";
import type { CareerListingData } from "@/type/section";

export default function CareerListSection({ data }: { data: CareerListingData }) {
  return (
    <Section>
      <SectionHeader label={data.label} title={data.title} />
      <ul className="mx-auto mt-12 flex max-w-4xl flex-col gap-4">{data.jobs.map((j, i) => <JobCard key={j.title} j={j} i={i} applyText={data.applyText} applyUrl={data.applyUrl} />)}</ul>
    </Section>
  );
}
