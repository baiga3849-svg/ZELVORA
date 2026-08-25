import React, { useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Film,
  Edit3
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const PromoVideoSection: React.FC = () => {
  const { promoVideo, setCurrentPage, setSelectedCategory, currentUser } = useStore();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const handleActionClick = () => {
    if (promoVideo.buttonLinkCategory) {
      setSelectedCategory(promoVideo.buttonLinkCategory);
    }
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="zelvora-promo-video-section" className="py-20 bg-[#0A0A0A] text-white relative overflow-hidden border-t border-white/10">
      {/* Decorative ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-sm text-[#D4AF37] text-[10px] font-semibold uppercase tracking-[0.25em]">
              <Film className="w-3.5 h-3.5" />
              <span>{promoVideo.badge}</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-serif italic font-light text-white tracking-tight leading-tight"
            >
              {promoVideo.title}
            </h2>
            <p className="text-white/60 text-sm sm:text-base leading-relaxed font-light">
              {promoVideo.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="promo-video-action-btn"
              onClick={handleActionClick}
              className="bg-white hover:bg-[#D4AF37] text-black font-bold px-6 py-3 rounded-sm text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <span>{promoVideo.buttonText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {currentUser?.role === 'admin' && (
              <button
                onClick={() => setCurrentPage('admin')}
                className="p-3 bg-[#151515] hover:bg-[#202020] text-[#D4AF37] border border-white/10 rounded-sm transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                title="Edit Promotional Video in Admin Dashboard"
              >
                <Edit3 className="w-4 h-4" />
                <span className="hidden sm:inline">Edit Video</span>
              </button>
            )}
          </div>
        </div>

        {/* Video Player Card */}
        <div className="relative rounded-sm overflow-hidden border border-white/10 bg-[#0A0A0A] shadow-2xl group">
          <div className="relative aspect-video sm:aspect-[21/9] w-full overflow-hidden bg-black flex items-center justify-center">
            <video
              ref={videoRef}
              src={promoVideo.videoUrl}
              poster={promoVideo.posterUrl}
              loop
              playsInline
              className="w-full h-full object-cover"
              onClick={togglePlay}
            />

            {/* Dark gradient overlay when paused */}
            {!isPlaying && (
              <div
                onClick={togglePlay}
                className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center cursor-pointer transition-all"
              >
                {/* Big Luxury Play Button */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white text-black flex items-center justify-center pl-1 shadow-2xl transform group-hover:scale-110 hover:bg-[#D4AF37] transition-all duration-300">
                  <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current" />
                </div>
              </div>
            )}

            {/* Video Controls Bar */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-center justify-between gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  className="p-2.5 rounded-sm bg-[#151515]/90 hover:bg-[#D4AF37] hover:text-black text-white transition-colors cursor-pointer border border-white/10"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                </button>

                <button
                  onClick={toggleMute}
                  className="p-2.5 rounded-sm bg-[#151515]/90 hover:bg-[#202020] text-white transition-colors cursor-pointer border border-white/10"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                </button>

                <span className="text-xs font-serif italic text-white/60 hidden sm:inline">
                  ZELVORA High Definition Showcase
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleFullscreen}
                  className="p-2.5 rounded-sm bg-[#151515]/90 hover:bg-[#202020] text-white transition-colors cursor-pointer border border-white/10"
                  title="Fullscreen"
                >
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Video Subtext Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
          <div className="p-4 rounded-sm bg-[#151515] border border-white/10 text-xs space-y-1">
            <h4 className="font-serif italic font-light text-base text-[#D4AF37]">Direct Artisan Partners</h4>
            <p className="text-white/50 leading-relaxed font-light">No intermediate importers. Sourced directly from verified luxury workshops.</p>
          </div>
          <div className="p-4 rounded-sm bg-[#151515] border border-white/10 text-xs space-y-1">
            <h4 className="font-serif italic font-light text-base text-[#D4AF37]">4-Stage Quality Check</h4>
            <p className="text-white/50 leading-relaxed font-light">Each item is calibrated, stress-tested, and polished before sealed packaging.</p>
          </div>
          <div className="p-4 rounded-sm bg-[#151515] border border-white/10 text-xs space-y-1">
            <h4 className="font-serif italic font-light text-base text-[#D4AF37]">Insured Doorstep COD</h4>
            <p className="text-white/50 leading-relaxed font-light">Inspect your package upon arrival and pay comfortably with Cash on Delivery.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
