import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import BlogListSection from "@/components/sections/Blog/BlogListSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraBlogPageBanner1} />
      <BlogListSection posts={sections.Blog.variants.CyvoraBlog1.posts} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
