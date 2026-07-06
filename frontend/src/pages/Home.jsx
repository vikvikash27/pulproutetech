import { Link } from "react-router-dom";
import {
  MessageCircle,
  ArrowRight,
  PenLine,
  Code2,
  Rocket,
  Globe,
  Smartphone,
  LayoutGrid,
  Bot,
  GraduationCap,
  BookOpen,
  Quote,
} from "lucide-react";
import { motion } from "framer-motion";
import AnnouncementBanner from "../components/AnnouncementBanner.jsx";
import TypingShowcase from "../components/TypingShowcase.jsx";
import { waLink, BRAND } from "../config/brand.js";

const HERO_PHRASES = [
  "Building SchoolFlow — WhatsApp-native school ERP",
  "Building PadhAI — study planner for NEET / JEE / UPSC aspirants",
  "Running RouteBot — WhatsApp automation for local businesses",
  "Shipping websites & SaaS for startups in Patna",
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, delay },
});

const STEPS = [
  {
    n: "01",
    icon: PenLine,
    title: "Tell us what you need",
    body: "A 20-minute WhatsApp call. We send back a one-page scope, deliverables, price, and time — no opaque quotes, no sliding scopes.",
  },
  {
    n: "02",
    icon: Code2,
    title: "We design and build it",
    body: "Daily updates, shared Figma, code on GitHub from day one. You see real progress each Friday — not a big-bang drop four months later.",
  },
  {
    n: "03",
    icon: Rocket,
    title: "You launch and grow",
    body: "We ship to your domain on day zero. Post-launch fixes, monitoring and growth tweaks included for 30 days, no retainer lock-in.",
  },
];

const SERVICES = [
  {
    icon: Globe,
    title: "Website Design & Development",
    body: "Marketing pages, dashboards, and storefronts. Vite + React + Tailwind, Optimized for Lighthouse ≳ 90 on mobile since the first commit.",
    href: "/#solutions",
    cta: "Start a website project",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    body: "PWA-first, native when needed. We've shipped 6 Patna apps that work on a 2G connection — that's the constraint we design against.",
    href: "/#solutions",
    cta: "Start a mobile project",
  },
  {
    icon: LayoutGrid,
    title: "Custom Software & SaaS",
    body: "From ERPs to admin panels. Express + Mongo + React on top of your existing stack. Multi-tenant ready, billed per customer not per seat.",
    href: "/#solutions",
    cta: "Start a SaaS project",
  },
  {
    icon: Bot,
    title: "WhatsApp Automation (RouteBot)",
    body: "Reply instantly to leads, broadcast offers, sync to sheets — all inside WhatsApp Business. Price-aware auto-replies your customers will trust.",
    href: "/products/routebot",
    cta: "Explore RouteBot",
  },
  {
    icon: MessageCircle,
    title: "IT Consulting & Strategy",
    body: "One-hour paid audit of your current stack + roadmap. Senior engineers only. Output is a prioritized 90-day plan, not a 40-slide deck.",
    href: "/contact",
    cta: "Book an audit",
  },
  {
    icon: GraduationCap,
    title: "School ERP (SchoolFlow)",
    body: "Fee reminders, attendance, and report cards — delivered inside WhatsApp. No app installs. No parent training. Rolling out to Patna schools now.",
    href: "/products/schoolflow",
    cta: "See SchoolFlow",
  },
];

const PRODUCTS = [
  {
    icon: BookOpen,
    name: "PadhAI",
    body: "WhatsApp-native study planner for NEET / JEE / UPSC aspirants. Daily nudges, adapted weekly plans.",
    to: "/products/padhai",
  },
  {
    icon: GraduationCap,
    name: "SchoolFlow",
    body: "WhatsApp-native school ERP. Fee reminders, attendance, report cards — without an app.",
    to: "/products/schoolflow",
  },
  {
    icon: Bot,
    name: "RouteBot",
    body: "WhatsApp automation for local businesses. Catalog auto-replies, lead capture, broadcasts.",
    to: "/products/routebot",
  },
];

export default function Home() {
  return (
    <>
      {/* 2. Announcement banner */}
      <AnnouncementBanner />

      {/* 3. Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_70%)]"
          aria-hidden
        />
        <div className="container-page section-y text-center">
          <motion.p
            {...fadeUp(0)}
            className="eyebrow"
          >
            {BRAND.tagline}
          </motion.p>

          <motion.h1
            {...fadeUp(0.05)}
            className="mx-auto mt-6 max-w-4xl font-display font-bold tracking-tightest leading-hero text-ink text-3xl sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            Build faster. Ship smarter.
            <br />
            <span className="text-ink-muted">We turn ideas into products.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.1)}
            className="mx-auto mt-6 max-w-xl text-base leading-body text-ink-muted sm:text-lg"
          >
            Web apps, mobile apps, SaaS products, and IT consulting — built for startups and enterprises in India.
          </motion.p>

          {/* Typing animation — render-style dark terminal card */}
          <motion.div
            {...fadeUp(0.15)}
            className="mx-auto mt-8 inline-flex items-center rounded-xl border border-line bg-surface-card px-4 py-3"
          >
            <TypingShowcase phrases={HERO_PHRASES} />
          </motion.div>

          <motion.div
            {...fadeUp(0.2)}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
          >
            <Link to="/contact" className="btn-primary px-6 py-3 text-base">
              Start a project <ArrowRight size={16} />
            </Link>
            <a href="#solutions" className="btn-ghost px-6 py-3 text-base">
              See our work
            </a>
          </motion.div>

          {/* Product strip */}
          <motion.div
            {...fadeUp(0.25)}
            className="mt-16 flex flex-col items-center gap-3"
          >
            <p className="text-xs font-medium uppercase tracking-widest text-ink-subtle">
              Powering
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-ink-muted sm:text-base">
              <span className="font-display font-semibold text-ink/80">PadhAI</span>
              <span className="opacity-30">·</span>
              <span className="font-display font-semibold text-ink/80">SchoolFlow</span>
              <span className="opacity-30">·</span>
              <span className="font-display font-semibold text-ink/80">RouteBot</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Three-step "How it works" */}
      <section id="solutions" className="hairline scroll-mt-20">
        <div className="container-page section-y">
          <motion.div
            {...fadeUp()}
            className="max-w-2xl"
          >
            <p className="eyebrow">How it works</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tighter leading-section sm:text-4xl">
              Three steps from idea to launch.
            </h2>
            <p className="mt-3 text-base leading-body text-ink-muted">
              No discovery sprints, no five-month timelines. Most engagements go from first call to live in 4–8 weeks.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-8 sm:gap-10 lg:grid-cols-3">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.n}
                  {...fadeUp(0.1 * i)}
                  className="relative"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display text-5xl font-bold tracking-tighter text-primary-500/80">
                      {s.n}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-md border border-line bg-surface-card">
                      <Icon size={18} className="text-primary-400" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm leading-body text-ink-muted">{s.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Services (alternating rows) */}
      <section id="services" className="hairline scroll-mt-20">
        <div className="container-page section-y">
          <motion.div {...fadeUp()} className="max-w-2xl">
            <p className="eyebrow">What we do</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tighter leading-section sm:text-4xl">
              Services we ship.
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-2">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.a
                  key={s.title}
                  href={s.href}
                  {...fadeUp(0.05 * i)}
                  className="group grid grid-cols-1 gap-6 rounded-2xl border border-transparent p-6 transition-colors hover:border-line hover:bg-white/[0.02] sm:grid-cols-2 sm:p-8 lg:grid-cols-[1fr,2fr]"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-line bg-surface-card">
                      <Icon size={20} className="text-primary-400" />
                    </span>
                    <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
                      {s.title}
                    </h3>
                  </div>
                  <div className="sm:col-start-2 lg:col-start-2">
                    <p className="text-sm leading-body text-ink-muted sm:text-base">{s.body}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-400 transition-transform group-hover:gap-2">
                      {s.cta} <ArrowRight size={14} />
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Products grid (render-style primitives grid) */}
      <section className="hairline">
        <div className="container-page section-y">
          <motion.div {...fadeUp()} className="max-w-2xl">
            <p className="eyebrow">Our products</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tighter leading-section sm:text-4xl">
              Three products. One team behind them.
            </h2>
            <p className="mt-3 text-base leading-body text-ink-muted">
              All WhatsApp-native by default — because that's where your customers already are.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div key={p.name} {...fadeUp(0.08 * i)}>
                  <Link
                    to={p.to}
                    className="group block h-full rounded-2xl border border-line bg-surface-card p-6 transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-md border border-line bg-white/[0.02]">
                      <Icon size={20} className="text-primary-400" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">{p.name}</h3>
                    <p className="mt-2 text-sm leading-body text-ink-muted">{p.body}</p>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary-400 transition-transform group-hover:gap-2">
                      Learn more <ArrowRight size={14} />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Testimonial */}
      <section className="hairline">
        <div className="container-page section-y">
          <motion.figure
            {...fadeUp()}
            className="mx-auto max-w-3xl text-center"
          >
            <Quote className="mx-auto text-primary-500/40" size={32} />
            <blockquote className="mt-6 font-display text-2xl font-medium leading-section tracking-tight text-ink sm:text-[clamp(1.5rem,3vw,2rem)]">
              “PulpRouteTech took SchoolFlow from idea to 12 paying schools in 18 weeks — and we never had to install anything on a parent's phone.”
            </blockquote>
            <figcaption className="mt-8 text-sm font-medium text-ink-muted">
              {/* TODO: replace with real client quotes before launch */}
              Featured testimonial — partner school, Patna · 2025
            </figcaption>
          </motion.figure>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section id="about" className="hairline scroll-mt-20">
        <div className="container-page section-y">
          <motion.div
            {...fadeUp()}
            className="relative overflow-hidden rounded-2xl border border-line bg-surface-card px-6 py-16 text-center sm:px-12 sm:py-20"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[200px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.25),transparent_70%)]"
              aria-hidden
            />
            <h2 className="relative font-display text-3xl font-bold tracking-tighter leading-section sm:text-[clamp(2rem,4vw,3rem)]">
              Ready to build something great?
            </h2>
            <p className="relative mx-auto mt-3 max-w-md text-base leading-body text-ink-muted">
              Let's talk about your idea. A 20-minute WhatsApp call gets you a one-page scope and price — no deck, no backlog dive.
            </p>
            <div className="relative mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link to="/contact" className="btn-primary px-6 py-3 text-base">
                Get in touch <ArrowRight size={16} />
              </Link>
              <a
                href={waLink("Hi! I'd like to know more.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp px-6 py-3 text-base"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
