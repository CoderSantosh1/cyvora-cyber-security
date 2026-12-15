import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import TeamDetailSection from "@/components/sections/Team/TeamDetailSection";
import RelatedTeamSection from "@/components/sections/Team/RelatedTeamSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
const members = sections.TeamMembers.variants.CyvoraTeam1.members;

export const dynamicParams = false;
export const generateStaticParams = () => members.map((m) => ({ slug: m.id }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = members.find((x) => x.id === slug);
  return { title: m?.name, description: m?.bio };
}

export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = members.findIndex((x) => x.id === slug);
  if (index < 0) notFound();
  const m = members[index];
  const base = sections.PageBanner.variants.CyvoraTeamPageBanner1;
  const banner = { ...base, title: m.name, description: m.bio, breadcrumbs: [...base.breadcrumbs, { label: m.name, url: `/team/${m.id}/` }] };
  const settings = sections.TeamDetailSettings.variants.CyvoraTeamDetail1;
  const more = [1, 2, 3].map((n) => members[(index + n) % members.length]);
  return (
    <main>
      <PageBanner data={banner} />
      <TeamDetailSection member={m} data={settings} />
      <RelatedTeamSection label={settings.moreLabel} title={settings.moreTitle} members={more} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
