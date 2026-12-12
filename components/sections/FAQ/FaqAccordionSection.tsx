"use client";
import { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { container } from "@/components/ui/container";
import Band from "@/components/ui/Band";
import { FaqItem } from "./FaqItem";
import type { FaqListData } from "@/type/section";

export default function FaqAccordionSection({ data, limit }: { data: FaqListData; limit?: number }) {
  const list = limit ? data.faqs.slice(0, limit) : data.faqs;
  const half = Math.ceil(list.length / 2);
  const cols = [list.slice(0, half), list.slice(half)];
  const [open, setOpen] = useState<(number | null)[]>([0, 0]);
  return (
    <Band variant="shield">
      <section className={`${container} py-16 sm:py-20 lg:py-[140px]`}>
        <SectionHeader label={data.label} title={data.title} />
        <div className="mt-14 grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
          {cols.map((col, c) => (
            <div key={c} className="flex flex-col gap-3.5">
              {col.map((f, i) => <FaqItem key={f.question} q={f.question} a={f.answer} i={i} open={open[c] === i} onToggle={() => setOpen(open.map((x, k) => (k === c ? (x === i ? null : i) : x)))} />)}
            </div>
          ))}
        </div>
      </section>
    </Band>
  );
}
