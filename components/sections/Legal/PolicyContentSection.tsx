import { Section } from "@/components/ui/Section";
import { PolicyItem } from "./PolicyItem";
import type { PolicyData } from "@/type/section";

export default function PolicyContentSection({ data }: { data: PolicyData }) {
  return (
    <Section>
      <div className="mx-auto flex max-w-3xl flex-col gap-10">{data.sections.map((s, i) => <PolicyItem key={s.heading} item={s} i={i} />)}</div>
    </Section>
  );
}
