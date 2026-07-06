import { MessageCircle } from "lucide-react";
import { waLink } from "../config/brand.js";

export default function ServiceCard({ service }) {
  const message = `Hi! I'd like to book ${service.name} (starting ₹${service.priceFrom}).`;
  return (
    <article className="card p-5 sm:p-6">
      <h3 className="font-display text-lg font-semibold text-ink">{service.name}</h3>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold text-primary-700">
          ₹{service.priceFrom}
        </span>
        <span className="text-xs text-ink-subtle">starting · {service.eta}</span>
      </div>
      <a
        href={waLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp mt-4 w-full"
      >
        <MessageCircle size={16} /> Book on WhatsApp
      </a>
    </article>
  );
}
