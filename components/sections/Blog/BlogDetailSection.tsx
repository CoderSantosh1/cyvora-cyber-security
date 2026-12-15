import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { PostMeta } from "./PostMeta";
import type { Post } from "@/type/section";

export default function BlogDetailSection({ post: p }: { post: Post }) {
  return (
    <Section>
      <article className="mx-auto max-w-3xl">
        <div className="reveal reveal-zoom relative mb-10 aspect-[16/9] overflow-hidden rounded-[24px] border border-white/10"><Image src={p.image} alt={p.title} fill sizes="768px" className="object-cover" /></div>
        <div className="reveal mb-6 flex flex-wrap items-center gap-4"><span className="rounded-full bg-cyan px-4 py-1 text-sm font-semibold text-ink">{p.tag}</span><PostMeta p={p} /></div>
        <p className="reveal mb-6 text-xl leading-9 text-white">{p.excerpt}</p>
        {p.body.map((t, i) => (<p key={i} className="reveal mb-5 text-lg leading-8 text-muted">{t}</p>))}
      </article>
    </Section>
  );
}
