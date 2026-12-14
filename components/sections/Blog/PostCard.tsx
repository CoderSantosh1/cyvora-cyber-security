import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { delay } from "@/components/ui/delay";
import type { Post } from "@/type/section";

export function PostCard({ p, i = 0 }: { p: Post; i?: number }) {
  return (
    <Link href={`/blog/${p.id}/`} style={delay(i * 120)}
      className="reveal group flex flex-col overflow-hidden rounded-[22px] border border-white/[0.07] bg-panel transition-all duration-500 hover:-translate-y-2 hover:border-cyan/40">
      <div className="relative aspect-[410/260] overflow-hidden">
        <Image src={p.image} alt="" fill sizes="(min-width:1024px) 410px, 100vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-110" />
        <div className="absolute left-4 top-4 grid size-[52px] place-content-center rounded-xl bg-cyan text-center text-ink"><div className="font-display text-xl leading-none font-bold">{p.day}</div><div className="text-xs font-semibold">{p.month}</div></div>
      </div>
      <div className="flex flex-col gap-3 p-6">
        <div className="flex items-center gap-3 text-sm text-muted"><span className="font-medium text-cyan">{p.tag}</span><span>·</span><span>{p.read}</span></div>
        <h3 className="font-display text-xl font-semibold leading-snug">{p.title}</h3>
        <span className="mt-1 flex items-center gap-2 text-[15px] font-semibold text-cyan">Read article <Arrow className="size-4 transition-transform group-hover:translate-x-1.5" /></span>
      </div>
    </Link>
  );
}
