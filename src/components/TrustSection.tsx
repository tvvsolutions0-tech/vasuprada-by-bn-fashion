import React from "react";
import { Users, Camera, Globe2, Star } from "lucide-react";

export function TrustSection() {
  const stats = [
    {
      id: "trust-1",
      icon: <Users className="h-6 w-6 text-brand-pink" />,
      value: "1000+",
      label: "Happy Customers",
      sub: "Boutiques, Resellers & Retail"
    },
    {
      id: "trust-2",
      icon: <Camera className="h-6 w-6 text-brand-lavender" />,
      value: "711+",
      label: "Fashion Posts",
      sub: "Active Instagram Feed @bn_fashion"
    },
    {
      id: "trust-3",
      icon: <Globe2 className="h-6 w-6 text-emerald-500" />,
      value: "Worldwide",
      label: "Express Shipping",
      sub: "Direct cargo export from Sanganer"
    },
    {
      id: "trust-4",
      icon: <Star className="h-6 w-6 text-brand-gold fill-brand-gold" />,
      value: "4.9 ★",
      label: "5-Star Experience",
      sub: "Verified buyer feedback ratings"
    }
  ];

  return (
    <div className="bg-white border-y border-stone-100 py-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="p-4 rounded-xl border border-stone-50 hover:border-brand-peach/40 hover:bg-brand-cream/10 transition-all duration-300 transform hover:-translate-y-1 relative group"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-stone-50 group-hover:bg-white group-hover:shadow-md transition-all duration-300 mb-3">
                {stat.icon}
              </div>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 group-hover:text-brand-pink transition-colors">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-stone-700 mt-1">
                {stat.label}
              </p>
              <p className="text-[11px] text-stone-400 mt-0.5">
                {stat.sub}
              </p>

              {/* Top border highlight on hover */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-brand-pink to-brand-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-xl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
