"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const LINKS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "fa-gauge-high" },
  { href: "/admin/properties", label: "Properties", icon: "fa-house" },
  { href: "/admin/inquiries", label: "Inquiries", icon: "fa-inbox" },
  { href: "/admin/testimonials", label: "Testimonials", icon: "fa-quote-right" },
  { href: "/admin/services", label: "Services", icon: "fa-handshake" },
  { href: "/admin/about", label: "About Page", icon: "fa-circle-info" },
  { href: "/admin/settings", label: "Website Settings", icon: "fa-gear" },
];

export default function AdminShell({
  children,
  sessionName,
  email,
}: {
  children: ReactNode;
  sessionName: string;
  email: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top navbar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between bg-navy px-4 text-white shadow">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setOpen((v) => !v)}
            className="text-xl lg:hidden"
            aria-label="Toggle sidebar"
          >
            <i className="fa-solid fa-bars" />
          </button>
          <Link href="/admin/dashboard" className="text-lg font-bold font-serif">
            Salman <span className="text-[#e3bf4d]">Builders</span>
            <span className="ml-2 rounded bg-white/10 px-2 py-0.5 text-xs font-normal">Admin</span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" target="_blank" className="hidden text-sm text-slate-200 hover:text-[#e3bf4d] sm:block">
            <i className="fa-solid fa-globe mr-1" /> View Site
          </Link>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#c9a227] to-[#e0bd4b] font-bold text-navy">
              {sessionName.charAt(0).toUpperCase()}
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold">{sessionName}</p>
              <p className="text-xs text-slate-300">{email}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`admin-sidebar fixed bottom-0 left-0 top-16 z-30 w-64 bg-navy-dark text-slate-200 lg:translate-x-0 ${
          open ? "open" : ""
        }`}
      >
        <nav className="flex flex-col gap-1 p-4">
          {LINKS.map((l) => {
            const active = pathname === l.href || (l.href !== "/admin/dashboard" && pathname.startsWith(l.href));
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-[#c9a227] text-navy"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <i className={`fa-solid ${l.icon} w-5 text-center`} />
                {l.label}
              </Link>
            );
          })}
          <button
            onClick={logout}
            className="mt-4 flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-red-500/20 hover:text-red-300"
          >
            <i className="fa-solid fa-right-from-bracket w-5 text-center" />
            Logout
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="p-4 pt-20 sm:p-6 sm:pt-20 lg:ml-64">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
