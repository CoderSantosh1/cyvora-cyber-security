import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { CtaBannerData } from "@/type/section";

export default function CtaBanner({ data }: { data: CtaBannerData }) {
  return (
    <section className="p-3 sm:p-5">
      <div className="relative overflow-hidden rounded-[28px]">
        <Image src={data.image} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="reveal reveal-zoom relative mx-auto flex max-w-[860px] flex-col items-center gap-6 px-5 py-20 text-center lg:py-24">
          <h2 className="font-display text-[34px] leading-[1.1] font-medium tracking-tight sm:text-5xl lg:text-[56px]">{data.title}</h2>
          <p className="max-w-xl text-lg leading-8 text-white/80">{data.text}</p>
          <div className="mt-2 flex flex-col gap-4 sm:flex-row">
            {data.buttons.map((b) => { const o = b.variant === "outline"; return <Button key={b.url} href={b.url} variant={o ? "outline" : undefined} arrow={!o}>{b.label}</Button>; })}
          </div>
        </div>
      </div>
    </section>
  );
}
