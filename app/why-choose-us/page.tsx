import type { Metadata } from "next";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import WhyChooseSection from "@/components/sections/Home/WhyChooseSection";
import ComparisonSection from "@/components/sections/WhyUs/ComparisonSection";
import TestimonialSection from "@/components/sections/Testimonials/TestimonialSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";

const sections = data.categories.Cybersecurity.sections;
export const metadata: Metadata = { title: "Why Choose Us" };

export default function WhyChooseUs() {
  return (
    <main>
      <PageBanner data={sections.PageBanner.variants.CyvoraWhyUsPageBanner1} />
      <WhyChooseSection data={sections.WhyChoose.variants.CyvoraWhyChoose1} />
      <ComparisonSection data={sections.Comparison.variants.CyvoraComparison1} />
      <TestimonialSection data={sections.Testimonial.variants.CyvoraTestimonial1} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
    </main>
  );
}
