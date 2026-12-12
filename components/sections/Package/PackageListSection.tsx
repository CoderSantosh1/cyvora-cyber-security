"use client";
import { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { container } from "@/components/ui/container";
import Band from "@/components/ui/Band";
import { BillingToggle } from "./BillingToggle";
import { PlanCard } from "./PlanCard";
import type { PricingData } from "@/type/section";

export default function PackageListSection({ data, header = true }: { data: PricingData; header?: boolean }) {
  const [yearly, setYearly] = useState(false);
  const fmt = (n: number) => "₹" + Math.round(yearly ? n * (1 - data.yearlyDiscount) : n).toLocaleString("en-IN");
  return (
    <Band variant="diag">
      <section className={`${container} py-16 sm:py-20 lg:py-[140px]`}>
        {header && <SectionHeader label={data.label} title={data.title} text={data.description} />}
        <BillingToggle yearly={yearly} onChange={setYearly} className={header ? "mt-12" : ""} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.plans.map((p, i) => <PlanCard key={p.name} p={p} i={i} price={p.monthly ? fmt(p.monthly) : null} ctaUrl={data.ctaUrl} />)}
        </div>
        <p className="mt-10 text-center text-sm text-muted">{data.footnote}</p>
      </section>
    </Band>
  );
}
