import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import BlogDetailSection from "@/components/sections/Blog/BlogDetailSection";
import RelatedPostsSection from "@/components/sections/Blog/RelatedPostsSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
const blog = sections.Blog.variants.CyvoraBlog1;

export const dynamicParams = false;
export const generateStaticParams = () => blog.posts.map((p) => ({ slug: p.id }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = blog.posts.find((x) => x.id === slug);
  return { title: p?.title, description: p?.excerpt };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = blog.posts.find((x) => x.id === slug);
  if (!p) notFound();
  const base = sections.PageBanner.variants.CyvoraBlogDetailPageBanner1;
  const banner = { ...base, label: p.tag, title: p.title, description: `${p.day} ${p.month} 2026 · ${p.read}`, image: p.image, breadcrumbs: [...base.breadcrumbs, { label: p.tag, url: `/blog/${p.id}/` }] };
  return (
    <main>
      <PageBanner data={banner} />
      <BlogDetailSection post={p} />
      <RelatedPostsSection title={blog.relatedTitle} posts={blog.posts} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
