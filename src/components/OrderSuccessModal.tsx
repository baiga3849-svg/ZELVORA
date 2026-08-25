import React from 'react';
import {
  CheckCircle2,
  X,
  Printer,
  MessageCircle,
  Truck,
  Package,
  Calendar,
  MapPin,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const OrderSuccessModal: React.FC = () => {
  const {
    latestOrder,
    isOrderSuccessOpen,
    setIsOrderSuccessOpen,
    setCurrentPage,
    formatPrice,
    contactNumber
  } = useStore();

  if (!isOrderSuccessOpen || !latestOrder) return null;

  const order = latestOrder;

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppStatus = () => {
    const msg = `Hi ZELVORA! I just placed Order *${order.orderNumber}* for *${formatPrice(order.totalAmount)}*. Customer name: *${order.customer.fullName}*. Please share dispatch update.`;
    window.open(`https://wa.me/923379676813?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        id="order-success-modal-dialog"
        className="relative w-full max-w-2xl bg-[#0A0A0A] border border-white/15 rounded-sm shadow-2xl overflow-hidden my-8 animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="bg-[#151515] border-b border-white/10 p-6 sm:p-8 text-white text-center relative">
          <button
            onClick={() => setIsOrderSuccessOpen(false)}
            className="absolute top-4 right-4 text-white/40 hover:text-white p-1 rounded-sm transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 bg-[#0A0A0A] border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-3 shadow-xl">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h2 className="text-xl sm:text-2xl font-serif italic font-light tracking-tight text-white">
            Order Confirmed Successfully!
          </h2>
          <p className="text-xs sm:text-sm text-white/50 mt-1 font-light">
            Thank you, {order.customer.fullName}. Your Cash on Delivery order is being prepared.
          </p>
        </div>

        {/* Order Details Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Order Snapshot Card */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-sm bg-[#151515] border border-white/10 text-xs">
            <div>
              <span className="text-white/40 block uppercase font-medium text-[10px] tracking-wider">Order ID</span>
              <span className="font-bold text-[#D4AF37] font-mono text-sm">{order.orderNumber}</span>
            </div>
            <div>
              <span className="text-white/40 block uppercase font-medium text-[10px] tracking-wider">Estimated Delivery</span>
              <span className="font-semibold text-white/80">{order.estimatedDelivery}</span>
            </div>
            <div>
              <span className="text-white/40 block uppercase font-medium text-[10px] tracking-wider">Payment Method</span>
              <span className="font-semibold text-emerald-400">{order.paymentMethod}</span>
            </div>
            <div>
              <span className="text-white/40 block uppercase font-medium text-[10px] tracking-wider">Total Amount</span>
              <span className="font-bold text-[#D4AF37] font-serif text-sm">{formatPrice(order.totalAmount)}</span>
            </div>
          </div>

          {/* Delivery Address & Customer details */}
          <div className="p-4 rounded-sm bg-[#151515] border border-white/10 text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold text-white uppercase tracking-wider text-[11px]">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Delivery Destination</span>
            </div>
            <p className="text-white/80">
              <strong className="text-white">{order.customer.fullName}</strong> ({order.customer.phoneNumber})
            </p>
            <p className="text-white/50 leading-relaxed font-light">
              {order.customer.address}, {order.customer.city} {order.customer.postalCode ? ` - ${order.customer.postalCode}` : ''}
            </p>
            {order.customer.notes && (
              <p className="text-white/40 italic pt-1 border-t border-white/10 font-light">
                Notes: "{order.customer.notes}"
              </p>
            )}
          </div>

          {/* Purchased Items List */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
              Items ({order.items.length})
            </h4>
            <div className="divide-y divide-white/10 max-h-44 overflow-y-auto">
              {order.items.map(item => (
                <div key={item.product.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-10 h-10 rounded-sm object-cover border border-white/10"
                    />
                    <div>
                      <p className="font-semibold text-white/90 truncate max-w-xs">{item.product.name}</p>
                      <p className="text-white/40 text-[11px]">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold text-[#D4AF37]">
                    {formatPrice(item.product.discountPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              id="order-success-whatsapp-btn"
              onClick={handleWhatsAppStatus}
              className="w-full bg-[#151515] hover:bg-[#202020] border border-white/15 text-white font-bold py-3 rounded-sm text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Get WhatsApp Updates</span>
            </button>

            <button
              id="order-success-print-btn"
              onClick={handlePrint}
              className="w-full bg-[#151515] hover:bg-[#202020] text-white/80 hover:text-white font-semibold py-3 rounded-sm text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/10 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#D4AF37]" />
              <span>Print Order Receipt</span>
            </button>
          </div>

          <button
            onClick={() => {
              setIsOrderSuccessOpen(false);
              setCurrentPage('shop');
            }}
            className="w-full text-center text-xs text-[#D4AF37] hover:underline font-semibold py-2 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Continue Shopping on ZELVORA</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
