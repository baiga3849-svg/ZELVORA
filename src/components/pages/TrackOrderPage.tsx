import React, { useState } from 'react';
import {
  Search,
  Truck,
  CheckCircle2,
  Clock,
  Package,
  MapPin,
  Calendar,
  MessageCircle,
  AlertCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Order } from '../../types';

export const TrackOrderPage: React.FC = () => {
  const { orders, formatPrice, contactNumber, setCurrentPage, setSelectedProductId } = useStore();

  const [searchCode, setSearchCode] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCode.trim()) return;

    const term = searchCode.trim().toLowerCase();
    const found = orders.find(
      o => o.orderNumber.toLowerCase() === term ||
           o.customer.phoneNumber.includes(term) ||
           o.customer.email.toLowerCase() === term
    );

    setSearchedOrder(found || null);
    setHasSearched(true);
  };

  const stages = [
    { title: 'Order Placed', desc: 'Received in system', key: 'Pending' },
    { title: 'Order Confirmed', desc: 'Quality inspected', key: 'Confirmed' },
    { title: 'Dispatched & Shipped', desc: 'Handed to express courier', key: 'Shipped' },
    { title: 'Delivered', desc: 'Successfully received', key: 'Delivered' }
  ];

  const getStageIndex = (status: string) => {
    if (status === 'Pending') return 0;
    if (status === 'Confirmed') return 1;
    if (status === 'Shipped') return 2;
    if (status === 'Delivered') return 3;
    return -1; // Cancelled
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1 rounded-sm text-[#D4AF37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Truck className="w-3.5 h-3.5" />
            <span>Live Dispatch Telemetry</span>
          </div>
          <h1
            className="text-3xl sm:text-4xl font-serif italic font-light text-white tracking-tight"
          >
            Track Your ZELVORA Order
          </h1>
          <p className="text-xs sm:text-sm text-white/50 max-w-lg mx-auto font-light">
            Enter your 8-digit Order Reference ID (e.g. <strong className="text-[#D4AF37] font-mono">ZLV-88310</strong>) or contact phone number to view real-time status.
          </p>
        </div>

        {/* Tracking Search Input */}
        <form onSubmit={handleTrack} className="p-2 rounded-sm bg-[#151515] border border-white/15 flex flex-col sm:flex-row gap-2 shadow-2xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-white/40 absolute left-4 top-3.5" />
            <input
              type="text"
              required
              value={searchCode}
              onChange={e => setSearchCode(e.target.value)}
              placeholder="Enter Order ID (ZLV-...) or WhatsApp Phone Number"
              className="w-full bg-transparent pl-11 pr-4 py-3 text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none font-mono"
            />
          </div>
          <button
            type="submit"
            className="bg-white hover:bg-[#D4AF37] text-black font-bold px-6 py-3 rounded-sm text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
          >
            <span>Track Order</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Recent Sample Lookup shortcuts if available */}
        {orders.length > 0 && !hasSearched && (
          <div className="p-4 rounded-sm bg-[#151515]/60 border border-white/10 text-xs space-y-2 text-center">
            <span className="text-white/40 uppercase tracking-widest font-semibold text-[10px]">
              Quick Demo Tracking IDs:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {orders.slice(0, 3).map(o => (
                <button
                  key={o.id}
                  onClick={() => {
                    setSearchCode(o.orderNumber);
                    setSearchedOrder(o);
                    setHasSearched(true);
                  }}
                  className="bg-[#0A0A0A] hover:bg-[#202020] text-[#D4AF37] font-mono px-3 py-1 rounded-sm border border-white/10 transition-colors text-xs cursor-pointer"
                >
                  {o.orderNumber} ({o.customer.fullName})
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results */}
        {hasSearched && (
          <div>
            {!searchedOrder ? (
              <div className="p-8 text-center bg-[#151515] border border-white/10 rounded-sm space-y-3">
                <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
                <h3 className="text-base font-serif italic font-light text-white">Order Not Found</h3>
                <p className="text-xs text-white/50 max-w-md mx-auto font-light">
                  We couldn't locate an order with identifier "{searchCode}". Please double check your order number or reach out to our WhatsApp support.
                </p>
                <a
                  href={`https://wa.me/923379676813?text=${encodeURIComponent(`Hi ZELVORA! Can you check status for my order? Query: ${searchCode}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0A0A0A] hover:bg-[#202020] border border-white/15 text-white font-bold px-4 py-2 rounded-sm text-xs uppercase tracking-wider transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Check via WhatsApp ({contactNumber})</span>
                </a>
              </div>
            ) : (
              <div className="p-6 sm:p-8 rounded-sm bg-[#151515] border border-white/10 space-y-8 shadow-2xl">
                {/* Top Order Badge Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">
                      Order Reference
                    </span>
                    <h2 className="text-xl sm:text-2xl font-mono font-black text-[#D4AF37]">
                      {searchedOrder.orderNumber}
                    </h2>
                    <p className="text-xs text-white/50 mt-0.5 font-light">
                      Placed on {new Date(searchedOrder.createdAt).toLocaleDateString()} by {searchedOrder.customer.fullName}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/50">Status:</span>
                    <span
                      className={`px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider ${
                        searchedOrder.status === 'Confirmed'
                          ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                          : searchedOrder.status === 'Shipped'
                            ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30'
                            : searchedOrder.status === 'Delivered'
                              ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                              : searchedOrder.status === 'Cancelled'
                                ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                                : 'bg-white/5 text-white/70 border border-white/10'
                      }`}
                    >
                      {searchedOrder.status}
                    </span>
                  </div>
                </div>

                {/* Progress Stepper Bar */}
                {searchedOrder.status !== 'Cancelled' ? (
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                      Live Delivery Progress
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {stages.map((stage, idx) => {
                        const currentStageIdx = getStageIndex(searchedOrder.status);
                        const isCompleted = idx <= currentStageIdx;
                        const isCurrent = idx === currentStageIdx;

                        return (
                          <div
                            key={stage.key}
                            className={`p-4 rounded-sm border transition-all ${
                              isCurrent
                                ? 'bg-[#D4AF37]/10 border-[#D4AF37]/50 ring-1 ring-[#D4AF37]/20'
                                : isCompleted
                                  ? 'bg-[#0D0D0D] border-white/15 text-white'
                                  : 'bg-[#0A0A0A] border-white/5 text-white/30'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-mono font-bold">0{idx + 1}</span>
                              {isCompleted ? (
                                <CheckCircle2 className={`w-4 h-4 ${isCurrent ? 'text-[#D4AF37]' : 'text-emerald-400'}`} />
                              ) : (
                                <Clock className="w-4 h-4 text-white/20" />
                              )}
                            </div>
                            <h4 className="font-serif italic font-light text-sm text-white">{stage.title}</h4>
                            <p className="text-[11px] text-white/50 mt-0.5 font-light">{stage.desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-sm bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                    This order was cancelled. Please contact support if this was in error.
                  </div>
                )}

                {/* Order Summary & Delivery Address */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  {/* Delivery Location */}
                  <div className="p-4 rounded-sm bg-[#0A0A0A] border border-white/10 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-white uppercase tracking-wider text-[11px]">
                      <MapPin className="w-4 h-4 text-[#D4AF37]" />
                      <span>Destination</span>
                    </div>
                    <p className="text-white/80">
                      <strong>{searchedOrder.customer.fullName}</strong> ({searchedOrder.customer.phoneNumber})
                    </p>
                    <p className="text-white/50 font-light">
                      {searchedOrder.customer.address}, {searchedOrder.customer.city}
                    </p>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-white/50">
                      <span>Payment:</span>
                      <strong className="text-emerald-400">{searchedOrder.paymentMethod}</strong>
                    </div>
                  </div>

                  {/* Purchased Items List */}
                  <div className="p-4 rounded-sm bg-[#0A0A0A] border border-white/10 space-y-3">
                    <div className="flex items-center gap-2 font-bold text-white uppercase tracking-wider text-[11px]">
                      <Package className="w-4 h-4 text-[#D4AF37]" />
                      <span>Ordered Items ({searchedOrder.items.length})</span>
                    </div>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {searchedOrder.items.map(item => (
                        <div key={item.product.id} className="flex items-center justify-between">
                          <span className="text-white/80 truncate max-w-[180px]">
                            {item.product.name} (x{item.quantity})
                          </span>
                          <span className="font-bold text-[#D4AF37]">
                            {formatPrice(item.product.discountPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between font-bold">
                      <span className="text-white/70">Total COD Amount:</span>
                      <span className="text-[#D4AF37] text-sm font-serif">{formatPrice(searchedOrder.totalAmount)}</span>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Update Link */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-white/50 font-light">
                    Need instant delivery rider contact?
                  </span>
                  <a
                    href={`https://wa.me/923379676813?text=${encodeURIComponent(`Hi ZELVORA! Please send courier rider updates for my Order #${searchedOrder.orderNumber}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#0A0A0A] hover:bg-[#202020] border border-white/15 text-white font-bold px-5 py-2.5 rounded-sm text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
