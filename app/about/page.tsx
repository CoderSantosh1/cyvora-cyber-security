import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import AboutWeAreSection from "@/components/sections/About/AboutWeAreSection";
import StatsSection from "@/components/sections/Stats/StatsSection";
import BrandsSection from "@/components/sections/Home/BrandsSection";
import ValuesSection from "@/components/sections/About/ValuesSection";
import WhyChooseSection from "@/components/sections/Home/WhyChooseSection";
import WorkProcessSection from "@/components/sections/About/WorkProcessSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "About Us" };

export default function About() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraAboutPageBanner1} />
      <AboutWeAreSection data={sections.AboutStory.variants.CyvoraAboutStory1} showCta={false} />
      <StatsSection data={sections.CompanyStatistics.variants.CyvoraAboutStats1} />
      <BrandsSection data={sections.Brands.variants.CyvoraBrands1} />
      <ValuesSection data={sections.Values.variants.CyvoraValues1} />
      <WhyChooseSection data={sections.WhyChoose.variants.CyvoraWhyChoose1} />
      <WorkProcessSection data={sections.WorkProcess.variants.CyvoraWorkProcess1} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
