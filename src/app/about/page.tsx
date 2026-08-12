import PublicHeader from "@/components/PublicHeader";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollReveal from "@/components/ScrollReveal";
import { getSettings } from "@/lib/settings";
import { db } from "@/db";
import { about as aboutTable } from "@/db/schema";
import { makeWhatsappNumber } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const s = await getSettings();
  const rows = await db.select().from(aboutTable).limit(1);
  const a = rows[0];

  return (
    <>
      <PublicHeader siteName={s.site_name} />
      <WhatsAppFloat number={s.whatsapp} />

      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#e3bf4d]">
            Who We Are
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold text-white sm:text-5xl">
            About {s.company_name}
          </h1>
        </div>
      </section>

      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            {a?.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={a.image}
                alt="About Salman Builders"
                className="h-full w-full rounded-2xl object-cover shadow-lg"
              />
            ) : (
              <div className="grid min-h-[360px] place-items-center rounded-2xl bg-mist text-7xl">
                <i className="fa-solid fa-building text-[#c9a227]" />
              </div>
            )}
            <ScrollReveal className="content-center">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c9a227]">
                Our Introduction
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-navy">
                {a?.experience || "Trusted Since Day One"}
              </h2>
              <p className="mt-5 leading-relaxed text-slate-600">{a?.intro || s.footer_text}</p>
            </ScrollReveal>
          </div>

          {/* Mission / Vision cards */}
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <ScrollReveal>
              <div className="h-full rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-[#c9a227] to-[#e0bd4b] text-2xl text-navy">
                  <i className="fa-solid fa-bullseye" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-bold text-navy">Our Mission</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{a?.mission}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="h-full rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-[#c9a227] to-[#e0bd4b] text-2xl text-navy">
                  <i className="fa-solid fa-eye" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-bold text-navy">Our Vision</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{a?.vision}</p>
              </div>
            </ScrollReveal>
          </div>

          {/* Services + Why choose us */}
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <ScrollReveal>
              <h3 className="font-serif text-2xl font-bold text-navy">Our Services</h3>
              <ul className="mt-5 space-y-3">
                {(Array.isArray(a?.services) ? (a.services as string[]) : []).map((svc) => (
                  <li key={svc} className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm">
                    <i className="fa-solid fa-circle-check text-[#c9a227]" />
                    <span className="font-medium text-navy">{svc}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <h3 className="font-serif text-2xl font-bold text-navy">Why Choose Us</h3>
              <ul className="mt-5 space-y-3">
                {(Array.isArray(a?.whyChooseUs) ? (a.whyChooseUs as string[]) : []).map((w) => (
                  <li key={w} className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm">
                    <i className="fa-solid fa-thumbs-up text-[#c9a227]" />
                    <span className="font-medium text-navy">{w}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-2xl bg-navy p-10 text-center">
            <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
              Ready to work with {s.company_name}?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-300">
              Whether buying, selling, building or investing, we are here to guide you every step of the way.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`https://wa.me/${makeWhatsappNumber(s.whatsapp)}?text=${encodeURIComponent(`Hello Salman Builders, I would like to know more about your services.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center gap-2 rounded-lg px-7 py-3 text-sm"
              >
                <i className="fa-brands fa-whatsapp text-lg" /> Chat with Us
              </a>
              <a href="/properties" className="btn-outline-gold inline-flex items-center gap-2 rounded-lg px-7 py-3 text-sm">
                Browse Properties
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
