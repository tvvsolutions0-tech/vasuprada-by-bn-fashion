import React from "react";
import { Award, Feather, Sparkles, Receipt, Plane, Globe, Users2, HelpCircle } from "lucide-react";

export function WhyChooseUs() {
  const values = [
    {
      id: "val-1",
      icon: <Award className="h-6 w-6 text-brand-pink" />,
      title: "Premium Quality guaranteed",
      desc: "Every ensemble features high thread count breathable cotton, double locked interlock stitching, and fast vegetable dyes."
    },
    {
      id: "val-2",
      icon: <Feather className="h-6 w-6 text-brand-gold" />,
      title: "Unique jaipur Designs",
      desc: "Original floral bootas, intricate handblock designs, and premium kashmiri thread crafts that are unavailable elsewhere."
    },
    {
      id: "val-3",
      icon: <Receipt className="h-6 w-6 text-brand-lavender" />,
      title: "True Wholesale Pricing",
      desc: "Direct-from-loom prices! Skip layers of agents. Save over 40% on bulk catalog bundles, increasing your boutique profit margins."
    },
    {
      id: "val-4",
      icon: <Plane className="h-6 w-6 text-indigo-500" />,
      title: "Verified Export Services",
      desc: "Custom documentation support, high-end packaging check sheets, and secure logistics channels to ensure damage-free transit."
    },
    {
      id: "val-5",
      icon: <Globe className="h-6 w-6 text-emerald-500" />,
      title: "Worldwide Express Delivery",
      desc: "Partnered with DHL, FedEx, and EMS to courier your retail or reseller catalog packages right to your door within 5-9 business days."
    },
    {
      id: "val-6",
      icon: <Users2 className="h-6 w-6 text-orange-500" />,
      title: "Empowering Resellers",
      desc: "No massive capital required. Join our group of 350+ housewives and micro-entrepreneurs who sell directly via WhatsApp & Instagram."
    },
    {
      id: "val-7",
      icon: <HelpCircle className="h-6 w-6 text-pink-600" />,
      title: "Direct WhatsApp Desk Support",
      desc: "Get instantaneous answers. Contact us directly at +91 95713 45283 to customize sizes, demand custom bulk orders, or trace shipments."
    }
  ];

  return (
    <section className="py-20 bg-stone-900 text-white relative overflow-hidden">
      {/* Background glow flares */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-pink/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-brand-lavender/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/10 rounded-full px-3 py-1 text-xs font-semibold text-brand-peach tracking-widest uppercase mb-3">
            <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
            <span>Operational Integrity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight">
            Why Partner with VASUPRADA?
          </h2>
          <p className="text-stone-300 text-sm mt-3 font-sans">
            We deliver exquisite clothing coupled with the ultimate commerce facilities from Jaipur to the world.
          </p>
          <div className="h-[2px] w-12 bg-brand-peach mx-auto mt-4" />
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((val, idx) => (
            <div
              key={val.id}
              className={`p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-pink/30 hover:bg-white/10 transition-all duration-300 group flex flex-col justify-between ${
                idx === 6 ? "md:col-span-2 lg:col-span-3 items-center text-center bg-radial-at-c from-brand-pink/10 to-transparent" : ""
              }`}
              id={`why-card-${val.id}`}
            >
              <div className={idx === 6 ? "flex flex-col items-center space-y-3" : "space-y-4"}>
                <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-pink/20 transition-all duration-300 shrink-0">
                  {val.icon}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-serif font-semibold text-white tracking-wide group-hover:text-brand-pink transition-colors">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-xl">
                    {val.desc}
                  </p>
                </div>
              </div>

              {/* Dynamic decorative hover line */}
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-brand-peach to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 mt-4" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
