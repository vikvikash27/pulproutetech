import { useState } from "react";

async function postJSON(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.message || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

export default function DemoRequestForm({ product, source = "product_page" }) {
  const [form, setForm] = useState({ name: "", phone: "", product });
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus({ state: "loading", message: "Sending…" });
    try {
      const payload = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        product,
        source,
      };
      await postJSON("/api/demo-request", payload);
      setStatus({
        state: "success",
        message: "Got it — we'll WhatsApp you shortly.",
      });
      setForm({ name: "", phone: "", product });
    } catch (err) {
      setStatus({ state: "error", message: err.message });
    }
  }

  const disabled = status.state === "loading" || status.state === "success";

  return (
    <form onSubmit={submit} className="card max-w-md p-6">
      <h3 className="font-display text-lg font-semibold">Try {product} live</h3>
      <p className="mt-1 text-sm text-ink-muted">
        Leave your name + WhatsApp number — we'll set up a live walkthrough.
      </p>
      <label className="mt-4 block text-xs font-semibold text-ink-muted">
        Name
        <input
          type="text"
          required
          value={form.name}
          onChange={update("name")}
          className="mt-1 w-full rounded-xl border border-primary-100 px-3 py-2 text-sm outline-none focus:border-primary-500"
          placeholder="Your name"
        />
      </label>
      <label className="mt-3 block text-xs font-semibold text-ink-muted">
        WhatsApp number
        <input
          type="tel"
          required
          value={form.phone}
          onChange={update("phone")}
          pattern="[0-9+\-\s]{10,14}"
          className="mt-1 w-full rounded-xl border border-primary-100 px-3 py-2 text-sm outline-none focus:border-primary-500"
          placeholder="10-digit Indian mobile"
        />
      </label>
      <button type="submit" disabled={disabled} className="btn-primary mt-5 w-full">
        {status.state === "loading" ? "Sending…" : "Request demo"}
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
  );
}
