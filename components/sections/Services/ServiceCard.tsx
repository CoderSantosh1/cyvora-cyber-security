import Link from "next/link";
import { Icon, Arrow } from "@/components/ui/Icons";
import { delay } from "@/components/ui/delay";
import type { Service } from "@/type/section";

export function ServiceCard({ s, i = 0 }: { s: Service; i?: number }) {
  return (
    <Link href={`/services/${s.id}/`} style={delay((i % 3) * 120)}
      className="reveal group relative flex h-[440px] flex-col justify-end overflow-hidden rounded-[22px] border border-white/[0.07] bg-panel p-5 transition-all duration-500 hover:-translate-y-2 hover:border-cyan/40 sm:h-[460px]">
      <div className="absolute inset-x-0 top-0 h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(0,224,229,.32),transparent_65%)]" />
      {[220, 160, 104].map((d, k) => (
        <span key={d} style={{ width: d, height: d, top: 139 - d / 2, marginLeft: -d / 2, animationDelay: `${k * 0.6}s` }} className="absolute left-1/2 animate-ring rounded-full border border-cyan/25" />
      ))}
      <div className="absolute left-1/2 top-[95px] -ml-11 grid size-[88px] place-items-center rounded-[22px] border-[1.5px] border-cyan/60 bg-ink/85 shadow-[0_0_32px_rgba(0,224,229,.45)] transition-transform duration-500 group-hover:scale-110">
        <Icon name={s.icon} />
      </div>
      <div className="relative flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-panel-2/90 px-6 py-6">
        <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
        <p className="text-base leading-[26px] text-muted">{s.short}</p>
        <span className="flex items-center gap-2 text-[15px] font-semibold text-cyan">Learn more <Arrow className="size-4 transition-transform group-hover:translate-x-1.5" /></span>
      </div>
    </Link>
  );
}
