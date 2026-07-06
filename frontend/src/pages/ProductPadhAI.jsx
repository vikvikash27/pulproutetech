import ProductShell from "../components/ProductShell.jsx";
import WaitlistForm from "../components/WaitlistForm.jsx";
import { PRODUCT_BY_SLUG } from "../data/products.js";

const product = PRODUCT_BY_SLUG["padhai"];

const PROBLEM =
  "NEET/JEE/UPSC aspirants in Patna start strong and drift. Coaching doesn't have time to personalize plans. Generic timetables break the first week a family event lands. Without a daily nudge, revision never happens.";
const SOLUTION =
  "PadhAI is a WhatsApp study coach. After onboarding, it generates a weekly plan personalized to your weak topics, sends a daily 7am nudge, runs 5-minute quizzes on what you studied yesterday, and re-plans when you fall behind — no app required.";

/* PadhAI: no pricing tiers. Demand must be validated via waitlist first.
   Do NOT add fake tariff cards here — flagged in AGENT_PROMPT constraints. */

const FEATURES = [
  { title: "Adaptive weekly plan", body: "Plan rebuilt every Sunday based on what you finished." },
  { title: "Daily 7am WhatsApp nudge", body: "Three topics for today. No app, no login." },
  { title: "Mini quizzes", body: "5-question quizzes on yesterday's topics — closing the loop." },
  { title: "Streak + re-plan", body: "Miss two days? Plans auto-adjust — no guilt, no judgement." },
];

export default function ProductPadhAI() {
  return (
    <ProductShell
      product={product}
      problem={PROBLEM}
      solution={SOLUTION}
      features={FEATURES}
    >
      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="max-w-md">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Get early access
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              PadhAI is in private alpha. We open seats in small batches once we
              see real demand. No pricing yet — pricing tiers ship after the
              first 200 waitlist signups convert.
            </p>
          </div>
          <WaitlistForm />
        </div>
      </section>
    </ProductShell>
  );
}
