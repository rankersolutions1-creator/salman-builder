import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import { getStats, getLatestProperties } from "@/lib/properties";
import { db } from "@/db";
import { propertyInquiries, contactInquiries } from "@/db/schema";
import { desc } from "drizzle-orm";
import { formatPrice, timeAgo } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const stats = await getStats();
  const recentProps = await getLatestProperties(5);
  const inquiries = await db
    .select()
    .from(propertyInquiries)
    .orderBy(desc(propertyInquiries.createdAt))
    .limit(5);
  const contacts = await db
    .select()
    .from(contactInquiries)
    .orderBy(desc(contactInquiries.createdAt))
    .limit(5);

  const cards = [
    { label: "Total Properties", value: stats.total, icon: "fa-building", color: "from-[#0b1f3a] to-[#1e3a5f]" },
    { label: "Available", value: stats.available, icon: "fa-house-circle-check", color: "from-emerald-500 to-emerald-600" },
    { label: "Sold", value: stats.sold, icon: "fa-house-circle-xmark", color: "from-red-500 to-red-600" },
    { label: "Featured", value: stats.featured, icon: "fa-star", color: "from-[#c9a227] to-[#e0bd4b]" },
    { label: "Total Inquiries", value: stats.inquiries, icon: "fa-inbox", color: "from-sky-500 to-sky-600" },
  ];

  return (
    <div>
      <PageHeader title="Dashboard" description="Overview of your real estate business." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => (
          <div key={c.label} className={`rounded-2xl bg-gradient-to-br ${c.color} p-5 text-white shadow-sm`}>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium opacity-90">{c.label}</p>
              <i className={`fa-solid ${c.icon} text-xl opacity-80`} />
            </div>
            <p className="mt-3 text-3xl font-black">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* Recent properties */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-navy">Recent Properties</h2>
            <Link href="/admin/properties" className="text-sm font-semibold text-[#c9a227]">
              Manage →
            </Link>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {recentProps.map((p) => (
              <div key={p.id} className="flex items-center gap-3 py-3">
                {p.featuredImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.featuredImage} alt={p.name} className="h-12 w-16 rounded-lg object-cover" />
                ) : (
                  <div className="grid h-12 w-16 place-items-center rounded-lg bg-mist text-slate-400">
                    <i className="fa-solid fa-house" />
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-sm font-semibold text-navy">{p.name}</p>
                  <p className="text-xs text-slate-500">{p.city} • {p.area}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#c9a227]">{formatPrice(p.price)}</p>
                  <span className={`text-xs font-semibold ${p.status === "sold" ? "text-red-500" : "text-emerald-600"}`}>
                    {p.status.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Latest property inquiries */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-navy">Latest Inquiries</h2>
            <Link href="/admin/inquiries" className="text-sm font-semibold text-[#c9a227]">
              View All →
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {inquiries.map((inq) => (
              <div key={inq.id} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-white">
                  <i className="fa-solid fa-user" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-navy">{inq.name || "WhatsApp Inquiry"}</p>
                  <p className="truncate text-xs text-slate-500">{inq.message || inq.phone}</p>
                </div>
                <span className="text-xs text-slate-400">{timeAgo(inq.createdAt)}</span>
              </div>
            ))}
            {inquiries.length === 0 && (
              <p className="text-sm text-slate-400">No inquiries yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Contact inquiries */}
      {contacts.length > 0 && (
        <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="font-serif text-lg font-bold text-navy">Recent Contact Messages</h2>
          <div className="mt-4 space-y-3">
            {contacts.map((c) => (
              <div key={c.id} className="flex items-start gap-3 rounded-lg bg-slate-50 p-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#c9a227] text-navy">
                  <i className="fa-solid fa-envelope" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-navy">{c.name} • {c.phone}</p>
                  <p className="text-sm text-slate-600">{c.message}</p>
                </div>
                <span className="whitespace-nowrap text-xs text-slate-400">{timeAgo(c.createdAt)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
