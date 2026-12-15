import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import AwardsSection from "@/components/sections/Awards/AwardsSection";
import StatsSection from "@/components/sections/Stats/StatsSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Awards" };

export default function Awards() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraAwardsPageBanner1} />
      <AwardsSection data={sections.Awards.variants.CyvoraAwards1} />
      <StatsSection data={sections.CompanyStatistics.variants.CyvoraAboutStats1} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
