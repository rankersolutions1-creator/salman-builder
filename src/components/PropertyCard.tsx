import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { Property } from "@/db/schema";

export default function PropertyCard({ property }: { property: Property }) {
  const sold = property.status === "sold";
  return (
    <div className="prop-card group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="card-img-zoom relative h-56">
        {property.featuredImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={property.featuredImage}
            alt={property.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-slate-200 text-slate-400">
            <i className="fa-solid fa-house text-5xl" />
          </div>
        )}
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
            sold ? "bg-red-600 text-white" : "bg-emerald-500 text-white"
          }`}
        >
          {sold ? "Sold" : "Available"}
        </span>
        {property.featured && !sold && (
          <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase text-navy shadow">
            Featured
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
          <span className="text-xl font-bold text-white drop-shadow">
            {formatPrice(property.price)}
          </span>
        </div>
      </div>

      <div className="p-5">
        <Link href={`/property/${property.slug}`} className="block">
          <h3 className="text-lg font-bold text-navy transition group-hover:text-[#c9a227]">
            {property.name}
          </h3>
        </Link>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
          <i className="fa-solid fa-location-dot text-[#c9a227]" />
          {property.area}, {property.city}
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
          <div className="text-center">
            <i className="fa-solid fa-vector-square text-[#c9a227]" />
            <p className="mt-1 font-semibold">{Number(property.marla)} Marla</p>
          </div>
          <div className="text-center">
            <i className="fa-solid fa-bed text-[#c9a227]" />
            <p className="mt-1 font-semibold">{property.bedrooms} Beds</p>
          </div>
          <div className="text-center">
            <i className="fa-solid fa-bath text-[#c9a227]" />
            <p className="mt-1 font-semibold">{property.bathrooms} Baths</p>
          </div>
        </div>

        <Link href={`/property/${property.slug}`}>
          <span className="btn-navy mt-5 flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm">
            View Details <i className="fa-solid fa-arrow-right" />
          </span>
        </Link>
      </div>
    </div>
  );
}
