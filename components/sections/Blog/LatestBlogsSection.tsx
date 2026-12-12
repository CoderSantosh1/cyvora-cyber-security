import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Section } from "@/components/ui/Section";
import { BlogGrid } from "./BlogGrid";
import type { BlogData } from "@/type/section";

export default function LatestBlogsSection({ data, limit = 3 }: { data: BlogData; limit?: number }) {
  return (
    <Section bg="grid">
      <div className="reveal mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div className="flex flex-col items-start gap-5">
          <SectionLabel>{data.label}</SectionLabel>
          <h2 className="max-w-xl font-display text-[34px] leading-[1.1] font-medium tracking-tight sm:text-5xl">{data.title}</h2>
        </div>
        <Button href={data.buttonUrl} variant="outline">{data.buttonText}</Button>
      </div>
      <BlogGrid posts={data.posts} limit={limit} />
    </Section>
  );
}
