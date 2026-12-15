import { Check } from "@/components/ui/Icons";
import type { ComparisonRow as Row } from "@/type/section";

export function ComparisonRow({ r, usTitle, otherTitle }: { r: Row; usTitle: string; otherTitle: string }) {
  return (
    <div className="grid gap-2 border-b border-white/[0.07] px-6 py-5 last:border-0 sm:grid-cols-[1fr_1.3fr_1.3fr] sm:gap-4">
      <span className="font-semibold">{r.feature}</span>
      <span className="flex items-center gap-2.5"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-cyan/20 text-cyan"><Check /></span><span className="sr-only">{usTitle}: </span>{r.us}</span>
      <span className="text-muted"><span className="sm:sr-only">{otherTitle}: </span>{r.other}</span>
    </div>
  );
}
