import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import SolutionDetailSection from "@/components/sections/Solutions/SolutionDetailSection";
import ServicesGridSection from "@/components/sections/Services/ServicesGridSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
const solutions = sections.SolutionListing.variants.CyvoraSolutionListing1.solutions;

export const dynamicParams = false;
export const generateStaticParams = () => solutions.map((s) => ({ slug: s.id }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = solutions.find((x) => x.id === slug);
  return { title: s?.title, description: s?.short };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = solutions.find((x) => x.id === slug);
  if (!s) notFound();
  const base = sections.PageBanner.variants.CyvoraSolutionDetailPageBanner1;
  const banner = { ...base, title: s.title, description: s.short, breadcrumbs: [...base.breadcrumbs, { label: s.title, url: `/solutions/${s.id}/` }] };
  return (
    <main>
      <PageBanner data={banner} />
      <SolutionDetailSection solution={s} data={sections.SolutionDetailSettings.variants.SolutionDetailSection} />
      <ServicesGridSection data={sections.ServiceListing.variants.CyvoraServiceListing1} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
