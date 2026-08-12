import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PropertyCard from "@/components/PropertyCard";
import ScrollReveal from "@/components/ScrollReveal";
import { getSettings } from "@/lib/settings";
import { getFeaturedProperties, getLatestProperties } from "@/lib/properties";
import { db } from "@/db";
import { testimonials as testimonialsTable, services as servicesTable, about as aboutTable } from "@/db/schema";
import { desc, asc } from "drizzle-orm";
import { makeWhatsappNumber, propertyWhatsappMessage } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const s = await getSettings();
  const featured = await getFeaturedProperties(6);
  const latest = await getLatestProperties(6);
  const testimonials = await db
    .select()
    .from(testimonialsTable)
    .orderBy(asc(testimonialsTable.sortOrder));
  const services = await db
    .select()
    .from(servicesTable)
    .orderBy(asc(servicesTable.sortOrder));
  const aboutRows = await db.select().from(aboutTable).limit(1);
  const aboutRow = aboutRows[0];

  const heroBg = s.hero_banner;
  const waMsg = propertyWhatsappMessage("a premium property", "Contact us", s.office_address || "Lahore");

  return (
    <>
      <PublicHeader siteName={s.site_name} />
      <WhatsAppFloat number={s.whatsapp} />

      {/* Hero */}
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
        {heroBg && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={heroBg}
            alt="Salman Builders"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/80 via-navy/70 to-navy-dark/90" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <ScrollReveal>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-gold-light">
              Salman Builders
            </p>
            <h1 className="font-serif text-4xl font-black leading-tight text-white sm:text-6xl">
              {s.hero_heading}
            </h1>
            <p className="mt-5 text-xl font-semibold tracking-wide text-gold-gradient sm:text-2xl">
              {s.hero_description}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/properties">
                <span className="btn-gold inline-flex items-center gap-2 rounded-lg px-8 py-3 text-sm">
                  View Properties <i className="fa-solid fa-arrow-right" />
                </span>
              </Link>
              <a
                href={`https://wa.me/${makeWhatsappNumber(s.whatsapp)}?text=${encodeURIComponent(waMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25d366] px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
              >
                <i className="fa-brands fa-whatsapp text-lg" /> WhatsApp
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="bg-offwhite py-20">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c9a227]">
              Featured Listings
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-navy sm:text-4xl">
              Featured Properties
            </h2>
          </ScrollReveal>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 60}>
                <PropertyCard property={p} />
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/properties">
              <span className="btn-outline-gold inline-flex items-center gap-2 rounded-lg px-8 py-3 text-sm">
                Browse All Houses <i className="fa-solid fa-chevron-right" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* About Salman Builders */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <ScrollReveal className="grid content-center gap-2">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c9a227]">
              About Salman Builders
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-navy sm:text-4xl">
              Building Dreams, One Home At A Time
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              {aboutRow?.intro || s.footer_text}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="rounded-xl bg-mist p-5 text-center">
                <p className="text-3xl font-black text-[#c9a227]">15+</p>
                <p className="mt-1 text-sm font-semibold text-navy">Years of Experience</p>
              </div>
              <div className="rounded-xl bg-mist p-5 text-center">
                <p className="text-3xl font-black text-[#c9a227]">500+</p>
                <p className="mt-1 text-sm font-semibold text-navy">Happy Families</p>
              </div>
            </div>
            <div className="mt-8">
              <Link href="/about">
                <span className="btn-navy inline-flex items-center gap-2 rounded-lg px-7 py-3 text-sm">
                  Learn More About Us <i className="fa-solid fa-arrow-right" />
                </span>
              </Link>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            {aboutRow?.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={aboutRow.image}
                alt="Salman Builders"
                loading="lazy"
                className="h-[420px] w-full rounded-2xl object-cover shadow-xl"
              />
            ) : (
              <div className="grid h-[420px] place-items-center rounded-2xl bg-mist text-6xl">
                <i className="fa-solid fa-building text-[#c9a227]" />
              </div>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose Us + Services */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#e3bf4d]">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl">
              Services &amp; Reasons To Trust Us
            </h2>
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((svc, i) => (
              <ScrollReveal key={svc.id} delay={i * 60}>
                <div className="h-full rounded-2xl bg-white/5 p-7 backdrop-blur transition hover:bg-white/10">
                  <div className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-[#c9a227] to-[#e0bd4b] text-2xl text-navy">
                    <i className={`fa-solid ${svc.icon || "fa-handshake"}`} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">{svc.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {svc.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Properties */}
      <section className="bg-offwhite py-20">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c9a227]">
                Fresh Listings
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-navy sm:text-4xl">
                Latest Properties
              </h2>
            </div>
            <Link href="/properties" className="text-sm font-semibold text-[#c9a227] hover:underline">
              View All →
            </Link>
          </ScrollReveal>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 60}>
                <PropertyCard property={p} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c9a227]">
              Testimonials
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-navy sm:text-4xl">
              What Our Clients Say
            </h2>
          </ScrollReveal>
          <div className="grid gap-7 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.id} delay={i * 60}>
                <div className="h-full rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
                  <div className="flex gap-1 text-[#c9a227]">
                    {Array.from({ length: t.rating }).map((_, k) => (
                      <i key={k} className="fa-solid fa-star" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    “{t.content}”
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                    {t.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={t.image}
                        alt={t.name}
                        loading="lazy"
                        className="h-12 w-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="grid h-12 w-12 place-items-center rounded-full bg-navy text-white">
                        <i className="fa-solid fa-user" />
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-navy">{t.name}</p>
                      <p className="text-xs text-slate-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy to-navy bg-cover">
          <div
            className="absolute inset-0 opacity-20"
            style={{ background: "radial-gradient(circle at 20% 20%, #c9a227 0%, transparent 40%)" }}
          />
        </div>
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              {s.cta_title}
            </h2>
            <p className="mt-4 text-slate-300">{s.cta_description}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={`tel:${s.phone}`}
                className="btn-gold inline-flex items-center gap-2 rounded-lg px-8 py-3 text-sm"
              >
                <i className="fa-solid fa-phone" /> {s.phone}
              </a>
              <a
                href={`https://wa.me/${makeWhatsappNumber(s.whatsapp)}?text=${encodeURIComponent(`Hello Salman Builders, I would like to know more about your services.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25d366] px-8 py-3 text-sm font-semibold text-white"
              >
                <i className="fa-brands fa-whatsapp" /> Chat on WhatsApp
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
