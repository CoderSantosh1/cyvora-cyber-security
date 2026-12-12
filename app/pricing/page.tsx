import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PackageListSection from "@/components/sections/Package/PackageListSection";
import WorkProcessSection from "@/components/sections/About/WorkProcessSection";
import FaqAccordionSection from "@/components/sections/FAQ/FaqAccordionSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraPricingPageBanner1} />
      <PackageListSection data={sections.Pricing.variants.CyvoraPricing1} header={false} />
      <WorkProcessSection data={sections.WorkProcess.variants.CyvoraWorkProcess1} />
      <FaqAccordionSection data={sections.FaqList.variants.CyvoraFaq1} limit={4} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
