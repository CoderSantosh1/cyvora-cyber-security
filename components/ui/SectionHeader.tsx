import { SectionLabel } from "./SectionLabel";

export function SectionHeader({ label, title, text, align = "center" }: { label: string; title: string; text?: string; align?: "center" | "left" }) {
  const c = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`reveal flex max-w-[760px] flex-col gap-5 ${c}`}>
      <SectionLabel>{label}</SectionLabel>
      <h2 className="font-display text-[34px] leading-[1.1] font-medium tracking-tight sm:text-5xl lg:text-[56px]">{title}</h2>
      {text && <p className="max-w-[620px] text-base leading-7 text-muted sm:text-lg">{text}</p>}
    </div>
  );
}
