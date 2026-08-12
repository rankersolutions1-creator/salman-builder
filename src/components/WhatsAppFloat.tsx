"use client";

import { useEffect, useState } from "react";

export function makeWhatsappNumber(raw: string): string {
  return raw.replace(/[^0-9]/g, "");
}

export default function WhatsAppFloat({ number }: { number: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const msg = `Hello ${"Salman Builders"},\n\nI am interested in investing / buying a property. Please provide complete details.`;
  const href = `https://wa.me/${makeWhatsappNumber(number)}?text=${encodeURIComponent(msg)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="whatsapp-float"
      style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? "auto" : "none", transition: "opacity 0.3s" }}
    >
      <i className="fa-brands fa-whatsapp text-3xl" style={{ zIndex: 1 }} />
    </a>
  );
}
