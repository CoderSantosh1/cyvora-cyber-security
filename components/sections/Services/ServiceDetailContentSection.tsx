import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icons";
import { CheckItem } from "@/components/ui/CheckItem";
import type { Service, ServiceDetailSettings } from "@/type/section";

export default function ServiceDetailContentSection({ service: s, data }: { service: Service; data: ServiceDetailSettings }) {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="reveal reveal-left relative aspect-[5/4] overflow-hidden rounded-[28px] border border-white/10">
          <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          <span className="absolute bottom-5 left-5 grid size-16 place-items-center rounded-2xl border border-cyan/60 bg-ink/85 shadow-[0_0_32px_rgba(0,224,229,.45)] animate-float"><Icon name={s.icon} className="size-8" /></span>
        </div>
        <div className="reveal reveal-right flex flex-col items-start gap-6">
          <h2 className="font-display text-[34px] leading-[1.1] font-medium tracking-tight sm:text-5xl">{data.titlePrefix} {s.title.toLowerCase()} {data.titleSuffix}</h2>
          <p className="text-lg leading-8 text-muted">{s.intro}</p>
          <ul className="flex flex-col gap-3.5">{s.points.map((p) => <CheckItem key={p}>{p}</CheckItem>)}</ul>
          <Link href={data.ctaUrl} className="rounded-full bg-cyan px-7 py-[15px] font-semibold text-ink transition-all hover:-translate-y-0.5">{data.ctaText}</Link>
        </div>
      </div>
    </Section>
  );
}
