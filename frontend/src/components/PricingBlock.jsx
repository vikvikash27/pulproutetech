import { Check } from "lucide-react";
import { Link } from "react-router-dom";

export default function PricingBlock({ product, tiers }) {
  return (
    <section className="container-page py-16">
      <div className="max-w-2xl">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          Pricing for {product.name}
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Flat monthly — no per-seat charges, no setup fees for first 30 days.
        </p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {tiers.map((t) => (
          <div key={t.name} className="card p-6">
            <h3 className="font-display text-lg font-semibold">{t.name}</h3>
            <p className="mt-1 font-display text-3xl font-bold text-primary-700">
              ₹{t.price}
              <span className="text-sm font-normal text-ink-subtle">/mo</span>
            </p>
            <p className="mt-2 text-sm text-ink-muted">{t.note}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {t.includes.map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check size={14} className="mt-1 shrink-0 text-accent" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-ghost mt-5 w-full">
              Talk to us
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
