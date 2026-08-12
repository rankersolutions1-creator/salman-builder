"use client";

import { useMemo, useState } from "react";
import PropertyCard from "./PropertyCard";
import type { Property } from "@/db/schema";

const PER_PAGE = 6;

export default function PropertyListing({ properties }: { properties: Property[] }) {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("all");
  const [area, setArea] = useState("all");
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [marla, setMarla] = useState("all");
  const [bedrooms, setBedrooms] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const cities = useMemo(
    () => Array.from(new Set(properties.map((p) => p.city).filter(Boolean))).sort(),
    [properties]
  );
  const areas = useMemo(
    () => Array.from(new Set(properties.map((p) => p.area).filter(Boolean))).sort(),
    [properties]
  );
  const maxPropertyPrice = useMemo(
    () => Math.max(...properties.map((p) => Number(p.price))),
    [properties]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = properties.filter((p) => {
      if (q) {
        const hay =
          `${p.name} ${p.city} ${p.area} ${p.bedrooms} ${Number(p.marla)} ${p.status}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (city !== "all" && p.city !== city) return false;
      if (area !== "all" && p.area !== area) return false;
      if (maxPrice > 0 && Number(p.price) > maxPrice) return false;
      if (marla !== "all" && Number(p.marla) !== Number(marla)) return false;
      if (bedrooms !== "all" && p.bedrooms !== Number(bedrooms)) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return Number(a.price) - Number(b.price);
        case "price-desc":
          return Number(b.price) - Number(a.price);
        case "name":
          return a.name.localeCompare(b.name);
        case "newest":
        default:
          return (
            new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime()
          );
      }
    });
    return list;
  }, [properties, search, city, area, maxPrice, marla, bedrooms, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const reset = { setPage };

  return (
    <div>
      {/* Search + filters toolbar */}
      <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="relative">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              reset.setPage(1);
            }}
            placeholder="Live search by name, city, area..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-[#c9a227] focus:ring-2 focus:ring-[#c9a227]/20"
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <select
            value={city}
            onChange={(e) => { setCity(e.target.value); reset.setPage(1); }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
          >
            <option value="all">City: All</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={area}
            onChange={(e) => { setArea(e.target.value); reset.setPage(1); }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
          >
            <option value="all">Area: All</option>
            {areas.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
          <select
            value={marla}
            onChange={(e) => { setMarla(e.target.value); reset.setPage(1); }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
          >
            <option value="all">Marla: All</option>
            {Array.from(new Set(properties.map((p) => Number(p.marla))))
              .sort((a, b) => a - b)
              .map((m) => (
                <option key={m} value={m}>{m} Marla</option>
              ))}
          </select>
          <select
            value={bedrooms}
            onChange={(e) => { setBedrooms(e.target.value); reset.setPage(1); }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
          >
            <option value="all">Beds: All</option>
            {Array.from(new Set(properties.map((p) => p.bedrooms))).sort((a, b) => a - b).map((b) => (
              <option key={b} value={b}>{b} Bedroom{b > 1 ? "s" : ""}</option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="name">Name: A → Z</option>
          </select>
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
            <span className="whitespace-nowrap text-xs text-slate-500">Max: ₹{maxPrice > 0 ? maxPrice.toLocaleString() : "Any"}</span>
            <input
              type="range"
              min={0}
              max={maxPropertyPrice || 1}
              step={100000}
              value={maxPrice}
              onChange={(e) => { setMaxPrice(Number(e.target.value)); reset.setPage(1); }}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <p className="mb-5 text-sm text-slate-500">
        Showing <span className="font-bold text-navy">{pageItems.length}</span> of{" "}
        <span className="font-bold text-navy">{filtered.length}</span> properties
      </p>

      {pageItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
          <i className="fa-solid fa-house-circle-xmark text-5xl text-slate-300" />
          <p className="mt-4 font-semibold text-navy">No properties match your filters</p>
          <p className="mt-1 text-sm text-slate-500">Try adjusting your search criteria.</p>
        </div>
      ) : (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            disabled={safePage === 1}
            onClick={() => setPage(safePage - 1)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-sm text-navy disabled:opacity-40"
          >
            <i className="fa-solid fa-chevron-left" />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`h-10 w-10 rounded-lg text-sm font-semibold ${
                safePage === i + 1
                  ? "bg-navy text-white"
                  : "border border-slate-200 bg-white text-navy hover:bg-mist"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={safePage === totalPages}
            onClick={() => setPage(safePage + 1)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-sm text-navy disabled:opacity-40"
          >
            <i className="fa-solid fa-chevron-right" />
          </button>
        </div>
      )}
    </div>
  );
}
