"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Property } from "@/db/schema";

type ImageRow = { id: number; path: string };

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-[#c9a227] focus:ring-2 focus:ring-[#c9a227]/20";
const labelCls = "mb-1 block text-sm font-semibold text-navy";

export default function PropertyForm({
  property,
  images = [],
}: {
  property?: Property;
  images?: ImageRow[];
}) {
  const router = useRouter();
  const isEdit = Boolean(property);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [featureLines, _setFeatureLines] = useState(
    (property?.features as string[] | undefined)?.join("\n") || ""
  );
  const [imageURLs, setImageURLs] = useState(
    images.filter((i) => !property?.featuredImage || i.path !== property.featuredImage).map((i) => i.path).join("\n")
  );
  const [newImageUrl, setNewImageUrl] = useState("");

  // local mirror for toggle values
  const [flash, setFlash] = useState("");

  const [form, setForm] = useState({
    name: property?.name || "",
    slug: property?.slug || "",
    price: property?.price || "",
    city: property?.city || "",
    area: property?.area || "",
    address: property?.address || "",
    marla: Number(property?.marla ?? 0).toString(),
    coveredArea: Number(property?.coveredArea ?? 0).toString(),
    bedrooms: property?.bedrooms ?? 0,
    bathrooms: property?.bathrooms ?? 0,
    kitchen: property?.kitchen ?? 0,
    garage: property?.garage ?? 0,
    floors: property?.floors ?? 1,
    parking: property?.parking ?? 0,
    description: property?.description || "",
    featuredImage: property?.featuredImage || "",
    status: property?.status || "available",
    featured: property?.featured || false,
    electricity: property?.electricity ?? true,
    gas: property?.gas ?? true,
    water: property?.water ?? true,
  });

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const body: Record<string, unknown> = {
      name: form.name,
      slug: form.slug,
      price: form.price,
      city: form.city,
      area: form.area,
      address: form.address,
      marla: form.marla,
      coveredArea: form.coveredArea,
      bedrooms: String(form.bedrooms),
      bathrooms: String(form.bathrooms),
      kitchen: String(form.kitchen),
      garage: String(form.garage),
      floors: String(form.floors),
      parking: String(form.parking),
      description: form.description,
      featuredImage: form.featuredImage,
      status: form.status,
      featured: form.featured,
      electricity: form.electricity,
      gas: form.gas,
      water: form.water,
      features: featureLines,
      imageURLs: imageURLs,
      _method: isEdit ? "PATCH" : "POST",
    };

    try {
      const url = isEdit
        ? `/api/admin/properties/${property!.id}`
        : "/api/admin/properties";
      const res = await fetch(url, {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save property.");
      } else {
        setFlash("Saved successfully!");
        router.push("/admin/properties");
        router.refresh();
      }
    } catch {
      setError("Network error.");
    } finally {
      setSaving(false);
    }
  }

  async function addImage() {
    if (!newImageUrl.trim() || !property) return;
    await fetch(`/api/admin/properties/${property.id}/images`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: newImageUrl.trim() }),
    });
    setNewImageUrl("");
    setImageURLs((v) => (v ? v + "\n" : "") + newImageUrl.trim());
    router.refresh();
  }

  async function deleteImage(id: number, path: string) {
    if (!property) return;
    if (!confirm(`Delete image?`)) return;
    await fetch(`/api/admin/properties/${property.id}/images?id=${id}`, {
      method: "DELETE",
    });
    setImageURLs((v) => v.split("\n").filter((l) => l !== path).join("\n"));
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>
      )}

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Basic Information</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Property Name *</label>
            <input required value={form.name} onChange={(e) => set("name", e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Slug (URL)</label>
            <input value={form.slug} onChange={(e) => set("slug", e.target.value)} className={inputCls} placeholder="leave empty to auto-generate" />
          </div>
          <div>
            <label className={labelCls}>Price (PKR) *</label>
            <input required value={form.price} onChange={(e) => set("price", e.target.value)} className={inputCls} placeholder="8500000" />
          </div>
          <div>
            <label className={labelCls}>City</label>
            <input value={form.city} onChange={(e) => set("city", e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Area / Society</label>
            <input value={form.area} onChange={(e) => set("area", e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Complete Address</label>
            <input value={form.address} onChange={(e) => set("address", e.target.value)} className={inputCls} />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Dimensions &amp; Rooms</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <label className={labelCls}>Marla</label>
            <input value={form.marla} onChange={(e) => set("marla", e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Covered Area</label>
            <input value={form.coveredArea} onChange={(e) => set("coveredArea", e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Bedrooms</label>
            <input type="number" min={0} value={form.bedrooms} onChange={(e) => set("bedrooms", Number(e.target.value))} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Bathrooms</label>
            <input type="number" min={0} value={form.bathrooms} onChange={(e) => set("bathrooms", Number(e.target.value))} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Kitchen</label>
            <input type="number" min={0} value={form.kitchen} onChange={(e) => set("kitchen", Number(e.target.value))} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Garage</label>
            <input type="number" min={0} value={form.garage} onChange={(e) => set("garage", Number(e.target.value))} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Floors</label>
            <input type="number" min={1} value={form.floors} onChange={(e) => set("floors", Number(e.target.value))} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Parking</label>
            <input type="number" min={0} value={form.parking} onChange={(e) => set("parking", Number(e.target.value))} className={inputCls} />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            ["electricity", "Electricity"],
            ["gas", "Gas"],
            ["water", "Water"],
          ].map(([key, label]) => (
            <label key={key} className="flex cursor-pointer items-center gap-2 rounded-lg bg-slate-50 p-3 text-sm font-medium text-navy">
              <input
                type="checkbox"
                checked={form[key as keyof typeof form] as boolean}
                onChange={(e) => set(key as keyof typeof form, e.target.checked as never)}
                className="h-4 w-4 accent-[#c9a227]"
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Media</h2>
        <div className="mt-4">
          <label className={labelCls}>Featured Image URL</label>
          <input value={form.featuredImage} onChange={(e) => set("featuredImage", e.target.value)} className={inputCls} placeholder="https://images.pexels.com/..." />
        </div>
        <div className="mt-4">
          <label className={labelCls}>Additional Image URLs (one per line)</label>
          <textarea rows={5} value={imageURLs} onChange={(e) => setImageURLs(e.target.value)} className={inputCls} />
        </div>

        {isEdit && (
          <div className="mt-5">
            <p className="mb-2 text-sm font-semibold text-navy">Existing Gallery Images</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {images.map((img) => {
                if (form.featuredImage === img.path) return null;
                return (
                  <div key={img.id} className="relative group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.path} alt="" className="h-24 w-full rounded-lg object-cover" />
                    <button
                      type="button"
                      onClick={() => deleteImage(img.id, img.path)}
                      className="absolute right-1 top-1 grid h-7 w-7 place-items-center rounded-full bg-red-600 text-white opacity-90"
                    >
                      <i className="fa-solid fa-trash text-xs" />
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex gap-2">
              <input
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                className={inputCls}
                placeholder="Paste image URL then click Add"
              />
              <button type="button" onClick={addImage} className="btn-navy shrink-0 rounded-lg px-4 text-sm">
                Add
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Description &amp; Features</h2>
        <div className="mt-4">
          <label className={labelCls}>Description</label>
          <textarea rows={6} value={form.description} onChange={(e) => set("description", e.target.value)} className={inputCls} />
        </div>
        <div className="mt-4">
          <label className={labelCls}>Features (one per line)</label>
          <textarea rows={4} value={featureLines} onChange={(e) => _setFeatureLines(e.target.value)} className={inputCls} placeholder="Wardrobes&#10;Modern Kitchen&#10;Rooftop" />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-navy">Status &amp; Publish</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelCls}>Status</label>
            <select value={form.status} onChange={(e) => set("status", e.target.value)} className={inputCls}>
              <option value="available">Available</option>
              <option value="sold">Sold</option>
            </select>
          </div>
          <label className="flex items-center gap-2 self-end rounded-lg bg-slate-50 p-3 text-sm font-medium text-navy">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => set("featured", e.target.checked)}
              className="h-4 w-4 accent-[#c9a227]"
            />
            Featured Property
          </label>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button disabled={saving} className="btn-gold rounded-lg px-8 py-3 text-sm disabled:opacity-60">
          {saving ? "Saving..." : isEdit ? "Update Property" : "Create Property"}
        </button>
        <button type="button" onClick={() => router.back()} className="rounded-lg border border-slate-200 px-6 py-3 text-sm font-semibold text-navy">
          Cancel
        </button>
        {flash && <span className="text-sm font-semibold text-emerald-600">{flash}</span>}
      </div>
    </form>
  );
}
