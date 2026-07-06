import ProductShell from "../components/ProductShell.jsx";
import DemoRequestForm from "../components/DemoRequestForm.jsx";
import PricingBlock from "../components/PricingBlock.jsx";
import { PRODUCT_BY_SLUG } from "../data/products.js";

const product = PRODUCT_BY_SLUG["schoolflow"];

const PROBLEM =
  "Schools in Patna collect fees late because reminders get buried in WhatsApp groups. Parents miss attendance pings and last-minute circulars. Building a parent app means app downloads, training, and 50% install rates.";
const SOLUTION =
  "SchoolFlow treats WhatsApp as the school's primary channel. Parents never install anything — they get fee reminders, attendance pings, and report cards as messages. Schools get one dashboard, parents get one chat thread.";

const FEATURES = [
  { title: "Fee reminders", body: "Auto-reminders with UPI payment link included." },
  { title: "Attendance push", body: "Present/absent marked once, parent informed instantly." },
  { title: "Report cards", body: "PDF report cards sent inline on WhatsApp — no install." },
  { title: "Circulars", body: "One-to-many circulars with read receipts." },
];

const TIERS = [
  {
    name: "Pilot",
    price: 4999,
    note: "Up to 200 students",
    includes: ["Fee reminders", "Attendance pings", "1 class section"],
  },
  {
    name: "School",
    price: 14999,
    note: "Up to 1500 students",
    includes: ["Everything in Pilot", "Report cards", "Unlimited sections"],
  },
];

export default function ProductSchoolFlow() {
  return (
    <ProductShell
      product={product}
      problem={PROBLEM}
      solution={SOLUTION}
      features={FEATURES}
    >
      <PricingBlock product={product} tiers={TIERS} />
      <section className="container-page py-16">
        <DemoRequestForm product="schoolflow" source="schoolflow_page" />
      </section>
    </ProductShell>
  );
}
