import { Link } from "react-router-dom";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { BRAND, waLink } from "../config/brand.js";

const YEAR = new Date().getFullYear();

const COLS = [
  {
    title: "Products",
    links: [
      { label: "PadhAI", to: "/products/padhai" },
      { label: "SchoolFlow", to: "/products/schoolflow" },
      { label: "RouteBot", to: "/products/routebot" },
      { label: "Pricing", to: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web development", to: "/services" },
      { label: "Mobile apps", to: "/services" },
      { label: "WhatsApp automation", to: "/products/routebot" },
      { label: "IT consulting", to: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/#about" },
      { label: "Contact", to: "/contact" },
      { label: "Demo", to: "/#solutions" },
      { label: "Waitlist", to: "/products/padhai" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "WhatsApp", href: waLink("Hi! I'd like to know more.") },
      { label: "Email", href: `mailto:${BRAND.email}` },
      { label: "Patna, India", to: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface-dark">
      <div className="container-page grid gap-10 py-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2 font-display text-base font-bold tracking-tight">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-primary-500 text-white text-xs">P</span>
            <span>{BRAND.name}</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-body text-ink-muted">
            Patna's local tech partner — services, software, and automation in one place.
          </p>
          <a
            href={waLink("Hi! I'd like to know more.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-5"
          >
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>

        {COLS.map((col) => (
          <div key={col.title}>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.to ? (
                    <Link to={l.to} className="text-ink-muted transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-ink-muted transition-colors hover:text-ink">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-subtle sm:flex-row">
          <span>© {BRAND.name} {YEAR}</span>
          <span>Registered in India · {BRAND.city}</span>
        </div>
      </div>
    </footer>
  );
}
