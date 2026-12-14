import Link from "next/link";
import { Arrow, Icon } from "@/components/ui/Icons";
import { delay } from "@/components/ui/delay";
import type { Solution } from "@/type/section";

export function SolutionCard({ s, i, linkText }: { s: Solution; i: number; linkText: string }) {
  return (
    <Link href={`/solutions/${s.id}/`} style={delay(i * 120)} className="reveal group flex flex-col gap-5 rounded-[24px] border border-white/10 bg-panel p-8 transition-all duration-500 hover:-translate-y-2 hover:border-cyan/50">
      <span className="grid size-16 place-items-center rounded-2xl border border-cyan/50 bg-cyan/10 shadow-[0_0_30px_rgba(0,224,229,.25)]"><Icon name={s.icon} className="size-8" /></span>
      <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
      <p className="leading-7 text-muted">{s.short}</p>
      <span className="mt-auto flex items-center gap-2 font-semibold text-cyan">{linkText} <Arrow className="transition-transform group-hover:translate-x-1.5" /></span>
    </Link>
  );
}
