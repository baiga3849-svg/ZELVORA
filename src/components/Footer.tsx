import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { Logo } from './Logo';
import { useStore } from '../context/StoreContext';
import { Category } from '../types';

export const Footer: React.FC = () => {
  const {
    brandName,
    tagline,
    contactNumber,
    contactEmail,
    whatsAppUrl,
    currentUser,
    setCurrentPage,
    setSelectedCategory,
    addToast
  } = useStore();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    addToast('VIP Voucher Unlocked!', 'Use promo code "ZELVORA10" at checkout for 10% OFF.', 'success');
  };

  const handleNav = (page: 'home' | 'shop' | 'about' | 'contact' | 'track' | 'admin', category?: Category) => {
    if (category) {
      setSelectedCategory(category);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="zelvora-footer" className="bg-[#0D0D0D] text-white/70 border-t border-white/10 pt-16 pb-12 mt-20 relative overflow-hidden">
      {/* Decorative Gold Ambient Blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[#D4AF37]/5 blur-3xl pointer-events-none" />

      {/* Trust Badges Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 border-b border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-4 p-5 bg-[#151515] border border-white/10 rounded-sm">
            <div className="p-2.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-sm shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Fast Express Delivery</h4>
              <p className="text-xs text-white/40 mt-1 leading-relaxed">Swift 2–4 day insured nationwide dispatch to your doorstep.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-[#151515] border border-white/10 rounded-sm">
            <div className="p-2.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-sm shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Cash on Delivery</h4>
              <p className="text-xs text-white/40 mt-1 leading-relaxed">Pay conveniently at your door after physical inspection.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-[#151515] border border-white/10 rounded-sm">
            <div className="p-2.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-sm shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">7-Day Replacement</h4>
              <p className="text-xs text-white/40 mt-1 leading-relaxed">Hassle-free replacement guarantee on any manufacturing defect.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-[#151515] border border-white/10 rounded-sm">
            <div className="p-2.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-sm shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">24/7 VIP Concierge</h4>
              <p className="text-xs text-white/40 mt-1 leading-relaxed">Direct WhatsApp support with real product specialists.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Information */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-5">
            <Logo size="lg" showTagline={true} variant="light" />
            <p className="text-xs text-white/50 max-w-sm leading-relaxed font-light">
              ZELVORA is an international boutique direct dropshipping network offering world-class luxury lifestyle essentials, precision electronics, and artisan leather goods.
            </p>

            {/* Official Contact Card */}
            <div className="space-y-3 pt-2">
              <a
                id="footer-contact-phone"
                href={`https://wa.me/923379676813`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-xs text-white/70 hover:text-[#D4AF37] transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500/20">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[10px] text-white/40 block uppercase font-medium tracking-wider">WhatsApp / Call Support</span>
                  <span className="font-semibold text-white group-hover:text-[#D4AF37]">{contactNumber}</span>
                </div>
              </a>

              <a
                id="footer-contact-email"
                href={`mailto:${contactEmail}`}
                className="flex items-center gap-3 text-xs text-white/70 hover:text-[#D4AF37] transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center group-hover:bg-[#D4AF37]/20">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[10px] text-white/40 block uppercase font-medium tracking-wider">Customer Support Email</span>
                  <span className="font-semibold text-white group-hover:text-[#D4AF37]">{contactEmail}</span>
                </div>
              </a>
            </div>
          </div>

          {/* Quick Shop Links */}
          <div>
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 font-display">Collections</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => handleNav('shop', 'Luxury Watches')}
                  className="hover:text-[#D4AF37] transition-colors text-white/50"
                >
                  Luxury Watches
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop', 'Audio & Tech')}
                  className="hover:text-[#D4AF37] transition-colors text-white/50"
                >
                  Audio & Hi-Res Tech
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop', 'Leather & Bags')}
                  className="hover:text-[#D4AF37] transition-colors text-white/50"
                >
                  Handmade Leather
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop', 'Smart Living')}
                  className="hover:text-[#D4AF37] transition-colors text-white/50"
                >
                  Smart Living & Ambience
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop', 'Jewelry & Accessories')}
                  className="hover:text-[#D4AF37] transition-colors text-white/50"
                >
                  Jewelry & Moissanite
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service & Help */}
          <div>
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4 font-display">Client Care</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => handleNav('track')}
                  className="hover:text-[#D4AF37] transition-colors text-white/50"
                >
                  Track Order Status
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-[#D4AF37] transition-colors text-white/50"
                >
                  Direct WhatsApp Concierge
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-[#D4AF37] transition-colors text-white/50"
                >
                  Our Heritage & Mission
                </button>
              </li>
              {currentUser?.role === 'admin' && (
                <li>
                  <button
                    onClick={() => handleNav('admin')}
                    className="text-[#D4AF37] hover:text-white font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <span>Admin Management Portal</span>
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Newsletter Box */}
          <div>
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-2 flex items-center gap-1.5 font-display">
              <span>VIP Privilege</span>
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            </h3>
            <p className="text-xs text-white/40 mb-4 leading-relaxed font-light">
              Subscribe for secret drops and receive 10% voucher for your first order.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#D4AF37]" />
                <span>You're in! Use code <strong className="text-white">ZELVORA10</strong></span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    id="newsletter-email-input"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={e => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="w-full bg-[#0A0A0A] border border-white/15 px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <button
                  id="newsletter-submit-btn"
                  type="submit"
                  className="w-full bg-white hover:bg-[#D4AF37] text-black font-bold py-2.5 text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 transition-colors shadow-md"
                >
                  <span>Claim 10% OFF</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Payment Security */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-white/30 uppercase tracking-widest">
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleNav('admin')}
            title="Owner Portal"
            className="p-1 text-white/30 hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
          </button>
          <span>© {new Date().getFullYear()} {brandName} Inc. All rights reserved. {tagline}</span>
        </div>

        {/* Payment & Trust icons */}
        <div className="flex items-center gap-3">
          <span className="px-2 py-1 bg-white/[0.03] border border-white/10 text-white/60">
            Cash on Delivery (COD)
          </span>
          <span className="px-2 py-1 bg-white/[0.03] border border-white/10 text-white/60">
            Insured Logistics
          </span>
          <span className="px-2 py-1 bg-white/[0.03] border border-white/10 text-white/60">
            WhatsApp Checkout
          </span>
        </div>
      </div>
    </footer>
  );
};
