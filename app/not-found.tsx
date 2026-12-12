import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";

export default function NotFound() {
  return <main><PageBanner data={data.categories.Cybersecurity.sections.PageBanner.variants.CyvoraNotFoundPageBanner1} /></main>;
}
