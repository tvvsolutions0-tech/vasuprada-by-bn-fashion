import React from "react";
import { Sparkles, MapPin, ShieldCheck, Heart } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about-vasuprada" className="py-24 bg-white relative overflow-hidden">
      {/* Background soft designs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-peach/20 rounded-full blur-[80px] pointer-events-none -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Left Col with artistic overlapping frames and labels */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?q=80&w=600&auto=format&fit=crop"
                alt="Jaipur workshop artisans fabric screen block prints"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
              
              {/* Overlay elements */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-lg flex items-center gap-3">
                <div className="h-10 w-10 bg-brand-pink/10 rounded-full flex items-center justify-center text-brand-pink">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-stone-950">Sanganer Workshop</h4>
                  <p className="text-[11px] text-stone-500 font-semibold">Jaipur, Rajasthan, India — Ground Origin</p>
                </div>
              </div>
            </div>

            {/* Accent Absolute elements - 3D offset card */}
            <div className="hidden sm:block absolute -right-8 -bottom-8 w-48 bg-brand-peach p-4 rounded-2xl shadow-xl border border-white/80 transform rotate-3">
              <span className="text-brand-pink font-semibold text-[10px] uppercase tracking-wider block">Jaipuri Legacy</span>
              <p className="text-xs font-serif font-bold text-stone-900 mt-1">
                Hand-printed block designs designed by local master artisans.
              </p>
            </div>
          </div>

          {/* Content Right Col */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-brand-lavender/10 border border-brand-lavender/30 rounded-full px-3 py-1 text-xs font-semibold text-purple-700 tracking-wider uppercase">
              <Sparkles className="h-3 w-3" />
              <span>Born in Jaipur, Loved Internationally</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-950 tracking-tight leading-tight">
              An Authentic Legacy of Indian Thread-Work & Fluid Modern Elegance
            </h2>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Born in the historic manufacturing heart of <strong>Sanganer, Jaipur</strong>, VASUPRADA is a fashion and lifestyle brand dedicated to delivering premium quality, trend-forward clothing for the cosmopolitan woman. We bring high-end Indian aesthetic values directly from our loom weavers and craft masters directly to your wardrobe.
            </p>

            <p className="text-stone-600 text-sm leading-relaxed">
              Whether you are an individual retail collector wishing to shine in custom-fitted styles, or an independent business owner looking to scale up through our famous <strong>Reseller and Wholesale Programs</strong>, Vasuprada guarantees uncompromised cotton-thread count quality, robust double-stitching controls, and dependable global shipping.
            </p>

            {/* Quick trust lists */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-100">
              <div className="flex gap-2.5 items-start">
                <div className="h-8 w-8 rounded-full bg-amber-50 flex items-center justify-center text-brand-gold shrink-0">
                  <ShieldCheck className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wide">100% Cotton Base</h4>
                  <p className="text-[10px] text-stone-400">Authentic Jaipur count fabrics</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <div className="h-8 w-8 rounded-full bg-pink-50 flex items-center justify-center text-brand-pink shrink-0">
                  <Heart className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wide">Graceful Draping</h4>
                  <p className="text-[10px] text-stone-400">Perfect volume flows, all sizes</p>
                </div>
              </div>
            </div>

            {/* Quote details */}
            <div className="bg-brand-cream border-l-4 border-brand-pink p-4 rounded-r-2xl italic text-xs font-serif text-stone-700 leading-relaxed">
              &ldquo;Fashion is the silent story you present of your heritage and future confidence. Vasuprada brings Sanganer's colors close to your soul.&rdquo;
              <span className="block font-sans not-italic text-[10px] font-bold uppercase tracking-wider text-stone-900 mt-2">— Nitin & Poonam, Founders of BN Fashion</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
