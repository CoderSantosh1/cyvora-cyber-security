import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PolicyContentSection from "@/components/sections/Legal/PolicyContentSection";

const sections = data.categories.Cybersecurity.sections;
const policy = sections.LegalPolicy.variants.PrivacyPolicy;
export const metadata: Metadata = { title: policy.title };

export default function Page() {
  const base = sections.PageBanner.variants.CyvoraLegalPageBanner1;
  const banner = { ...base, title: policy.title, description: policy.updated, breadcrumbs: [{ label: policy.title, url: "/privacy-policy/" }] };
  return (
    <main>
      <PageBanner data={banner} />
      <PolicyContentSection data={policy} />
    </main>
  );
}
