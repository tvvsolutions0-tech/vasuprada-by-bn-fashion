import React, { useState } from "react";
import { TESTIMONIALS } from "../data";
import { Sparkles, ArrowRight, ArrowLeft, Star, MessageSquare } from "lucide-react";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="customer-testimonials" className="py-24 bg-brand-cream/10 border-t border-stone-100 relative overflow-hidden">
      {/* Background blobs for luxurious framing */}
      <div className="absolute top-1/4 left-10 w-48 h-48 bg-brand-pink/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-pink/5 rounded-full px-3 py-1 text-xs font-semibold text-brand-pink tracking-widest uppercase mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Real Sisterhood feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
            Loved By Women Worldwide
          </h2>
          <p className="text-stone-500 font-accent text-lg italic mt-1">
            "What they say about the Vasuprada Experience"
          </p>
          <div className="h-[2px] w-12 bg-brand-gold mx-auto mt-4" />
        </div>

        {/* Carousel Frame */}
        <div className="bg-white border border-stone-100 rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          {/* Top bracket style decorations */}
          <span className="absolute top-6 left-8 text-stone-100 text-8xl font-serif select-none pointer-events-none">
            &ldquo;
          </span>

          <div className="relative z-10 space-y-6">
            
            {/* Stars Row */}
            <div className="flex gap-1 text-brand-gold">
              {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, idx) => (
                <Star key={idx} className="h-5 w-5 fill-current" />
              ))}
            </div>

            {/* Testimonial Message */}
            <p className="text-base sm:text-lg text-stone-700 leading-relaxed font-accent italic">
              &ldquo;{TESTIMONIALS[activeIndex].text}&rdquo;
            </p>

            {/* Author Profile Information */}
            <div className="flex items-center justify-between pt-6 border-t border-stone-100 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={TESTIMONIALS[activeIndex].avatar}
                  alt={TESTIMONIALS[activeIndex].name}
                  className="h-12 w-12 rounded-full object-cover border-2 border-brand-peach"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold text-stone-900">{TESTIMONIALS[activeIndex].name}</h4>
                  <p className="text-xs text-stone-400 font-semibold">{TESTIMONIALS[activeIndex].location}</p>
                </div>
              </div>

              {/* Tag for Business role */}
              <div className="flex flex-col items-end">
                <span className="bg-brand-pink/10 text-brand-pink text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-brand-pink/15">
                  {TESTIMONIALS[activeIndex].role}
                </span>
                {TESTIMONIALS[activeIndex].socialHandle && (
                  <span className="text-[10px] text-stone-400 font-bold mt-1">
                    {TESTIMONIALS[activeIndex].socialHandle}
                  </span>
                )}
              </div>
            </div>

          </div>

          {/* Navigation Controls inside cards */}
          <div className="absolute right-8 top-8 flex gap-2">
            <button
              onClick={handlePrev}
              className="h-10 w-10 rounded-full border border-stone-200 hover:border-brand-pink hover:text-brand-pink flex items-center justify-center transition-all cursor-pointer bg-white"
              title="Previous Story"
              id="testimonial-prev-arrow"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNext}
              className="h-10 w-10 rounded-full border border-stone-200 hover:border-brand-pink hover:text-brand-pink flex items-center justify-center transition-all cursor-pointer bg-white"
              title="Next Story"
              id="testimonial-next-arrow"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Reviews Summary Indicators */}
        <div className="flex gap-2 justify-center mt-6">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeIndex === idx ? "w-8 bg-brand-pink" : "w-2.5 bg-stone-200"
              }`}
              id={`testimonial-dot-${idx}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
