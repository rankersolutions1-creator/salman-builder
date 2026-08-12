import PublicHeader from "@/components/PublicHeader";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PropertyListing from "@/components/PropertyListing";
import { getSettings } from "@/lib/settings";
import { db } from "@/db";
import { properties } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function SoldPage() {
  const s = await getSettings();
  const sold = await db.select().from(properties).where(eq(properties.status, "sold"));

  return (
    <>
      <PublicHeader siteName={s.site_name} />
      <WhatsAppFloat number={s.whatsapp} />

      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#e3bf4d]">
            Successfully Delivered
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold text-white sm:text-5xl">
            Sold Houses
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Here are some of the properties we have successfully sold to happy families.
          </p>
        </div>
      </section>

      <section className="bg-offwhite py-12">
        <div className="mx-auto max-w-7xl px-6">
          <PropertyListing properties={sold} />
        </div>
      </section>

      <Footer />
    </>
  );
}
