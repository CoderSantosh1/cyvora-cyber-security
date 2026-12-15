import { Icon } from "@/components/ui/Icons";
import { CheckItem } from "@/components/ui/CheckItem";
import { delay } from "@/components/ui/delay";
import type { MissionItem } from "@/type/section";

export function MissionCard({ c, i }: { c: MissionItem; i: number }) {
  return (
    <article style={delay(i * 140)} className="reveal flex flex-col gap-5 rounded-[24px] border border-white/10 bg-panel p-8 transition-all duration-500 hover:-translate-y-2 hover:border-cyan/50 sm:p-10">
      <span className="grid size-16 place-items-center rounded-2xl border border-cyan/40 bg-cyan/10"><Icon name={c.icon} className="size-8" /></span>
      <h3 className="font-display text-3xl font-semibold">{c.title}</h3>
      <p className="text-lg leading-8 text-muted">{c.text}</p>
      <ul className="flex flex-col gap-3">{c.points.map((p) => <CheckItem key={p}>{p}</CheckItem>)}</ul>
    </article>
  );
}
