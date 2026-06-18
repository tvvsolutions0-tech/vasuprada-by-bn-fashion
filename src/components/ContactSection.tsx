import React, { useState } from "react";
import { MapPin, Phone, MessageSquare, Clock, Copy, Check, ExternalLink, BookmarkCheck } from "lucide-react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const address = "57 Diggi Malpura Road, Maruti Colony, Sanganer, Jaipur, Rajasthan 302029";
  const phone = "+91 95713 45283";

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <section id="contact-showroom" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
            Visit Our Jaipur Showroom & Outlet
          </h2>
          <p className="text-stone-500 text-sm mt-2">
            Touch resources, analyze premium textile counts, and meet our founders directly in Sanganer.
          </p>
          <div className="h-[2px] w-12 bg-amber-300 mx-auto mt-4" />
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Card Left Column: Contact specifics */}
          <div className="lg:col-span-5 bg-stone-900 text-white rounded-3xl p-8 shadow-xl flex flex-col justify-between space-y-8 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-brand-gold" />

            <div className="space-y-6">
              <div>
                <span className="text-[10px] text-brand-gold font-bold uppercase tracking-widest block mb-1">
                  BN FASHION Enterprise
                </span>
                <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
                  VASUPRADA BY BN FASHION
                </h3>
                <p className="text-xs text-stone-400 italic">"Where Fashion Meets Femininity"</p>
              </div>

              {/* Specific Items */}
              <div className="space-y-4 pt-4 border-t border-white/5">
                {/* Address representation */}
                <div className="flex gap-3.5 items-start">
                  <div className="h-9 w-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-brand-peach">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Showroom Address:</p>
                    <p className="text-xs text-stone-200 leading-relaxed font-sans">{address}</p>
                    
                    <button
                      onClick={handleCopy}
                      className="mt-1 flex items-center gap-1.5 text-[10px] font-bold text-brand-gold hover:underline cursor-pointer"
                      id="copy-address-btn"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Physical Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Call Detail representation */}
                <div className="flex gap-3.5 items-start">
                  <div className="h-9 w-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-brand-pink">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Direct Phone Hotline:</p>
                    <a href={`tel:${phone}`} className="text-xs sm:text-sm font-bold text-stone-100 hover:underline">{phone}</a>
                    <span className="block text-[10px] text-stone-400 font-semibold">(Calling fees apply outside India)</span>
                  </div>
                </div>

                {/* WhatsApp Representation */}
                <div className="flex gap-3.5 items-start">
                  <div className="h-9 w-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-emerald-400">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Official WhatsApp Desk:</p>
                    <a href={`https://wa.me/919571345283`} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm font-bold text-stone-100 hover:underline">{phone}</a>
                    <span className="text-emerald-400 font-extrabold text-[9px] bg-emerald-500/10 px-1.5 py-0.5 rounded ml-2 uppercase">Online</span>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex gap-3.5 items-start">
                  <div className="h-9 w-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-amber-400">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Business Timings:</p>
                    <p className="text-xs text-stone-200">10:00 AM to 08:30 PM (Indian Standard Time)</p>
                    <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">Open All Days (Including Sundays for Bulk Buyers)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick map coordinates link */}
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/30 text-white rounded-xl py-3 text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
              id="showroom-google-map-btn"
            >
              <span>View On Google Maps</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Interactive Right Column: Beautiful Jaipur Map Showcase Frame with coordinates */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-stone-50 border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[11px] font-bold text-brand-pink uppercase tracking-widest">
                <BookmarkCheck className="h-4 w-4" />
                <span>Showroom Location Details</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-stone-900">
                Sanganer Textile District Guide
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Maruti Colony is situated directly matching the famous <strong>Diggi Malpura highway line</strong>, which hosts Sanganer's highest tier printing and embroidery workshops. If you are arriving from Jaipur International Airport (JAI), we are situated just a brief 12-minute taxi drive away. Let us design customized airport pickup services! Contact our team.
              </p>
            </div>

            {/* Simulated interactive Jaipuri Map layout */}
            <div className="mt-6 aspect-[16/9] bg-stone-200 border border-stone-300 rounded-2xl relative overflow-hidden flex items-center justify-center shadow-inner">
              {/* Minimal Jaipur map schema drawing */}
              <div className="absolute inset-0 bg-amber-50/40" />
              {/* Route lines */}
              <div className="absolute top-1/2 left-0 right-0 h-4 bg-stone-300/60 -translate-y-1/2 flex items-center justify-center text-[10px] font-mono select-none font-bold text-stone-500 tracking-[0.3em]">
                DIGGI MALPURA ROAD HIGHWAY
              </div>
              <div className="absolute top-0 bottom-0 left-1/3 w-4 bg-stone-300/60 flex items-center justify-center text-[8px] font-mono text-stone-500 rotate-90 select-none">
                SANGANER PASSAGE
              </div>

              {/* Landmark nodes */}
              <div className="absolute top-1/4 left-1/4 flex flex-col items-center">
                <span className="h-2 w-2 rounded-full bg-stone-400" />
                <span className="text-[9px] text-stone-400 font-bold mt-1">Sanganer Police Station</span>
              </div>

              <div className="absolute bottom-1/4 right-1/4 flex flex-col items-center">
                <span className="h-2 w-2 rounded-full bg-stone-400" />
                <span className="text-[9px] text-stone-400 font-bold mt-1">BN Handblock Factory</span>
              </div>

              {/* THE DESTINATION - VASUPRADA */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-stone-950 text-white rounded-2xl px-5 py-3 shadow-xl flex items-center gap-2.5 z-10 border border-brand-gold animate-bounce-slow">
                <div className="h-7 w-7 rounded-full bg-brand-pink flex items-center justify-center text-white shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-white tracking-wide uppercase">Vasuprada Showroom</h4>
                  <p className="text-[9px] text-brand-peach font-semibold">Maruti Colony, Jaipur</p>
                </div>
              </div>
            </div>

            {/* Quick alert bar */}
            <p className="mt-4 text-[11px] text-stone-500 leading-relaxed">
              * Note: Please inform our showroom executive on WhatsApp (+91 95713 45283) <strong>1 hour before arriving</strong> so we can keep the custom collection catalogs, fabric booklets, and fresh welcome kachoris ready for your group!
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
