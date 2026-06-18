import React, { useState } from "react";
import { CartItem } from "../types";
import { X, ShoppingBag, Plus, Minus, Trash2, Tag, Truck, Check, HelpCircle, ArrowRight, ArrowLeft, Heart, Sparkles, MessageSquare } from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onSuccessClearCart: () => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onSuccessClearCart
}: CheckoutModalProps) {
  const [step, setStep] = useState(1); // 1 = Review, 2 = Address, 3 = Completed Receipt
  const [coupon, setCoupon] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0); // e.g. 0.1 for 10%
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  const [addressForm, setAddressForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    addressLines: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    deliverySpeed: "Standard (Free)"
  });

  const [paymentMethod, setPaymentMethod] = useState("Cash On Delivery (COD)");
  const [placedOrderId, setPlacedOrderId] = useState("");

  if (!isOpen) return null;

  // Compute pricing totals
  const subtotal = cart.reduce((total, item) => {
    const unitPrice = item.isWholesaleOrder ? item.product.wholesalePrice : item.product.price;
    return total + (unitPrice * item.quantity);
  }, 0);

  const discountAmount = subtotal * appliedDiscount;
  const shippingFee = addressForm.deliverySpeed.includes("DHL Express") ? 1800 : 0;
  const grandTotal = subtotal - discountAmount + shippingFee;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    setCouponSuccess("");
    if (coupon.trim().toUpperCase() === "VASUPRADA10") {
      setAppliedDiscount(0.10);
      setCouponSuccess("VSP10 coupon applied! You saved 10% off your entire order.");
    } else {
      setCouponError("Invalid coupon token! Please use VASUPRADA10 to get 10% off");
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressForm.fullName || !addressForm.phone || !addressForm.addressLines) {
      alert("Please fill in all required shipping fields!");
      return;
    }

    const mockId = `VSP-${Math.floor(Math.random() * 900000 + 100000)}`;
    setPlacedOrderId(mockId);
    setStep(3);
  };

  // Build perfectly formatted itemized summary for external redirections
  const constructWhatsAppSummary = () => {
    let message = `Hello VASUPRADA Team! I want to confirm my order:%0A%0AOrder Reference ID: *${placedOrderId}*%0A%0A*ORDERED PRODUCTS:*%0A`;
    cart.forEach((item, index) => {
      const price = item.isWholesaleOrder ? item.product.wholesalePrice : item.product.price;
      message += `${index + 1}. *${item.product.name}*%0A   - Size: ${item.selectedSize}%0A   - Quantity: ${item.quantity} nos%0A   - Price: ₹${price} (${item.isWholesaleOrder ? "Wholesale" : "Retail"})%0A`;
    });

    message += `%0A*BILLING SUMMARY:*%0A- Subtotal: ₹${subtotal}%0A- Applied Disc: ₹${discountAmount.toFixed(0)}%0A- Logistics: ₹${shippingFee}%0A- *Grand Total Payable: ₹${grandTotal.toFixed(0)}*%0A- Payment Choice: ${paymentMethod}%0A%0A*DELIVERY DETAILS:*%0A- Client Name: ${addressForm.fullName}%0A- Phone No: ${addressForm.phone}%0A- Destination Address: ${addressForm.addressLines}, ${addressForm.city}, ${addressForm.state} - ${addressForm.postalCode}, ${addressForm.country}%0A%0APlease confirm my receipt. Thank you!`;
    return `https://wa.me/919571345283?text=${message}`;
  };

  const handleFinish = () => {
    onSuccessClearCart();
    setStep(1);
    setCoupon("");
    setAppliedDiscount(0);
    setCouponSuccess("");
    setAddressForm({
      fullName: "",
      email: "",
      phone: "",
      addressLines: "",
      city: "",
      state: "",
      postalCode: "",
      country: "India",
      deliverySpeed: "Standard (Free)"
    });
    setPaymentMethod("Cash On Delivery (COD)");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-stone-100 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-stone-900 text-white p-5 flex justify-between items-center relative overflow-hidden shrink-0">
          <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-brand-pink via-brand-peach to-brand-gold" />
          
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-white/10 flex items-center justify-center text-brand-peach">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-serif font-bold text-white tracking-wide">
                Your Luxury Fashion Suitcase
              </h3>
              <p className="text-[10px] text-stone-300">
                {step === 1 ? `Step 1 — Review ${cart.length} Items` : step === 2 ? "Step 2 — Shipping & Logistics" : "Step 3 — Order Receipt Confirmed!"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all cursor-pointer close-modal-btn"
            title="Close Checkout"
            id="checkout-close-btn"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Dynamic step rendering */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* STEP 1: REVIEW THE SUITCASE CART */}
          {step === 1 && (
            <div className="space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-stone-50 flex items-center justify-center text-stone-300">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-stone-900">Your suitcase is empty!</p>
                    <p className="text-xs text-stone-500">Go browse our premium kurtas and dresses collections first.</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="bg-brand-pink text-white text-xs font-semibold px-6 py-3 rounded-full transition-all"
                  >
                    Browse Collections
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Cart Items list */}
                  <div className="space-y-3.5 border-b border-stone-100 pb-5">
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">Ordered Outfits:</p>
                    {cart.map((item, index) => {
                      const unitPrice = item.isWholesaleOrder ? item.product.wholesalePrice : item.product.price;
                      return (
                        <div key={index} className="flex gap-3 bg-stone-50 p-3 rounded-xl border border-stone-200 justify-between items-center">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-14 w-12 rounded-lg object-cover bg-stone-200"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs sm:text-sm font-serif font-serif font-bold text-stone-900 truncate">
                              {item.product.name}
                            </h4>
                            <div className="flex gap-2 flex-wrap text-[10px] items-center pt-0.5">
                              <span className="bg-stone-200 text-stone-700 px-1.5 py-0.5 rounded font-bold uppercase">
                                Size: {item.selectedSize}
                              </span>
                              {item.isWholesaleOrder ? (
                                <span className="bg-brand-pink/10 text-brand-pink px-1.5 py-0.5 rounded font-bold uppercase">
                                  Wholesale Mode
                                </span>
                              ) : (
                                <span className="bg-stone-100 text-stone-500 px-1.5 py-0.5 rounded">
                                  Retail Unit
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Controls of quantity */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) onUpdateQuantity(index, -1);
                              }}
                              className="h-7 w-7 rounded-full bg-white border border-stone-200 hover:border-brand-pink hover:text-brand-pink flex items-center justify-center text-xs"
                              id={`minus-cart-${index}`}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-xs font-bold text-stone-800 w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(index, 1)}
                              className="h-7 w-7 rounded-full bg-white border border-stone-200 hover:border-brand-pink hover:text-brand-pink flex items-center justify-center text-xs"
                              id={`plus-cart-${index}`}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          {/* Price individual */}
                          <div className="text-right pl-2 min-w-16">
                            <p className="text-xs font-bold text-stone-900">₹{unitPrice * item.quantity}</p>
                            <p className="text-[9px] text-stone-400 font-semibold uppercase">₹{unitPrice} ea</p>
                          </div>

                          {/* Remove button */}
                          <button
                            onClick={() => onRemoveItem(index)}
                            className="text-stone-400 hover:text-red-500 p-1.5 rounded transition-all"
                            title="Remove item"
                            id={`remove-cart-${index}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Coupon Codes frame */}
                  <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-2.5">
                    <p className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block">Apply Promo Coupon Voucher:</p>
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Try 'VASUPRADA10' for extra 10% OFF"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        className="bg-white border border-stone-200 focus:border-brand-pink focus:outline-none rounded-xl px-3 py-2 text-xs flex-1 uppercase tracking-widest"
                        id="coupon-code-input"
                      />
                      <button
                        type="submit"
                        className="bg-stone-900 hover:bg-brand-pink text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
                        id="apply-coupon-btn"
                      >
                        Apply Code
                      </button>
                    </form>
                    
                    {couponSuccess && <p className="text-[10px] text-emerald-600 font-extrabold">{couponSuccess}</p>}
                    {couponError && <p className="text-[10px] text-red-500 font-extrabold">{couponError}</p>}
                  </div>

                  {/* Billing Table */}
                  <div className="space-y-1.5 border-t border-stone-100 pt-4 text-xs">
                    <div className="flex justify-between items-center text-stone-500">
                      <span>Products Subtotal:</span>
                      <span className="font-bold text-stone-800">₹{subtotal}</span>
                    </div>

                    {appliedDiscount > 0 && (
                      <div className="flex justify-between items-center text-emerald-600 font-bold">
                        <span>VSP Discount Promotion (10%):</span>
                        <span>- ₹{discountAmount.toFixed(0)}</span>
                      </div>
                    )}

                    <div className="flex justify-between items-center text-stone-500">
                      <span>Logistics & Express Delivery:</span>
                      <span className="text-emerald-600 font-bold">FREE (Sanganer promo)</span>
                    </div>

                    <div className="flex justify-between items-center text-stone-900 font-serif font-bold text-base pt-2 border-t border-dashed border-stone-200">
                      <span>Grand Total Amount Payable:</span>
                      <span className="text-brand-pink">₹{grandTotal}</span>
                    </div>
                  </div>

                  {/* Move to Step 2 Button */}
                  <button
                    onClick={() => setStep(2)}
                    className="w-full bg-stone-900 hover:bg-brand-pink text-white font-semibold text-xs py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer mt-4"
                    id="checkout-step-1-next"
                  >
                    <span>Proceed to Delivery & Registry</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: FILL DELIVERABLES */}
          {step === 2 && (
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">Recipient Delivery Address details:</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Pooja Deshmukh"
                    value={addressForm.fullName}
                    onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none"
                    id="ship-fullname"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">WhatsApp Phone No *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 95713 XXXXX"
                    value={addressForm.phone}
                    onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none"
                    id="ship-phone"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Email Address (Optional)</label>
                  <input
                    type="email"
                    placeholder="pooja@gmail.com"
                    value={addressForm.email}
                    onChange={(e) => setAddressForm({ ...addressForm, email: e.target.value })}
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none"
                    id="ship-email"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Select Country *</label>
                  <select
                    value={addressForm.country}
                    onChange={(e) => setAddressForm({ ...addressForm, country: e.target.value })}
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-white"
                    id="ship-country"
                  >
                    <option value="India">India</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                    <option value="Australia">Australia</option>
                    <option value="Canada">Canada</option>
                    <option value="Malaysia">Malaysia</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Street Name, House No, Landmark *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="57 Diggi Malpura Road, Maruti Colony, Sanganer..."
                  value={addressForm.addressLines}
                  onChange={(e) => setAddressForm({ ...addressForm, addressLines: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none"
                  id="ship-street"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="Jaipur"
                    value={addressForm.city}
                    onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none"
                    id="ship-city"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">State *</label>
                  <input
                    type="text"
                    required
                    placeholder="Rajasthan"
                    value={addressForm.state}
                    onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none"
                    id="ship-state"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Pincode *</label>
                  <input
                    type="text"
                    required
                    placeholder="302029"
                    value={addressForm.postalCode}
                    onChange={(e) => setAddressForm({ ...addressForm, postalCode: e.target.value })}
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:border-brand-pink focus:outline-none"
                    id="ship-pincode"
                  />
                </div>
              </div>

              {/* Delivery Methods */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Delivery Method:</label>
                  <div className="flex flex-col gap-2">
                    <label className="flex items-center gap-2 text-xs bg-stone-50 p-3 rounded-xl border border-stone-200 cursor-pointer">
                      <input
                        type="radio"
                        name="deliverySpeed"
                        checked={addressForm.deliverySpeed === "Standard (Free)"}
                        onChange={() => setAddressForm({ ...addressForm, deliverySpeed: "Standard (Free)" })}
                        id="delivery-standard"
                      />
                      <div>
                        <span className="font-bold">Standard Cargo</span>
                        <span className="block text-[10px] text-stone-400">Takes 2-4 Days (India)</span>
                      </div>
                    </label>

                    {addressForm.country !== "India" && (
                      <label className="flex items-center gap-2 text-xs bg-stone-50 p-3 rounded-xl border border-stone-200 cursor-pointer">
                        <input
                          type="radio"
                          name="deliverySpeed"
                          checked={addressForm.deliverySpeed === "DHL Express Overseas (+₹1800)"}
                          onChange={() => setAddressForm({ ...addressForm, deliverySpeed: "DHL Express Overseas (+₹1800)" })}
                          id="delivery-dhl"
                        />
                        <div>
                          <span className="font-bold">DHL Express Courier (+₹1800)</span>
                          <span className="block text-[10px] text-stone-400">Takes 5-7 Days (Global)</span>
                        </div>
                      </label>
                    )}
                  </div>
                </div>

                {/* Simulated Payment Methods */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Payment Option:</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50"
                    id="checkout-payment-select"
                  >
                    <option value="Cash On Delivery (COD)">Cash On Delivery (COD) / Pay on Unboxing</option>
                    <option value="UPI / PhonePe / Paytm">UPI / GPay / Paytm (Scan Invoice on arrival)</option>
                    <option value="Credit Card / Debit Card">Credit / Debit Card</option>
                    <option value="Wholesale Bank Transfer / NEFT">Wholesale Bank Account Transfer (BN FASHIONS)</option>
                  </select>
                  <p className="text-[10px] text-stone-400">We never collect secret credit pin-codes. Everything is processed safely.</p>
                </div>
              </div>

              {/* Navigation row */}
              <div className="flex gap-4 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 border border-stone-200 text-stone-700 hover:bg-stone-50 text-xs font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
                  id="checkout-back-step-1"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Subtotal Review</span>
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-brand-pink hover:bg-brand-pink/90 text-white text-xs font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
                  id="checkout-place-order-submit"
                >
                  <span>Submit Order Booking</span>
                  <Check className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: ORDER COMPLETED */}
          {step === 3 && (
            <div className="text-center py-8 space-y-6 animate-fade-in-down">
              <div className="mx-auto h-16 w-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-100 shadow-md">
                <Check className="h-8 w-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
                  Sanganeri order Registered!
                </h3>
                <p className="text-xs text-stone-500">
                  Thank you! Your order booking is locked in. Here is your official invoice:
                </p>
              </div>

              {/* Dynamic Invoice Layout */}
              <div className="max-w-md mx-auto bg-stone-50 rounded-2xl border border-stone-200 p-5 text-left text-xs space-y-4">
                <div className="flex justify-between items-center border-b border-stone-200 pb-3">
                  <div>
                    <span className="text-[9px] text-stone-400 font-bold uppercase block">Receipt Order:</span>
                    <span className="font-mono font-bold text-brand-pink text-sm">{placedOrderId}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-stone-400 font-bold uppercase block">Invoice Date:</span>
                    <span className="font-semibold text-stone-700">2026-06-18 (Today)</span>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-1.5 pb-3 border-b border-stone-200">
                  <p className="text-[9px] text-stone-400 font-bold uppercase tracking-wider block">Ordered Outfits Details:</p>
                  {cart.map((item, idx) => {
                    const price = item.isWholesaleOrder ? item.product.wholesalePrice : item.product.price;
                    return (
                      <div key={idx} className="flex justify-between text-stone-700">
                        <span>{item.product.name} (Size: {item.selectedSize}) x{item.quantity}</span>
                        <span className="font-bold">₹{price * item.quantity}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Total */}
                <div className="space-y-1 pt-1.5">
                  <div className="flex justify-between text-stone-500">
                    <span>Products Subtotal:</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>Applied Disc Promotion (10%):</span>
                      <span>- ₹{discountAmount.toFixed(0)}</span>
                    </div>
                  )}
                  {shippingFee > 0 && (
                    <div className="flex justify-between text-stone-500">
                      <span>Express DHL Surcharges:</span>
                      <span>₹{shippingFee}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-stone-900 font-bold pt-2 border-t border-stone-200 text-sm">
                    <span>Grand Total Invoice Amount:</span>
                    <span className="text-brand-pink">₹{grandTotal.toFixed(0)}</span>
                  </div>
                </div>

                {/* Destination */}
                <div className="bg-white p-3 rounded-xl border border-stone-200 text-[11px] text-stone-500 space-y-1 text-left">
                  <p className="font-extrabold uppercase text-[9px] text-stone-400 tracking-wider">Client Shipping Destination:</p>
                  <p className="font-bold text-stone-700">{addressForm.fullName} ({addressForm.phone})</p>
                  <p>{addressForm.addressLines}, {addressForm.city}, {addressForm.state} - {addressForm.postalCode}, {addressForm.country}</p>
                </div>
              </div>

              {/* REDIRECT ROW */}
              <div className="space-y-3">
                <p className="text-xs text-stone-500 max-w-md mx-auto pt-2">
                  * To instantly verify your custom fitting, ask for custom tassels, or fast track packaging, tap below to confirm your invoice summary over Sanganer workshop direct WhatsApp.
                </p>

                <div className="flex flex-col sm:flex-row gap-2 justify-center pt-2">
                  <a
                    href={constructWhatsAppSummary()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-4 px-6 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5"
                    id="whatsapp-confirm-order-btn"
                  >
                    <MessageSquare className="h-4.5 w-4.5" />
                    <span>Confirm Order on WhatsApp</span>
                  </a>

                  <button
                    onClick={handleFinish}
                    className="bg-stone-950 hover:bg-stone-850 text-white text-xs font-semibold py-4 px-6 rounded-xl transition-all"
                    id="finish-order-btn"
                  >
                    <span>Back to Shop Gallery</span>
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
