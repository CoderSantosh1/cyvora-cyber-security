import type { WithChildren } from "@/type/section";

/** `display` = giant home headline, `page` = inner-page headline. */
export function HeroTitle({ children, variant = "page" }: WithChildren & { variant?: "display" | "page" }) {
  return variant === "display" ? (
    <h1 className="animate-fade-up text-[clamp(2.75rem,11.5vw,90px)] font-medium leading-[1.05] tracking-[-0.04em] [animation-delay:120ms] lg:h-[138px] lg:leading-[180px]">{children}</h1>
  ) : (
    <h1 className="max-w-4xl animate-fade-up font-display text-[40px] leading-[1.05] font-medium tracking-tight [animation-delay:120ms] sm:text-6xl lg:text-[80px]">{children}</h1>
  );
}
