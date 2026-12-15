import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";
import { delay } from "@/components/ui/delay";
import type { TeamMember } from "@/type/section";

export function TeamCard({ m, i }: { m: TeamMember; i: number }) {
  return (
    <Link href={`/team/${m.id}/`} style={delay((i % 3) * 100)} className="reveal group flex flex-col overflow-hidden rounded-[22px] border border-white/10 bg-panel transition-all duration-500 hover:-translate-y-2 hover:border-cyan/40">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={m.image} alt={m.name} fill sizes="400px" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-panel/70 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold">{m.name}</h3>
        <p className="mt-1 text-sm font-medium text-cyan">{m.role}</p>
        <p className="mt-3 text-[15px] leading-7 text-muted">{m.bio}</p>
        <span className="mt-auto flex items-center gap-2 pt-4 text-[15px] font-semibold text-cyan">View profile <Arrow className="size-4 transition-transform group-hover:translate-x-1.5" /></span>
      </div>
    </Link>
  );
}
