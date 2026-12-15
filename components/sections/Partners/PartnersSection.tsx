import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { PartnerCard } from "./PartnerCard";
import type { PartnersData } from "@/type/section";

export default function PartnersSection({ data }: { data: PartnersData }) {
  return (
    <Section bg="hex">
      <SectionHeader label={data.label} title={data.title} text={data.text} />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((p, i) => <PartnerCard key={p.name} p={p} i={i} />)}</div>
      <div className="reveal mt-10 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-cyan/30 bg-panel-2 p-8 sm:flex-row sm:items-center">
        <div><h3 className="font-display text-2xl font-semibold">{data.ctaTitle}</h3><p className="mt-1 text-muted">{data.ctaText}</p></div>
        <Button href={data.buttonUrl}>{data.buttonText}</Button>
      </div>
    </Section>
  );
}
