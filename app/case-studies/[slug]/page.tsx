import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import CaseDetailSection from "@/components/sections/CaseStudies/CaseDetailSection";
import RelatedCasesSection from "@/components/sections/CaseStudies/RelatedCasesSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
const cases = sections.CaseStudyListing.variants.CyvoraCaseStudyListing1.cases;

export const dynamicParams = false;
export const generateStaticParams = () => cases.map((c) => ({ slug: c.id }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = cases.find((x) => x.id === slug);
  return { title: c?.title, description: c?.summary };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = cases.find((x) => x.id === slug);
  if (!c) notFound();
  const settings = sections.CaseDetailSettings.variants.CaseDetailSection;
  const base = sections.PageBanner.variants.CyvoraCaseDetailPageBanner1;
  const banner = { ...base, label: c.tag, title: c.title, description: c.summary, image: c.image, breadcrumbs: [...base.breadcrumbs, { label: c.tag, url: `/case-studies/${c.id}/` }] };
  return (
    <main>
      <PageBanner data={banner} />
      <CaseDetailSection study={c} data={settings} />
      <RelatedCasesSection title={settings.moreTitle} cases={cases} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
