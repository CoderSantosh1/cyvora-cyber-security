import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CheckItem } from "@/components/ui/CheckItem";
import { Section } from "@/components/ui/Section";
import type { AboutStoryData } from "@/type/section";

export default function AboutWeAreSection({ data, showCta = true }: { data: AboutStoryData; showCta?: boolean }) {
  return (
    <Section bg="world">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.14fr)_minmax(0,1fr)] lg:gap-20">
        <div className="reveal reveal-left relative aspect-[5/4] overflow-hidden rounded-[28px] border border-white/10">
          <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width:1024px) 640px, 100vw" className="object-cover transition-transform duration-1000 hover:scale-105" />
          <div className="absolute bottom-5 left-5 animate-float rounded-2xl border border-white/10 bg-ink/80 px-5 py-4 backdrop-blur">
            <div className="font-display text-4xl font-medium text-cyan">{data.badge.value}</div>
            <div className="text-sm leading-5 text-white/80">{data.badge.lines.map((l, i) => <span key={l}>{i > 0 && <br />}{l}</span>)}</div>
          </div>
        </div>
        <div className="reveal reveal-right flex flex-col items-start gap-6">
          <SectionLabel>{data.label}</SectionLabel>
          <h2 className="font-display text-[34px] leading-[1.15] font-medium tracking-tight sm:text-5xl lg:text-[52px]">{data.title}</h2>
          <ul className="flex flex-col gap-3.5">{data.points.map((t) => <CheckItem key={t}>{t}</CheckItem>)}</ul>
          {showCta && <Button href={data.ctaUrl}>{data.ctaText}</Button>}
        </div>
      </div>
    </Section>
  );
}
