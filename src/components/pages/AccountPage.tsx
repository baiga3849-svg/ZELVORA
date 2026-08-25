import React from 'react';
import {
  User,
  Package,
  Heart,
  ShieldCheck,
  LogOut,
  Sparkles,
  ShoppingBag,
  Clock,
  ArrowRight,
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../ProductCard';

export const AccountPage: React.FC = () => {
  const {
    currentUser,
    logout,
    orders,
    products,
    wishlist,
    formatPrice,
    setCurrentPage,
    setIsAuthModalOpen,
    setSelectedProductId
  } = useStore();

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center p-8 rounded-sm bg-[#151515] border border-white/10 space-y-6">
          <div className="w-16 h-16 rounded-sm bg-[#0A0A0A] border border-white/15 flex items-center justify-center mx-auto text-[#D4AF37]">
            <User className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-serif italic font-light text-white">VIP Membership Portal</h2>
            <p className="text-xs text-white/50 mt-1 font-light">
              Sign in to view your orders, saved luxury pieces, and personalized concierge benefits.
            </p>
          </div>
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="w-full bg-white hover:bg-[#D4AF37] text-black font-bold py-3 rounded-sm text-xs uppercase tracking-widest transition-colors cursor-pointer"
          >
            Sign In / Register
          </button>
        </div>
      </div>
    );
  }

  // Find wishlist products
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  // User's matching orders
  const userOrders = orders.filter(
    o => o.customer.email.toLowerCase() === currentUser.email.toLowerCase() ||
         (currentUser.phone && o.customer.phoneNumber.includes(currentUser.phone))
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* User Banner */}
        <div className="p-6 sm:p-8 rounded-sm bg-[#151515] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-sm bg-white/5 border border-white/15 text-[#D4AF37] flex items-center justify-center font-serif text-2xl">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-serif italic font-light text-white tracking-tight">
                  {currentUser.name}
                </h1>
                {currentUser.role === 'admin' && (
                  <span className="bg-[#D4AF37] text-black text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                    Admin
                  </span>
                )}
              </div>
              <p className="text-xs text-white/50 font-light">{currentUser.email}</p>
              {currentUser.phone && (
                <p className="text-xs text-white/40 font-mono mt-0.5">{currentUser.phone}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {currentUser.role === 'admin' && (
              <button
                onClick={() => setCurrentPage('admin')}
                className="bg-white hover:bg-[#D4AF37] text-black font-bold px-4 py-2 rounded-sm text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </button>
            )}

            <button
              onClick={logout}
              className="p-2.5 rounded-sm bg-[#0A0A0A] hover:bg-rose-500/20 hover:text-rose-400 text-white/60 border border-white/10 transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Section 1: Order History */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="text-lg font-serif italic font-light text-white tracking-tight">
                Your Order History ({userOrders.length})
              </h2>
            </div>
            <button
              onClick={() => setCurrentPage('track')}
              className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Track Live Delivery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {userOrders.length === 0 ? (
            <div className="p-8 text-center bg-[#151515] border border-white/10 rounded-sm space-y-2">
              <ShoppingBag className="w-8 h-8 text-white/20 mx-auto" />
              <p className="text-xs text-white/50 font-light">You have not placed any orders yet.</p>
              <button
                onClick={() => setCurrentPage('shop')}
                className="bg-white hover:bg-[#D4AF37] text-black font-bold px-4 py-2 rounded-sm text-xs uppercase tracking-widest mt-2 cursor-pointer transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {userOrders.map(order => (
                <div
                  key={order.id}
                  className="p-5 rounded-sm bg-[#151515] border border-white/10 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-[#D4AF37]">{order.orderNumber}</span>
                      <span className="text-white/40">{new Date(order.createdAt).toLocaleDateString()}</span>
                      <span className="bg-[#0A0A0A] text-white/70 px-2 py-0.5 rounded-sm border border-white/10 font-medium text-[11px]">
                        {order.paymentMethod}
                      </span>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-sm text-xs font-bold uppercase ${
                        order.status === 'Confirmed'
                          ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                          : order.status === 'Shipped'
                            ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30'
                            : order.status === 'Delivered'
                              ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                              : 'bg-white/5 text-white/70 border border-white/10'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-2">
                      {order.items.map(item => (
                        <div key={item.product.id} className="flex items-center justify-between">
                          <span className="text-white/80 truncate max-w-xs">{item.product.name} (x{item.quantity})</span>
                          <span className="font-bold text-[#D4AF37]">{formatPrice(item.product.discountPrice * item.quantity)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col justify-between sm:items-end border-t sm:border-t-0 sm:border-l border-white/10 pt-3 sm:pt-0 sm:pl-4">
                      <div>
                        <span className="text-white/40 block text-[11px]">Total COD Payable:</span>
                        <span className="text-base font-bold text-[#D4AF37] font-serif">{formatPrice(order.totalAmount)}</span>
                      </div>

                      <a
                        href={`https://wa.me/923379676813?text=${encodeURIComponent(`Hi ZELVORA! Checking status for my order ${order.orderNumber}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-400 hover:text-emerald-300 text-xs font-semibold flex items-center gap-1 mt-2"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp Delivery Rider</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section 2: Saved Wishlist */}
        <div className="space-y-4 pt-6 border-t border-white/10">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-current" />
            <h2 className="text-lg font-serif italic font-light text-white tracking-tight">
              Saved Pieces in Wishlist ({wishlistProducts.length})
            </h2>
          </div>

          {wishlistProducts.length === 0 ? (
            <p className="text-xs text-white/40 font-light">
              Your wishlist is currently empty. Click the heart icon on any product to save it here.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
