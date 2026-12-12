import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import FaqAccordionSection from "@/components/sections/FAQ/FaqAccordionSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  const cta = { ...sections.CtaBanner.variants.CyvoraCta1, title: "Still have questions?", text: "Talk to an analyst. No sales pitch, just straight answers." };
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraFaqPageBanner1} />
      <FaqAccordionSection data={sections.FaqList.variants.CyvoraFaq1} />
      <CtaBanner data={cta} />
    </main>
  );
}
