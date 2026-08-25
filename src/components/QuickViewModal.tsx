import React, { useState } from 'react';
import {
  X,
  Star,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  Zap,
  Heart,
  Truck,
  ShieldCheck,
  RotateCcw,
  Video,
  ZoomIn,
  Plus,
  Minus,
  MessageCircle,
  ExternalLink
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    formatPrice,
    addToCart,
    buyNow,
    toggleWishlist,
    isInWishlist,
    openProductDetail,
    contactNumber
  } = useStore();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'photos' | 'video' | 'reviews' | 'specs'>('photos');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomCoords, setZoomCoords] = useState({ x: 0, y: 0 });

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isFavorited = isInWishlist(product.id);

  const images = product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop'];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomCoords({ x, y });
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    buyNow(product, quantity);
    setQuickViewProduct(null);
  };

  const handleFullPage = () => {
    openProductDetail(product.id);
    setQuickViewProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        id="quick-view-modal-dialog"
        className="relative w-full max-w-4xl bg-[#0D0D0D] border border-white/15 rounded-sm shadow-2xl overflow-hidden my-8 animate-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-sm bg-[#151515] hover:bg-[#252525] text-white/60 hover:text-white transition-colors border border-white/10 shadow-lg cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Media Gallery & Zoom */}
          <div className="p-6 bg-[#121212] flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10">
            <div>
              {/* Media Switcher Tabs (if video available) */}
              {product.videoUrl && (
                <div className="flex items-center gap-2 mb-4">
                  <button
                    onClick={() => setActiveTab('photos')}
                    className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                      activeTab === 'photos'
                        ? 'bg-white text-black'
                        : 'bg-[#1C1C1C] text-white/50 hover:text-white'
                    }`}
                  >
                    Photos ({images.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('video')}
                    className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-sm flex items-center gap-1.5 transition-colors cursor-pointer ${
                      activeTab === 'video'
                        ? 'bg-white text-black'
                        : 'bg-[#1C1C1C] text-white/50 hover:text-white'
                    }`}
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Watch Video</span>
                  </button>
                </div>
              )}

              {/* Main Media Preview */}
              <div className="relative aspect-square w-full rounded-sm overflow-hidden bg-[#0A0A0A] border border-white/10">
                {activeTab === 'video' && product.videoUrl ? (
                  <video
                    src={product.videoUrl}
                    controls
                    autoPlay
                    loop
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="relative w-full h-full cursor-crosshair overflow-hidden group"
                    onMouseEnter={() => setIsZoomed(true)}
                    onMouseLeave={() => setIsZoomed(false)}
                    onMouseMove={handleMouseMove}
                  >
                    <img
                      src={images[selectedImageIndex] || images[0]}
                      alt={product.name}
                      className={`w-full h-full object-cover transition-transform duration-200 ${
                        isZoomed ? 'scale-150 origin-center' : 'scale-100'
                      }`}
                      style={
                        isZoomed
                          ? { transformOrigin: `${zoomCoords.x}% ${zoomCoords.y}%` }
                          : undefined
                      }
                    />

                    {!isZoomed && (
                      <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-sm text-[10px] text-white/70 flex items-center gap-1 pointer-events-none border border-white/10 uppercase tracking-widest">
                        <ZoomIn className="w-3 h-3 text-[#D4AF37]" />
                        <span>Hover to Zoom</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Badge */}
                {product.saleBadge && (
                  <span className="absolute top-3 left-3 bg-[#D4AF37] text-black text-[9px] font-bold px-2.5 py-1 uppercase tracking-[0.2em] shadow">
                    {product.saleBadge}
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedImageIndex(idx);
                        setActiveTab('photos');
                      }}
                      className={`relative w-16 h-16 rounded-sm overflow-hidden border shrink-0 transition-all cursor-pointer ${
                        selectedImageIndex === idx && activeTab === 'photos'
                          ? 'border-[#D4AF37]'
                          : 'border-white/10 opacity-50 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* View Full Product Details Link */}
            <button
              onClick={handleFullPage}
              className="mt-4 w-full text-center text-xs text-[#D4AF37] hover:text-white font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 py-2 hover:bg-white/5 rounded-sm transition-all cursor-pointer"
            >
              <span>View Full Specifications & Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right: Product Details & Purchase Form */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[#0D0D0D]">
            <div className="space-y-4">
              {/* Category & Wishlist */}
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
                  {product.category}
                </span>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2 rounded-sm border transition-all cursor-pointer ${
                    isFavorited
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-400'
                      : 'bg-[#151515] border-white/10 text-white/40 hover:text-white'
                  }`}
                  title="Toggle wishlist"
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Title & Tagline */}
              <div>
                <h2 className="text-2xl font-serif italic font-light text-white leading-tight">
                  {product.name}
                </h2>
                {product.tagline && (
                  <p className="text-xs text-white/40 mt-1 font-light">{product.tagline}</p>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating) ? 'fill-current' : 'text-white/20'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-white">{product.rating}</span>
                <span className="text-xs text-white/40 font-light">
                  ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Price & Discount Calculation */}
              <div className="p-4 rounded-sm bg-[#151515] border border-white/10">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-white">
                    {formatPrice(product.discountPrice)}
                  </span>
                  {product.originalPrice > product.discountPrice && (
                    <span className="text-sm text-white/40 line-through font-normal">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                  {product.discountPercentage > 0 && (
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 text-xs font-bold rounded-sm ml-auto">
                      Save {product.discountPercentage}%
                    </span>
                  )}
                </div>

                <div className="mt-2 flex items-center justify-between text-xs text-white/50 pt-2 border-t border-white/5">
                  <span>Payment: <strong className="text-white">Cash on Delivery (COD)</strong></span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    In Stock ({product.stockQuantity} units)
                  </span>
                </div>
              </div>

              {/* Short Description */}
              <p className="text-xs text-white/60 font-light leading-relaxed">
                {product.description}
              </p>

              {/* Key Features Bullet List */}
              {product.features && product.features.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  {product.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-white/70">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 pt-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-white/50">
                  Quantity:
                </span>
                <div className="flex items-center border border-white/15 bg-[#151515] rounded-sm overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-white/60 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 py-1 text-sm font-bold text-white min-w-[2rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                    className="px-3 py-2 text-white/60 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions: Add to Bag & Buy Now */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  id="modal-add-to-cart-btn"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="w-full bg-[#151515] hover:bg-white hover:text-black text-white py-3 px-4 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 border border-white/15 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                  <span>Add to Bag</span>
                </button>

                <button
                  id="modal-buy-now-btn"
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="w-full bg-white hover:bg-[#D4AF37] text-black font-bold py-3 px-4 rounded-sm text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl transition-colors cursor-pointer"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Buy Now (COD)</span>
                </button>
              </div>

              {/* Direct WhatsApp Assistance */}
              <a
                href={`https://wa.me/923379676813?text=${encodeURIComponent(`Hi ZELVORA, I am interested in: ${product.name} (Price: ${formatPrice(product.discountPrice)}). Please assist me.`)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full text-center text-xs text-white/50 hover:text-[#D4AF37] font-medium flex items-center justify-center gap-1.5 py-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Instant WhatsApp Concierge ({contactNumber})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
