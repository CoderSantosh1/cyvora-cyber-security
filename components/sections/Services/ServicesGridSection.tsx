import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "@/components/ui/Section";
import { ServiceCard } from "./ServiceCard";
import type { ServiceListingData } from "@/type/section";

export default function ServicesGridSection({ data, withHeader = true }: { data: ServiceListingData; withHeader?: boolean }) {
  return (
    <Section bg="server">
      {withHeader && <SectionHeader label={data.label} title={data.title} text={data.description} />}
      <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${withHeader ? "mt-14 lg:mt-16" : ""}`}>
        {data.services.map((s, i) => <ServiceCard key={s.id} s={s} i={i} />)}
      </div>
    </Section>
  );
}
