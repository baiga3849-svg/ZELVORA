import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award,
  ShieldCheck,
  Truck,
  RotateCcw,
  Star,
  Zap,
  MessageCircle,
  Clock,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { HeroSection } from '../HeroSection';
import { PromoVideoSection } from '../PromoVideoSection';
import { ProductCard } from '../ProductCard';
import { Category } from '../../types';

export const HomePage: React.FC = () => {
  const {
    products,
    setCurrentPage,
    setSelectedCategory,
    formatPrice,
    contactNumber,
    brandName
  } = useStore();

  const [activeTab, setActiveTab] = useState<'trending' | 'new-arrivals' | 'best-sellers'>('trending');

  const categories: { title: Category; image: string; tag: string }[] = [
    {
      title: 'Luxury Watches',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop',
      tag: 'Automatic & Chrono'
    },
    {
      title: 'Audio & Tech',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
      tag: 'Studio Audiophile'
    },
    {
      title: 'Leather & Bags',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop',
      tag: 'Full-Grain Artisanal'
    },
    {
      title: 'Smart Living',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=800&auto=format&fit=crop',
      tag: 'Modern Interior'
    }
  ];

  // Filtered lists for the interactive tabs
  const tabProducts = products.filter(p => {
    if (activeTab === 'new-arrivals') return p.isNewArrival;
    if (activeTab === 'best-sellers') return p.isBestSeller;
    return p.isFeatured;
  }).slice(0, 6);

  const featuredWatch = products.find(p => p.category === 'Luxury Watches') || products[0];

  return (
    <div className="bg-[#0A0A0A] text-white space-y-16 pb-16">
      {/* 1. Hero Video Banner */}
      <HeroSection />

      {/* 2. Trust Assurance Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-[#151515] border border-white/10 rounded-sm shadow-xl">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-sm shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white uppercase tracking-wider">Cash on Delivery</h4>
              <p className="text-[11px] text-white/40">Pay at doorstep across Pakistan</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-sm shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white uppercase tracking-wider">100% Authentic</h4>
              <p className="text-[11px] text-white/40">Direct artisan manufacturing</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-sm shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white uppercase tracking-wider">7-Day Replacement</h4>
              <p className="text-[11px] text-white/40">Zero-risk hassle-free returns</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-sm shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white uppercase tracking-wider">WhatsApp VIP Support</h4>
              <p className="text-[11px] text-white/40">{contactNumber}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Curated Categories Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.3em] block mb-1">
              Curated Collections
            </span>
            <h2
              className="text-2xl sm:text-4xl font-serif italic font-light text-white tracking-tight"
            >
              Explore By Category
            </h2>
          </div>

          <button
            onClick={() => {
              setSelectedCategory('All');
              setCurrentPage('shop');
            }}
            className="text-xs font-bold text-[#D4AF37] hover:text-white flex items-center gap-1 uppercase tracking-widest group transition-colors"
          >
            <span>View All Categories</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(cat => (
            <div
              key={cat.title}
              onClick={() => {
                setSelectedCategory(cat.title);
                setCurrentPage('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group relative h-80 rounded-sm overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all cursor-pointer shadow-lg hover:shadow-[#D4AF37]/5"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-6 space-y-1">
                <span className="text-[9px] font-bold text-[#D4AF37] uppercase tracking-[0.25em]">
                  {cat.tag}
                </span>
                <h3
                  className="text-xl font-serif italic font-light text-white tracking-tight group-hover:text-[#D4AF37] transition-colors"
                >
                  {cat.title}
                </h3>
                <div className="pt-2 flex items-center text-xs font-bold uppercase tracking-widest text-white/70 group-hover:text-white gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Shop Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Tabbed Product Showcase (Trending / New Arrivals / Best Sellers) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-2 border-b border-white/10">
          <div>
            <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[0.3em]">
              Exclusive Drops
            </span>
            <h2
              className="text-2xl sm:text-4xl font-serif italic font-light text-white tracking-tight mt-1"
            >
              Featured Masterpieces
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex items-center p-1 rounded-sm bg-[#151515] border border-white/10">
            <button
              onClick={() => setActiveTab('trending')}
              className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'trending'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              Trending Now
            </button>
            <button
              onClick={() => setActiveTab('new-arrivals')}
              className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'new-arrivals'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              New Arrivals
            </button>
            <button
              onClick={() => setActiveTab('best-sellers')}
              className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'best-sellers'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              Best Sellers
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tabProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => {
              setSelectedCategory('All');
              setCurrentPage('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-[#151515] hover:bg-white text-white hover:text-black border border-white/15 font-bold px-8 py-3.5 rounded-sm text-xs uppercase tracking-widest transition-all shadow-lg"
          >
            Explore Complete {brandName} Catalog ({products.length}+ Items)
          </button>
        </div>
      </div>

      {/* 5. Promotional Video Section */}
      <PromoVideoSection />

      {/* 6. Spotlight Deal of the Week */}
      {featuredWatch && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-sm overflow-hidden bg-[#151515] border border-white/10 p-8 sm:p-12 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left text */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.25em]">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>Spotlight Flash Deal • Limited Stock</span>
                </div>

                <h2
                  className="text-3xl sm:text-5xl font-serif italic font-light text-white tracking-tight"
                >
                  {featuredWatch.name}
                </h2>

                <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed max-w-xl">
                  {featuredWatch.description}
                </p>

                <div className="flex items-baseline gap-4 pt-2">
                  <span className="text-3xl sm:text-4xl font-bold text-white">
                    {formatPrice(featuredWatch.discountPrice)}
                  </span>
                  <span className="text-base text-white/40 line-through font-normal">
                    {formatPrice(featuredWatch.originalPrice)}
                  </span>
                  <span className="bg-emerald-500/10 text-emerald-400 font-bold text-xs px-2.5 py-1 rounded-sm border border-emerald-500/20">
                    Save {featuredWatch.discountPercentage}%
                  </span>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => {
                      setCurrentPage('product-detail');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-white text-black hover:bg-[#D4AF37] font-bold px-8 py-3.5 rounded-sm text-xs uppercase tracking-widest shadow-xl transition-colors cursor-pointer"
                  >
                    Claim Spotlight Deal
                  </button>

                  <a
                    href={`https://wa.me/923379676813?text=${encodeURIComponent(`Hi ZELVORA! I want to order the Spotlight Deal: ${featuredWatch.name} for ${formatPrice(featuredWatch.discountPrice)} with Cash on Delivery.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#1C1C1C] hover:bg-[#252525] border border-white/10 text-white font-bold px-6 py-3.5 rounded-sm text-xs uppercase tracking-widest flex items-center gap-2 transition-colors shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>Order via WhatsApp ({contactNumber})</span>
                  </a>
                </div>
              </div>

              {/* Right Image */}
              <div className="lg:col-span-5 flex justify-center">
                <img
                  src={featuredWatch.images[0]}
                  alt={featuredWatch.name}
                  className="w-full max-w-sm rounded-sm object-cover border border-white/10 shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. Verified VIP Testimonials */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[0.3em]">
            Client Accolades
          </span>
          <h2
            className="text-2xl sm:text-4xl font-serif italic font-light text-white tracking-tight"
          >
            Endorsed by Connoisseurs
          </h2>
          <p className="text-xs text-white/50 font-light">
            Hear from our discerning clientele who demand uncompromised aesthetics and prompt Cash on Delivery dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-sm bg-[#151515] border border-white/10 space-y-4">
            <div className="flex text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-light italic">
              "The Royal Chrono watch arrived in Karachi in under 48 hours. The weight, the sapphire glass finish, and the luxury presentation box exceeded all expectations."
            </p>
            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
              <span className="font-semibold text-white">Hamza Tariq</span>
              <span className="text-emerald-400 text-[10px] font-semibold">Verified Buyer • Karachi</span>
            </div>
          </div>

          <div className="p-6 rounded-sm bg-[#151515] border border-white/10 space-y-4">
            <div className="flex text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-light italic">
              "Ordered via WhatsApp with zero hassle. The Mastercraft Leather Duffle is genuine top-grain cowhide that smells and feels incredible. Highly recommended brand!"
            </p>
            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
              <span className="font-semibold text-white">Ayesha Siddiqui</span>
              <span className="text-emerald-400 text-[10px] font-semibold">Verified Buyer • Lahore</span>
            </div>
          </div>

          <div className="p-6 rounded-sm bg-[#151515] border border-white/10 space-y-4">
            <div className="flex text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-light italic">
              "The ANC Wireless Headphones deliver studio acoustics comparable to $400 brands for a fraction of the cost. Cash on Delivery made the whole purchase seamless."
            </p>
            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
              <span className="font-semibold text-white">Bilal Farooq</span>
              <span className="text-emerald-400 text-[10px] font-semibold">Verified Buyer • Islamabad</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
