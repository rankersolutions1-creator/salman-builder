import PublicHeader from "@/components/PublicHeader";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";
import { getSettings } from "@/lib/settings";
import { makeWhatsappNumber } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const s = await getSettings();

  const cards = [
    { icon: "fa-phone", title: "Phone", value: s.phone, href: `tel:${s.phone}` },
    { icon: "fa-envelope", title: "Email", value: s.email, href: `mailto:${s.email}` },
    { icon: "fa-location-dot", title: "Office Address", value: s.office_address },
  ];

  return (
    <>
      <PublicHeader siteName={s.site_name} />
      <WhatsAppFloat number={s.whatsapp} />

      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#e3bf4d]">
            Get In Touch
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>
        </div>
      </section>

      <section className="bg-offwhite py-14">
        <div className="mx-auto max-w-7xl px-6">
          {/* Contact info cards */}
          <div className="grid gap-6 sm:grid-cols-3">
            {cards.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[#c9a227] to-[#e0bd4b] text-lg text-navy">
                  <i className={`fa-solid ${c.icon}`} />
                </div>
                <h3 className="mt-3 font-bold text-navy">{c.title}</h3>
                {c.href ? (
                  <a href={c.href} className="mt-1 block text-sm text-slate-500 hover:text-[#c9a227]">
                    {c.value}
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-slate-500">{c.value}</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            {/* Form */}
            <ScrollReveal>
              <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
                <h2 className="font-serif text-2xl font-bold text-navy">Send Us a Message</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Fill out the form and our team will get back to you shortly.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </ScrollReveal>

            {/* Map */}
            <ScrollReveal delay={100}>
              <div className="h-full rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                {s.google_map ? (
                  // eslint-disable-next-line @next/next/no-html-link-for-pages
                  <iframe
                    title="Office location map"
                    src={s.google_map}
                    className="h-full min-h-[420px] w-full rounded-xl border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                ) : (
                  <div className="grid h-full min-h-[420px] place-items-center bg-mist text-slate-400">
                    Map not configured
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* WhatsApp CTA */}
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl bg-white p-8 shadow-sm sm:flex-row">
            <div>
              <h3 className="font-serif text-2xl font-bold text-navy">Prefer messaging?</h3>
              <p className="mt-1 text-sm text-slate-500">
                Chat with us directly on WhatsApp for a fast response.
              </p>
            </div>
            <a
              href={`https://wa.me/${makeWhatsappNumber(s.whatsapp)}?text=${encodeURIComponent(`Hello Salman Builders,\n\nI would like to know more about your properties.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2 rounded-lg px-7 py-3 text-sm"
            >
              <i className="fa-brands fa-whatsapp text-lg" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
