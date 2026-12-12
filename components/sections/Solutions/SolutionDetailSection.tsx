import { Section } from "@/components/ui/Section";
import { CheckItem } from "@/components/ui/CheckItem";
import type { Solution, SolutionDetailSettings } from "@/type/section";

export default function SolutionDetailSection({ solution: s, data }: { solution: Solution; data: SolutionDetailSettings }) {
  return (
    <Section>
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
        <div className="reveal reveal-left"><h2 className="font-display text-4xl font-medium tracking-tight">{data.titlePrefix} {s.title}</h2><p className="mt-5 text-lg leading-8 text-muted">{s.intro}</p></div>
        <ul className="reveal reveal-right flex flex-col gap-4">{s.points.map((p) => <CheckItem key={p} card>{p}</CheckItem>)}</ul>
      </div>
    </Section>
  );
}
