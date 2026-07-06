import { useState } from "react";
import { X } from "lucide-react";

export default function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="relative bg-primary-500 text-white">
      <div className="container-page flex items-center justify-center py-2 text-center text-xs font-medium sm:text-sm">
        <a
          href="/products/schoolflow"
          className="hover:underline underline-offset-2"
          aria-label="Now building SchoolFlow"
        >
          Now building <span className="font-semibold">SchoolFlow</span> — WhatsApp-native ERP for schools →
        </a>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded p-1 text-white/80 hover:text-white"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
