import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CheckItem } from "@/components/ui/CheckItem";
import type { TeamDetailSettings, TeamMember } from "@/type/section";

export default function TeamDetailSection({ member: m, data }: { member: TeamMember; data: TeamDetailSettings }) {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-16">
        <aside className="reveal reveal-left flex flex-col gap-5 self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-white/10">
            <Image src={m.image} alt={m.name} fill sizes="(min-width:1024px) 420px, 100vw" className="object-cover" />
          </div>
          <dl className="grid grid-cols-2 gap-4">
            {[[m.experience, data.experienceLabel], [m.projects, data.projectsLabel]].map(([value, label]) => (
              <div key={label} className="flex flex-col rounded-2xl border border-cyan/30 bg-panel p-5 text-center">
                <dt className="order-2 mt-1 text-sm text-muted">{label}</dt>
                <dd className="font-display text-3xl font-semibold text-cyan">{value}</dd>
              </div>
            ))}
          </dl>
          <a href={`mailto:${m.email}`} className="rounded-2xl border border-white/10 bg-panel p-4 text-center text-muted transition-colors hover:border-cyan/40 hover:text-cyan">{m.email}</a>
        </aside>
        <div className="reveal flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-3xl font-medium sm:text-4xl">{data.aboutTitle} {m.name}</h2>
            <p className="font-medium text-cyan">{m.role}</p>
            {m.about.map((t) => (<p key={t} className="text-lg leading-8 text-muted">{t}</p>))}
          </div>
          <div>
            <h3 className="mb-4 font-display text-2xl font-semibold">{data.skillsTitle}</h3>
            <ul className="grid gap-4 sm:grid-cols-2">{m.skills.map((s) => <CheckItem key={s} card>{s}</CheckItem>)}</ul>
          </div>
          <div>
            <h3 className="mb-4 font-display text-2xl font-semibold">{data.certTitle}</h3>
            <ul className="flex flex-wrap gap-3">{m.certifications.map((c) => (<li key={c} className="rounded-full border border-cyan/40 bg-cyan/10 px-5 py-2 text-sm font-medium">{c}</li>))}</ul>
          </div>
          <div><Button href={data.ctaUrl}>{data.ctaText}</Button></div>
        </div>
      </div>
    </Section>
  );
}
