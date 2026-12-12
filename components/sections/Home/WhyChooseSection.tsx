import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhyCard } from "./WhyCard";
import type { WhyChooseData } from "@/type/section";

export default function WhyChooseSection({ data }: { data: WhyChooseData }) {
  return (
    <section className="p-3 sm:p-5">
      <div className="relative overflow-hidden rounded-[28px]">
        <Image src={data.image} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,10,15,.94),rgba(8,10,15,.7))]" />
        <div className="relative mx-auto flex max-w-[1224px] flex-col gap-14 px-5 py-16 sm:px-8 lg:py-[136px]">
          <SectionHeader label={data.label} title={data.title} text={data.description} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((w, i) => <WhyCard key={w.title} w={w} i={i} />)}</div>
        </div>
      </div>
    </section>
  );
}
