import { Hero } from "@/components/sections/Hero/Hero";
import { HeroContent } from "@/components/sections/Hero/HeroContent";
import type { PageBannerData } from "@/type/section";

/** Inner-page hero banner (label, title, description, breadcrumbs). */
export default function PageBanner({ data }: { data: PageBannerData }) {
  return (
    <Hero image={data.image ?? "/image/home/hero.webp"}>
      <HeroContent label={data.label} title={data.title} text={data.description} crumbs={data.breadcrumbs} />
    </Hero>
  );
}
