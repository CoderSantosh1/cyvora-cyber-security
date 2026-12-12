import Band from "@/components/ui/Band";
import type { BrandsData } from "@/type/section";

const shapes = ["polygon(50% 0,100% 50%,50% 100%,0 50%)", "polygon(50% 0,100% 100%,0 100%)", "circle(50%)", "polygon(40% 0,100% 0,60% 50%,100% 50%,30% 100%,45% 55%,0 55%)", "inset(0 round 3px)", "circle(50%)"];

export default function BrandsSection({ data }: { data: BrandsData }) {
  const row = [...data.brands, ...data.brands];
  return (
    <Band variant="scan" className="text-center" innerClassName="py-16">
      <p className="reveal px-5 font-display text-xl font-medium">{data.title}</p>
      <div className="relative mt-10 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-16 pr-16 sm:gap-24 sm:pr-24">
          {row.map((b, i) => (
            <span key={i} className="flex items-center gap-2.5 font-display text-2xl font-semibold text-white/45 transition-colors hover:text-white">
              <span className="size-4 bg-current" style={{ clipPath: shapes[i % 6] }} />
              {b}
            </span>
          ))}
        </div>
      </div>
    </Band>
  );
}
