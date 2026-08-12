"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-[#c9a227]";
const labelCls = "mb-1 block text-sm font-semibold text-navy";

type AboutData = {
  intro: string;
  mission: string;
  vision: string;
  experience: string;
  services: string[];
  whyChooseUs: string[];
  image: string;
};

export default function AboutForm({ data }: { data: AboutData | null }) {
  const router = useRouter();
  const d = data || { intro: "", mission: "", vision: "", experience: "", services: [], whyChooseUs: [], image: "" };
  const [form, setForm] = useState({
    intro: d.intro,
    mission: d.mission,
    vision: d.vision,
    experience: d.experience,
    services: (d.services || []).join("\n"),
    whyChooseUs: (d.whyChooseUs || []).join("\n"),
    image: d.image,
  });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    const res = await fetch("/api/admin/about", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        services: form.services,
        whyChooseUs: form.whyChooseUs,
      }),
    });
    setMsg(res.ok ? "About page saved!" : "Failed to save.");
    setSaving(false);
    router.refresh();
  }

  return (
    <form onSubmit={save} className="space-y-6">
      {msg && <p className="rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-700">{msg}</p>}

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Company Content</h2>
        <div className="mt-4 grid gap-4">
          <div>
            <label className={labelCls}>Company Introduction</label>
            <textarea rows={4} value={form.intro} onChange={(e) => setForm({ ...form, intro: e.target.value })} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Image URL</label>
            <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className={inputCls} />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Mission, Vision &amp; Experience</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Experience</label>
            <input value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className={inputCls} placeholder="15+ Years of Excellence" />
          </div>
          <div aria-hidden />
          <div className="sm:col-span-1">
            <label className={labelCls}>Mission</label>
            <textarea rows={5} value={form.mission} onChange={(e) => setForm({ ...form, mission: e.target.value })} className={inputCls} />
          </div>
          <div className="sm:col-span-1">
            <label className={labelCls}>Vision</label>
            <textarea rows={5} value={form.vision} onChange={(e) => setForm({ ...form, vision: e.target.value })} className={inputCls} />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Services</h2>
        <label className={labelCls}>One service per line</label>
        <textarea rows={8} value={form.services} onChange={(e) => setForm({ ...form, services: e.target.value })} className={inputCls} />
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Why Choose Us</h2>
        <label className={labelCls}>One reason per line</label>
        <textarea rows={8} value={form.whyChooseUs} onChange={(e) => setForm({ ...form, whyChooseUs: e.target.value })} className={inputCls} />
      </div>

      <button disabled={saving} className="btn-gold rounded-lg px-8 py-3 text-sm disabled:opacity-60">
        {saving ? "Saving..." : "Save About Page"}
      </button>
    </form>
  );
}
