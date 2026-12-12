import Link from "next/link";
import { Arrow } from "@/components/ui/Icons";

export function Button({ href, children, variant = "primary", arrow = true, className = "" }: {
  href: string; children: React.ReactNode; variant?: "primary" | "outline"; arrow?: boolean; className?: string;
}) {
  const base = "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-[15px] text-base font-semibold whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5";
  const v = variant === "primary"
    ? "bg-cyan text-ink hover:shadow-[0_8px_30px_-6px_rgba(0,225,230,.7)]"
    : "border border-white/35 text-white hover:border-cyan hover:text-cyan";
  return (
    <Link href={href} className={`${base} ${v} ${className}`}>
      {children}
      {arrow && <Arrow className="size-[18px] transition-transform duration-300 group-hover:translate-x-1" />}
    </Link>
  );
}
