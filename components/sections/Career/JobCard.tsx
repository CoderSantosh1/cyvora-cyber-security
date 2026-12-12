import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { delay } from "@/lib/utils";
import type { Job } from "@/type/section";

export function JobCard({ j, i, applyText, applyUrl }: { j: Job; i: number; applyText: string; applyUrl: string }) {
  return (
    <li style={delay(i * 80)} className="reveal">
      <Link href={applyUrl} className="group flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-panel p-6 transition-all duration-300 hover:border-cyan/50 hover:bg-panel-2 sm:flex-row sm:items-center">
        <div><h3 className="font-display text-xl font-semibold">{j.title}</h3><p className="mt-1 text-sm text-muted">{j.place} · {j.type}</p></div>
        <span className="flex items-center gap-2 font-semibold text-cyan">{applyText} <Arrow className="transition-transform group-hover:translate-x-1.5" /></span>
      </Link>
    </li>
  );
}
