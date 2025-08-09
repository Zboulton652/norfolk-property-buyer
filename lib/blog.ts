import matter from "gray-matter";
import { list, get } from "@vercel/blob";
import { serialize } from "next-mdx-remote/serialize";

export type BlogFrontmatter = {
  title: string;
  description: string;
  date?: string;
  category?: string;
  tags?: string[];
  image?: string;
  thumbnail?: string;
  status?: "draft" | "published";
};

export async function getBlogPosts() {
  const items = await list({ prefix: "blog/posts/" });
  const posts: any[] = [];
  for (const file of items.blobs) {
    if (!file.pathname.endsWith(".mdx")) continue;
    const res = await fetch(file.url);
    const src = await res.text();
    const { data } = matter(src);
    if (data.status === "draft") continue;
    const slug = file.pathname.split("/").pop()!.replace(/\.mdx$/, "");
    posts.push({
      slug,
      title: data.title,
      description: data.description,
      date: data.date,
      category: data.category,
      tags: data.tags || [],
      image: data.image,
      thumbnail: data.thumbnail || data.image
    });
  }
  posts.sort((a,b)=> (a.date||"") < (b.date||"") ? 1 : -1);
  return posts;
}

export async function getBlogPost(slug: string) {
  try {
    const file = await get(`blog/posts/${slug}.mdx`);
    const res = await fetch(file.url);
    const src = await res.text();
    const { data, content } = matter(src);
    const mdx = await serialize(content);
    return { ...data, slug, mdx };
  } catch {
    return null;
  }
}
