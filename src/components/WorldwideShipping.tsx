import React, { useState } from "react";
import { Globe, Plane, Package, Ship, ArrowRight, Compass, Check, ShieldCheck } from "lucide-react";

export function WorldwideShipping() {
  const [trackingId, setTrackingId] = useState("");
  const [trackingResult, setTrackingResult] = useState<any | null>(null);
  const [searching, setSearching] = useState(false);

  const countries = [
    { name: "United States", time: "6-8 Days", code: "US" },
    { name: "United Kingdom", time: "5-7 Days", code: "UK" },
    { name: "United Arab Emirates", time: "4-5 Days", code: "AE" },
    { name: "Australia", time: "7-9 Days", code: "AU" },
    { name: "Canada", time: "7-9 Days", code: "CA" },
    { name: "Malaysia & Singapore", time: "6-8 Days", code: "MY" },
    { name: "Pan India Delivery", time: "2-4 Days", code: "IN" }
  ];

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;

    setSearching(true);
    setTrackingResult(null);

    // Mock live shipment routing check
    setTimeout(() => {
      setSearching(false);
      setTrackingResult({
        id: trackingId.toUpperCase(),
        status: "In Transit (Express Cargo)",
        original: "Sanganer Workshop Hub, Jaipur IN",
        destination: "Registered International Customs Address",
        carrier: "FedEx Cargo Logistics (Direct Export Flight)",
        estimatedDays: "4 Business Days remaining",
        milestones: [
          { time: "Day 1 - 09:30 AM", place: "Quality Control passed and double boxed packing completed at Maruti Colony facilitySanganer" },
          { time: "Day 1 - 04:00 PM", place: "Jaipur Sanganer export documentation cleared and custom duty sheet generated" },
          { time: "Day 2 - 01:10 AM", place: "Awaiting departure flight customs clearance at Indira Gandhi International Airport (DEL)" },
          { time: "Active Status", place: "In-flight transit across transit borders with real-time temperature tracking active" }
        ]
      });
    }, 1500);
  };

  return (
    <section className="py-24 bg-stone-950 text-white relative overflow-hidden">
      {/* Dynamic graphic particles simulating globe coordinates */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full border border-dashed border-brand-peach/40 animate-spin-slow pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full border border-double border-brand-lavender/30 animate-spin-reverse pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-11">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Info card & country nodes */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/10 rounded-full px-3 py-1 text-xs font-semibold text-brand-gold tracking-widest uppercase">
              <Globe className="h-4 w-4 animate-bounce-slow" />
              <span>Jaipur to the World</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
              Export-Ready & Shipped Worldwide From Jaipur Sanganer
            </h2>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              We operate an optimized supply chain that delivers high-end traditional Indian collections directly to boutique shops, private wardrobes, and resellers across 40+ countries. Packing includes durable thick cartons, shrink wrap, and verified weight logs to avert transport moisture.
            </p>

            {/* List of served countries */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-brand-peach uppercase tracking-widest">Major Cargo Routes:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {countries.map((c) => (
                  <div key={c.code} className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">
                    <span className="text-xs font-bold text-stone-100 flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      {c.name}
                    </span>
                    <span className="text-[10px] text-brand-gold font-semibold uppercase">{c.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Tracking query card */}
          <div className="lg:col-span-6">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-24 w-24 bg-brand-pink/15 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-2 mb-6">
                <span className="text-[9px] font-bold text-brand-pink tracking-widest uppercase flex items-center gap-1">
                  <Compass className="h-3.5 w-3.5 text-brand-gold" />
                  <span>Real-Time Shipment Tracing</span>
                </span>
                <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
                  Simulated Export Cargo Tracker
                </h3>
                <p className="text-xs text-stone-300">
                  Enter any Vasuprada Order ID or Tracking Reference to trace shipment statuses from Jaipur Sanganer Hub. (Try searching <strong className="text-brand-pink underline">VSP-711</strong> or any custom code!)
                </p>
              </div>

              {/* Input Form */}
              <form onSubmit={handleTrack} className="flex gap-2 mb-6">
                <input
                  type="text"
                  required
                  placeholder="e.g. VSP-711"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  className="bg-white/10 border border-white/20 hover:border-white/30 text-white rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-brand-pink flex-1 tracking-wider"
                  id="shipping-tracking-input"
                />
                <button
                  type="submit"
                  disabled={searching}
                  className="bg-brand-pink hover:bg-brand-pink/90 text-white text-xs font-bold px-5 py-3 rounded-xl transition-all cursor-pointer flex items-center gap-1 text-center"
                  id="shipping-track-btn"
                >
                  <span>{searching ? "Checking..." : "Trace Cargo"}</span>
                </button>
              </form>

              {/* Result Frame */}
              {trackingResult && (
                <div className="bg-white text-stone-900 rounded-2xl p-5 space-y-4 animate-fade-in-down">
                  <div className="flex justify-between items-center pb-3 border-b border-stone-100">
                    <div>
                      <span className="text-[10px] text-stone-400 font-bold uppercase block">Cargo Ref:</span>
                      <span className="text-xs font-bold font-mono text-brand-pink">{trackingResult.id}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-stone-400 font-bold uppercase block">Partner Carrier:</span>
                      <span className="text-xs font-bold text-indigo-700">{trackingResult.carrier}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs font-bold text-stone-900">
                      Current Status: <span className="text-emerald-600 font-extrabold">{trackingResult.status}</span>
                    </p>
                    <p className="text-[11px] text-stone-400 font-semibold uppercase">Estimated Delivery: {trackingResult.estimatedDays}</p>
                  </div>

                  {/* Steps tree */}
                  <div className="pt-2 space-y-3">
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Routing Milestones:</p>
                    <div className="space-y-4 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1.5px] before:bg-stone-100">
                      {trackingResult.milestones.map((st: any, idx: number) => {
                        const isActive = idx === trackingResult.milestones.length - 1;
                        return (
                          <div key={idx} className="flex gap-4 items-start pl-6 relative">
                            <span className={`absolute left-[3px] top-[5px] h-2.5 w-2.5 rounded-full ${
                              isActive ? "bg-brand-pink animate-ping" : "bg-stone-300"
                            }`} />
                            <span className={`absolute left-[3px] top-[5px] h-2.5 w-2.5 rounded-full ${
                              isActive ? "bg-brand-pink" : "bg-stone-400"
                            }`} />

                            <div className="space-y-0.5">
                              <span className="text-[9px] font-bold font-mono text-stone-400 uppercase tracking-wider block">{st.time}</span>
                              <p className={`text-xs ${isActive ? "text-stone-950 font-bold" : "text-stone-500 font-semibold"}`}>{st.place}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Support Alert */}
                  <div className="bg-brand-cream border border-brand-peach/50 rounded-xl p-3 text-[11px] text-stone-500 flex items-start gap-2 leading-relaxed">
                    <ShieldCheck className="h-4 w-4 text-brand-gold shrink-0 mt-0.5 animate-pulse" />
                    <span>Want to verify custom weights or request invoice packing sheets? Simply contact Sanganer cargo line desk at other channels.</span>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
