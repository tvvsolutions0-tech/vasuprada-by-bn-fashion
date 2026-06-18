import React, { useState } from "react";
import { Product } from "../types";
import { PRODUCTS } from "../data";
import { Sparkles, Eye, ShoppingBag, Download, ArrowRight, HelpCircle, Star, Info, Check } from "lucide-react";

interface ProductProps {
  onAddToCart: (product: Product, size: string, isWholesale: boolean) => void;
  onSelectProduct: (product: Product) => void;
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export function ProductSection({ onAddToCart, onSelectProduct, selectedCategory: initialCategory, onCategoryChange }: ProductProps) {
  const [localCategory, setLocalCategory] = useState<string>("All");
  
  const selectedCategory = initialCategory !== undefined ? initialCategory : localCategory;
  const setSelectedCategory = (cat: string) => {
    if (onCategoryChange) {
      onCategoryChange(cat);
    } else {
      setLocalCategory(cat);
    }
  };

  const [isWholesale, setIsWholesale] = useState<boolean>(false);
  const [selectedSizes, setSelectedSizes] = useState<{ [productId: string]: string }>({});
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const categories = [
    "All",
    "Ethnic Wear",
    "Designer Kurtis",
    "Premium Dresses",
    "Festive Collection",
    "Party Wear",
    "Accessories"
  ];

  const filteredProducts = selectedCategory === "All"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleSizeSelect = (productId: string, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const triggerDownloadCatalog = (catalogName: string) => {
    setDownloadSuccess(catalogName);
    // Dynamic mock download
    const link = document.createElement("a");
    link.href = "#";
    link.setAttribute("download", `Vasuprada_${catalogName}_Jaipur_Catalog.pdf`);
    // Wait slightly
    setTimeout(() => {
      setDownloadSuccess(null);
    }, 4000);
  };

  return (
    <section id="products-catalog" className="py-20 bg-brand-cream/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-pink/5 rounded-full px-3 py-1 text-xs font-semibold text-brand-pink tracking-widest uppercase mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Jaipuri Craft Gallery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
            Our Premium Collections
          </h2>
          <p className="text-stone-500 font-accent text-lg italic mt-2">
            "Crafted for Grace. Designed for You."
          </p>
          <div className="h-[2px] w-20 bg-brand-gold mx-auto mt-4 rounded-full" />
        </div>

        {/* Pricing Strategy Banner / Toggle Mode */}
        <div className="bg-white border border-stone-100 rounded-2xl p-6 mb-12 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full">
                Multi-tier Account Modes
              </span>
              <span className="text-xs text-stone-400">Jaipur Wholesale Hub</span>
            </div>
            <h3 className="text-base font-serif font-medium text-stone-800">
              Are you a Retailer, Reseller or Buying in Bulk?
            </h3>
            <p className="text-xs text-stone-500">
              Toggle wholesale Mode to unlock our exclusive Sanganer workshop prices (minimum order value of 5 pieces or verified reseller registration).
            </p>
          </div>

          <div className="flex items-center gap-3 bg-stone-100 p-1.5 rounded-full border border-stone-200">
            <button
              onClick={() => setIsWholesale(false)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                !isWholesale
                  ? "bg-white text-stone-900 shadow-md"
                  : "text-stone-500 hover:text-stone-800"
              }`}
              id="retail-toggle-btn"
            >
              Retail Buyer
            </button>
            <button
              onClick={() => setIsWholesale(true)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                isWholesale
                  ? "bg-brand-pink text-white shadow-md"
                  : "text-stone-500 hover:text-stone-800"
              }`}
              id="wholesale-toggle-btn"
            >
              <Sparkles className="h-3 w-3" />
              <span>Wholesale Partner & Reseller</span>
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap gap-2 justify-center mb-12 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all uppercase whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? "bg-stone-900 text-white shadow-lg"
                  : "bg-white text-stone-600 hover:bg-stone-50 border border-stone-100"
              }`}
              id={`cat-filter-${cat.replace(/\s+/g, "-")}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => {
            const defaultSize = product.sizes[0];
            const currentSelectedSize = selectedSizes[product.id] || defaultSize;

            return (
              <div
                key={product.id}
                className="group flex flex-col bg-white border border-stone-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 relative transform hover:-translate-y-1"
                id={`product-card-${product.id}`}
              >
                {/* Badge top-left */}
                {product.badge && (
                  <span className="absolute top-3 left-3 z-10 bg-stone-900/90 text-brand-gold text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full border border-brand-gold/30 backdrop-blur-sm">
                    {product.badge}
                  </span>
                )}

                {/* Heart wishlist style mock */}
                <span className="absolute top-3 right-3 z-10 h-8 w-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white text-stone-400 hover:text-brand-pink transition-all shadow-sm cursor-pointer border border-stone-100">
                  <Star className="h-4 w-4 fill-current text-brand-gold" />
                </span>

                {/* Image Wrap */}
                <div className="relative overflow-hidden aspect-[4/5] bg-stone-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Glass quick actions layer on hover */}
                  <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-10">
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-stone-900 shadow-lg hover:bg-brand-pink hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
                      title="Quick View"
                      id={`quickview-${product.id}`}
                    >
                      <Eye className="h-4.5 w-4.5" />
                    </button>
                    <button
                      onClick={() => onAddToCart(product, currentSelectedSize, isWholesale)}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-950 text-white shadow-lg hover:bg-brand-pink transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
                      title="Add to Suitcase"
                      id={`addcart-shortcut-${product.id}`}
                    >
                      <ShoppingBag className="h-4.5 w-4.5" />
                    </button>
                  </div>
                </div>

                {/* Product Detail Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-[10px] text-stone-400 uppercase tracking-widest font-semibold">
                      <span>{product.category}</span>
                      <span className="text-brand-gold">★ {product.rating}</span>
                    </div>

                    <h3 className="text-sm sm:text-base font-serif font-semibold text-stone-900 truncate group-hover:text-brand-pink transition-colors">
                      {product.name}
                    </h3>
                    
                    <p className="text-xs text-stone-500 italic font-accent truncate">
                      {product.tagline}
                    </p>

                    {/* Pricing */}
                    <div className="flex items-baseline gap-2 pt-1">
                      {isWholesale ? (
                        <>
                          <span className="text-base sm:text-lg font-bold text-brand-pink">
                            ₹{product.wholesalePrice}
                          </span>
                          <span className="text-xs line-through text-stone-400">
                            ₹{product.price}
                          </span>
                          <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 rounded uppercase">
                            Reseller Net (45%+ OFF)
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="text-base sm:text-lg font-bold text-stone-900">
                            ₹{product.price}
                          </span>
                          <span className="text-[9px] text-stone-400 font-semibold uppercase">
                            Free Shipping
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Size selection row */}
                  <div className="mt-4 pt-3 border-t border-stone-50 space-y-2">
                    <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider">
                      Select Size:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {product.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => handleSizeSelect(product.id, s)}
                          className={`min-w-8 h-8 px-1 rounded border text-[10px] font-semibold transition-all ${
                            currentSelectedSize === s
                              ? "bg-stone-900 border-stone-900 text-white"
                              : "border-stone-200 text-stone-600 hover:bg-stone-50"
                          }`}
                          id={`size-${product.id}-${s}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Operational actions: Add to Cart button */}
                  <div className="mt-5 flex gap-2">
                    <button
                      onClick={() => onAddToCart(product, currentSelectedSize, isWholesale)}
                      className="flex-1 bg-stone-950 hover:bg-brand-pink text-white text-xs font-semibold py-3 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
                      id={`cart-add-${product.id}`}
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>{isWholesale ? "Bulk Add To Cart" : "Add to Cart"}</span>
                    </button>
                    
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="border border-stone-200 hover:border-brand-pink text-stone-700 hover:text-brand-pink p-3 rounded-xl transition-all"
                      title="Detailed Specifications"
                      id={`info-view-${product.id}`}
                    >
                      <Info className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Catalog Request & PDF Downloader */}
        <div className="mt-16 bg-gradient-to-r from-brand-peach/30 via-brand-pink/5 to-brand-lavender/20 rounded-3xl p-8 border border-brand-peach/40 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center space-x-1 bg-white/80 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-brand-pink uppercase border border-brand-peach/60 shadow-xs">
              <Download className="h-3 w-3" />
              <span>Free Digital Downloads</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
              Download Latest Sanganer Handblock Catalogs
            </h3>
            <p className="text-sm text-stone-600 max-w-xl">
              Gain access to high-resolution product photos, size tables, and fabric quality certifications of Vasuprada premium ethnics offline. Ideal for printing and physical sharing with your reselling network.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <button
              onClick={() => triggerDownloadCatalog("Ethnic_Wear")}
              className="bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold px-6 py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
              id="download-ethnic-catalog-btn"
            >
              {downloadSuccess === "Ethnic_Wear" ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Success! PDF Copied</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Ethnic Catalog (14MB PDF)</span>
                </>
              )}
            </button>

            <button
              onClick={() => triggerDownloadCatalog("Kurtis_Lehenga")}
              className="bg-white hover:bg-stone-50 border border-stone-200 text-stone-800 text-xs font-semibold px-6 py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              id="download-kurta-catalog-btn"
            >
              {downloadSuccess === "Kurtis_Lehenga" ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Success! PDF Copied</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 text-brand-pink" />
                  <span>Dresses & Kurtis (18MB PDF)</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
