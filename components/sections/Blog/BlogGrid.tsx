import { PostCard } from "./PostCard";
import type { Post } from "@/type/section";

export function BlogGrid({ posts, limit }: { posts: Post[]; limit?: number }) {
  const list = limit ? posts.slice(0, limit) : posts;
  return <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((p, i) => <PostCard key={p.id} p={p} i={i} />)}</div>;
}
