import Image from "next/image";
import { delay } from "@/components/ui/delay";
import type { TeamMember } from "@/type/section";

export function TeamCard({ m, i, image }: { m: TeamMember; i: number; image: string }) {
  return (
    <article style={delay((i % 3) * 100)} className="reveal group overflow-hidden rounded-[22px] border border-white/10 bg-panel transition-all duration-500 hover:-translate-y-2 hover:border-cyan/40">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={image} alt="" fill sizes="400px" style={{ objectPosition: `${(i * 37) % 100}% 40%` }} className="object-cover transition-transform duration-1000 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-panel to-transparent" />
        {/* <span className="absolute bottom-4 left-5 grid size-14 place-items-center rounded-full bg-cyan font-display text-lg font-bold text-ink">{m.name.split(" ").map((w) => w[0]).join("")}</span> */}
      </div>
      <div className="p-6"><h3 className="font-display text-xl font-semibold">{m.name}</h3><p className="mt-1 text-sm font-medium text-cyan">{m.role}</p><p className="mt-3 text-[15px] leading-7 text-muted">{m.bio}</p></div>
    </article>
  );
}
