// Explicit types for data/data.json. Every section component receives one of these as its `data` prop.
import type { ReactNode } from "react";

/* ---------- shared ---------- */
export type WithChildren = { children: ReactNode };
export type WithClassName = { className?: string };
export interface LinkItem { label: string; url: string }
export interface StatItem { value: string; label: string }
export interface ButtonItem { label: string; url: string; variant?: string }
export interface Breadcrumb { label: string; url?: string }

/* ---------- common ---------- */
export interface MetadataData { title: string; titleTemplate: string; description: string; language: string }
export interface NavItem { label: string; url?: string; dropdown?: boolean; dropdownItems?: LinkItem[] }
export interface HeaderData { logoText: string; logoUrl: string; navigation: NavItem[]; ctaText: string; ctaUrl: string }
export interface FooterData {
  logoText: string; description: string; company: LinkItem[]; services: LinkItem[];
  contact: { address: string; phone: string; phoneLink: string; email: string; social: LinkItem[] };
  legalLinks: LinkItem[]; copyright: string;
  label: string; labelUrl: string;
}

/* ---------- hero / banners ---------- */
export type HeroSize = "tall" | "regular";
export interface HomeHeroData { tagline: string; title: string; description: string; image: string; buttons: ButtonItem[]; stats: StatItem[] }
export interface PageBannerData { label: string; title: string; description?: string; image?: string; breadcrumbs: Breadcrumb[] }
export interface HeroProps {
  label: string; title: string; text?: string; size?: HeroSize;
  crumbs?: Breadcrumb[]; actions?: ButtonItem[]; stats?: StatItem[];
}

/* ---------- content models ---------- */
export interface Service { id: string; title: string; icon: string; short: string; intro: string; image: string; points: string[]; stats: StatItem[] }
export interface Solution { id: string; title: string; icon: string; short: string; intro: string; points: string[] }
export interface CaseStudy { id: string; title: string; tag: string; image: string; summary: string; challenge: string; solution: string; results: StatItem[] }
export interface Plan { name: string; desc: string; monthly: number | null; popular: boolean; features: string[] }
export interface WhyItem { title: string; text: string; icon: string }
export interface Step { number: string; title: string; text: string }
export interface Post { id: string; day: string; month: string; tag: string; read: string; image: string; title: string; excerpt: string; body: string[]; year: string; time: string }
export interface TeamMember {
  id: string; name: string; role: string; bio: string; image: string;
  experience: string; projects: string; email: string; about: string[]; skills: string[]; certifications: string[];
}
export interface Faq { question: string; answer: string }
export interface Quote { quote: string; name: string; role: string; avatar: string }
export interface ValueItem { title: string; text: string }
export interface InfoItem { title: string; value: string }
export interface PolicySection { heading: string; text: string }

/* ---------- section data ---------- */
export interface AboutStoryData { label: string; title: string; image: string; imageAlt: string; badge: { value: string; lines: string[] }; points: string[]; ctaText: string; ctaUrl: string }
export interface BrandsData { title: string; brands: string[] }
export interface StatsData { stats: StatItem[] }
export interface ValuesData { label: string; title: string; items: ValueItem[] }
export interface ServiceListingData { label: string; title: string; description: string; services: Service[] }
export interface ServiceDetailSettings { titlePrefix: string; titleSuffix: string; ctaText: string; ctaUrl: string }
export interface RelatedServicesSettings { label: string; title: string; count: number }
export interface SolutionListingData { solutions: Solution[]; linkText: string }
export interface SolutionDetailSettings { titlePrefix: string }
export interface WhyChooseData { label: string; title: string; description: string; image: string; items: WhyItem[] }
export interface CaseStudyListingData { label: string; title: string; description: string; cases: CaseStudy[] }
export interface CaseDetailSettings { challengeTitle: string; solutionTitle: string; moreTitle: string }
export interface PricingData { label: string; title: string; description: string; footnote: string; yearlyDiscount: number; ctaUrl: string; plans: Plan[] }
export interface WorkProcessData { label: string; title: string; description: string; steps: Step[] }
export interface TestimonialData { title: string; rating: string; ratingText: string; image: string; items: Quote[] }
export interface FaqListData { label: string; title: string; faqs: Faq[] }
export interface CtaBannerData { title: string; text: string; image: string; buttons: ButtonItem[] }
export interface BlogData { label: string; title: string; buttonText: string; buttonUrl: string; relatedTitle: string; posts: Post[] }
export interface TeamData { label: string; title: string; members: TeamMember[] }
export interface ContactInfoData { items: InfoItem[] }
export interface ContactFormData {
  namePlaceholder: string; emailPlaceholder: string; phonePlaceholder: string; companyPlaceholder: string; servicePlaceholder: string;
  services: string[]; messagePlaceholder: string; buttonText: string; successTitle: string; successText: string;
}
export interface BookInfoData { title: string; items: string[]; footerText: string; footerLinkText: string; footerLinkUrl: string; footerSuffix: string }
export interface BookFormData {
  slots: string[]; areas: string[]; teamSizes: string[]; areaTitle: string; dateTitle: string; buttonText: string; successTitle: string; successText: string;
}
export interface PolicyData { title: string; slug: string; updated: string; sections: PolicySection[] }
export interface TeamDetailSettings {
  aboutTitle: string; skillsTitle: string; certTitle: string; experienceLabel: string; projectsLabel: string;
  ctaText: string; ctaUrl: string; moreLabel: string; moreTitle: string;
}
export interface ContactMapData { label: string; title: string; query: string; linkText: string }
export interface Award { year: string; title: string; by: string; text: string }
export interface AwardsData { label: string; title: string; items: Award[] }
export interface MissionItem { icon: string; title: string; text: string; points: string[] }
export interface MissionData { label: string; title: string; cards: MissionItem[] }
export interface Partner { name: string; type: string; text: string }
export interface PartnersData { label: string; title: string; text: string; items: Partner[]; ctaTitle: string; ctaText: string; buttonText: string; buttonUrl: string }
export interface ComparisonRow { feature: string; us: string; other: string }
export interface ComparisonData { label: string; title: string; usTitle: string; otherTitle: string; rows: ComparisonRow[] }
export interface NotFoundData { code: string; title: string; text: string; buttons: ButtonItem[]; linksTitle: string; links: LinkItem[] }
