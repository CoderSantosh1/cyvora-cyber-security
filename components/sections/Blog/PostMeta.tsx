import type { Post } from "@/type/section";

/** Publish date, time and reading time. */
export function PostMeta({ p }: { p: Post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted">
      <span>{p.day} {p.month} {p.year}</span><span aria-hidden>·</span><span>{p.time}</span><span aria-hidden>·</span><span>{p.read}</span>
    </div>
  );
}
