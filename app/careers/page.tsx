import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import CareerIntroSection from "@/components/sections/Career/CareerIntroSection";
import CareerListSection from "@/components/sections/Career/CareerListSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Careers" };

export default function Careers() {
  const cta = { ...sections.CtaBanner.variants.CyvoraCta1, title: "Do not see your role?", text: "Send us your résumé anyway. We are always meeting great people." };
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraCareersPageBanner1} />
      <CareerIntroSection data={sections.CareerPerks.variants.CyvoraCareerPerks1} />
      <CareerListSection data={sections.CareerListing.variants.CyvoraCareerListing1} />
      <CtaBanner data={cta} />
    </main>
  );
}
