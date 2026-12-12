import { Section } from "@/components/ui/Section";
import { BlogGrid } from "./BlogGrid";
import type { Post } from "@/type/section";

export default function BlogListSection({ posts }: { posts: Post[] }) {
  return <Section><BlogGrid posts={posts} /></Section>;
}
