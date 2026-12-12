import { Section } from "@/components/ui/Section";
import { CaseGrid } from "./CaseGrid";
import type { CaseStudy } from "@/type/section";

export default function CaseListSection({ cases }: { cases: CaseStudy[] }) {
  return <Section className="!pt-0"><CaseGrid cases={cases} /></Section>;
}
