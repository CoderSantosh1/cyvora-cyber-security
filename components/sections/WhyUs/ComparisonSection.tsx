import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ComparisonRow } from "./ComparisonRow";
import type { ComparisonData } from "@/type/section";

export default function ComparisonSection({ data }: { data: ComparisonData }) {
  return (
    <Section bg="grid">
      <SectionHeader label={data.label} title={data.title} />
      <div className="reveal mx-auto mt-14 max-w-4xl overflow-hidden rounded-[24px] border border-white/10 bg-panel">
        <div className="hidden grid-cols-[1fr_1.3fr_1.3fr] gap-4 border-b border-white/10 bg-panel-2 px-6 py-4 font-display font-semibold sm:grid">
          <span /><span className="text-cyan">{data.usTitle}</span><span className="text-muted">{data.otherTitle}</span>
        </div>
        {data.rows.map((r) => <ComparisonRow key={r.feature} r={r} usTitle={data.usTitle} otherTitle={data.otherTitle} />)}
      </div>
    </Section>
  );
}
