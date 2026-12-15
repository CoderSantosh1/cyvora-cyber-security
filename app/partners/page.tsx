import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PartnersSection from "@/components/sections/Partners/PartnersSection";
import BrandsSection from "@/components/sections/Home/BrandsSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Partners" };

export default function Partners() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraPartnersPageBanner1} />
      <PartnersSection data={sections.Partners.variants.CyvoraPartners1} />
      <BrandsSection data={sections.Brands.variants.CyvoraBrands1} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
