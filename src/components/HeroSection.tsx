import React, { useEffect, useState } from "react";
import { Sparkles, ArrowRight, MessageSquare, Instagram, Heart } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onShopClick: () => void;
  onResellerClick: () => void;
}

export function HeroSection({ onShopClick, onResellerClick }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=1200&auto=format&fit=crop",
      title: "Handblock Artistry of Jaipur",
      desc: "Impeccably detailed Gota Patti & Sanganeri design custom suites.",
    },
    {
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1200&auto=format&fit=crop",
      title: "Luxury Modern Femininity",
      desc: "Combining Royal traditions with breathable luxury fabrics for worldwide grace.",
    },
    {
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop",
      title: "Exquisite Festive Wear",
      desc: "Designed to help you stand out at every celebration and wedding.",
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div id="hero-section" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-stone-950 text-white">
      {/* Background Animated Gradients */}
      <div className="absolute inset-0 bg-radial-[circle_at_top] from-brand-pink/30 via-transparent to-black pointer-events-none z-10" />
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-brand-pink/15 rounded-full blur-[100px] glow-bg pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-lavender/15 rounded-full blur-[120px] glow-bg pointer-events-none" />

      {/* Background Hero Picture Slider with subtle parallax/ken-burns effect */}
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeSlide ? "opacity-40" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center scale-105 animate-pulse-slow filter brightness-[0.7] contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
        </div>
      ))}

      {/* Floating Sparkles & Accent lines */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-16 right-[15%] text-brand-gold animate-bounce-slow opacity-80 decoration-slice">
          <Sparkles className="h-6 w-6" />
        </div>
        <div className="absolute bottom-24 left-[10%] text-brand-peach animate-spin-slow opacity-60">
          <Heart className="h-5 w-5 fill-current" />
        </div>
        {/* Fine gold frame accents */}
        <div className="hidden lg:block absolute inset-8 border border-brand-gold/10 pointer-events-none rounded-lg" />
      </div>

      {/* Actual Hero Content and Grid Layout */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 z-20 w-full text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Info Box */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="inline-flex items-center space-x-2 bg-brand-pink/10 border border-brand-pink/30 rounded-full px-4 py-1.5 text-xs font-semibold text-brand-pink tracking-widest uppercase self-center lg:self-start">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Jaipur Fashion Royalty</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-tight text-white tracking-tight">
              Fashion That <br />
              <span className="bg-gradient-to-r from-brand-pink via-brand-peach to-brand-gold bg-clip-text text-transparent italic font-accent font-medium">Reflects Your</span> Personality
            </h1>

            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-peach/90">
              Wholesale • Retail • Export • Reseller
            </p>

            <p className="max-w-xl text-stone-300 text-sm sm:text-base leading-relaxed">
              Premium craft collections designed for grace & designed for you. Indulge in Sanganeri Block Prints, rich Gota Patti sets, and designer Kurtis shipped worldwide from our workshop in Jaipur.
            </p>

            {/* Dynamic Slogan Reveal */}
            <div className="h-8 flex items-center justify-center lg:justify-start">
              <p className="text-brand-gold font-serif text-sm italic tracking-wide">
                &ldquo;{slides[activeSlide].title} — {slides[activeSlide].desc}&rdquo;
              </p>
            </div>

            {/* Responsive Buttons Container */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start pt-4">
              <button
                onClick={onShopClick}
                className="group inline-flex items-center justify-center gap-2 bg-brand-pink hover:bg-brand-pink/90 text-white font-medium text-sm px-8 py-4 rounded-full transition-all shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
                id="hero-shop-now-btn"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onResellerClick}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/30 text-white font-medium text-sm px-8 py-4 rounded-full transition-all hover:-translate-y-0.5 active:scale-95"
                id="hero-reseller-btn"
              >
                <span>Become a Reseller</span>
              </button>

              <a
                href="https://wa.me/919571345283?text=Hi%20Vasuprada%20Fashion%2C%20I%20want%20to%20view%20your%20wholesale%20kurtas%20catalog."
                target="_blank"
                rel="no-referrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600/90 hover:bg-emerald-600 text-white font-medium text-sm px-6 py-4 rounded-full transition-all hover:-translate-y-0.5 active:scale-95"
                id="hero-whatsapp-btn"
              >
                <MessageSquare className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="no-referrer"
                className="inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-200 font-medium text-sm px-6 py-4 rounded-full transition-all hover:-translate-y-0.5 active:scale-95"
                id="hero-insta-btn"
              >
                <Instagram className="h-4 w-4 text-brand-pink" />
                <span>Instagram Feed</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Highlight Card with glassmorphism */}
          <div className="lg:col-span-5 flex justify-center items-center mt-6 lg:mt-0">
            <div className="relative group p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md shadow-2xl overflow-hidden max-w-sm w-full transition-transform hover:scale-103 duration-300">
              <div className="relative overflow-hidden rounded-xl h-[340px] mb-4">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop"
                  alt="Vasuprada Jaipur Signature Look"
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 bg-stone-900/80 backdrop-blur-md border border-brand-gold/30 rounded-full px-3 py-1 text-[11px] font-medium text-brand-gold">
                  Jaipur Origin
                </div>
              </div>
              <div className="space-y-1 text-left px-2">
                <p className="text-[11px] uppercase tracking-widest text-brand-peach font-semibold">Crafted for Grace</p>
                <h3 className="text-lg font-serif font-medium text-white">Traditional Sanganeri Kurtas</h3>
                <p className="text-xs text-stone-400">Lovingly stitched by local Jaipuri karigars using premium counts of soft hypoallergenic organic cotton.</p>
                <div className="flex justify-between items-center pt-3 mt-2 border-t border-white/5">
                  <span className="text-stone-300 text-xs">Standard Export Pricing Available</span>
                  <button
                    onClick={onShopClick}
                    className="text-brand-pink text-xs font-semibold hover:underline flex items-center gap-1"
                  >
                    Details <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
