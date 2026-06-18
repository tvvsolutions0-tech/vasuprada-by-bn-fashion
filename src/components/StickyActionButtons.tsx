import React from "react";
import { MessageSquare, Instagram, PhoneCall } from "lucide-react";

export function StickyActionButtons() {
  const number = "+919571345283";
  const labelText = "WhatsApp Us";
  const instaHandle = "vasuprada_bn_fashion";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 animate-bounce-slow">
      {/* WhatsApp Feature */}
      <a
        href={`https://wa.me/${number}?text=Hello%20VASUPRADA%20by%20BN%20Fashion%2C%20I%20am%20interested%20in%20your%20latest%20ethnic%20wear%20and%20reseller%20program.`}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
        id="sticky-whatsapp-btn"
        title="WhatsApp Us"
      >
        <MessageSquare className="h-6 w-6" />
        <span className="pointer-events-none absolute right-16 rounded-md bg-stone-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 whitespace-nowrap">
          {labelText} (+91 95713 45283)
        </span>
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-4 w-4 rounded-full bg-emerald-600 border border-white text-[8px] font-bold text-white items-center justify-center">Live</span>
        </span>
      </a>

      {/* Instagram Feature */}
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
        id="sticky-instagram-btn"
        title="Follow us on Instagram"
      >
        <Instagram className="h-6 w-6" />
        <span className="pointer-events-none absolute right-16 rounded-md bg-stone-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 whitespace-nowrap">
          Follow @{instaHandle}
        </span>
      </a>

      {/* Call Now Feature */}
      <a
        href={`tel:${number}`}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-pink text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
        id="sticky-call-btn"
        title="Call Showroom"
      >
        <PhoneCall className="h-6 w-6" />
        <span className="pointer-events-none absolute right-16 rounded-md bg-stone-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 whitespace-nowrap">
          Call +91 95713 45283
        </span>
      </a>
    </div>
  );
}
