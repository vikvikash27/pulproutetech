import { MessageCircle } from "lucide-react";
import { waLink } from "../config/brand.js";

export default function FinalCTA() {
  return (
    <section className="bg-surface-dark text-white">
      <div className="container-page py-16 text-center">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Start a conversation on WhatsApp.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-primary-100">
          One message gets you a real human reply — for a demo, a quote, or a
          Patna service booking. No form, no signup wall.
        </p>
        <a
          href={waLink("Hi! I'd like to talk to someone at PulpRouteTech.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp mx-auto mt-8 px-7 py-3 text-base"
        >
          <MessageCircle size={18} /> Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}
