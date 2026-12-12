import { CaseCard } from "./CaseCard";
import type { CaseStudy } from "@/type/section";

export function CaseGrid({ cases, limit }: { cases: CaseStudy[]; limit?: number }) {
  const list = limit ? cases.slice(0, limit) : cases;
  return <div className="grid gap-6 md:grid-cols-2">{list.map((c, i) => <CaseCard key={c.id} c={c} i={i} />)}</div>;
}
