import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import ContactMapSection from "@/components/sections/Contact/ContactMapSection";
import ContactPanelSection from "@/components/sections/Contact/ContactPanelSection";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraContactPageBanner1} />
      <ContactPanelSection info={sections.ContactInfo.variants.CyvoraContactInfo1} form={sections.ContactForm.variants.CyvoraContactForm1} />
      <ContactMapSection data={sections.ContactMap.variants.CyvoraContactMap1} />
    </main>
  );
}
