import React, { useState, useEffect } from "react";
import { Product, CartItem } from "./types";
import { PRODUCTS } from "./data";
import { StickyActionButtons } from "./components/StickyActionButtons";
import { HeroSection } from "./components/HeroSection";
import { TrustSection } from "./components/TrustSection";
import { ProductSection } from "./components/ProductSection";
import { AboutSection } from "./components/AboutSection";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { ResellerInquiryForm } from "./components/ResellerInquiryForm";
import { WorldwideShipping } from "./components/WorldwideShipping";
import { ShowcaseSection } from "./components/ShowcaseSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ContactSection } from "./components/ContactSection";
import { CheckoutModal } from "./components/CheckoutModal";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { 
  ShoppingBag, 
  Sparkles, 
  Menu, 
  X, 
  ArrowRight, 
  Gift, 
  Copy, 
  Check, 
  Clock, 
  MapPin, 
  Phone, 
  Compass, 
  Award, 
  Info, 
  Heart,
  Star
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("vasu_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Pages state routing: "home" | "shop" | "reseller" | "heritage" | "showroom"
  const [activePage, setActivePage] = useState<"home" | "shop" | "reseller" | "heritage" | "showroom">("home");
  const [shopCategory, setShopCategory] = useState<string>("All");

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showExitPromo, setShowExitPromo] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  // Sync cart items to localStorage
  useEffect(() => {
    localStorage.setItem("vasu_cart", JSON.stringify(cart));
  }, [cart]);

  // Handle address copy to clipboard
  const handleCopyAddress = () => {
    navigator.clipboard.writeText("57 Diggi Malpura Road, Maruti Colony, Sanganer, Jaipur, RJ 302029");
    setCopySuccess(true);
    showToast("Showroom Address copied to clipboard!");
    setTimeout(() => setCopySuccess(false), 2000);
  };

  // Simulate Exit Intent or Delayed Promo Popup
  useEffect(() => {
    const timer = setTimeout(() => {
      // Show first orders promo after 10 seconds of elegant pacing
      const shownBefore = sessionStorage.getItem("promo_shown");
      if (!shownBefore) {
        setShowExitPromo(true);
        sessionStorage.setItem("promo_shown", "true");
      }
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = (product: Product, size: string, isWholesale: boolean) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.isWholesaleOrder === isWholesale
      );

      if (idx > -1) {
        const next = [...prev];
        next[idx].quantity += 1;
        return next;
      } else {
        return [...prev, { product, quantity: 1, selectedSize: size, isWholesaleOrder: isWholesale }];
      }
    });

    showToast(`Added 1x ${product.name} (Size: ${size}) to suitcase!`);
  };

  const handleUpdateQuantity = (index: number, delta: number) => {
    setCart((prev) => {
      const next = [...prev];
      next[index].quantity += delta;
      return next;
    });
  };

  const handleRemoveItem = (index: number) => {
    showToast(`Removed item from suitcase.`);
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSuccessClearCart = () => {
    setCart([]);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const navigateTo = (page: "home" | "shop" | "reseller" | "heritage" | "showroom", category?: string) => {
    setIsMenuOpen(false);
    setActivePage(page);
    if (category) {
      setShopCategory(category);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Compute quantity summation
  const cartUnitsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const featuredCategories = [
    { name: "Ethnic Wear", image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=300&auto=format&fit=crop" },
    { name: "Designer Kurtis", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=300&auto=format&fit=crop" },
    { name: "Premium Dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=300&auto=format&fit=crop" },
    { name: "Festive Collection", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=300&auto=format&fit=crop" },
    { name: "Party Wear", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=300&auto=format&fit=crop" },
    { name: "Accessories", image: "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=300&auto=format&fit=crop" }
  ];

  const blockSteps = [
    { step: "01", title: "Trace & Motif Sketching", desc: "Our layout artists draw traditional Jaipur floral bootis and Mughalai motifs onto fine draft tracer paper." },
    { step: "02", title: "Teak Wood Blocks Carving", desc: "Expert woodcarving karigars chisel identical patterns into solid, seasoned blocks of teak wood by hand." },
    { step: "03", title: "Dye Preparation", desc: "Natural organic color pigments and high-safety eco-colors are blended meticulously inside wooden dye tanks." },
    { step: "04", title: "Precision Hand Stamping", desc: "Master printers rhythmically apply wooden blocks onto stretched cotton fabrics with impeccable precision." },
    { step: "05", title: "Sanganer Sun Bleaching", desc: "Fabrics undergo safe steam washing and are dried flat in Sanganer's bright desert fields to cure the dyes." }
  ];

  return (
    <div className="min-h-screen bg-brand-cream/15 text-stone-900 scroll-smooth selection:bg-brand-peach/60 relative font-sans">
      
      {/* 1. TOP DYNAMIC ANNOUNCEMENT BAR */}
      <div className="bg-stone-900 text-white text-[10px] sm:text-xs py-2.5 px-4 overflow-hidden relative border-b border-brand-gold/15 flex justify-center shrink-0">
        <div className="animate-pulse-slow font-medium tracking-widest text-[#FFD1C7] flex items-center gap-2 text-center">
          <Sparkles className="h-3.5 w-3.5 text-brand-gold animate-bounce-slow shrink-0" />
          <span>FESTIVE SPECIAL: Apply <strong>VASUPRADA10</strong> to get 10% Retail Discount! Shipped globally from Jaipur Sanganer.</span>
        </div>
      </div>

      {/* 2. NAVIGATION HEADER WITH GLASSMORPHISM AND ROUTE HIGHLIGHTS */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-stone-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Brand Logo & Slogan */}
            <div className="flex flex-col cursor-pointer" onClick={() => navigateTo("home")}>
              <span className="text-[9px] uppercase tracking-widest font-bold text-brand-pink">
                BN FASHION Enterprise
              </span>
              <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight flex items-baseline gap-1.5 leading-none">
                VASUPRADA
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
              </span>
              <span className="text-[8px] uppercase tracking-wider text-stone-400 font-semibold font-accent">
                Jaipur Luxury Boutique
              </span>
            </div>

            {/* Nav Menu Desktop with active highlights */}
            <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-stone-700">
              <button
                onClick={() => navigateTo("home")}
                className={`hover:text-brand-pink transition-colors cursor-pointer py-1 ${activePage === "home" ? "text-brand-pink border-b-2 border-brand-pink/60 font-bold" : "text-stone-700"}`}
                id="nav-home"
              >
                Home
              </button>
              <button
                onClick={() => navigateTo("shop", "All")}
                className={`hover:text-brand-pink transition-colors cursor-pointer py-1 ${activePage === "shop" ? "text-brand-pink border-b-2 border-brand-pink/60 font-bold" : "text-stone-700"}`}
                id="nav-catalog"
              >
                Explore Collections
              </button>
              <button
                onClick={() => navigateTo("reseller")}
                className={`hover:text-brand-pink transition-colors cursor-pointer py-1 ${activePage === "reseller" ? "text-brand-pink border-b-2 border-brand-pink/60 font-bold" : "text-stone-700"}`}
                id="nav-reseller"
              >
                Reseller Program
              </button>
              <button
                onClick={() => navigateTo("heritage")}
                className={`hover:text-brand-pink transition-colors cursor-pointer py-1 ${activePage === "heritage" ? "text-brand-pink border-b-2 border-brand-pink/60 font-bold" : "text-stone-700"}`}
                id="nav-about"
              >
                Our Heritage
              </button>
              <button
                onClick={() => navigateTo("showroom")}
                className={`hover:text-brand-pink transition-colors cursor-pointer py-1 ${activePage === "showroom" ? "text-brand-pink border-b-2 border-brand-pink/60 font-bold" : "text-stone-700"}`}
                id="nav-contact"
              >
                Showroom Address
              </button>
            </nav>

            {/* Shopping Cart Trigger */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsCartOpen(true)}
                className="group relative h-12 px-4 rounded-full border border-stone-100 bg-stone-50 hover:bg-stone-900 hover:text-white transition-all duration-300 flex items-center gap-2 shadow-xs cursor-pointer"
                id="header-cart-trigger-btn"
              >
                <ShoppingBag className="h-4.5 w-4.5 text-brand-pink group-hover:text-brand-peach transition-colors" />
                <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">My Suitcase</span>
                {cartUnitsCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 h-6 w-6 rounded-full bg-brand-pink border-2 border-white text-[10px] font-bold text-white flex items-center justify-center shadow-md animate-bounce-slow">
                    {cartUnitsCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Action trigger */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100 cursor-pointer"
                id="mobile-menu-burger"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-stone-100 flex flex-col p-5 space-y-4 text-xs font-semibold uppercase tracking-wider text-stone-700 animate-fade-in animate-duration-150">
            <button
              onClick={() => navigateTo("home")}
              className={`hover:text-brand-pink border-b border-stone-50 pb-2.5 text-left ${activePage === "home" ? "text-brand-pink font-bold" : ""}`}
              id="mob-nav-home"
            >
              Home
            </button>
            <button
              onClick={() => navigateTo("shop", "All")}
              className={`hover:text-brand-pink border-b border-stone-50 pb-2.5 text-left ${activePage === "shop" ? "text-brand-pink font-bold" : ""}`}
              id="mob-nav-catalog"
            >
              Explore Collections
            </button>
            <button
              onClick={() => navigateTo("reseller")}
              className={`hover:text-brand-pink border-b border-stone-50 pb-2.5 text-left ${activePage === "reseller" ? "text-brand-pink font-bold" : ""}`}
              id="mob-nav-reseller"
            >
              Reseller Program
            </button>
            <button
              onClick={() => navigateTo("heritage")}
              className={`hover:text-brand-pink border-b border-stone-50 pb-2.5 text-left ${activePage === "heritage" ? "text-brand-pink font-bold" : ""}`}
              id="mob-nav-about"
            >
              Our Heritage
            </button>
            <button
              onClick={() => navigateTo("showroom")}
              className={`hover:text-brand-pink text-left pb-2.5 ${activePage === "showroom" ? "text-brand-pink font-bold" : ""}`}
              id="mob-nav-contact"
            >
              Showroom Address
            </button>
          </div>
        )}
      </header>

      {/* 3. MULTI-PAGE ROUTER TARGET CLIPS */}
      <AnimatePresence mode="wait">
        <motion.main
          key={activePage}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.28, ease: "easeInOut" }}
          className="flex-1"
        >
          
          {/* ==================== A. HOME VIEW ==================== */}
          {activePage === "home" && (
            <div className="space-y-0">
              {/* Slider Hero with responsive actions redirecting to specific tabs */}
              <HeroSection
                onShopClick={() => navigateTo("shop", "All")}
                onResellerClick={() => navigateTo("reseller")}
              />
              
              <TrustSection />

              {/* DYNAMIC SHOP BY CATEGORY COMPONENT */}
              <section className="py-16 bg-white border-y border-stone-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-3xl mx-auto mb-12">
                    <span className="text-[10px] bg-brand-pink/5 text-brand-pink font-semibold px-3 py-1 rounded-full uppercase tracking-widest block w-fit mx-auto mb-2">Artisan Silhouettes</span>
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-920">Shop by Jaipur Category</h2>
                    <p className="text-xs text-stone-500 mt-1">Directly sourced block prints & heritage drapes in standard comfort formats.</p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                    {featuredCategories.map((cat) => (
                      <div 
                        key={cat.name} 
                        onClick={() => navigateTo("shop", cat.name)} 
                        className="group cursor-pointer text-center bg-brand-cream/10 hover:bg-brand-cream/35 border border-stone-100/85 p-3 rounded-2xl transition-all hover:shadow-md hover:-translate-y-1 duration-300"
                        id={`home-cat-card-${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-stone-50">
                          <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-stone-900/0 transition-colors" />
                        </div>
                        <h3 className="text-xs font-bold text-stone-800 group-hover:text-brand-pink transition-colors truncate uppercase tracking-wider">{cat.name}</h3>
                        <span className="text-[9px] text-stone-400 block mt-0.5">Explore Styles ➔</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* CURATED HIGHLIGHT BEST SELLERS SECTION */}
              <section className="py-20 bg-brand-cream/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center space-x-2 bg-brand-pink/10 rounded-full px-3 py-1 text-xs font-semibold text-brand-pink tracking-widest uppercase mb-3">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Curated Bestsellers</span>
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-stone-950">Jaipur Signatures</h2>
                    <p className="text-stone-500 font-accent text-sm italic mt-2">Voted most loved designs of Sanganer this season</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {PRODUCTS.slice(0, 4).map((product) => (
                      <div 
                        key={product.id} 
                        className="group bg-white rounded-2xl overflow-hidden border border-stone-100 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
                        onClick={() => setSelectedProduct(product)}
                        id={`home-product-card-${product.id}`}
                      >
                        <div className="relative aspect-[4/5] overflow-hidden bg-stone-50">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                          {product.badge && (
                            <span className="absolute top-3 left-3 bg-stone-900 border border-brand-gold/30 text-brand-gold font-bold text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full z-10">
                              {product.badge}
                            </span>
                          )}
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <p className="text-[10px] text-brand-pink uppercase tracking-widest font-semibold">{product.category}</p>
                            <h3 className="font-serif font-semibold text-stone-900 text-sm sm:text-base mt-2 line-clamp-1 group-hover:text-brand-pink transition-colors">{product.name}</h3>
                            <p className="text-xs text-stone-400 mt-0.5 truncate">{product.tagline}</p>
                          </div>
                          <div className="flex justify-between items-center mt-3 pt-3 border-t border-stone-50">
                            <span className="font-bold text-stone-900">₹{product.price}</span>
                            <span className="text-[10px] text-brand-pink font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                              View Details <ArrowRight className="h-3 w-3" />
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-center mt-12">
                    <button
                      onClick={() => navigateTo("shop", "All")}
                      className="inline-flex items-center gap-2 bg-stone-900 hover:bg-brand-pink text-white text-xs font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-md hover:-translate-y-0.5 cursor-pointer"
                      id="home-view-all-collections"
                    >
                      <span>Explore All Collections Catalog</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </section>

              {/* Artisan visuals & Testimonials */}
              <ShowcaseSection />
              <TestimonialsSection />
            </div>
          )}

          {/* ==================== B. EXPLORE COLLECTIONS VIEW ==================== */}
          {activePage === "shop" && (
            <div className="space-y-0">
              {/* Boutique Header */}
              <div className="bg-stone-950 text-white py-16 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-[circle_at_top] from-brand-pink/25 via-transparent to-black pointer-events-none" />
                <div className="relative max-w-4xl mx-auto px-4 z-10">
                  <span className="text-[9px] uppercase tracking-[0.25em] font-extrabold text-brand-pink block mb-2">
                    Jaipur Workshop Direct
                  </span>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
                    Explore Sanganeri Masterpieces
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-300 max-w-xl mx-auto mt-3 leading-relaxed font-accent italic">
                    "Crafted for Grace. Shipped globally with high-thread guarantees and premium block precision."
                  </p>
                </div>
              </div>

              {/* Complete products catalog section with category overrides synced cleanly */}
              <ProductSection
                onAddToCart={handleAddToCart}
                onSelectProduct={(product) => setSelectedProduct(product)}
                selectedCategory={shopCategory}
                onCategoryChange={(cat) => setShopCategory(cat)}
              />

              <WorldwideShipping />
            </div>
          )}

          {/* ==================== C. RESELLER PARTNERSHIP VIEW ==================== */}
          {activePage === "reseller" && (
            <div className="space-y-0">
              {/* Premium Corporate Banner */}
              <div className="bg-stone-950 text-white py-16 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-[circle_at_top] from-indigo-950/40 via-transparent to-black pointer-events-none" />
                <div className="relative max-w-4xl mx-auto px-4 z-10 space-y-2">
                  <span className="text-[9px] uppercase tracking-[0.25em] font-extrabold text-brand-gold block">
                    BN Fashion Global Network
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
                    Vasuprada Reseller Program
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto font-accent italic">
                    Start your home-boutique business with premium Jaipur cotton fabric and 45%+ net reseller profit margins.
                  </p>
                </div>
              </div>

              {/* Benefit pillars */}
              <WhyChooseUs />

              {/* Lead formulation database section */}
              <ResellerInquiryForm />

              {/* Live help highlight box */}
              <section className="py-12 bg-white border-t border-stone-100">
                <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
                  <span className="text-emerald-600 bg-emerald-50 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full inline-block">
                    Immediate Activation Channel
                  </span>
                  <h3 className="text-xl font-serif font-bold text-stone-900">Want to join our WhatsApp Broadcast circle directly?</h3>
                  <p className="text-xs text-stone-400 max-w-md mx-auto">Skip the email form and send register credentials straight to our Jaipur dispatch manager for instant catalog broadcasts.</p>
                  <a 
                    href="https://wa.me/919571345283?text=Hi%20Vasuprada%2C%20I%20am%20interested%20in%20becoming%20a%20Vasuprada%20Reseller.%20Please%20share%20joining%20details."
                    target="_blank"
                    rel="no-referrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-8 rounded-xl text-xs uppercase tracking-wider transition-all"
                  >
                    <span>Fast-Track Broadcast Joining</span>
                  </a>
                </div>
              </section>
            </div>
          )}

          {/* ==================== D. HERITAGE VISION VIEW ==================== */}
          {activePage === "heritage" && (
            <div className="space-y-0">
              {/* Sepia Heritage Banner */}
              <div className="bg-stone-950 text-white py-16 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-[circle_at_top] from-brand-pink/20 via-transparent to-black pointer-events-none" />
                <div className="relative max-w-4xl mx-auto px-4 z-10">
                  <span className="text-[9px] uppercase tracking-[0.25em] font-extrabold text-brand-pink block mb-2">
                    Rajasthan block pedigree
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                    Preserving the Sanganeri Legacy
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-400 max-w-xl mx-auto mt-2 italic font-accent">
                    For generations, the rhythmic stamping of teakwood blocks has brought pure cotton yards to life in Jaipur’s fertile valleys.
                  </p>
                </div>
              </div>

              {/* Core heritage description story */}
              <AboutSection />

              {/* INTERACTIVE TIMELINE BLOCK-PRINTING PHASES GUIDE */}
              <section className="py-20 bg-brand-cream/10 border-t border-brand-peach/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-[9px] uppercase font-bold text-brand-pink bg-pink-100/60 px-3 py-1 rounded-full tracking-widest inline-block">Craft Steps</span>
                    <h2 className="text-3xl font-serif font-bold text-stone-950 mt-2">The Rhythmic Art of Sanganer</h2>
                    <p className="text-xs text-stone-500 mt-2">Witness how raw organic yarn transforms into custom-made ethnic masterpieces inside BN Fashion’s registered workshops.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    {blockSteps.map((step, idx) => (
                      <div key={idx} className="bg-white rounded-2xl p-6 border border-stone-100 relative shadow-xs flex flex-col justify-between">
                        <div>
                          <span className="text-4xl font-mono font-extrabold text-[#FFD1C7]/60 block mb-2">{step.step}</span>
                          <h3 className="font-serif font-bold text-sm text-stone-900 mb-2 uppercase tracking-wide">{step.title}</h3>
                          <p className="text-[11px] text-stone-500 leading-relaxed">{step.desc}</p>
                        </div>
                        <div className="h-[2px] w-8 bg-brand-pink mt-4 rounded-full" />
                      </div>
                    ))}
                  </div>

                  <div className="mt-16 bg-white border border-brand-gold/25 p-8 rounded-3xl max-w-3xl mx-auto text-center space-y-4">
                    <Award className="h-10 w-10 text-brand-gold mx-auto animate-pulse" />
                    <h3 className="font-serif font-bold text-lg text-stone-900">Skin-Friendly AZO-Free Color Guarantee</h3>
                    <p className="text-xs text-stone-500 max-w-xl mx-auto">All Vasuprada drapes use laboratory-tested, non-toxic eco certified dye concentrates. Our cotton undergoes detailed wash-cure processes so it is thoroughly skin-safe even on high-temperature summer days.</p>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* ==================== E. SHOWROOMS & MAPS VIEW ==================== */}
          {activePage === "showroom" && (
            <div className="space-y-0">
              {/* Boutique Banner */}
              <div className="bg-stone-950 text-white py-16 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-[circle_at_top] from-orange-400/10 via-transparent to-black pointer-events-none" />
                <div className="relative max-w-4xl mx-auto px-4 z-10">
                  <span className="text-[9px] uppercase tracking-[0.25em] font-extrabold text-brand-gold block mb-2">
                    Jaipur retail & Wholesale showroom
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
                    Visit Our Jaipur Showroom
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-400 max-w-xl mx-auto mt-2 italic font-accent">
                    Feel the genuine premium thread-counts, explore 500+ designs, and meet our principal craftsmen in person.
                  </p>
                </div>
              </div>

              {/* Split screen contact map coordinates details */}
              <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    {/* Left details */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="space-y-2">
                        <span className="text-brand-pink text-[10px] uppercase font-bold tracking-wider">Registered Headquarters</span>
                        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950">Vasuprada Showroom & Craft Center</h2>
                        <p className="text-xs text-stone-500">We are located along Sanganer’s premium handblock manufacturing district on Diggi Malpura Road.</p>
                      </div>

                      {/* Display card */}
                      <div className="bg-brand-cream/40 p-6 rounded-2xl border border-brand-peach/20 space-y-4">
                        <div className="flex gap-3 items-start">
                          <MapPin className="h-5 w-5 text-brand-pink shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-xs font-bold uppercase text-stone-850">Boutique Mailing Address</h4>
                            <p className="text-xs font-medium text-stone-700 mt-1">57 Diggi Malpura Road, Maruti Colony, Sanganer, Jaipur, RJ 302029</p>
                          </div>
                        </div>

                        <div className="flex gap-3 items-start">
                          <Clock className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-xs font-bold uppercase text-stone-850">Boutique Timings</h4>
                            <p className="text-xs font-medium text-stone-700 mt-0.5">Monday to Sunday: 10:00 AM — 8:30 PM (IST)</p>
                            <span className="text-[10px] text-emerald-600 font-extrabold uppercase">Open on Public Holidays</span>
                          </div>
                        </div>

                        <div className="flex gap-3 items-start">
                          <Phone className="h-5 w-5 text-indigo-700 shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-xs font-bold uppercase text-stone-850">Order Dispatch Hotline</h4>
                            <p className="text-xs font-medium text-stone-700 mt-0.5">+91 95713 45283</p>
                          </div>
                        </div>
                      </div>

                      {/* Clipboard button */}
                      <button
                        onClick={handleCopyAddress}
                        className="w-full inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-brand-pink text-white text-xs font-bold py-3.5 px-6 rounded-xl transition-all cursor-pointer"
                        id="copy-showroom-address-btn"
                      >
                        {copySuccess ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-400" />
                            <span>Address Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            <span>Copy Address to GPS Clipboard</span>
                          </>
                        )}
                      </button>

                    </div>

                    {/* Right Blueprint Map */}
                    <div className="lg:col-span-7">
                      <div className="bg-brand-cream border-2 border-dashed border-brand-peach/40 rounded-3xl p-6 relative overflow-hidden shadow-sm">
                        <div className="relative aspect-video rounded-2xl overflow-hidden bg-stone-100 border border-stone-200">
                          {/* Simulated elegant Vector map guide showing airport and railway distance */}
                          <div className="absolute inset-0 bg-stone-900 flex flex-col justify-center items-center p-8 text-center text-white">
                            <div className="absolute inset-0 bg-radial-[circle_at_center] from-transparent via-stone-950/90 to-stone-950" />
                            <div className="absolute top-4 left-4 flex items-center gap-1.5 text-[10px] uppercase font-bold text-stone-400">
                              <Compass className="h-3.5 w-3.5 animate-spin-slow text-brand-gold" />
                              <span>Jaipur Interactive Landmark Map Guide</span>
                            </div>
                            
                            <div className="relative z-10 space-y-3">
                              <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center text-brand-pink mx-auto">
                                <MapPin className="h-6 w-6" />
                              </div>
                              <h4 className="font-serif font-bold text-lg">Jaipur Sanganer Manufacturing Desk</h4>
                              <p className="text-[11px] text-stone-300 max-w-md leading-relaxed">
                                Our grand workshop boutique showroom stands directly on Diggi Malpura Road near Sanganer Market, next to local block-printing parks.
                              </p>
                              
                              <div className="grid grid-cols-2 gap-4 text-left border-t border-white/5 pt-4">
                                <div className="p-2.5 bg-white/5 rounded-xl">
                                  <span className="block text-[9px] uppercase text-brand-gold font-bold">From Jaipur Airport:</span>
                                  <span className="text-[11px] text-stone-200 font-semibold">Only 10 Mins Car Ride (4 km)</span>
                                </div>
                                <div className="p-2.5 bg-white/5 rounded-xl">
                                  <span className="block text-[9px] uppercase text-brand-gold font-bold">From Railway Station:</span>
                                  <span className="text-[11px] text-stone-200 font-semibold">25 Mins Car Ride (13 km)</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Direct airport helper guide */}
                        <div className="mt-4 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-stone-600 bg-white/80 p-3 rounded-xl border border-stone-100">
                          <span className="font-medium">Flying into Jaipur? We facilitate direct hotel/airport pickup assists.</span>
                          <a 
                            href="tel:+919571345283" 
                            className="bg-brand-pink hover:bg-stone-900 text-white font-bold text-[10px] uppercase tracking-wide py-1.5 px-3.5 rounded-lg whitespace-nowrap transition-all"
                          >
                            Call Showroom
                          </a>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </section>

              {/* Show contact section */}
              <ContactSection />
            </div>
          )}

        </motion.main>
      </AnimatePresence>

      {/* 4. STATIC OVERLAYS: MODALS, POPUPS, NOTIFIERS */}
      
      {/* Product Specification Detail view modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        isWholesaleDefault={false}
      />

      {/* Cart Checkout multi-step billing modal */}
      <CheckoutModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onSuccessClearCart={handleSuccessClearCart}
      />

      {/* STICKY PHONE / WHATSAPP / INSTA CONSTANTS */}
      <StickyActionButtons />

      {/* SUCCESS TOAST NOTIFICATION WIDGET */}
      {toastMessage && (
        <div className="fixed bottom-24 left-6 z-50 bg-stone-900 border border-brand-gold text-white text-xs py-3.5 px-5 rounded-2xl shadow-2xl flex items-center gap-2.5 animate-slide-in max-w-sm">
          <div className="h-5 w-5 bg-brand-pink/20 text-brand-pink rounded-full flex items-center justify-center shrink-0 animate-ping">
            <Sparkles className="h-3 w-3" />
          </div>
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* CONVERSION: EXIT INTENT POPUP (10% OFF YOUR FIRST ORDER) */}
      {showExitPromo && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 relative border border-brand-peach text-center shadow-2xl overflow-hidden animate-fade-in">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-pink to-brand-gold" />
            <div className="absolute -top-12 -right-12 h-24 w-24 bg-brand-peach/15 rounded-full blur-xl pointer-events-none" />

            <button
              onClick={() => setShowExitPromo(false)}
              className="absolute top-4 right-4 h-7 w-7 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-500 transition-all cursor-pointer"
              title="Close Promo"
              id="exit-promo-close"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            <div className="space-y-4 py-3">
              <div className="mx-auto h-12 w-12 bg-pink-50 text-brand-pink rounded-full flex items-center justify-center border border-pink-100 shadow-sm">
                <Gift className="h-6 w-6 animate-pulse" />
              </div>

              <div className="space-y-1">
                <span className="text-[9px] font-bold text-brand-pink uppercase tracking-widest block">First order discount code</span>
                <h3 className="text-xl font-serif font-bold text-stone-900 leading-tight">
                  Unlock 10% OFF Today
                </h3>
                <p className="text-xs text-stone-500 px-2 leading-relaxed">
                  Join our exclusive Sanganer circle! Grab 10% discount on any retail product in your dynamic shopping suitcase.
                </p>
              </div>

              {/* Coupon card representation */}
              <div className="bg-brand-cream border-2 border-dashed border-brand-peach rounded-2xl p-3.5 relative">
                <span className="text-stone-400 text-[9px] uppercase font-bold tracking-widest block mb-1">Your code is:</span>
                <span className="text-lg font-mono font-bold text-brand-pink select-all tracking-wider uppercase">VASUPRADA10</span>
                <span className="block text-[8px] text-stone-400 mt-1">Tape above code to copy & paste at checkout suitcase.</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowExitPromo(false)}
                  className="flex-1 bg-stone-900 hover:bg-brand-pink text-white text-xs font-semibold py-3 rounded-xl transition-all shadow-md cursor-pointer"
                  id="claim-promo-code-btn"
                >
                  Claim & Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. LUXURY BRAND FOOTER WITH JAIPUR SIGNATURES */}
      <footer className="bg-stone-950 text-stone-400 text-xs py-16 px-4 md:px-8 border-t border-white/5 relative z-10 select-none">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/5 pb-10">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex flex-col cursor-pointer" onClick={() => navigateTo("home")}>
              <span className="text-[10px] uppercase tracking-widest font-bold text-brand-pink">
                BN FASHION BRAND
              </span>
              <span className="text-2xl font-serif font-bold text-white tracking-tight flex items-baseline gap-1.5 leading-none">
                VASUPRADA
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
              </span>
              <span className="text-[9px] uppercase tracking-wider text-brand-peach font-semibold">
                Designed with Elegance in Jaipur
              </span>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              We capture the pride of Jaipuri Handblock cottons and luxurious Gota embellishments to deliver beautiful Indo-Western styles worldwide. High counts, safe natural pigments, and standard sizing guarantees.
            </p>

            <div className="text-[11px] text-stone-500">
              <p className="font-extrabold uppercase text-[9px] text-stone-400 tracking-wider">Registered Factory Office:</p>
              <p>57 Diggi Malpura Road, Maruti Colony, Sanganer, Jaipur, RJ 302029</p>
            </div>
          </div>

          {/* Quick jumps */}
          <div className="md:col-span-2.5 space-y-4">
            <h4 className="text-[11px] font-bold uppercase text-white tracking-wider">Quick Jump Links</h4>
            <div className="flex flex-col gap-2.5">
              <button onClick={() => navigateTo("shop", "All")} className="hover:text-white transition-colors text-left">Explore Catalog</button>
              <button onClick={() => navigateTo("reseller")} className="hover:text-white transition-colors text-left">Reseller Program</button>
              <button onClick={() => navigateTo("heritage")} className="hover:text-white transition-colors text-left">Our Heritage Story</button>
              <button onClick={() => navigateTo("showroom")} className="hover:text-white transition-colors text-left">Showroom Address</button>
            </div>
          </div>

          {/* Business divisions */}
          <div className="md:col-span-2.5 space-y-4">
            <h4 className="text-[11px] font-bold uppercase text-white tracking-wider">Business Divisions</h4>
            <div className="flex flex-col gap-2.5">
              <span className="hover:text-white transition-colors cursor-pointer text-left" onClick={() => navigateTo("shop", "Ethnic Wear")}>Wholesale Sourcing</span>
              <span className="hover:text-white transition-colors cursor-pointer text-left" onClick={() => navigateTo("reseller")}>Reseller Circle</span>
              <span className="hover:text-white transition-colors cursor-pointer text-left" onClick={() => navigateTo("shop", "All")}>Export Logistics</span>
              <span className="hover:text-white transition-colors cursor-pointer text-left" onClick={() => navigateTo("showroom")}>Jaipur Showroom</span>
            </div>
          </div>

          {/* Customer services */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-[11px] font-bold uppercase text-white tracking-wider">Direct Channels</h4>
            <div className="flex flex-col gap-2.5 text-left">
              <a href="https://wa.me/919571345283" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp Order Desk</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram Profile</a>
              <a href="tel:+919571345283" className="hover:text-white transition-colors">Hotline Dialer Phone</a>
              <span className="text-[10px] text-emerald-400 font-bold uppercase">Online Support Desk</span>
            </div>
          </div>

        </div>

        {/* Footer Base bottom line */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-stone-500 gap-4">
          <p>
            Copyright © {new Date().getFullYear()} VASUPRADA by BN Fashion. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <span>Corporate Registration No: BN-RJ-302029</span>
            <span>•</span>
            <span className="text-brand-pink font-semibold">"Crafted for Grace. Designed for You."</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
