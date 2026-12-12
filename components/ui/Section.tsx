import Band from "@/components/ui/Band";
import { type BandVariant } from "@/components/ui/Band";
import { container } from "@/components/ui/container";

export function Section({ children, className = "", bg = "dots" }: { children: React.ReactNode; className?: string; bg?: BandVariant | null }) {
  const inner = `${container} py-16 sm:py-20 lg:py-24 ${className}`;
  if (!bg) return <section className={inner}>{children}</section>;
  return <Band variant={bg}><div className={inner}>{children}</div></Band>;
}
