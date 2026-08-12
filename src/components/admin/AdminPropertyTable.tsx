"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import type { Property } from "@/db/schema";

const PER_PAGE = 6;

export default function AdminPropertyTable({ properties }: { properties: Property[] }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [featured, setFeatured] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return properties.filter((p) => {
      if (q && !`${p.name} ${p.city} ${p.area}`.toLowerCase().includes(q)) return false;
      if (status !== "all" && p.status !== status) return false;
      if (featured === "featured" && !p.featured) return false;
      if (featured === "notfeatured" && p.featured) return false;
      return true;
    });
  }, [properties, search, status, featured]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  async function toggleStatus(p: Property) {
    const newStatus = p.status === "available" ? "sold" : "available";
    await fetch(`/api/admin/properties/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    router.refresh();
  }

  async function toggleFeatured(p: Property) {
    await fetch(`/api/admin/properties/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featured: !p.featured }),
    });
    router.refresh();
  }

  async function remove(p: Property) {
    if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    await fetch(`/api/admin/properties/${p.id}`, { method: "DELETE" });
    router.refresh();
  }

  const inputCls =
    "rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-[#c9a227]";

  return (
    <div>
      <div className="mb-5 grid gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:grid-cols-3">
        <input
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search name, city, area..."
          className={inputCls}
        />
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className={inputCls}>
          <option value="all">All Status</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
        </select>
        <select value={featured} onChange={(e) => { setFeatured(e.target.value); setPage(1); }} className={inputCls}>
          <option value="all">All Featured</option>
          <option value="featured">Featured</option>
          <option value="notfeatured">Not Featured</option>
        </select>
      </div>

      <div className="grid gap-4">
        {pageItems.map((p) => (
          <div key={p.id} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {p.featuredImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.featuredImage} alt={p.name} className="h-24 w-full rounded-xl object-cover sm:w-40" />
              ) : (
                <div className="grid h-24 w-full place-items-center rounded-xl bg-mist text-slate-400 sm:w-40">
                  <i className="fa-solid fa-house text-3xl" />
                </div>
              )}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-navy">{p.name}</h3>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold uppercase ${p.status === "sold" ? "bg-red-600 text-white" : "bg-emerald-500 text-white"}`}>
                    {p.status}
                  </span>
                  {p.featured && (
                    <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-navy">Featured</span>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  <i className="fa-solid fa-location-dot mr-1 text-[#c9a227]" />
                  {p.area}, {p.city}
                </p>
                <p className="mt-1 text-sm font-bold text-[#c9a227]">{formatPrice(p.price)}</p>
                <p className="mt-1 text-xs text-slate-400">
                  {Number(p.marla)} Marla • {p.bedrooms} Beds • {p.bathrooms} Baths
                </p>
              </div>
              <div className="flex flex-wrap gap-2 sm:flex-col">
                <Link href={`/admin/property-edit/${p.id}`}>
                  <button className="flex w-full items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-navy hover:bg-slate-200">
                    <i className="fa-solid fa-pen" /> Edit
                  </button>
                </Link>
                <button
                  onClick={() => toggleFeatured(p)}
                  className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${p.featured ? "bg-[#c9a227] text-navy" : "bg-slate-100 text-navy hover:bg-slate-200"}`}
                >
                  <i className="fa-solid fa-star" /> {p.featured ? "Unfeature" : "Feature"}
                </button>
                <button
                  onClick={() => toggleStatus(p)}
                  className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${p.status === "sold" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}
                >
                  <i className="fa-solid fa-tag" /> Mark {p.status === "available" ? "Sold" : "Available"}
                </button>
                <button
                  onClick={() => remove(p)}
                  className="flex w-full items-center gap-2 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                  <i className="fa-solid fa-trash" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {pageItems.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center text-slate-400">
            <i className="fa-solid fa-house-circle-xmark text-4xl" />
            <p className="mt-3">No properties found.</p>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-2">
          <button
            disabled={safePage === 1}
            onClick={() => setPage(safePage - 1)}
            className="grid h-9 w-9 place-items-center rounded-lg border bg-white disabled:opacity-40"
          >
            <i className="fa-solid fa-chevron-left" />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`h-9 w-9 rounded-lg text-sm font-semibold ${safePage === i + 1 ? "bg-navy text-white" : "border bg-white"}`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={safePage === totalPages}
            onClick={() => setPage(safePage + 1)}
            className="grid h-9 w-9 place-items-center rounded-lg border bg-white disabled:opacity-40"
          >
            <i className="fa-solid fa-chevron-right" />
          </button>
        </div>
      )}
    </div>
  );
}
