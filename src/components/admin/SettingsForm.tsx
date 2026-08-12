"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Settings = Record<string, string>;

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-[#c9a227] focus:ring-2 focus:ring-[#c9a227]/20";
const labelCls = "mb-1 block text-sm font-semibold text-navy";

export default function SettingsForm({ settings }: { settings: Settings }) {
  const router = useRouter();
  const [form, setForm] = useState<Settings>({ ...settings });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  function set(key: string, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setMsg("Settings saved successfully!");
      router.refresh();
    } else {
      setMsg("Failed to save settings.");
    }
    setSaving(false);
  }

  function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">{title}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
      </div>
    );
  }

  return (
    <form onSubmit={save} className="space-y-6">
      {msg && <p className="rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-700">{msg}</p>}

      <Section title="Branding">
        <div>
          <label className={labelCls}>Website Name</label>
          <input value={form.site_name || ""} onChange={(e) => set("site_name", e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Company Name</label>
          <input value={form.company_name || ""} onChange={(e) => set("company_name", e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Logo URL</label>
          <input value={form.logo || ""} onChange={(e) => set("logo", e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Favicon URL</label>
          <input value={form.favicon || ""} onChange={(e) => set("favicon", e.target.value)} className={inputCls} />
        </div>
      </Section>

      <Section title="Hero Section">
        <div className="sm:col-span-2">
          <label className={labelCls}>Hero Banner Image URL</label>
          <input value={form.hero_banner || ""} onChange={(e) => set("hero_banner", e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Hero Heading</label>
          <input value={form.hero_heading || ""} onChange={(e) => set("hero_heading", e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Hero Description</label>
          <input value={form.hero_description || ""} onChange={(e) => set("hero_description", e.target.value)} className={inputCls} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>CTA Title</label>
          <input value={form.cta_title || ""} onChange={(e) => set("cta_title", e.target.value)} className={inputCls} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>CTA Description</label>
          <textarea rows={3} value={form.cta_description || ""} onChange={(e) => set("cta_description", e.target.value)} className={inputCls} />
        </div>
      </Section>

      <Section title="Contact Information">
        <div>
          <label className={labelCls}>Phone</label>
          <input value={form.phone || ""} onChange={(e) => set("phone", e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>WhatsApp Number</label>
          <input value={form.whatsapp || ""} onChange={(e) => set("whatsapp", e.target.value)} className={inputCls} placeholder="+92 3xx xxxxxxx" />
        </div>
        <div>
          <label className={labelCls}>Email</label>
          <input value={form.email || ""} onChange={(e) => set("email", e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Office Address</label>
          <input value={form.office_address || ""} onChange={(e) => set("office_address", e.target.value)} className={inputCls} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Google Map Embed URL</label>
          <input value={form.google_map || ""} onChange={(e) => set("google_map", e.target.value)} className={inputCls} />
        </div>
      </Section>

      <Section title="Footer">
        <div className="sm:col-span-2">
          <label className={labelCls}>Footer Text</label>
          <textarea rows={3} value={form.footer_text || ""} onChange={(e) => set("footer_text", e.target.value)} className={inputCls} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Copyright</label>
          <input value={form.copyright || ""} onChange={(e) => set("copyright", e.target.value)} className={inputCls} placeholder="© {year} Salman Builders. All Rights Reserved." />
        </div>
        <div>
          <label className={labelCls}>Facebook</label>
          <input value={form.facebook || ""} onChange={(e) => set("facebook", e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Instagram</label>
          <input value={form.instagram || ""} onChange={(e) => set("instagram", e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>TikTok</label>
          <input value={form.tiktok || ""} onChange={(e) => set("tiktok", e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>YouTube</label>
          <input value={form.youtube || ""} onChange={(e) => set("youtube", e.target.value)} className={inputCls} />
        </div>
      </Section>

      <Section title="SEO">
        <div className="sm:col-span-2">
          <label className={labelCls}>Meta Title</label>
          <input value={form.seo_title || ""} onChange={(e) => set("seo_title", e.target.value)} className={inputCls} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Meta Description</label>
          <textarea rows={3} value={form.seo_description || ""} onChange={(e) => set("seo_description", e.target.value)} className={inputCls} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Meta Keywords</label>
          <input value={form.seo_keywords || ""} onChange={(e) => set("seo_keywords", e.target.value)} className={inputCls} />
        </div>
      </Section>

      <div className="flex items-center gap-3">
        <button disabled={saving} className="btn-gold rounded-lg px-8 py-3 text-sm disabled:opacity-60">
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>
    </form>
  );
}
