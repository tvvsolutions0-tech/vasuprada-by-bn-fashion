import React, { useState } from "react";
import { Sparkles, Check, Send, PhoneCall, HelpCircle, ArrowRight, Instagram, MessageSquare } from "lucide-react";

export function ResellerInquiryForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    businessType: "WhatsApp/Instagram Reseller",
    monthlyBudget: "Under ₹10,000",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const benefits = [
    { title: "Low Investment Startup", desc: "No need to stock bulky inventory. Order only after your customers pay you." },
    { title: "Latest Sanganer Designs", desc: "Weekly digital lookbooks automatically shared in our active WhatsApp group feeds." },
    { title: "True Wholesale Pricing", desc: "First-tier craft margins to secure highly competitive pocket friendly rates." },
    { title: "Fast Worldwide Shipping", desc: "Guaranteed shipping with live tracking coordinates directly to your customer doors." },
    { title: "Personal Business Support", desc: "Free marketing photos, lifestyle banners, and custom sizes assistance on hand." }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock network transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const constructWhatsAppLink = () => {
    const text = `Hello Vasuprada team! I have submitted my Reseller Partnership application:%0A%0A- Name: ${encodeURIComponent(formData.fullName)}%0A- Phone: ${encodeURIComponent(formData.phone)}%0A- City: ${encodeURIComponent(formData.city)}%0A- Business Style: ${encodeURIComponent(formData.businessType)}%0A- Estimated Budget: ${encodeURIComponent(formData.monthlyBudget)}%0A- Message: ${encodeURIComponent(formData.message)}%0A%0APlease approve my application to receive catalogs.`;
    return `https://wa.me/919571345283?text=${text}`;
  };

  return (
    <section id="reseller-partnership" className="py-24 bg-brand-cream/20 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-[10%] left-[80%] w-72 h-72 bg-brand-pink/10 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[85%] w-80 h-80 bg-brand-lavender/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Benefits checklist and text block */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-brand-pink/10 border border-brand-pink/30 rounded-full px-3 py-1 text-xs font-semibold text-brand-pink tracking-wider uppercase">
                <Sparkles className="h-3 w-3" />
                <span>Financial Independence</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight leading-tight">
                Start Your Fashion Business with VASUPRADA
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                Join our family of 350+ housewives, boutique coordinators, and students globally who generate substantial residual income directly from their smartphones.
              </p>
            </div>

            {/* Checklist of benefits */}
            <div className="space-y-5">
              {benefits.map((b, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className="h-6 w-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-stone-900 uppercase tracking-wide">{b.title}</h4>
                    <p className="text-xs text-stone-500">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Support Hotline */}
            <div className="bg-white p-4 rounded-2xl border border-stone-100 shadow-xs flex items-center gap-3">
              <div className="h-10 w-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center shrink-0 animate-pulse">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">Reseller Desk Hotline</p>
                <p className="text-xs sm:text-sm font-semibold text-stone-900">+91 95713 45283</p>
              </div>
            </div>
          </div>

          {/* Right Column: High-conversion partner lead capture form card */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="w-full bg-white rounded-3xl border border-stone-100 p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-pink via-brand-peach to-brand-gold" />

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-stone-900">
                      Submit Partner Inquiry Form
                    </h3>
                    <p className="text-xs text-stone-500">
                      We typically review and authorize new catalog group entries within 3 hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Pooja Deshmukh"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none transition-all"
                        id="form-partner-name"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="pooja@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none transition-all"
                        id="form-partner-email"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        WhatsApp Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 95713 XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none transition-all"
                        id="form-partner-phone"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        Your City / Country *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Mumbai, Maharashtra"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none transition-all"
                        id="form-partner-city"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        Business Type *
                      </label>
                      <select
                        value={formData.businessType}
                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-white focus:border-brand-pink focus:outline-none"
                        id="form-partner-biztype"
                      >
                        <option value="WhatsApp/Instagram Reseller">WhatsApp/Instagram Reseller</option>
                        <option value="Physical Boutique Owner">Physical Boutique Owner</option>
                        <option value="Wholesale Bulk Buyer">Wholesale Bulk Buyer</option>
                        <option value="Housewife / Self Business Starter">Housewife / Self Business Starter</option>
                        <option value="E-commerce Store Creator">E-commerce Store Creator</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                        Estimated Monthly Sourcing Budget *
                      </label>
                      <select
                        value={formData.monthlyBudget}
                        onChange={(e) => setFormData({ ...formData, monthlyBudget: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-white focus:border-brand-pink focus:outline-none"
                        id="form-partner-budget"
                      >
                        <option value="Under ₹10,000">Under ₹10,000</option>
                        <option value="₹10,000 - ₹50,000">₹10,000 - ₹50,000</option>
                        <option value="₹50,000 - ₹2,00,000">₹50,000 - ₹2,00,000</option>
                        <option value="Over ₹2,00,000">Over ₹2,00,000 (Bulk/Containers)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      Tell us briefly about your current audience size or styling needs
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. I have a WhatsApp family group of 150 members and sell ethnic designs. I want to receive catalog photos and custom pricing details on daily basis..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none transition-all"
                      id="form-partner-remarks"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-pink hover:bg-brand-pink/90 text-white font-semibold text-xs py-4 rounded-xl transition-all shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                    id="form-partner-submit"
                  >
                    {isSubmitting ? (
                      <span>Validating Your Details...</span>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Registration & Get Digital Codes</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="py-12 text-center space-y-6 animate-fade-in">
                  <div className="mx-auto h-16 w-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-100 shadow-md">
                    <Check className="h-8 w-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
                      Application Submitted Successfully!
                    </h3>
                    <p className="text-xs text-emerald-600 font-bold bg-emerald-50 px-4 py-1.5 rounded-full inline-block">
                      Your Application Code: VSP-{Math.floor(Math.random() * 90000 + 10000)}
                    </p>
                    <p className="text-xs text-stone-500 max-w-md mx-auto pt-2">
                      Mubarak Ho! Your partner submission has been registered directly at Sanganer workshop files. To fast-track your approval and start receiving digital catalog folders immediately in WhatsApp, tap the quick button below to directly chat with Nitin at BN Fashion.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center pt-3">
                    <a
                      href={constructWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5"
                      id="submitted-whatsapp-fasttrack"
                    >
                      <MessageSquare className="h-4.5 w-4.5" />
                      <span>Fast-Track Approval on WhatsApp</span>
                    </a>

                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: "",
                          email: "",
                          phone: "",
                          city: "",
                          businessType: "WhatsApp/Instagram Reseller",
                          monthlyBudget: "Under ₹10,000",
                          message: ""
                        });
                      }}
                      className="border border-stone-200 text-stone-700 hover:bg-stone-50 text-xs font-semibold py-3.5 px-6 rounded-xl transition-all"
                      id="submit-another-form-btn"
                    >
                      <span>Fill Another Form</span>
                    </button>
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
