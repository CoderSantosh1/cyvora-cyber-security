import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { ResultCard } from "./ResultCard";
import type { CaseDetailSettings, CaseStudy } from "@/type/section";

export default function CaseDetailSection({ study: c, data }: { study: CaseStudy; data: CaseDetailSettings }) {
  return (
    <Section>
      <div className="grid gap-6 sm:grid-cols-3">{c.results.map((r, i) => <ResultCard key={r.label} result={r} i={i} />)}</div>
      <div className="mt-16 grid items-start gap-10 lg:grid-cols-2">
        <div className="reveal reveal-left relative aspect-[628/440] overflow-hidden rounded-[28px] border border-white/10"><Image src={c.image} alt={c.title} fill sizes="640px" className="object-cover" /></div>
        <div className="reveal reveal-right flex flex-col gap-8">
          <div><h2 className="font-display text-3xl font-semibold">{data.challengeTitle}</h2><p className="mt-3 text-lg leading-8 text-muted">{c.challenge}</p></div>
          <div><h2 className="font-display text-3xl font-semibold">{data.solutionTitle}</h2><p className="mt-3 text-lg leading-8 text-muted">{c.solution}</p></div>
        </div>
      </div>
    </Section>
  );
}
