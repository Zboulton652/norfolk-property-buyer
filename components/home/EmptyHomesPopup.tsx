'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
const KEY = 'npb_popup_dismissed_v1';
export default function EmptyHomesPopup() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const dismissed = typeof window !== 'undefined' && localStorage.getItem(KEY);
    if (!dismissed) {
      const t = setTimeout(()=>setOpen(true), 8000);
      return ()=>clearTimeout(t);
    }
  }, []);
  const dismiss = () => { try { localStorage.setItem(KEY, '1'); } catch {} setOpen(false); };
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={dismiss} />
      <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl p-6">
        <button onClick={dismiss} className="absolute right-3 top-3 text-slate-500">×</button>
        <h3 className="text-2xl font-bold mb-2">Know an empty property in Norfolk?</h3>
        <p className="mb-4">We’ll <strong>pay you 1%</strong> of the purchase price if we buy it. Report it in 60 seconds.</p>
        <div className="flex gap-3">
          <Link href="/empty-homes" onClick={dismiss} className="rounded bg-teal-600 text-white px-4 py-2">Report an empty property</Link>
          <button onClick={dismiss} className="rounded px-4 py-2 border">Not now</button>
        </div>
      </div>
    </div>
  );
}
