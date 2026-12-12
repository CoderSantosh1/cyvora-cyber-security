import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import StatsSection from "@/components/sections/Stats/StatsSection";
import CaseListSection from "@/components/sections/CaseStudies/CaseListSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Case Studies" };

export default function CaseStudiesPage() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraCaseStudiesPageBanner1} />
      <StatsSection data={sections.CompanyStatistics.variants.CyvoraCaseStats1} />
      <CaseListSection cases={sections.CaseStudyListing.variants.CyvoraCaseStudyListing1.cases} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
