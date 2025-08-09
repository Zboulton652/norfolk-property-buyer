'use client';
import { useState } from "react";

export default function WritePage(){
  const [title,setTitle]=useState("");
  const [slug,setSlug]=useState("");
  const [description,setDescription]=useState("");
  const [content,setContent]=useState("");
  const [image,setImage]=useState("");
  const [category,setCategory]=useState("Advice");
  const [tags,setTags]=useState("");

  async function save(){
    const res = await fetch("/api/blog/save",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({
        title, slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,''),
        description, content, image, category, tags: tags.split(",").map(s=>s.trim()).filter(Boolean), status: "published"
      })
    });
    const j = await res.json();
    alert(res.ok ? "Saved!" : `Error: ${j.error||"unknown"}`);
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl space-y-3">
      <h1 className="text-3xl font-bold mb-4">New Post</h1>
      <input className="w-full border rounded p-3" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input className="w-full border rounded p-3" placeholder="Slug (optional)" value={slug} onChange={e=>setSlug(e.target.value)} />
      <input className="w-full border rounded p-3" placeholder="Short description" value={description} onChange={e=>setDescription(e.target.value)} />
      <input className="w-full border rounded p-3" placeholder="Hero image URL" value={image} onChange={e=>setImage(e.target.value)} />
      <input className="w-full border rounded p-3" placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} />
      <input className="w-full border rounded p-3" placeholder="Tags (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} />
      <textarea className="w-full border rounded p-3 h-64 font-mono" placeholder="MDX content" value={content} onChange={e=>setContent(e.target.value)} />
      <button onClick={save} className="rounded bg-teal-600 text-white px-4 py-2">Publish</button>
    </div>
  );
}
