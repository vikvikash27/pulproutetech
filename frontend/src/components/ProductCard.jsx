import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <article className="card relative overflow-hidden p-6 sm:p-7">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${product.color}`}
        aria-hidden
      />
      <div className="relative">
        <h3 className="font-display text-2xl font-semibold text-ink">
          {product.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-primary-700">
          {product.tagline}
        </p>
        <p className="mt-3 text-sm text-ink-muted">{product.pitch}</p>

        <ul className="mt-5 space-y-2">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-ink">
              <Check
                size={16}
                className="mt-0.5 shrink-0 text-primary-600"
                aria-hidden
              />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href="#demo" className="btn-primary">
            Try Demo
          </a>
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-900"
          >
            Learn more <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
