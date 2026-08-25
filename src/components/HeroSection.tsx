import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  Volume2,
  VolumeX,
  Play,
  RotateCcw,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const HeroSection: React.FC = () => {
  const { setCurrentPage, setSelectedCategory } = useStore();
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleShopNow = () => {
    setSelectedCategory('All');
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreCollection = () => {
    const el = document.getElementById('featured-categories-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setSelectedCategory('All');
      setCurrentPage('shop');
    }
  };

  return (
    <section id="zelvora-hero-section" className="relative min-h-[85vh] lg:min-h-[90vh] w-full flex items-center overflow-hidden bg-[#0A0A0A] px-6 sm:px-12 lg:px-16">
      {/* Background Autoplay Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1600&auto=format&fit=crop"
          className="w-full h-full object-cover scale-105 filter brightness-50 opacity-40 transition-all duration-1000"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-wrist-watch-close-up-40618-large.mp4"
            type="video/mp4"
          />
        </video>

        {/* Multi-layered Dark Luxury Gradients & Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/40 z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.08),transparent_60%)] z-10" />
      </div>

      {/* Video Sound Toggle Button in corner */}
      <button
        id="hero-video-sound-toggle"
        onClick={toggleMute}
        className="absolute bottom-8 right-8 z-30 p-3 bg-black/70 hover:bg-black text-[#D4AF37] border border-white/10 backdrop-blur-md transition-all flex items-center gap-2 text-xs font-semibold"
        title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
        <span className="hidden sm:inline uppercase tracking-widest text-[10px]">{isMuted ? 'Muted' : 'Sound On'}</span>
      </button>

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto py-16 sm:py-24 w-full flex items-center justify-between">
        <div className="max-w-2xl space-y-6">
          {/* Top Luxury Kicker */}
          <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs font-semibold block">
            Discover More. Live Better.
          </span>

          {/* Main Headline */}
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-serif italic font-light leading-tight text-white"
          >
            Discover Products <br />
            You'll <span className="text-[#D4AF37]">Love</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed max-w-lg">
            Premium quality. Great prices. Delivered directly to your door with our exclusive nationwide Cash on Delivery network.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              id="hero-shop-now-btn"
              onClick={handleShopNow}
              className="bg-white text-black px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors cursor-pointer shadow-xl"
            >
              Shop Now
            </button>

            <button
              id="hero-explore-btn"
              onClick={handleExploreCollection}
              className="border border-white/30 text-white px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-colors cursor-pointer"
            >
              Explore Collection
            </button>
          </div>

          {/* Trust Highlights Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-8 border-t border-white/10 text-white/50 text-[11px] uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>Cash on Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>2-4 Day Express</span>
            </div>
            <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>Artisan Inspected</span>
            </div>
          </div>
        </div>

        {/* Side Rail Travel & Journey Editorial Decoration */}
        <div className="hidden xl:flex flex-col items-center gap-10 absolute right-8 top-1/2 -translate-y-1/2 z-20">
          <div className="rotate-90 origin-center whitespace-nowrap text-[10px] text-white/40 tracking-[0.3em] font-medium uppercase">
            Curated Global Journey
          </div>
          <div className="w-px h-24 bg-white/10" />
          <div className="flex flex-col gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
};
