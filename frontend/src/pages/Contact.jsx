import { useState } from "react";
import { SERVICES } from "../data/services.js";
import { PRODUCTS } from "../data/products.js";
import { waLink } from "../config/brand.js";
import { MessageCircle } from "lucide-react";

async function postJSON(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || `Request failed (${res.status})`);
  return data;
}

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: PRODUCTS[0].name,
    message: "",
  });
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus({ state: "loading", message: "Sending…" });
    try {
      await postJSON("/api/contact", {
        name: form.name.trim(),
        phone: form.phone.trim(),
        service: form.service,
        message: form.message.trim(),
      });
      setStatus({ state: "success", message: "Thanks — we'll WhatsApp you back." });
      setForm({ name: "", phone: "", service: PRODUCTS[0].name, message: "" });
    } catch (err) {
      setStatus({ state: "error", message: err.message });
    }
  }

  const disabled = status.state === "loading" || status.state === "success";

  return (
    <section className="container-page py-16">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Contact us</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Drop a message, or skip the form and just WhatsApp us directly.
        </p>
        <a
          href={waLink("Hi! I'd like to talk about PulpRouteTech.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp mt-4"
        >
          <MessageCircle size={16} /> Chat on WhatsApp
        </a>
      </div>

      <form onSubmit={submit} className="card mt-8 max-w-lg p-6">
        <div className="grid gap-3">
          <label className="block text-xs font-semibold text-ink-muted">
            Name
            <input
              type="text"
              required
              value={form.name}
              onChange={update("name")}
              className="mt-1 w-full rounded-xl border border-primary-100 px-3 py-2 text-sm outline-none focus:border-primary-500"
            />
          </label>
          <label className="block text-xs font-semibold text-ink-muted">
            WhatsApp number
            <input
              type="tel"
              required
              pattern="[0-9+\-\s]{10,14}"
              value={form.phone}
              onChange={update("phone")}
              className="mt-1 w-full rounded-xl border border-primary-100 px-3 py-2 text-sm outline-none focus:border-primary-500"
            />
          </label>
          <label className="block text-xs font-semibold text-ink-muted">
            About
            <select
              value={form.service}
              onChange={update("service")}
              className="mt-1 w-full rounded-xl border border-primary-100 px-3 py-2 text-sm outline-none focus:border-primary-500"
            >
              <optgroup label="SaaS">
                {PRODUCTS.map((p) => (
                  <option key={p.slug} value={p.name}>{p.name}</option>
                ))}
              </optgroup>
              <optgroup label="Patna services">
                {SERVICES.map((s) => (
                  <option key={s.name} value={s.name}>{s.name}</option>
                ))}
              </optgroup>
              <option value="General enquiry">General enquiry</option>
            </select>
          </label>
          <label className="block text-xs font-semibold text-ink-muted">
            Message
            <textarea
              rows={3}
              value={form.message}
              onChange={update("message")}
              className="mt-1 w-full rounded-xl border border-primary-100 px-3 py-2 text-sm outline-none focus:border-primary-500"
            />
          </label>
        </div>
        <button type="submit" disabled={disabled} className="btn-primary mt-5 w-full">
          {status.state === "loading" ? "Sending…" : "Send message"}
        </button>
        {status.message && (
          <p
            className={`mt-3 text-xs ${
              status.state === "error" ? "text-red-600" : "text-primary-700"
            }`}
          >
            {status.message}
          </p>
        )}
      </form>
    </section>
  );
}
