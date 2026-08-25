import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
  Award,
  Globe2,
  Phone,
  Mail,
  Heart,
  MessageCircle
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Logo } from '../Logo';

export const AboutPage: React.FC = () => {
  const { brandName, brandTagline, contactNumber, contactEmail, setCurrentPage } = useStore();

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="flex justify-center mb-2">
            <Logo size="lg" showTagline={false} variant="light" />
          </div>
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-sm text-[#D4AF37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The ZELVORA Heritage</span>
          </div>
          <h1
            className="text-3xl sm:text-5xl font-serif italic font-light text-white tracking-tight"
          >
            Crafting Luxury For The Discerning Mind
          </h1>
          <p className="text-sm sm:text-base text-white/60 font-light leading-relaxed">
            Founded with a singular conviction: luxury should not be gated behind extreme markups.
            {brandName} curates world-class chronographs, bespoke leather goods, audiophile gear, and lifestyle artifacts directly from master craftsmen to your doorstep.
          </p>
        </div>

        {/* Brand Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-sm bg-[#151515] border border-white/10 space-y-3">
            <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 text-[#D4AF37] flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif italic font-light text-white text-lg">Artisan Precision</h3>
            <p className="text-xs text-white/50 font-light leading-relaxed">
              Every single product in our catalog passes rigorous 100-point multi-stage quality inspections before final dispatch.
            </p>
          </div>

          <div className="p-6 rounded-sm bg-[#151515] border border-white/10 space-y-3">
            <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 text-[#D4AF37] flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-serif italic font-light text-white text-lg">Nationwide Express COD</h3>
            <p className="text-xs text-white/50 font-light leading-relaxed">
              We offer risk-free Cash on Delivery across Pakistan and international courier routes with end-to-end tracking.
            </p>
          </div>

          <div className="p-6 rounded-sm bg-[#151515] border border-white/10 space-y-3">
            <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 text-[#D4AF37] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif italic font-light text-white text-lg">7-Day Guarantee</h3>
            <p className="text-xs text-white/50 font-light leading-relaxed">
              Hassle-free replacement policy if your received piece has any defect or discrepancy from our promises.
            </p>
          </div>
        </div>

        {/* Visual Story Banner */}
        <div className="relative rounded-sm overflow-hidden border border-white/10 bg-[#121212] p-8 sm:p-12 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2
              className="text-2xl sm:text-3xl font-serif italic font-light text-white tracking-tight"
            >
              Direct-to-Consumer Excellence
            </h2>
            <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
              By cutting out unnecessary intermediaries, retail markups, and excessive overhead, ZELVORA delivers premier luxury goods with up to 50% true savings passed directly to you.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setCurrentPage('shop')}
                className="bg-white hover:bg-[#D4AF37] text-black font-bold px-6 py-3 rounded-sm text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                Explore Collection
              </button>

              <a
                href={`https://wa.me/923379676813?text=${encodeURIComponent('Hi ZELVORA! I would like to speak with your luxury concierge.')}`}
                target="_blank"
                rel="noreferrer"
                className="bg-[#151515] hover:bg-[#202020] border border-white/15 text-white font-bold px-6 py-3 rounded-sm text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Strip */}
        <div className="p-6 rounded-sm bg-[#151515] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-sm bg-[#0A0A0A] border border-white/10 text-[#D4AF37]">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <span className="text-white/40 block text-[10px] uppercase tracking-wider">Direct Support Hotline & WhatsApp</span>
              <strong className="text-white text-sm">{contactNumber}</strong>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 rounded-sm bg-[#0A0A0A] border border-white/10 text-[#D4AF37]">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-white/40 block text-[10px] uppercase tracking-wider">VIP Customer Inquiries</span>
              <strong className="text-white text-sm">{contactEmail}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
