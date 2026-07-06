import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, MessageCircle } from "lucide-react";
import { BRAND, waLink } from "../config/brand.js";

const productLinks = [
  { to: "/products/routebot", label: "RouteBot" },
  { to: "/products/schoolflow", label: "SchoolFlow" },
  { to: "/products/padhai", label: "PadhAI" },
];

const navLinks = [
  { label: "Products", children: productLinks, dropdown: true },
  { to: "/services", label: "Services", anchor: false },
  { to: "/#solutions", label: "Solutions", anchor: true },
  { to: "/#about", label: "About", anchor: true },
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
        className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        Products <ChevronDown size={14} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-1 w-48 rounded-xl border border-line bg-surface-card p-2">
          {productLinks.map((p) => (
            <NavLink
              key={p.to}
              to={p.to}
              onClick={onLinkClick}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-white/5 text-primary-400"
                    : "text-ink-muted hover:bg-white/5 hover:text-ink"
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

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-base font-bold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-primary-500 text-white text-xs">P</span>
          <span>{BRAND.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <ProductsDropdown onLinkClick={() => setMobileOpen(false)} />
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? "text-ink" : "text-ink-muted hover:text-ink"
              }`
            }
          >
            Services
          </NavLink>
          <a href="/#solutions" className="px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink">
            Solutions
          </a>
          <a href="/#about" className="px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink">
            About
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={waLink("Hi! I'd like to know more.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
          >
            <MessageCircle size={16} className="text-accent" />
            WhatsApp
          </a>
          <Link to="/contact" className="btn-primary">Get Started</Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md text-ink-muted md:hidden"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-surface md:hidden">
          <div className="container-page flex flex-col py-3">
            <div className="mb-1 px-3 pt-2 text-xs font-medium uppercase tracking-widest text-ink-subtle">
              Products
            </div>
            {productLinks.map((p) => (
              <NavLink
                key={p.to}
                to={p.to}
                className="rounded-md px-3 py-2 text-sm text-ink-muted hover:bg-white/5"
              >
                {p.label}
              </NavLink>
            ))}
            <NavLink to="/services" className="rounded-md px-3 py-2 text-sm text-ink-muted hover:bg-white/5">
              Services
            </NavLink>
            <a href="/#solutions" className="rounded-md px-3 py-2 text-sm text-ink-muted hover:bg-white/5">
              Solutions
            </a>
            <a href="/#about" className="rounded-md px-3 py-2 text-sm text-ink-muted hover:bg-white/5">
              About
            </a>
            <div className="mt-3 flex items-center gap-2">
              <Link to="/contact" className="btn-primary flex-1">Get Started</Link>
              <a
                href={waLink("Hi! I'd like to know more.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="btn-whatsapp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
