import ServiceCard from "../components/ServiceCard.jsx";
import { SERVICES } from "../data/services.js";
import { waLink } from "../config/brand.js";
import { MessageCircle } from "lucide-react";

export default function Services() {
  return (
    <>
      <section className="border-b border-primary-50 bg-surface-alt">
        <div className="container-page py-12">
          <span className="pill">Local services arm</span>
          <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Patna services, done same-day.
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-ink-muted">
            This is the local-services side of PulpRouteTech — separate from our
            SaaS products. Same WhatsApp number, same team, fixed quotes up
            front.
          </p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.name} service={s} />
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-primary-50 p-6 text-center">
          <p className="text-sm text-ink-muted">
            Don't see what you need? Just message us.
          </p>
          <a
            href={waLink("Hi! Looking for a Patna service I don't see listed.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mx-auto mt-4"
          >
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
