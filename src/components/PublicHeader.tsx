"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Available Houses" },
  { href: "/sold", label: "Sold Houses" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export default function PublicHeader({ siteName }: { siteName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled || open
          ? "bg-white/95 shadow-md backdrop-blur"
          : "bg-navy-dark/90 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-[#c9a227] to-[#e0bd4b] text-lg font-black text-navy">
            SB
          </span>
          <span
            className={`text-xl font-bold tracking-tight font-serif ${
              scrolled || open ? "text-navy" : "text-white"
            }`}
          >
            Salman <span className="text-[#c9a227]">Builders</span>
          </span>
        </Link>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className={`text-2xl ${scrolled || open ? "text-navy" : "text-white"}`}
        >
          {open ? <i className="fa fa-times" /> : <i className="fa fa-bars" />}
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition ${
                  active
                    ? "text-[#c9a227]"
                    : scrolled || open
                    ? "text-navy hover:text-[#c9a227]"
                    : "text-white hover:text-[#e3bf4d]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {open && (
        <nav className="border-t border-slate-100 bg-white md:hidden">
          <div className="flex flex-col px-6 py-2">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b border-slate-100 py-3 text-sm font-semibold ${
                  pathname === item.href ? "text-[#c9a227]" : "text-navy"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
