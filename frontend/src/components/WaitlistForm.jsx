import { useState } from "react";

async function postJSON(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.message || `Request failed (${res.status})`);
  }
  return data;
}

export default function WaitlistForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    exam: "NEET",
  });
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus({ state: "loading", message: "Adding…" });
    try {
      await postJSON("/api/waitlist", {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        exam: form.exam,
      });
      setStatus({
        state: "success",
        message: "You're on the list — we'll WhatsApp you the invite.",
      });
      setForm({ name: "", email: "", phone: "", exam: "NEET" });
    } catch (err) {
      setStatus({ state: "error", message: err.message });
    }
  }

  const disabled = status.state === "loading" || status.state === "success";

  return (
    <form onSubmit={submit} className="card max-w-md p-6">
      <h3 className="font-display text-lg font-semibold">Join the PadhAI waitlist</h3>
      <p className="mt-1 text-sm text-ink-muted">
        No pricing yet — PadhAI is in private alpha. We open seats in batches.
      </p>
      <div className="mt-4 grid gap-3">
        <label className="block text-xs font-semibold text-ink-muted">
          Name
          <input
            type="text"
            required
            value={form.name}
            onChange={update("name")}
            className="mt-1 w-full rounded-xl border border-primary-100 px-3 py-2 text-sm outline-none focus:border-primary-500"
            placeholder="Full name"
          />
        </label>
        <label className="block text-xs font-semibold text-ink-muted">
          Email
          <input
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            className="mt-1 w-full rounded-xl border border-primary-100 px-3 py-2 text-sm outline-none focus:border-primary-500"
            placeholder="you@email.com"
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
            placeholder="10-digit Indian mobile"
          />
        </label>
        <label className="block text-xs font-semibold text-ink-muted">
          Exam target
          <select
            value={form.exam}
            onChange={update("exam")}
            className="mt-1 w-full rounded-xl border border-primary-100 px-3 py-2 text-sm outline-none focus:border-primary-500"
          >
            <option>NEET</option>
            <option>JEE</option>
            <option>UPSC</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <button type="submit" disabled={disabled} className="btn-primary mt-5 w-full">
        {status.state === "loading" ? "Adding…" : "Join waitlist"}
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
      <p className="mt-3 text-[11px] text-ink-subtle">
        {/* Intentionally no pricing tiers — waitlist only until demand validated. */}
        We'll never share your details. One WhatsApp nudge when your seat opens.
      </p>
    </form>
  );
}
