"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Testimonial = { id: number; name: string; role: string; content: string; rating: number; image: string };

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-[#c9a227]";

export default function TestimonialsManager({ initial }: { initial: Testimonial[] }) {
  const router = useRouter();
  const [list, setList] = useState<Testimonial[]>(initial);
  const [form, setForm] = useState({ name: "", role: "", content: "", rating: 5, image: "" });

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.content.trim()) return;
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      setList((l) => [...l, data.testimonial]);
      setForm({ name: "", role: "", content: "", rating: 5, image: "" });
    }
    router.refresh();
  }

  async function remove(id: number) {
    if (!confirm("Delete this testimonial?")) return;
    await fetch(`/api/admin/testimonials?id=${id}`, { method: "DELETE" });
    setList((l) => l.filter((t) => t.id !== id));
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Add Testimonial</h2>
        <form onSubmit={add} className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input placeholder="Client name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} required />
            <input placeholder="Role (e.g. Home Buyer)" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={inputCls} />
          </div>
          <textarea rows={3} placeholder="Review content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className={inputCls} required />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm text-slate-500">Rating (1-5)</label>
              <select value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} className={inputCls}>
                {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} ★</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-500">Profile Image URL</label>
              <input placeholder="https://..." value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className={inputCls} />
            </div>
          </div>
          <button className="btn-gold rounded-lg px-6 py-2.5 text-sm">Add Testimonial</button>
        </form>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Current Testimonials</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {list.map((t) => (
            <div key={t.id} className="rounded-xl border border-slate-100 p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {t.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={t.image} alt={t.name} className="h-11 w-11 rounded-full object-cover" />
                  ) : (
                    <div className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white">
                      <i className="fa-solid fa-user" />
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-navy">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
                <button onClick={() => remove(t.id)} className="text-red-500 hover:text-red-700">
                  <i className="fa-solid fa-trash" />
                </button>
              </div>
              <p className="mt-3 flex gap-1 text-[#c9a227]">
                {Array.from({ length: t.rating }).map((_, i) => <i key={i} className="fa-solid fa-star text-xs" />)}
              </p>
              <p className="mt-2 text-sm text-slate-600">“{t.content}”</p>
            </div>
          ))}
          {list.length === 0 && <p className="text-sm text-slate-400">No testimonials yet.</p>}
        </div>
      </div>
    </div>
  );
}
