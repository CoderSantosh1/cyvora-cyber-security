import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import MissionVisionSection from "@/components/sections/Mission/MissionVisionSection";
import ValuesSection from "@/components/sections/About/ValuesSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Mission & Vision" };

export default function MissionVision() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraMissionPageBanner1} />
      <MissionVisionSection data={sections.MissionVision.variants.CyvoraMission1} />
      <ValuesSection data={sections.Values.variants.CyvoraValues1} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
