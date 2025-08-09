import Link from "next/link";

export function BlogGrid({ posts }: { posts: any[] }) {
  if (!posts?.length) {
    return <p className="text-center text-slate-500">No posts yet.</p>;
  }
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {posts.map((p)=>(
        <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-2xl bg-white shadow hover:shadow-lg transition overflow-hidden">
          {p.thumbnail && <img src={p.thumbnail} alt="" className="w-full h-44 object-cover" />}
          <div className="p-4">
            {p.category && <div className="text-xs uppercase tracking-wide text-teal-700 mb-2">{p.category}</div>}
            <h3 className="font-bold text-lg mb-1">{p.title}</h3>
            <p className="text-slate-600 text-sm">{p.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
