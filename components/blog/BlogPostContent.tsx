'use client';
import { MDXRemote } from "next-mdx-remote";
export function BlogPostContent({ post }: { post: any }) {
  return (
    <article className="container mx-auto px-4 py-12 max-w-3xl">
      {post.image && (
        <div className="mb-6">
          <div className="h-64 md:h-80 w-full overflow-hidden rounded-2xl">
            <img src={post.image} className="w-full h-full object-cover" alt="" />
          </div>
        </div>
      )}
      <div className="text-xs uppercase tracking-wide text-teal-700">{post.category}</div>
      <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
      <div className="text-slate-500 text-sm mb-8">{post.date}</div>
      <div className="prose prose-slate max-w-none">
        <MDXRemote {...post.mdx} />
      </div>
    </article>
  );
}
