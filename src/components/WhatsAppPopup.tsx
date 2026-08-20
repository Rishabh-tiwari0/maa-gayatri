"use client";

import { useEffect, useState } from "react";
import { X, MessageCircle, PhoneCall } from "lucide-react";
import { site } from "@/lib/site";

export function WhatsAppPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("mgh-popup-dismissed");
    if (dismissed) return;
    const timer = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  function dismiss() {
    setVisible(false);
    sessionStorage.setItem("mgh-popup-dismissed", "1");
  }

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-brand-deep/40 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mgh-popup-title"
    >
      <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-soft">
        <button
          onClick={dismiss}
          className="absolute right-4 top-4 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="eyebrow">24x7 Trauma & Emergency</span>
        <h2 id="mgh-popup-title" className="mt-2 text-xl font-bold text-brand-deep">
          Need care right now?
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Talk to our care team on WhatsApp or call the emergency line directly — someone answers
          around the clock.
        </p>

        <div className="mt-5 flex flex-col gap-3">
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-care-green px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-care-teal"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
          <a href={`tel:${site.emergencyPhone.replace(/\s/g, "")}`} className="btn-emergency">
            <PhoneCall className="h-4 w-4" /> Call Now
          </a>
        </div>
      </div>
    </div>
  );
}
