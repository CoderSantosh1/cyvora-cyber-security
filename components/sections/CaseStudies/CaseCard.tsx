import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { delay } from "@/components/ui/delay";
import type { CaseStudy } from "@/type/section";

export function CaseCard({ c, i = 0 }: { c: CaseStudy; i?: number }) {
  return (
    <Link href={`/case-studies/${c.id}/`} style={delay((i % 2) * 120)}
      className="reveal group flex flex-col gap-5 overflow-hidden rounded-[24px] border border-white/[0.07] bg-panel p-4 transition-all duration-500 hover:border-cyan/40 sm:p-5">
      <div className="relative aspect-[628/440] overflow-hidden rounded-2xl">
        <Image src={c.image} alt={c.title} fill sizes="(min-width:768px) 628px, 100vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-110" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-4 py-1.5 text-sm font-medium text-cyan backdrop-blur">{c.tag}</span>
      </div>
      <div className="flex items-start justify-between gap-4 px-1 pb-1">
        <h3 className="font-display text-xl font-semibold leading-snug sm:text-2xl">{c.title}</h3>
        <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-cyan group-hover:bg-cyan group-hover:text-ink"><Arrow className="size-[18px] -rotate-45 transition-transform group-hover:rotate-0" /></span>
      </div>
    </Link>
  );
}
