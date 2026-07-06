import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import TypingShowcase from "../components/TypingShowcase.jsx";
import ProductCard from "../components/ProductCard.jsx";
import LiveDemoTabs from "../components/LiveDemoTabs.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import TrustSection from "../components/TrustSection.jsx";
import FinalCTA from "../components/FinalCTA.jsx";
import { PRODUCTS } from "../data/products.js";
import { SERVICES } from "../data/services.js";
import { waLink } from "../config/brand.js";

const HERO_PHRASES = [
  "Building SchoolFlow — WhatsApp-native school ERP",
  "Building PadhAI — study planner for NEET/JEE/UPSC aspirants",
  "Running RouteBot — WhatsApp automation for local businesses",
  "Delivering AC repair in Patna — same-day, fixed quote",
];

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary-50 via-white to-white" />
        <div className="container-page py-16 sm:py-24">
          <span className="pill animate-fadeUp">
            <Sparkles size={12} /> Patna, India — serving since 2021
          </span>
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-5xl sm:leading-[1.1] animate-fadeUp">
            Patna's local tech partner — services, software, and automation in{" "}
            <span className="text-primary-500">one place.</span>
          </h1>

          <div className="mt-8 max-w-2xl rounded-2xl bg-white p-4 ring-1 ring-primary-50 shadow-soft sm:p-5">
            <TypingShowcase phrases={HERO_PHRASES} />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#demo" className="btn-primary">
              See Live Demo <ArrowRight size={16} />
            </a>
            <a
              href={waLink("Hi! I'd like to know more.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
            <Link to="/services" className="btn-ghost">
              Browse Patna Services
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SaaS Product Cards */}
      <section className="container-page py-16 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Three SaaS products, one team behind them.
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            WhatsApp-native by default — because that's where your customers
            already are.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* 3. Live Demo Tabs */}
      <section id="demo" className="border-y border-primary-50 bg-surface-alt scroll-mt-16">
        <div className="container-page py-16 sm:py-20">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Live demo — no signup wall.
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Click through each product in 60 seconds. No login, no email
              capture.
            </p>
          </div>
          <LiveDemoTabs mode="screenshots" />
        </div>
      </section>

      {/* 4. Patna Services Grid */}
      <section className="container-page py-16 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <span className="pill">Local services arm</span>
          <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
            On-demand services across Patna.
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            This is the local-services side of PulpRouteTech — separate from our
            SaaS products. Same WhatsApp number, same team.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.name} service={s} />
          ))}
        </div>
      </section>

      {/* 5. Trust Section */}
      <TrustSection />

      {/* 6. Final CTA */}
      <FinalCTA />
    </>
  );
}
