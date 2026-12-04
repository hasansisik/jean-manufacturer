import type { Post } from "@/lib/blog";
import PostCard from "@/components/blog/PostCard";

export default function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
