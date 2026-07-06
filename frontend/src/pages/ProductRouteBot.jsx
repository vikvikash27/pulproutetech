import ProductShell from "../components/ProductShell.jsx";
import DemoRequestForm from "../components/DemoRequestForm.jsx";
import PricingBlock from "../components/PricingBlock.jsx";
import { PRODUCT_BY_SLUG } from "../data/products.js";

const product = PRODUCT_BY_SLUG["routebot"];

const PROBLEM =
  "Local businesses in Patna lose leads every night. A customer DMs at 11pm asking for a quote and shops elsewhere by morning. Paying someone 24x7 just to reply is unaffordable; ignoring the phone is unviable.";
const SOLUTION =
  "RouteBot sits inside WhatsApp Business, replies instantly with a catalog + price, captures the lead into a Sheet, and lets you batch-broadcast offers to past customers. Replace the human phone-answerer with a script that never sleeps.";

const FEATURES = [
  { title: "Catalog auto-reply", body: "Customer messages, bot replies with services + prices + ETA." },
  { title: "Lead capture to Sheet", body: "Name, phone, service get logged automatically." },
  { title: "Broadcasts", body: "Send Diwali offers to all past customers in one tap." },
];

const TIERS = [
  {
    name: "Starter",
    price: 999,
    note: "Up to 100 leads/month",
    includes: ["Auto-catalog reply", "Lead → Sheet sync", "WhatsApp support"],
  },
  {
    name: "Business",
    price: 2499,
    note: "Unlimited leads",
    includes: ["Everything in Starter", "Broadcasts (4/month)", "1-on-1 onboarding"],
  },
];

export default function ProductRouteBot() {
  return (
    <ProductShell
      product={product}
      problem={PROBLEM}
      solution={SOLUTION}
      features={FEATURES}
    >
      <PricingBlock product={product} tiers={TIERS} />
      <section className="container-page py-16">
        <DemoRequestForm product="routebot" source="routebot_page" />
      </section>
    </ProductShell>
  );
}
