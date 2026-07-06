import { Star, ShieldCheck, Building2 } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "— School Principal, Patna",
    quote:
      "SchoolFlow reminders recovered ₹4.2L in pending fees in the first term.",
  },
  {
    name: "— Owner, XYZ Public School",
    quote:
      "Website Design & Development for school is very good.",
  },
  {
    name: "— NEET aspirant",
    quote: "Daily PadhAI nudge is the only reason I finished 2024 mocks.",
  },
];

export default function TrustSection() {
  return (
    <section className="border-y border-primary-50 bg-surface-alt">
      <div className="container-page py-16">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="card flex items-center gap-3 p-5">
            <Star size={20} className="text-amber-500" />
            <div>
              <p className="font-display text-2xl font-bold text-ink">4.9★</p>
              <p className="text-xs text-ink-subtle">Google rating</p>
            </div>
          </div>
          <div className="card flex items-center gap-3 p-5">
            <ShieldCheck size={20} className="text-primary-500" />
            <div>
              <p className="font-display text-2xl font-bold text-ink">Since 2021</p>
              <p className="text-xs text-ink-subtle">5+ years, 100+ builds</p>
            </div>
          </div>
          <div className="card flex items-center gap-3 p-5">
            <Building2 size={20} className="text-primary-500" />
            <div>
              <p className="font-display text-2xl font-bold text-ink">Pvt Ltd</p>
              <p className="text-xs text-ink-subtle">Delhi registered</p>
            </div>
          </div>
        </div>

        {/* TODO: replace with real client quotes before launch */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="card p-6">
              <blockquote className="text-sm leading-relaxed text-ink-muted">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 text-xs font-semibold text-ink">
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-center text-[10px] text-ink-subtle">
          {/* TODO: replace with real client quotes before launch */}
          Placeholder testimonials — pending real client sign-off.
        </p>
      </div>
    </section>
  );
}
