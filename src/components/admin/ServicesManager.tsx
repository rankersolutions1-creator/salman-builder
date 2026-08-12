"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Service = { id: number; title: string; description: string; icon: string; sortOrder: number };

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-[#c9a227]";

export default function ServicesManager({ initial }: { initial: Service[] }) {
  const router = useRouter();
  const [list, setList] = useState<Service[]>(initial);
  const [form, setForm] = useState({ title: "", description: "", icon: "fa-handshake" });
  const [msg, setMsg] = useState("");

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) return;
    const res = await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      setList((l) => [...l, data.service]);
      setForm({ title: "", description: "", icon: "fa-handshake" });
      setMsg("Service added.");
    }
    router.refresh();
  }

  async function remove(id: number) {
    if (!confirm("Delete this service?")) return;
    await fetch(`/api/admin/services?id=${id}`, { method: "DELETE" });
    setList((l) => l.filter((s) => s.id !== id));
    router.refresh();
  }

  return (
    <div className="space-y-6">
      {msg && <p className="rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-700">{msg}</p>}

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Add New Service</h2>
        <form onSubmit={add} className="mt-4 grid gap-4 sm:grid-cols-3">
          <input
            placeholder="Service title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className={inputCls}
            required
          />
          <input
            placeholder="Icon (e.g. fa-home)"
            value={form.icon}
            onChange={(e) => setForm({ ...form, icon: e.target.value })}
            className={inputCls}
          />
          <button className="btn-gold rounded-lg px-4 text-sm">Add Service</button>
          <div className="sm:col-span-3">
            <textarea
              rows={2}
              placeholder="Service description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className={inputCls}
            />
          </div>
        </form>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Current Services</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {list.map((s) => (
            <div key={s.id} className="flex items-start gap-3 rounded-xl border border-slate-100 p-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#c9a227] to-[#e0bd4b] text-lg text-navy">
                <i className={`fa-solid ${s.icon || "fa-handshake"}`} />
              </div>
              <div className="flex-1">
                <p className="font-bold text-navy">{s.title}</p>
                <p className="text-sm text-slate-500">{s.description}</p>
              </div>
              <button onClick={() => remove(s.id)} className="text-red-500 hover:text-red-700">
                <i className="fa-solid fa-trash" />
              </button>
            </div>
          ))}
          {list.length === 0 && <p className="text-sm text-slate-400">No services yet.</p>}
        </div>
      </div>
    </div>
  );
}
