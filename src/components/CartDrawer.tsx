import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Sparkles,
  Tag,
  ShieldCheck,
  Truck,
  MessageCircle,
  Zap
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    subtotal,
    discountAmount,
    deliveryFee,
    freeShippingThreshold,
    total,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    formatPrice,
    setCurrentPage,
    contactNumber
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setCouponInput('');
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0D0D0D] border-l border-white/10 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#151515]">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-[#D4AF37]/10 text-[#D4AF37] rounded-sm">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white uppercase tracking-widest font-display">Shopping Bag</h3>
                <p className="text-xs text-white/40 font-light">
                  {cart.length} {cart.length === 1 ? 'item' : 'items'} selected
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-white/50 hover:text-white rounded-sm hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="px-5 py-3 bg-[#151515]/60 border-b border-white/10">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-white/70 font-light flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#D4AF37]" />
                {amountToFreeShipping === 0 ? (
                  <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px]">Free Express Delivery Unlocked! 🎉</span>
                ) : (
                  <span>
                    Add <strong className="text-[#D4AF37] font-semibold">{formatPrice(amountToFreeShipping)}</strong> for FREE Shipping
                  </span>
                )}
              </span>
              <span className="text-white/40 font-mono text-[10px]">{Math.round(freeShippingProgress)}%</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#D4AF37] to-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-white/5">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 bg-[#151515] border border-white/10 flex items-center justify-center text-white/30 rounded-sm">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-serif italic font-light text-white text-lg">Your bag is empty</h4>
                  <p className="text-xs text-white/40 mt-1 max-w-xs font-light">
                    Explore our curated collection of luxury watches, hi-res tech, and handcrafted goods.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setCurrentPage('shop');
                  }}
                  className="bg-white hover:bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-sm shadow-lg transition-colors cursor-pointer"
                >
                  Start Exploring
                </button>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.product.id} className="py-4 flex gap-4 items-center">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-sm object-cover border border-white/10 shrink-0 bg-[#151515]"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-xs text-white truncate">
                      {item.product.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-bold text-white text-sm">
                        {formatPrice(item.product.discountPrice)}
                      </span>
                      {item.product.originalPrice > item.product.discountPrice && (
                        <span className="text-[11px] text-white/30 line-through">
                          {formatPrice(item.product.originalPrice)}
                        </span>
                      )}
                    </div>

                    {/* Quantity Stepper */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-white/15 bg-[#151515] rounded-sm overflow-hidden">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-1 text-white/60 hover:text-white hover:bg-white/5 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-1 text-white/60 hover:text-white hover:bg-white/5 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-white/40 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Breakdown & Checkout Action */}
          {cart.length > 0 && (
            <div className="p-5 bg-[#151515] border-t border-white/10 space-y-4">
              {/* Coupon Form */}
              <div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-[#D4AF37]/10 border border-[#D4AF37]/30 p-2.5 rounded-sm text-xs">
                    <div className="flex items-center gap-2 text-[#D4AF37]">
                      <Tag className="w-3.5 h-3.5" />
                      <span>Code <strong>{appliedCoupon}</strong> Applied</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-white/40 hover:text-rose-400 text-xs underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={e => {
                        setCouponInput(e.target.value);
                        setCouponError('');
                      }}
                      placeholder="Promo code (e.g. ZELVORA10)"
                      className="flex-1 bg-[#0A0A0A] border border-white/15 rounded-sm px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                    <button
                      type="submit"
                      className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && <p className="text-[11px] text-rose-400 mt-1">{couponError}</p>}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-white/70 pt-2 border-t border-white/10">
                <div className="flex justify-between">
                  <span className="text-white/40 font-light">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Discount Savings</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-white/40 font-light">Shipping (Cash on Delivery)</span>
                  <span>{deliveryFee === 0 ? <strong className="text-emerald-400">FREE</strong> : formatPrice(deliveryFee)}</span>
                </div>

                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/10">
                  <span className="uppercase tracking-wider text-xs">Total Amount</span>
                  <span className="text-white text-base">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  id="cart-drawer-checkout-btn"
                  onClick={handleProceedToCheckout}
                  className="w-full bg-white hover:bg-[#D4AF37] text-black font-bold py-3.5 rounded-sm text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl transition-colors cursor-pointer"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-[10px] text-center text-white/40 flex items-center justify-center gap-1 uppercase tracking-wider">
                  <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
                  <span>Cash on Delivery • Guaranteed Authentic</span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
