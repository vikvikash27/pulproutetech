import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, MessageCircle } from "lucide-react";
import { BRAND, waLink } from "../config/brand.js";

const productLinks = [
  { to: "/products/routebot", label: "RouteBot" },
  { to: "/products/schoolflow", label: "SchoolFlow" },
  { to: "/products/padhai", label: "PadhAI" },
];

function ProductsDropdown({ onLinkClick }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-ink-muted hover:text-ink"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        Products <ChevronDown size={14} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-40 mt-1 w-48 rounded-xl bg-white p-2 shadow-card ring-1 ring-primary-50">
          {productLinks.map((p) => (
            <NavLink
              key={p.to}
              to={p.to}
              onClick={onLinkClick}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm hover:bg-primary-50 ${isActive ? "bg-primary-50 text-primary-700" : "text-ink-muted"
                }`
              }
            >
              {p.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-primary-50 bg-white/85 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary-500 text-white">
              P
            </span>
            <span>{BRAND.name}</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            <ProductsDropdown onLinkClick={() => setMobileOpen(false)} />
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium ${isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                }`
              }
            >
              Services
            </NavLink>
            <a
              href="/#demo"
              className="px-3 py-2 text-sm font-medium text-ink-muted hover:text-ink"
            >
              Demo
            </a>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium ${isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href={waLink("Hi! I'd like to know more.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl text-ink-muted md:hidden"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-primary-50 bg-white md:hidden">
            <div className="container-page flex flex-col py-3">
              <div className="mb-2 px-3 pt-2 text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Products
              </div>
              {productLinks.map((p) => (
                <NavLink
                  key={p.to}
                  to={p.to}
                  className="rounded-lg px-3 py-2 text-sm text-ink-muted hover:bg-primary-50"
                >
                  {p.label}
                </NavLink>
              ))}
              <NavLink
                to="/services"
                className="rounded-lg px-3 py-2 text-sm text-ink-muted hover:bg-primary-50"
              >
                Services
              </NavLink>
              <a
                href="/#demo"
                className="rounded-lg px-3 py-2 text-sm text-ink-muted hover:bg-primary-50"
              >
                Demo
              </a>
              <NavLink
                to="/contact"
                className="rounded-lg px-3 py-2 text-sm text-ink-muted hover:bg-primary-50"
              >
                Contact
              </NavLink>
              <a
                href={waLink("Hi! I'd like to know more.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-3"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Mobile floating WhatsApp action */}
      <a
        href={waLink("Hi! I'd like to know more.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-card transition-transform hover:scale-105 md:hidden"
      >
        <MessageCircle size={26} />
      </a>
    </>
  );
}
