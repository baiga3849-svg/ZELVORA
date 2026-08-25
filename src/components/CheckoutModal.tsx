import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Truck,
  CreditCard,
  Banknote,
  CheckCircle2,
  Lock,
  ArrowRight,
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStore } from '../context/StoreContext';
import { OrderCustomer } from '../types';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    subtotal,
    discountAmount,
    deliveryFee,
    total,
    appliedCoupon,
    formatPrice,
    createOrder,
    currentUser,
    contactNumber
  } = useStore();

  const [formData, setFormData] = useState<OrderCustomer>({
    fullName: currentUser?.name || '',
    phoneNumber: currentUser?.phone || '',
    email: currentUser?.email || '',
    address: '',
    city: 'Karachi',
    postalCode: '',
    notes: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'Card on Delivery' | 'Direct Bank Transfer'>('Cash on Delivery');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  if (!isCheckoutOpen) return null;

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Please enter your full name';
    if (!formData.phoneNumber.trim() || formData.phoneNumber.length < 9) {
      errors.phoneNumber = 'Please enter a valid contact phone number';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.address.trim() || formData.address.length < 8) {
      errors.address = 'Please provide full delivery address (house #, street)';
    }
    if (!formData.city.trim()) errors.city = 'Please specify city';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (cart.length === 0) return;

    setIsSubmitting(true);

    try {
      // Create Order
      const deliveryDays = 3;
      const estDate = new Date();
      estDate.setDate(estDate.getDate() + deliveryDays);

      createOrder({
        customer: formData,
        items: [...cart],
        subtotal,
        discountAmount,
        couponCode: appliedCoupon || undefined,
        deliveryFee,
        totalAmount: total,
        paymentMethod,
        estimatedDelivery: estDate.toISOString().split('T')[0]
      });

      // Confetti celebration
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore if not supported
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOrderViaWhatsApp = () => {
    if (!validate()) return;

    const itemsSummary = cart
      .map(i => `• ${i.product.name} (Qty: ${i.quantity}) - ${formatPrice(i.product.discountPrice * i.quantity)}`)
      .join('\n');

    const msg = `*NEW WHATSAPP DIRECT ORDER - ZELVORA*\n\n` +
      `*Customer:* ${formData.fullName}\n` +
      `*Phone:* ${formData.phoneNumber}\n` +
      `*Email:* ${formData.email}\n` +
      `*Address:* ${formData.address}, ${formData.city}\n` +
      `*Notes:* ${formData.notes || 'None'}\n\n` +
      `*Items in Bag:*\n${itemsSummary}\n\n` +
      `*Subtotal:* ${formatPrice(subtotal)}\n` +
      (discountAmount > 0 ? `*Discount:* -${formatPrice(discountAmount)}\n` : '') +
      `*Delivery Fee:* ${deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}\n` +
      `*Total Amount:* ${formatPrice(total)}\n` +
      `*Payment:* ${paymentMethod}\n\n` +
      `Please confirm my order dispatch. Thank you!`;

    window.open(`https://wa.me/923379676813?text=${encodeURIComponent(msg)}`, '_blank');

    // Also persist order locally
    handlePlaceOrder({ preventDefault: () => {} } as any);
  };

  const citiesList = [
    'Karachi',
    'Lahore',
    'Islamabad',
    'Rawalpindi',
    'Faisalabad',
    'Multan',
    'Peshawar',
    'Quetta',
    'Sialkot',
    'Gujranwala',
    'Hyderabad',
    'Dubai (UAE)',
    'London (UK)',
    'New York (US)',
    'Other International City'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        id="checkout-modal-dialog"
        className="relative w-full max-w-4xl bg-[#0D0D0D] border border-white/15 rounded-sm shadow-2xl overflow-hidden my-8 animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#151515]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-sm">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-sm uppercase tracking-widest text-white font-display">Express Secure Checkout</h2>
              <p className="text-xs text-white/40 font-light">
                Cash on Delivery • Insured Nationwide Dispatch
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-2 text-white/40 hover:text-white rounded-sm hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Shipping Details Form (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0D0D0D]">
            <div>
              <h3 className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[0.25em] mb-4">
                1. Customer & Delivery Address
              </h3>

              <div className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">
                    Full Name *
                  </label>
                  <input
                    id="checkout-fullname"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Lubna Mariyam"
                    className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                  {formErrors.fullName && (
                    <p className="text-[11px] text-rose-400 mt-1">{formErrors.fullName}</p>
                  )}
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">
                      Phone Number (WhatsApp) *
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={formData.phoneNumber}
                      onChange={e => setFormData({ ...formData, phoneNumber: e.target.value })}
                      placeholder="e.g. 03379676813"
                      className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                    {formErrors.phoneNumber && (
                      <p className="text-[11px] text-rose-400 mt-1">{formErrors.phoneNumber}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">
                      Email Address *
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. lubnamariyam33@gmail.com"
                      className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                    {formErrors.email && (
                      <p className="text-[11px] text-rose-400 mt-1">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Complete Street Address */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">
                    Complete Street Address (House/Apartment #, Street, Area) *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                    placeholder="e.g. House 14-A, Street 5, Sector F-8/3"
                    className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                  {formErrors.address && (
                    <p className="text-[11px] text-rose-400 mt-1">{formErrors.address}</p>
                  )}
                </div>

                {/* City & Postal */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">
                      City *
                    </label>
                    <select
                      id="checkout-city"
                      value={formData.city}
                      onChange={e => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      {citiesList.map(c => (
                        <option key={c} value={c} className="bg-[#0A0A0A] text-white">
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">
                      Postal / ZIP Code (Optional)
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      value={formData.postalCode}
                      onChange={e => setFormData({ ...formData, postalCode: e.target.value })}
                      placeholder="e.g. 75500"
                      className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                {/* Order Notes */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">
                    Special Delivery Instructions / Order Notes (Optional)
                  </label>
                  <textarea
                    id="checkout-notes"
                    rows={2}
                    value={formData.notes}
                    onChange={e => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Please call before arrival, deliver after 2 PM..."
                    className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3.5 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="pt-2 border-t border-white/10">
              <h3 className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[0.25em] mb-3">
                2. Select Payment Method
              </h3>

              <div className="space-y-2">
                {/* Cash on Delivery (Primary) */}
                <label
                  onClick={() => setPaymentMethod('Cash on Delivery')}
                  className={`flex items-start gap-3 p-3.5 rounded-sm border cursor-pointer transition-all ${
                    paymentMethod === 'Cash on Delivery'
                      ? 'bg-[#D4AF37]/10 border-[#D4AF37]/60'
                      : 'bg-[#151515] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="mt-0.5">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'Cash on Delivery'}
                      onChange={() => setPaymentMethod('Cash on Delivery')}
                      className="accent-[#D4AF37]"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Banknote className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-bold text-white uppercase tracking-wider">Cash on Delivery (COD)</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 font-bold px-1.5 py-0.5 rounded-sm">
                        RECOMMENDED
                      </span>
                    </div>
                    <p className="text-[11px] text-white/40 mt-1 font-light">
                      Pay in cash directly to courier agent upon physical inspection at your door.
                    </p>
                  </div>
                </label>

                {/* Card on Delivery */}
                <label
                  onClick={() => setPaymentMethod('Card on Delivery')}
                  className={`flex items-start gap-3 p-3.5 rounded-sm border cursor-pointer transition-all ${
                    paymentMethod === 'Card on Delivery'
                      ? 'bg-[#D4AF37]/10 border-[#D4AF37]/60'
                      : 'bg-[#151515] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="mt-0.5">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'Card on Delivery'}
                      onChange={() => setPaymentMethod('Card on Delivery')}
                      className="accent-[#D4AF37]"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-xs font-bold text-white uppercase tracking-wider">POS Card Swipe on Delivery</span>
                    </div>
                    <p className="text-[11px] text-white/40 mt-1 font-light">
                      Courier rider will bring a mobile POS terminal for Visa/Mastercard swipe.
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column: Order Review & Instant Buttons (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-[#151515] flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[0.25em] mb-4">
                Order Summary ({cart.length} items)
              </h3>

              {/* Items preview list */}
              <div className="space-y-3 max-h-56 overflow-y-auto pr-1 divide-y divide-white/5">
                {cart.map(item => (
                  <div key={item.product.id} className="pt-3 first:pt-0 flex items-center gap-3">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-sm object-cover border border-white/10 bg-[#0A0A0A] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-white truncate">{item.product.name}</p>
                      <p className="text-[11px] text-white/40 font-light">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-xs font-bold text-white">
                      {formatPrice(item.product.discountPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Financial calculations */}
              <div className="space-y-2 pt-4 border-t border-white/10 text-xs text-white/70 mt-4">
                <div className="flex justify-between">
                  <span className="text-white/40 font-light">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Coupon Discount</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-white/40 font-light">Shipping</span>
                  <span>{deliveryFee === 0 ? <strong className="text-emerald-400">FREE</strong> : formatPrice(deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/10">
                  <span className="uppercase tracking-wider text-xs">Total Payable:</span>
                  <span className="text-white text-base">{formatPrice(total)}</span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-3 pt-2">
              <button
                id="checkout-confirm-order-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white hover:bg-[#D4AF37] text-black font-bold py-4 px-4 rounded-sm text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-2xl transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isSubmitting ? 'Confirming...' : 'Place Cash on Delivery Order'}</span>
              </button>

              {/* Instant WhatsApp Order Option */}
              <button
                id="checkout-whatsapp-order-btn"
                type="button"
                onClick={handleOrderViaWhatsApp}
                className="w-full bg-[#1F1F1F] hover:bg-[#2B2B2B] border border-white/10 text-white font-bold py-3 px-4 rounded-sm text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>1-Click Order via WhatsApp</span>
              </button>

              <div className="p-3 bg-[#0A0A0A] border border-white/10 rounded-sm text-[11px] text-white/50 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Our representative will confirm your delivery dispatch via WhatsApp ({contactNumber}).</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
