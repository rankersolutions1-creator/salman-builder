import Link from "next/link";
import { getSettings } from "@/lib/settings";

export default async function Footer() {
  const s = await getSettings();
  const copyright = (s.copyright || "").replace("{year}", String(new Date().getFullYear()));
  const socials: { key: "facebook" | "instagram" | "tiktok" | "youtube"; icon: string }[] = [
    { key: "facebook", icon: "fa-facebook-f" },
    { key: "instagram", icon: "fa-instagram" },
    { key: "tiktok", icon: "fa-tiktok" },
    { key: "youtube", icon: "fa-youtube" },
  ];

  return (
    <footer className="bg-navy-dark text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-[#c9a227] to-[#e0bd4b] text-lg font-black text-navy">
              SB
            </span>
            <span className="text-xl font-bold font-serif text-white">
              {s.site_name}
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {s.footer_text}
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map((soc) => (
              <a
                key={soc.key}
                href={s[soc.key] || "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.key}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-[#c9a227] hover:text-navy"
              >
                <i className={`fa-brands ${soc.icon}`} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              ["/", "Home"],
              ["/properties", "Available Houses"],
              ["/sold", "Sold Houses"],
              ["/about", "About Us"],
              ["/contact", "Contact Us"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-[#e3bf4d]">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Get In Touch
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <i className="fa-solid fa-phone text-[#c9a227]" />
              <span>{s.phone}</span>
            </li>
            <li className="flex gap-3">
              <i className="fa-solid fa-envelope text-[#c9a227]" />
              <span>{s.email}</span>
            </li>
            <li className="flex gap-3">
              <i className="fa-solid fa-location-dot text-[#c9a227]" />
              <span>{s.office_address}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Our Services
          </h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>House &amp; Villa Sales</li>
            <li>Plot &amp; File Booking</li>
            <li>Turnkey Construction</li>
            <li>Investment Consultancy</li>
            <li>Property Management</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
        {copyright}
      </div>
    </footer>
  );
}
