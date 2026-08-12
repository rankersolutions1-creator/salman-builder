import { notFound } from "next/navigation";
import PublicHeader from "@/components/PublicHeader";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PropertyCard from "@/components/PropertyCard";
import Gallery from "@/components/Gallery";
import ScrollReveal from "@/components/ScrollReveal";
import { getSettings } from "@/lib/settings";
import { getPropertyBySlug, getRelatedProperties } from "@/lib/properties";
import {
  formatPrice,
  propertyWhatsappMessage,
  makeWhatsappNumber,
} from "@/lib/utils";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return { title: "Property Not Found" };
  return {
    title: `${property.name} | Salman Builders`,
    description: property.description?.slice(0, 160) ?? undefined,
    openGraph: {
      title: `${property.name} - ${formatPrice(property.price)}`,
      description: property.description?.slice(0, 200) ?? undefined,
      images: property.featuredImage ? [property.featuredImage] : [],
    },
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = await getSettings();
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const related = await getRelatedProperties(property.id, property.city, 3);
  const galleryImages =
    property.images && property.images.length
      ? property.images.map((i) => i.path)
      : [property.featuredImage].filter(Boolean);

  const sold = property.status === "sold";
  const waMessage = propertyWhatsappMessage(
    property.name,
    formatPrice(property.price),
    `${property.area}, ${property.city}`
  );
  const waLink = `https://wa.me/${makeWhatsappNumber(s.whatsapp)}?text=${encodeURIComponent(waMessage)}`;
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${property.name} - ${formatPrice(property.price)} | ${property.area}, ${property.city}\n`
  )}`;

  const infoRows: [string, string][] = [
    ["City", property.city],
    ["Location", property.area],
    ["Marla", String(Number(property.marla))],
    ["Covered Area", `${Number(property.coveredArea).toLocaleString()} sq.ft`],
    ["Bedrooms", String(property.bedrooms)],
    ["Bathrooms", String(property.bathrooms)],
    ["Kitchen", String(property.kitchen)],
    ["Garage", String(property.garage)],
    ["Floors", String(property.floors)],
    ["Parking", String(property.parking)],
    ["Status", sold ? "Sold" : "Available"],
  ];

  return (
    <>
      <PublicHeader siteName={s.site_name} />
      <WhatsAppFloat number={s.whatsapp} />

      <section className="bg-offwhite py-10">
        <div className="mx-auto max-w-7xl px-6">
          <nav className="mb-6 text-sm text-slate-500">
            <a href="/" className="hover:text-[#c9a227]">Home</a>
            <span className="mx-2">/</span>
            <a href="/properties" className="hover:text-[#c9a227]">Properties</a>
            <span className="mx-2">/</span>
            <span className="text-navy">{property.name}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Gallery column */}
            <div className="lg:col-span-2">
              <Gallery images={galleryImages} name={property.name} />
            </div>

            {/* Summary column */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase ${
                  sold ? "bg-red-600 text-white" : "bg-emerald-500 text-white"
                }`}
              >
                {sold ? "Sold" : "Available"}
              </span>
              <h1 className="mt-3 font-serif text-2xl font-bold text-navy">
                {property.name}
              </h1>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                <i className="fa-solid fa-location-dot text-[#c9a227]" />
                {property.address}
              </p>
              <p className="mt-4 text-3xl font-black text-[#c9a227]">
                {formatPrice(property.price)}
              </p>

              <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25d366] py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
                >
                  <i className="fa-brands fa-whatsapp text-lg" /> WhatsApp Inquiry
                </a>
                <a
                  href={`tel:${s.phone}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  <i className="fa-solid fa-phone" /> Call Now
                </a>
                <a
                  href={shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#c9a227] py-3 text-sm font-semibold text-[#c9a227] transition hover:bg-[#c9a227] hover:text-navy"
                >
                  <i className="fa-solid fa-share-nodes" /> Share Property
                </a>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              <ScrollReveal>
                <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
                  <h2 className="font-serif text-xl font-bold text-navy">
                    Property Information
                  </h2>
                  <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {infoRows.map(([k, v]) => (
                      <div key={k} className="rounded-lg bg-mist p-4">
                        <p className="text-xs uppercase tracking-wide text-slate-500">{k}</p>
                        <p className="mt-1 font-bold text-navy">{v}</p>
                      </div>
                    ))}
                  </div>
                  {Array.isArray(property.features) && property.features.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                        Property Features
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {(property.features as string[]).map((f) => (
                          <span
                            key={f}
                            className="inline-flex items-center gap-1 rounded-full border border-[#c9a227]/40 bg-[#c9a227]/10 px-3 py-1 text-xs font-semibold text-navy"
                          >
                            <i className="fa-solid fa-check text-[#c9a227]" /> {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
                  <h2 className="font-serif text-xl font-bold text-navy">Description</h2>
                  <p className="mt-4 leading-relaxed text-slate-600">
                    {property.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-4 text-slate-600">
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-bolt text-[#c9a227]" />
                      {property.electricity ? "Electricity" : "No Electricity"}
                    </span>
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-fire text-[#c9a227]" />
                      {property.gas ? "Gas" : "No Gas"}
                    </span>
                    <span className="flex items-center gap-2">
                      <i className="fa-solid fa-droplet text-[#c9a227]" />
                      {property.water ? "Water" : "No Water"}
                    </span>
                  </div>
                </div>
              </ScrollReveal>

              {s.google_map && (
                <ScrollReveal>
                  <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
                    <h2 className="p-7 pb-0 font-serif text-xl font-bold text-navy">
                      Location Map
                    </h2>
                    <div className="p-4">
                      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                      <iframe
                        title="Property location map"
                        src={s.google_map}
                        className="h-80 w-full rounded-xl border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </ScrollReveal>
              )}
            </div>

            {/* Ask a question card */}
            <div className="space-y-6">
              <ScrollReveal>
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-lg font-bold text-navy">
                    Interested in this property?
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Get complete details instantly on WhatsApp or give us a call.
                  </p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#25d366] py-3 text-sm font-semibold text-white"
                  >
                    <i className="fa-brands fa-whatsapp text-lg" /> Chat on WhatsApp
                  </a>
                  <a
                    href={`tel:${s.phone}`}
                    className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-navy py-3 text-sm font-semibold text-white"
                  >
                    <i className="fa-solid fa-phone" /> {s.phone}
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Related props */}
          {related.length > 0 && (
            <div className="mt-14">
              <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c9a227]">
                  More Listings
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-navy">
                  Related Properties
                </h2>
              </div>
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
