import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import ServiceDetailContentSection from "@/components/sections/Services/ServiceDetailContentSection";
import RelatedServicesSection from "@/components/sections/Services/RelatedServicesSection";
import StatsSection from "@/components/sections/Stats/StatsSection";
import FaqAccordionSection from "@/components/sections/FAQ/FaqAccordionSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
const services = sections.ServiceListing.variants.CyvoraServiceListing1.services;

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.id }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.id === slug);
  return { title: s?.title, description: s?.short };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.id === slug);
  if (!s) notFound();
  const base = sections.PageBanner.variants.CyvoraServiceDetailPageBanner1;
  const banner = { ...base, title: s.title, description: s.short, image: s.image, breadcrumbs: [...base.breadcrumbs, { label: s.title, url: `/services/${s.id}/` }] };
  return (
    <main>
      <PageBanner data={banner} />
      <ServiceDetailContentSection service={s} data={sections.ServiceDetailSettings.variants.ServiceDetailContentSection} />
      <StatsSection data={{ stats: s.stats }} className="!py-0" />
      <FaqAccordionSection data={sections.FaqList.variants.CyvoraFaq1} limit={4} />
      <RelatedServicesSection services={services} currentId={s.id} settings={sections.ServiceDetailSettings.variants.RelatedServicesSection} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
