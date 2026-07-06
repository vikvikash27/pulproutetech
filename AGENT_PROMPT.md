# PulpRouteTech — Coding Agent Automation Prompt
Paste this whole document into your coding agent (Claude Code, Cursor Agent, Devin, etc.) running in autonomous/automation mode. It is written as sequential steps so the agent can checkpoint progress. Do not let it skip ahead to Step 5 before Steps 1–4 are verified — that's how agents in automation mode quietly ship broken builds.

---

## ROLE
You are a senior full-stack engineer + product designer. Build "PulpRouteTech" — a company site with 3 SaaS product surfaces (RouteBot / EduConnect-rename-pending / PadhAI) and a Patna local-services marketplace section. Work inside the existing `frontend/` and `backend/` directories. Do not restructure them without asking.

## NON-NEGOTIABLE CONSTRAINTS
1. Two top-level directories only: `frontend/` (Vite + React + Tailwind) and `backend/` (Node + Express + MongoDB). No monorepo tools, no Next.js — keep it simple to deploy on Vercel (frontend) + Render/Railway (backend) for near-zero cost.
2. Mobile-first. 70%+ of Patna local traffic will be on phones on average connections — no unoptimized hero videos, no >500KB images.
3. WhatsApp CTA must be present in navbar, hero, and footer — this is the stated differentiator, don't bury it.
4. Every form (demo request, contact, waitlist) must hit the backend routes already stubbed in `backend/src/routes/` — don't invent new endpoints without updating both sides.
5. Placeholder brand name `EduConnect` is legally conflicted (see brainstorm doc) — use `SchoolFlow` as the working rename throughout code, copy, and file names until told otherwise.

---

## STEP 1 — Design tokens & shell (do this first, verify before continuing)
- In `frontend/`, set up Tailwind config with a real design system, not defaults:
  - Primary: deep indigo/violet (professional SaaS feel, not generic blue)
  - Accent: WhatsApp green, used ONLY for WhatsApp CTAs (so it stays meaningful, not decorative)
  - Font pairing: one geometric sans for headings (e.g. Space Grotesk / Sora), one readable sans for body (Inter)
  - 8px spacing scale, consistent radius (rounded-xl for cards, rounded-full for pills/buttons)
- Build `Navbar`, `Footer`, `Layout` components first. Navbar: logo, Products dropdown (RouteBot / SchoolFlow / PadhAI), Services link, Demo link, WhatsApp button (sticky on mobile as a floating action button).
- Do NOT write any page content yet. Confirm the shell renders clean and responsive before Step 2.

## STEP 2 — Landing page hero (the "coding-agent style" ask)
This is the part you specifically want to feel like a coding-agent product landing (Cursor / Devin / Replit style): a terminal-like or typing-animation hero that cycles through what the company does, because a static headline undersells that you run 3 products + a services arm.
- Hero headline stays fixed: "Patna's local tech partner — services, software, and automation in one place."
- Below it, a monospace/terminal-styled component using a typewriter effect that cycles through phrases like:
  - "Building SchoolFlow — WhatsApp-native school ERP"
  - "Building PadhAI — study planner for NEET/JEE/UPSC aspirants"
  - "Running RouteBot — WhatsApp automation for local businesses"
  - "Delivering [trending Patna service] — same-day"
- This typing component should be a reusable `<TypingShowcase phrases={[]} />` component, not hardcoded, so services can be swapped without touching layout code.
- Two CTAs in hero: "See Live Demo" (scrolls to Step 4 section) and "Chat on WhatsApp" (green, opens wa.me link).
- Do not add a hero background video or 3D animation — adds load time for near-zero brand payoff at this stage.

## STEP 3 — Section hierarchy (fixes the 3-audience confusion problem)
Build sections in this exact order — this order is deliberate, not cosmetic. SaaS products go above local services because a first-time visitor from Google needs to know "is this a software company or a local vendor?" in the first scroll:
1. Hero (Step 2)
2. **SaaS Product Cards** — 3 cards: RouteBot, SchoolFlow, PadhAI. Each card: one-line pitch, 3 bullet features, "Try Demo" button, "Learn More" link to dedicated page (`/products/routebot`, `/products/schoolflow`, `/products/padhai`).
3. **Live Demo Tabs** — this is the CSDT-inspired section, done better. Tabbed interface (not a separate page) showing an embedded, read-only interactive demo per product. For Phase 1, use static screenshot walkthroughs with clickable hotspots (fast to build); Phase 2 upgrades to real embedded demo instances. Build the component so swapping screenshot-mode for live-iframe-mode later is a one-line prop change.
4. **Patna Services Grid** — cards with service name, starting price, "Book on WhatsApp" button per card. Include a short intro line clarifying this is the separate local-services arm, so it doesn't read as a 4th SaaS product.
5. **Trust Section** — Google rating (4.9★), years active, Delhi Pvt Ltd registration badge, client logos/testimonials (use placeholder testimonial cards with a note `{/* TODO: replace with real client quotes before launch */}`).
6. **Final CTA** — WhatsApp-first, single clear action, no competing buttons.

## STEP 4 — Product pages
For each of `/products/routebot`, `/products/schoolflow`, `/products/padhai`, build a dedicated page with:
- Problem → Solution narrative (not just a feature list)
- Feature grid (icons + short descriptions)
- Embedded demo section (reuse the `LiveDemoTabs` component in single-product mode)
- Pricing or "Get Early Access" section — PadhAI specifically should be a **waitlist form only**, no pricing, since demand isn't validated yet. Don't let the agent add fake pricing tiers here.
- Each page's demo/waitlist/contact form posts to the matching backend route (`/api/demo-request`, `/api/waitlist`, `/api/contact`).

## STEP 5 — Backend wiring
- In `backend/`, connect the three stub routes (`demoRequest`, `contact`, `waitlist`) to real Mongoose models — create `backend/src/models/DemoRequest.js`, `Contact.js`, `Waitlist.js` with fields matching what the forms send.
- Add basic validation (required fields, phone format for Indian numbers) and rate limiting (`express-rate-limit`) on all POST routes — public forms on a low-traffic new site are a common spam target.
- Wire a simple notification: on new submission, log to console for now (`TODO: replace with WhatsApp Business API or nodemailer once credentials exist`) — don't block on external API keys the user doesn't have yet.

## STEP 6 — Performance & deploy check
- Run a Lighthouse pass. Fix anything under 90 on mobile performance before calling this done — an unoptimized site actively undercuts the "professional" positioning you're going for.
- Confirm `frontend` builds cleanly with `npm run build` and the output is deployable as a static Vercel project.
- Confirm `backend` runs standalone with `npm run dev` and exposes `/api/health`.
- Do NOT deploy automatically — stop and report build status, then wait for a manual go-ahead to connect a real domain/hosting.

---

## THINGS THE AGENT SHOULD PUSH BACK ON, NOT SILENTLY COMPLY WITH
- If asked to add more than 3 SaaS product cards to the homepage — flag it, don't just add a 4th card. More than 3 breaks the visual hierarchy this whole plan is built around.
- If asked to make the Live Demo section require signup/login before viewing — flag it. The entire strategic edge over CSDT is "no signup wall." Silently adding one defeats the point of this plan.
- If told to launch PadhAI with real pricing before the waitlist has validated demand — flag it as a sequencing risk, not just execute it.

---

## FILE STRUCTURE REFERENCE (already scaffolded — extend, don't replace)
```
pulproutetech/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/   (Navbar, Footer, TypingShowcase, ProductCard, LiveDemoTabs, ServiceCard, TrustSection, etc.)
│   │   ├── pages/         (Home, ProductRouteBot, ProductSchoolFlow, ProductPadhAI, Services, Contact)
│   │   ├── hooks/
│   │   └── assets/
│   └── package.json
└── backend/
    ├── src/
    │   ├── routes/        (demoRequest.routes.js, contact.routes.js, waitlist.routes.js)
    │   ├── controllers/
    │   ├── models/         (create: DemoRequest.js, Contact.js, Waitlist.js)
    │   ├── middleware/     (create: rateLimiter.js, validateInput.js)
    │   ├── config/         (create: db.js for Mongoose connection)
    │   └── server.js
    └── package.json
```

Work through Steps 1–6 in order. After each step, output a short status summary before moving to the next — this is an automation-mode run, and unverified silent progress across 6 steps is exactly how these projects go sideways.
