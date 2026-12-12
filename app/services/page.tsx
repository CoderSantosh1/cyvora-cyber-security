import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import ServicesGridSection from "@/components/sections/Services/ServicesGridSection";
import WhyChooseSection from "@/components/sections/Home/WhyChooseSection";
import WorkProcessSection from "@/components/sections/About/WorkProcessSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Services" };

export default function Services() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraServicesPageBanner1} />
      <ServicesGridSection data={sections.ServiceListing.variants.CyvoraServiceListing1} withHeader={false} />
      <WhyChooseSection data={sections.WhyChoose.variants.CyvoraWhyChoose1} />
      <WorkProcessSection data={sections.WorkProcess.variants.CyvoraWorkProcess1} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
