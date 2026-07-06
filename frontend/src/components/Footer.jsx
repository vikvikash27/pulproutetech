import { Link } from "react-router-dom";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { BRAND, waLink } from "../config/brand.js";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-primary-50 bg-surface-alt">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary-500 text-white">
              P
            </span>
            <span>{BRAND.name}</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm text-ink-muted">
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

        <div>
          <h4 className="mb-3 text-sm font-semibold">Products</h4>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li><Link className="hover:text-ink" to="/products/routebot">RouteBot</Link></li>
            <li><Link className="hover:text-ink" to="/products/schoolflow">SchoolFlow</Link></li>
            <li><Link className="hover:text-ink" to="/products/padhai">PadhAI</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Contact</h4>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li className="flex items-center gap-2">
              <MessageCircle size={14} className="text-accent" />
              <a className="hover:text-ink" href={BRAND.whatsappBase} target="_blank" rel="noopener noreferrer">
                WhatsApp: {BRAND.whatsapp}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} />
              <a className="hover:text-ink" href={`mailto:${BRAND.email}`}>
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={14} /> {BRAND.city}, India
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-50">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-4 text-xs text-ink-subtle sm:flex-row">
          <span>© {year} {BRAND.name}. All rights reserved.</span>
          <span>Registered Pvt Ltd — India</span>
        </div>
      </div>
    </footer>
  );
}
