import Link from "next/link";
import type { Breadcrumb } from "@/type/section";

export function HeroBreadcrumb({ crumbs }: { crumbs: Breadcrumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="animate-fade-up text-sm text-white/70">
      <Link href="/" className="hover:text-cyan">Home</Link>
      {crumbs.map((c) => (<span key={c.label}> / {c.url ? <Link href={c.url} className="hover:text-cyan">{c.label}</Link> : c.label}</span>))}
    </nav>
  );
}
