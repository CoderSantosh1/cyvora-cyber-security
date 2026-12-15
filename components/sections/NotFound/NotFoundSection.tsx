import Link from "next/link";
import site from "@/data/data.json";
import Header from "@/components/common/Header/Header";
import { Button } from "@/components/ui/Button";
import Band from "@/components/ui/Band";
import type { NotFoundData } from "@/type/section";

export default function NotFoundSection({ data }: { data: NotFoundData }) {
  return (
    <div className="p-3 sm:p-5">
      <div className="relative overflow-hidden rounded-[28px]">
        <Header data={site.common.Header.variants.CyvoraHeader1} />
        <Band variant="grid" innerClassName="flex min-h-[720px] flex-col items-center justify-center px-5 pb-20 pt-36 text-center">
          <p className="animate-float font-display text-[clamp(7rem,32vw,260px)] font-bold leading-none text-cyan [text-shadow:6px_0_rgba(255,59,59,.55),-6px_0_rgba(58,168,255,.45)]">{data.code}</p>
          <h1 className="mt-4 animate-fade-up font-display text-4xl font-medium sm:text-5xl">{data.title}</h1>
          <p className="mt-4 max-w-md animate-fade-up text-lg leading-8 text-muted">{data.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {data.buttons.map((b) => (<Button key={b.url} href={b.url} variant={b.variant === "outline" ? "outline" : "primary"}>{b.label}</Button>))}
          </div>
          <p className="mt-12 text-sm uppercase tracking-widest text-white/50">{data.linksTitle}</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            {data.links.map((l) => (<li key={l.url}><Link href={l.url} className="block rounded-full border border-white/15 px-5 py-2 text-sm transition-colors hover:border-cyan hover:text-cyan">{l.label}</Link></li>))}
          </ul>
        </Band>
      </div>
    </div>
  );
}
