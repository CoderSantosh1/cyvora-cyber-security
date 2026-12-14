import { SectionLabel } from "@/components/ui/SectionLabel";
import { HeroBreadcrumb } from "./HeroBreadcrumb";
import { HeroTitle } from "./HeroTitle";
import { HeroText } from "./HeroText";
import { HeroActions } from "./HeroActions";
import { HeroStats } from "./HeroStats";
import type { HeroProps } from "@/type/section";

/** Content block of a hero: breadcrumb, label, title, text, buttons, stats. */
export function HeroContent({ label, title, text, crumbs, actions, stats, size = "regular" }: HeroProps) {
  const tall = size === "tall";
  const v = tall ? "display" : "page";
  return tall ? (
    <div className="relative mx-auto flex min-h-[780px] max-w-[1320px] flex-col px-5 pb-10 pt-36 sm:px-8 lg:min-h-[900px] lg:px-8 lg:pb-[62px] lg:pt-[162px]">
      <div className="flex flex-col items-start gap-6 lg:-ml-2.5 lg:gap-7">
        {label && <SectionLabel className="animate-fade-up">{label}</SectionLabel>}
        <HeroTitle variant={v}>{title}</HeroTitle>
        {text && <HeroText variant={v}>{text}</HeroText>}
        {actions && actions.length > 0 && <HeroActions actions={actions} />}
      </div>
      {stats && <div className="mt-auto"><HeroStats stats={stats} /></div>}
    </div>
  ) : (
    <div className="relative mx-auto flex max-w-[1320px] flex-col items-start gap-6 px-5 pb-16 pt-40 sm:px-8 lg:px-8 lg:pb-24 lg:pt-52">
      {crumbs && crumbs.length > 0 && <HeroBreadcrumb crumbs={crumbs} />}
      <SectionLabel className="animate-fade-up">{label}</SectionLabel>
      <HeroTitle variant={v}>{title}</HeroTitle>
      {text && <HeroText variant={v}>{text}</HeroText>}
      {actions && <HeroActions actions={actions} />}
    </div>
  );
}
