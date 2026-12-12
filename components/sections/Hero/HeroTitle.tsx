import type { WithChildren } from "@/type/section";

/** `display` = giant home headline, `page` = inner-page headline. */
export function HeroTitle({ children, variant = "page" }: WithChildren & { variant?: "display" | "page" }) {
  return variant === "display" ? (
    <h1 className="animate-fade-up font-medium leading-[0.95] tracking-[-0.04em] [animation-delay:120ms] text-[clamp(3.25rem,13.2vw,184px)]">{children}</h1>
  ) : (
    <h1 className="max-w-4xl animate-fade-up font-display text-[40px] leading-[1.05] font-medium tracking-tight [animation-delay:120ms] sm:text-6xl lg:text-[80px]">{children}</h1>
  );
}
