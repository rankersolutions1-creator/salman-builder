"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("ok");
        setMsg(data.message || "Thank you! We will contact you soon.");
        setForm({ name: "", phone: "", email: "", message: "" });
      } else {
        setStatus("error");
        setMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const field =
    "w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#c9a227] focus:ring-2 focus:ring-[#c9a227]/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-semibold text-navy">Name *</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={field}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold text-navy">Phone *</label>
          <input
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={field}
            placeholder="+92 3xx xxxxxxx"
          />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-sm font-semibold text-navy">Email</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={field}
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-semibold text-navy">Message *</label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={field}
          placeholder="How can we help you?"
        />
      </div>

      {status === "ok" && (
        <p className="rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-700">
          <i className="fa-solid fa-circle-check mr-1" /> {msg}
        </p>
      )}
      {status === "error" && (
        <p className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">
          <i className="fa-solid fa-triangle-exclamation mr-1" /> {msg}
        </p>
      )}

      <button
        disabled={submitting}
        className="btn-gold flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm disabled:opacity-60"
      >
        {submitting ? (
          <>
            <i className="fa-solid fa-spinner fa-spin" /> Sending...
          </>
        ) : (
          <>
            <i className="fa-solid fa-paper-plane" /> Send Message
          </>
        )}
      </button>
    </form>
  );
}
