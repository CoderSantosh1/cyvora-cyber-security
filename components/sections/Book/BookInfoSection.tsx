import { CheckItem } from "@/components/ui/CheckItem";
import type { BookInfoData } from "@/type/section";

export default function BookInfoSection({ data }: { data: BookInfoData }) {
  return (
    <div className="reveal reveal-left flex flex-col gap-6">
      <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">{data.title}</h2>
      <ul className="flex flex-col gap-4">{data.items.map((g) => <CheckItem key={g} card>{g}</CheckItem>)}</ul>
      <p className="text-sm text-muted">{data.footerText} <a href={data.footerLinkUrl} className="text-cyan underline">{data.footerLinkText}</a> {data.footerSuffix}</p>
    </div>
  );
}
