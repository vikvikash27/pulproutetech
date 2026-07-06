import { useState } from "react";
import { MapPin, Play, Smartphone, FileText, BarChart3 } from "lucide-react";

const DEMOS = {
  routebot: {
    label: "RouteBot",
    blurb: "Customer WhatsApp → catalog → quote → booked visit.",
    screens: [
      {
        title: "Customer opens chat",
        body: "Catalogue auto-reply with 3 services + prices.",
        icon: Smartphone,
      },
      {
        title: "Pick a service",
        body: "Bot asks for pincode, checks availability.",
        icon: MapPin,
      },
      {
        title: "Lead lands in sheet",
        body: "Name, phone, service saved. You get a WhatsApp ping.",
        icon: BarChart3,
      },
    ],
  },
  schoolflow: {
    label: "SchoolFlow",
    blurb: "Parent receives fees + attendance on WhatsApp.",
    screens: [
      {
        title: "Fee reminder",
        body: "Auto-reminder with one-tap UPI payment link.",
        icon: FileText,
      },
      {
        title: "Attendance ping",
        body: "Class teacher marks present, parent gets a single message.",
        icon: Smartphone,
      },
      {
        title: "Report card",
        body: "PDF report card inline in WhatsApp — no app install.",
        icon: BarChart3,
      },
    ],
  },
  padhai: {
    label: "PadhAI",
    blurb: "Aspirant → weekly plan → daily nudges → mocks.",
    screens: [
      {
        title: "Onboarding",
        body: "Pick exam (NEET/JEE/UPSC), target date, weak subjects.",
        icon: Play,
      },
      {
        title: "Weekly plan",
        body: "Adaptive schedule auto-pushed every Sunday 8pm.",
        icon: FileText,
      },
      {
        title: "Daily nudge",
        body: "Today's 3 topics + a 5-min quiz at 7am sharp.",
        icon: Smartphone,
      },
    ],
  },
};

const SLUGS = ["routebot", "schoolflow", "padhai"];

function ScreenshotWalkthrough({ demo }) {
  const [step, setStep] = useState(0);
  const current = demo.screens[step];
  const Icon = current.icon;
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-primary-50 shadow-soft sm:p-6">
      <div className="mx-auto flex max-w-md flex-col items-center">
        <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-2xl bg-surface-alt ring-1 ring-primary-50">
          <Icon size={48} className="text-primary-500" />
        </div>
        <div className="mt-4 text-center">
          <p className="text-sm font-semibold text-ink">{current.title}</p>
          <p className="mt-1 text-sm text-ink-muted">{current.body}</p>
        </div>
        <div className="mt-4 flex items-center gap-2">
          {demo.screens.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`Step ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === step ? "w-8 bg-primary-500" : "w-2 bg-primary-100"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LiveDemoTabs({ mode = "screenshots", product }) {
  const slugs = product ? [product] : SLUGS;
  const [active, setActive] = useState(slugs[0]);
  const current = DEMOS[active];

  return (
    <div className="grid gap-6 lg:grid-cols-[220px,1fr]">
      <div
        role="tablist"
        className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1"
      >
        {slugs.map((slug) => (
          <button
            key={slug}
            role="tab"
            aria-selected={active === slug}
            onClick={() => setActive(slug)}
            className={`whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all ${
              active === slug
                ? "bg-primary-500 text-white shadow-soft"
                : "bg-white text-ink-muted ring-1 ring-primary-50 hover:bg-primary-50"
            }`}
          >
            {DEMOS[slug].label}
          </button>
        ))}
      </div>

      <div className="min-h-[280px]">
        {mode === "iframe" ? (
          <iframe
            title={`${current.label} demo`}
            src={`/demos/${active}`}
            className="h-[420px] w-full rounded-2xl border border-primary-50 bg-white"
            loading="lazy"
          />
        ) : (
          <ScreenshotWalkthrough demo={current} />
        )}
      </div>
    </div>
  );
}
