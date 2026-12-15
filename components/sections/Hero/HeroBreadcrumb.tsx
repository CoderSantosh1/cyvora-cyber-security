import Link from "next/link";
import type { Breadcrumb } from "@/type/section";

/** Pill breadcrumb: Home › Parent › Current page. */
export function HeroBreadcrumb({ crumbs }: { crumbs: Breadcrumb[] }) {
  const all = [{ label: "Home", url: "/" }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb" className="max-w-full animate-fade-up">
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-3xl border border-white/15 bg-black/35 px-5 py-2.5 text-sm backdrop-blur">
        {all.map((c, i) => (
          <li key={c.label} className="flex min-w-0 items-center gap-2.5">
            {i > 0 && <span aria-hidden className="text-cyan">›</span>}
            {i === all.length - 1 || !c.url
              ? <span aria-current="page" className="font-medium text-cyan">{c.label}</span>
              : <Link href={c.url} className="text-white/75 transition-colors hover:text-cyan">{c.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
