import data from "@/data/data.json";
import HomeHero from "@/components/sections/Home/HomeHero";
import AboutWeAreSection from "@/components/sections/About/AboutWeAreSection";
import BrandsSection from "@/components/sections/Home/BrandsSection";
import ServicesGridSection from "@/components/sections/Services/ServicesGridSection";
import WhyChooseSection from "@/components/sections/Home/WhyChooseSection";
import CaseStudiesSection from "@/components/sections/CaseStudies/CaseStudiesSection";
import PackageListSection from "@/components/sections/Package/PackageListSection";
import WorkProcessSection from "@/components/sections/About/WorkProcessSection";
import TestimonialSection from "@/components/sections/Testimonials/TestimonialSection";
import FaqAccordionSection from "@/components/sections/FAQ/FaqAccordionSection";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import LatestBlogsSection from "@/components/sections/Blog/LatestBlogsSection";

const sections = data.categories.Cybersecurity.sections;

export default function Home() {
  return (
    <main>
      <HomeHero data={sections.Banner.variants.CyvoraBanner1} />
      <AboutWeAreSection data={sections.AboutStory.variants.CyvoraAboutStory1} />
      <BrandsSection data={sections.Brands.variants.CyvoraBrands1} />
      <ServicesGridSection data={sections.ServiceListing.variants.CyvoraServiceListing1} />
      <WhyChooseSection data={sections.WhyChoose.variants.CyvoraWhyChoose1} />
      <CaseStudiesSection data={sections.CaseStudyListing.variants.CyvoraCaseStudyListing1} />
      <PackageListSection data={sections.Pricing.variants.CyvoraPricing1} />
      <WorkProcessSection data={sections.WorkProcess.variants.CyvoraWorkProcess1} />
      <TestimonialSection data={sections.Testimonial.variants.CyvoraTestimonial1} />
      <FaqAccordionSection data={sections.FaqList.variants.CyvoraFaq1} />
      <CtaBanner data={sections.CtaBanner.variants.CyvoraCta1} />
      <LatestBlogsSection data={sections.Blog.variants.CyvoraBlog1} />
    </main>
  );
}
