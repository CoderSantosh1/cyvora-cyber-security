"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { TestimonialData } from "@/type/section";

export default function TestimonialSection({ data }: { data: TestimonialData }) {
  const quotes = data.items;
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % quotes.length), 6500); return () => clearInterval(t); }, [quotes.length]);
  const q = quotes[i];
  return (
    <section className="p-3 sm:p-5">
      <div className="relative overflow-hidden rounded-[28px]">
        <Image src={data.image} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/75" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-[120px]">
          <div className="reveal reveal-left flex flex-col gap-6">
            <h2 className="font-display text-[34px] leading-[1.1] font-medium tracking-tight sm:text-5xl">{data.title}</h2>
            <div className="flex items-center gap-5">
              <span className="font-display text-6xl font-medium text-cyan">{data.rating}</span>
              <div><div className="text-xl tracking-widest text-cyan">★★★★★</div><div className="text-sm text-white/70">{data.ratingText}</div></div>
            </div>
          </div>
          <div className="reveal reveal-right rounded-[24px] border border-white/10 bg-panel/90 p-7 backdrop-blur sm:p-10">
            <span className="font-display text-7xl leading-none text-cyan">“</span>
            <div key={i} className="animate-fade-up">
              <p className="mt-2 font-display text-xl leading-9 font-medium sm:text-2xl">{q.quote}</p>
              <div className="mt-8 flex items-center gap-4">
                <span className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-cyan to-blue-500 font-display text-lg font-bold text-ink">{q.name.split(" ").map((w) => w[0]).join("")}</span>
                <div><div className="font-semibold">{q.name}</div><div className="text-sm text-muted">{q.role}</div></div>
              </div>
            </div>
            <div className="mt-8 flex gap-2.5">
              {quotes.map((_, k) => (<button key={k} aria-label={`Show testimonial ${k + 1}`} onClick={() => setI(k)} className={`h-2 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-cyan" : "w-2 bg-white/30 hover:bg-white/60"}`} />))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
