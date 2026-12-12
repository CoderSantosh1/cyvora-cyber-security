import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "./ServiceCard";
import type { RelatedServicesSettings, Service } from "@/type/section";

export default function RelatedServicesSection({ services, currentId, settings }: { services: Service[]; currentId: string; settings: RelatedServicesSettings }) {
  const others = services.filter((x) => x.id !== currentId).slice(0, settings.count);
  return (
    <Section>
      <SectionHeader label={settings.label} title={settings.title} />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{others.map((o, i) => <ServiceCard key={o.id} s={o} i={i} />)}</div>
    </Section>
  );
}
