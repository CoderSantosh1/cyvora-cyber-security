import { InfoCard } from "./InfoCard";
import type { ContactInfoData } from "@/type/section";

export default function ContactInfoSection({ data }: { data: ContactInfoData }) {
  return <div className="flex flex-col gap-5">{data.items.map((it, i) => <InfoCard key={it.title} item={it} i={i} />)}</div>;
}
