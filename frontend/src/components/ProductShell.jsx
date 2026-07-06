import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import LiveDemoTabs from "../components/LiveDemoTabs.jsx";

export default function ProductShell({
  product,
  problem,
  solution,
  features,
  children,
}) {
  return (
    <>
      <section className="border-b border-primary-50 bg-surface-alt">
        <div className="container-page py-12">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary-700 hover:text-primary-900"
          >
            <ArrowLeft size={14} /> Back to home
          </Link>
          <span className="pill mt-4">{product.tagline}</span>
          <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-ink-muted">{product.pitch}</p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr,1fr]">
          <div>
            <h2 className="font-display text-xl font-bold">Problem</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{problem}</p>
            <h2 className="mt-8 font-display text-xl font-bold">Solution</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{solution}</p>
          </div>
          <div className="card grid gap-3 p-6">
            <h3 className="font-display text-lg font-semibold">What you get</h3>
            <ul className="space-y-3 text-sm">
              {features.map((f) => (
                <li key={f.title} className="flex items-start gap-3">
                  <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold text-ink">{f.title}</p>
                    <p className="text-ink-muted">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="demo" className="border-y border-primary-50 bg-surface-alt scroll-mt-16">
        <div className="container-page py-16">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Live demo
          </h2>
          <p className="mt-2 max-w-xl text-sm text-ink-muted">
            No signup wall — click through the screens for {product.name}.
          </p>
          <div className="mt-8">
            <LiveDemoTabs mode="screenshots" product={product.slug} />
          </div>
        </div>
      </section>

      {children}
    </>
  );
}
