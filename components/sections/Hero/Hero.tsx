import Image from "next/image";
import data from "@/data/data.json";
import Header from "@/components/common/Header/Header";
import type { HeroSize, WithChildren } from "@/type/section";

const headerData = data.common.Header.variants.CyvoraHeader1;

/** Hero frame: rounded card with background image, overlays, scan line and header. */
export function Hero({ image, size = "regular", children }: WithChildren & { image: string; size?: HeroSize }) {
  return (
    <section className="p-3 sm:p-5">
      <div className={`relative overflow-hidden rounded-[28px] bg-panel ${size === "tall" ? "min-h-[780px] lg:min-h-[900px]" : "min-h-[520px] lg:min-h-[620px]"}`}>
        <HeroBackground image={image} />
        <Header data={headerData} />
        {children}
      </div>
    </section>
  );
}

export function HeroBackground({ image }: { image: string }) {
  return (
    <>
      <Image src={image} alt="" fill priority sizes="100vw" className="scale-110 animate-float object-cover" />
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, rgba(8,10,15,0) 0%, rgba(8,10,15,0) 70%, rgba(8,10,15,.9) 100%), linear-gradient(90deg, rgba(8,10,15,.92) 0%, rgba(8,10,15,.55) 55%, rgba(8,10,15,.25) 100%)" }} />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-transparent via-cyan/10 to-transparent opacity-60" />
    </>
  );
}
