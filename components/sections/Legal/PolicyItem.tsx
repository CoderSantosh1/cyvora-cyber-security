import type { PolicySection } from "@/type/section";

export function PolicyItem({ item, i }: { item: PolicySection; i: number }) {
  return (
    <div className="reveal"><h2 className="font-display text-2xl font-semibold"><span className="mr-3 text-cyan">{String(i + 1).padStart(2, "0")}</span>{item.heading}</h2><p className="mt-3 text-lg leading-8 text-muted">{item.text}</p></div>
  );
}
