import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ContactMapData } from "@/type/section";

export default function ContactMapSection({ data }: { data: ContactMapData }) {
  const q = encodeURIComponent(data.query);
  return (
    <Section bg="grid">
      <SectionHeader label={data.label} title={data.title} />
      <div className="reveal mt-12 overflow-hidden rounded-[24px] border border-white/10 bg-panel">
        <iframe title={data.title} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="block h-[360px] w-full border-0 grayscale invert-[.9] hue-rotate-180 lg:h-[460px]" />
      </div>
      <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-cyan hover:underline">{data.linkText} →</a>
    </Section>
  );
}
