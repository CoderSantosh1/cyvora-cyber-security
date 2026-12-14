import type { WithChildren } from "@/type/section";

export function HeroText({ children, variant = "page" }: WithChildren & { variant?: "display" | "page" }) {
  return variant === "display" ? (
    <p className="max-w-[650px] animate-fade-up text-base leading-7 text-white/[0.78] [animation-delay:240ms] sm:text-[19px] sm:leading-[31px]">{children}</p>
  ) : (
    <p className="max-w-xl animate-fade-up text-lg leading-8 text-white/80 [animation-delay:240ms]">{children}</p>
  );
}
