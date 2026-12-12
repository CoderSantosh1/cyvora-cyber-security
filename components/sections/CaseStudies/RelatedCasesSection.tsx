import { Section } from "@/components/ui/Section";
import { CaseGrid } from "./CaseGrid";
import type { CaseStudy } from "@/type/section";

export default function RelatedCasesSection({ title, cases, limit = 2 }: { title: string; cases: CaseStudy[]; limit?: number }) {
  return (
    <Section className="!pt-0">
      <h2 className="reveal mb-10 font-display text-3xl font-semibold">{title}</h2>
      <CaseGrid cases={cases} limit={limit} />
    </Section>
  );
}
