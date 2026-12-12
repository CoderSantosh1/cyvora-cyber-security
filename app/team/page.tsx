import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import TeamSection from "@/components/sections/Team/TeamSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Our Team" };

export default function Team() {
  const cta = { ...sections.CtaBanner.variants.CyvoraCta1, title: "Want to work with people like these?", text: "Join our team or talk to an analyst about your security needs." };
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraTeamPageBanner1} />
      <TeamSection data={sections.TeamMembers.variants.CyvoraTeam1} />
      <CtaBanner data={cta} />
    </main>
  );
}
