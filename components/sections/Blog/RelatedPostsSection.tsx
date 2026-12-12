import { Section } from "@/components/ui/Section";
import { BlogGrid } from "./BlogGrid";
import type { Post } from "@/type/section";

export default function RelatedPostsSection({ title, posts, limit = 3 }: { title: string; posts: Post[]; limit?: number }) {
  return (
    <Section className="!pt-0">
      <h2 className="reveal mb-10 font-display text-3xl font-semibold">{title}</h2>
      <BlogGrid posts={posts} limit={limit} />
    </Section>
  );
}
