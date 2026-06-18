import React, { useState } from "react";
import { Product } from "../types";
import { X, ShoppingBag, ShieldCheck, MessageSquare, Star, Sparkles, Check, ArrowRight } from "lucide-react";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, isWholesale: boolean) => void;
  isWholesaleDefault: boolean;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  isWholesaleDefault
}: ProductDetailModalProps) {
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [isWholesale, setIsWholesale] = useState<boolean>(isWholesaleDefault);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  // Set initial assets
  const mainImg = selectedImage || product.image;
  const currentSize = selectedSize || product.sizes[0];

  const handleAdd = () => {
    onAddToCart(product, currentSize, isWholesale);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  const getWhatsAppInquiryUrl = () => {
    const text = `Hello Vasuprada by BN Fashion! I am looking at your product *${product.name}* (Ref: ${product.id}).%0A%0A- Custom selected size: ${currentSize}%0A- Price Mode: ${isWholesale ? "Wholesale (₹" + product.wholesalePrice + ")" : "Retail (₹" + product.price + ")"}.%0A%0AIs this item available in stock? I would like to enquire about fabric colors.`;
    return `https://wa.me/919571345283?text=${text}`;
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl border border-stone-100 flex flex-col lg:flex-row max-h-[90vh]">
        
        {/* Left Side: Dynamic Image view and thumbnails list */}
        <div className="lg:w-1/2 p-6 flex flex-col justify-between bg-stone-50 border-r border-stone-100 max-h-[45vh] lg:max-h-none overflow-y-auto">
          <div className="space-y-4">
            {/* Active Display */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-stone-100 shadow-md">
              <img
                src={mainImg}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-stone-900/90 text-brand-gold text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-brand-gold/20">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Thumbnails array */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(img)}
                    className={`h-16 w-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                      mainImg === img ? "border-brand-pink" : "border-transparent"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 text-center text-xs text-stone-400 font-medium italic hidden lg:block">
            * Tap on thumbnails to review detail hand-stitching angles.
          </div>
        </div>

        {/* Right Side: Fabric specs, metrics, description and Cart CTAs */}
        <div className="lg:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[45vh] lg:max-h-none">
          <div className="space-y-5">
            {/* Header */}
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-brand-pink tracking-widest">
                  {product.category}
                </p>
                <h3 className="text-xl font-serif font-bold text-stone-900 leading-tight">
                  {product.name}
                </h3>
                <p className="text-xs text-stone-500 italic font-accent">
                  {product.tagline}
                </p>
              </div>

              <button
                onClick={onClose}
                className="h-8 w-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-500 transition-all cursor-pointer close-detail-modal"
                id="product-detail-close-btn"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 text-xs text-stone-500 bg-brand-cream/50 p-2 rounded-xl border border-brand-peach/20">
              <div className="flex gap-0.5 text-brand-gold">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="font-bold text-stone-900 ml-1.5">{product.rating}</span>
              <span>({product.reviewsCount} verified reviews)</span>
            </div>

            {/* Price section with optional Wholesale switcher */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Pricing tier:</span>
                <span className="text-[10px] font-bold text-brand-pink bg-pink-50 px-2 py-0.5 rounded uppercase">Jaipur workshop catalog pricing</span>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {/* Retail price card option */}
                <button
                  type="button"
                  onClick={() => setIsWholesale(false)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    !isWholesale
                      ? "border-stone-900 bg-stone-900 text-white"
                      : "border-stone-200 hover:bg-stone-50 text-stone-800"
                  }`}
                  id="modal-pricing-retail"
                >
                  <span className="text-[10px] uppercase font-bold block opacity-80">Retail Standard:</span>
                  <span className="text-base sm:text-lg font-bold">₹{product.price}</span>
                  <span className="block text-[9px] mt-0.5 opacity-90">Free home delivery</span>
                </button>

                {/* Wholesale price card option */}
                <button
                  type="button"
                  onClick={() => setIsWholesale(true)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isWholesale
                      ? "border-brand-pink bg-brand-pink text-white"
                      : "border-stone-200 hover:bg-stone-50 text-stone-800"
                  }`}
                  id="modal-pricing-wholesale"
                >
                  <span className="text-[10px] uppercase font-bold block opacity-80">Wholesale Net:</span>
                  <span className="text-base sm:text-lg font-bold">₹{product.wholesalePrice}</span>
                  <span className="block text-[9px] mt-0.5 opacity-90">Requires min. 10 items or Reseller ID</span>
                </button>
              </div>
            </div>

            {/* Size selection */}
            <div className="space-y-2">
              <p className="text-[10px] uppercase font-bold text-stone-400 tracking-widest block">
                Select Your Size:
              </p>
              <div className="flex gap-1.5 flex-wrap">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`h-9 min-w-9 px-1 rounded-xl text-xs font-bold border transition-all ${
                      currentSize === sz
                        ? "bg-stone-900 border-stone-900 text-white shadow-md"
                        : "border-stone-200 text-stone-700 hover:bg-stone-50"
                    }`}
                    id={`modal-size-${sz}`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-stone-400">Fitting Tip: True to size. Stitched with side comfort margins.</p>
            </div>

            {/* Description Paragraph */}
            <div className="space-y-1">
              <p className="text-[10px] uppercase font-bold text-stone-400 tracking-widest block">
                Heritage Story:
              </p>
              <p className="text-xs text-stone-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Fabric details checklist */}
            <div className="space-y-2">
              <p className="text-[10px] uppercase font-bold text-stone-400 tracking-widest block">
                Technical Specifications & Fit details:
              </p>
              <ul className="text-xs text-stone-600 space-y-1.5 pl-4 list-disc">
                {product.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-6 border-t border-stone-100 space-y-3 shrink-0">
            <div className="flex gap-3">
              <button
                onClick={handleAdd}
                className="flex-1 bg-stone-900 hover:bg-brand-pink text-white font-bold text-xs py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                id="modal-add-to-suitcase-btn"
              >
                {added ? (
                  <>
                    <Check className="h-4.5 w-4.5 text-emerald-400" />
                    <span>Added to Suitcase!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4.5 w-4.5" />
                    <span>{isWholesale ? "Add Wholesale Carton" : "Add to Suitcase"}</span>
                  </>
                )}
              </button>

              <a
                href={getWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-1 active:scale-95"
                id="modal-whatsapp-inquiry-btn"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span className="hidden sm:inline">Ask over WhatsApp</span>
              </a>
            </div>

            <div className="flex items-center justify-between text-[11px] text-stone-400 px-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-gold" />
                <span>Original Sanganeri Tagged</span>
              </span>
              <span>Estimated international customs cargo ready: 24 hrs</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
