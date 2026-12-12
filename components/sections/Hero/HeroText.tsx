import type { WithChildren } from "@/type/section";

export function HeroText({ children, variant = "page" }: WithChildren & { variant?: "display" | "page" }) {
  return variant === "display" ? (
    <p className="max-w-[540px] animate-fade-up text-base leading-4 text-white/80 [animation-delay:240ms] sm:text-[16px] sm:leading-[25px]">{children}</p>
  ) : (
    <p className="max-w-xl animate-fade-up text-lg leading-8 text-white/80 [animation-delay:240ms]">{children}</p>
  );
}
