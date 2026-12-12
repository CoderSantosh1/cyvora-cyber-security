import { Hero } from "@/components/sections/Hero/Hero";
import { HeroContent } from "@/components/sections/Hero/HeroContent";
import type { HomeHeroData } from "@/type/section";

/** Home page hero: giant headline, CTA buttons and live stats. */
export default function HomeHero({ data }: { data: HomeHeroData }) {
  return (
    <Hero image={data.image} size="tall">
      <HeroContent size="tall" label={data.tagline} title={data.title} text={data.description} actions={data.buttons} stats={data.stats} />
    </Hero>
  );
}
