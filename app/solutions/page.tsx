import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import SolutionsGridSection from "@/components/sections/Solutions/SolutionsGridSection";
import WorkProcessSection from "@/components/sections/About/WorkProcessSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Solutions" };

export default function Solutions() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraSolutionsPageBanner1} />
      <SolutionsGridSection data={sections.SolutionListing.variants.CyvoraSolutionListing1} />
      <WorkProcessSection data={sections.WorkProcess.variants.CyvoraWorkProcess1} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
