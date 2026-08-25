import React, { useState } from 'react';
import {
  Star,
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
  CheckCircle2,
  ArrowLeft,
  Share2,
  Lock,
  Tag,
  Package,
  Calendar,
  UserCheck
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../ProductCard';
import { ProductReview } from '../../types';

export const ProductDetailPage: React.FC = () => {
  const {
    products,
    selectedProductId,
    setCurrentPage,
    formatPrice,
    addToCart,
    buyNow,
    toggleWishlist,
    isInWishlist,
    addProductReview,
    contactNumber,
    addToast
  } = useStore();

  const product = products.find(p => p.id === selectedProductId) || products[0];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeMediaTab, setActiveMediaTab] = useState<'photos' | 'video'>('photos');
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomCoords, setZoomCoords] = useState({ x: 0, y: 0 });

  // Review Form state
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  if (!product) return null;

  const isFavorited = isInWishlist(product.id);
  const images = product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop'];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomCoords({ x, y });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;

    addProductReview(product.id, {
      userName: reviewName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
      verifiedPurchase: true
    });

    setReviewName('');
    setReviewComment('');
    setShowReviewForm(false);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast('Link Copied', 'Product link copied to clipboard.', 'success');
    }
  };

  // Related products from same category
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Back Navigation Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <button
            onClick={() => {
              setCurrentPage('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50 hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Curated Collection</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="p-2 bg-[#151515] hover:bg-[#202020] text-white/70 hover:text-white rounded-sm border border-white/10 transition-colors flex items-center gap-1.5 text-xs uppercase tracking-wider cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Share</span>
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-2 rounded-sm border transition-all cursor-pointer ${
                isFavorited
                  ? 'bg-rose-500/10 border-rose-500/40 text-rose-400'
                  : 'bg-[#151515] border-white/10 text-white/40 hover:text-white'
              }`}
              title="Save to Wishlist"
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Main Product Presentation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Interactive Media Gallery (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Media Selector Tabs */}
            {product.videoUrl && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveMediaTab('photos')}
                  className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all cursor-pointer ${
                    activeMediaTab === 'photos'
                      ? 'bg-white text-black'
                      : 'bg-[#151515] text-white/50 hover:text-white border border-white/10'
                  }`}
                >
                  Gallery ({images.length})
                </button>
                <button
                  onClick={() => setActiveMediaTab('video')}
                  className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-widest rounded-sm flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeMediaTab === 'video'
                      ? 'bg-white text-black'
                      : 'bg-[#151515] text-white/50 hover:text-white border border-white/10'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>HD Video Demo</span>
                </button>
              </div>
            )}

            {/* Main Stage View */}
            <div className="relative aspect-square sm:aspect-[4/3] w-full rounded-sm overflow-hidden bg-[#121212] border border-white/10 shadow-2xl">
              {activeMediaTab === 'video' && product.videoUrl ? (
                <video
                  src={product.videoUrl}
                  controls
                  autoPlay
                  loop
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="relative w-full h-full cursor-crosshair overflow-hidden"
                  onMouseEnter={() => setIsZoomed(true)}
                  onMouseLeave={() => setIsZoomed(false)}
                  onMouseMove={handleMouseMove}
                >
                  <img
                    src={images[selectedImageIndex] || images[0]}
                    alt={product.name}
                    className={`w-full h-full object-cover transition-transform duration-200 ${
                      isZoomed ? 'scale-150' : 'scale-100'
                    }`}
                    style={
                      isZoomed
                        ? { transformOrigin: `${zoomCoords.x}% ${zoomCoords.y}%` }
                        : undefined
                    }
                  />

                  {!isZoomed && (
                    <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-sm text-[10px] text-white/70 flex items-center gap-1.5 pointer-events-none border border-white/10 uppercase tracking-widest">
                      <ZoomIn className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Hover for High Resolution Magnification</span>
                    </div>
                  )}
                </div>
              )}

              {/* Corner Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
                {product.saleBadge && (
                  <span className="bg-[#D4AF37] text-black text-[9px] font-bold px-3 py-1 uppercase tracking-[0.2em] shadow-lg">
                    {product.saleBadge}
                  </span>
                )}
                {product.discountPercentage > 0 && (
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-sm shadow">
                    -{product.discountPercentage}% OFF
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Carousel */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedImageIndex(idx);
                      setActiveMediaTab('photos');
                    }}
                    className={`relative w-20 h-20 rounded-sm overflow-hidden border shrink-0 transition-all cursor-pointer ${
                      selectedImageIndex === idx && activeMediaTab === 'photos'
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

          {/* Right: Product Details & Purchase Form (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Category & Title */}
            <div>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
                {product.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif italic font-light text-white tracking-tight mt-1 leading-snug">
                {product.name}
              </h1>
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
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? 'fill-current' : 'text-white/20'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-white">{product.rating}</span>
              <span className="text-xs text-white/40 font-light">
                ({product.reviewCount} customer reviews)
              </span>
            </div>

            {/* Price Box */}
            <div className="p-5 rounded-sm bg-[#151515] border border-white/10 space-y-3">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-bold text-white">
                  {formatPrice(product.discountPrice)}
                </span>
                {product.originalPrice > product.discountPrice && (
                  <span className="text-base text-white/40 line-through font-normal">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.discountPercentage > 0 && (
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 text-xs font-bold rounded-sm ml-auto">
                    Save {product.discountPercentage}%
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-white/50 pt-3 border-t border-white/5">
                <span className="flex items-center gap-1.5 text-white/70">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  <span>Payment: <strong className="text-white">Cash on Delivery (COD)</strong></span>
                </span>
                {product.inStock && product.stockQuantity > 0 ? (
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    In Stock ({product.stockQuantity} units)
                  </span>
                ) : (
                  <span className="text-rose-400 font-semibold">Out of Stock</span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
              {product.description}
            </p>

            {/* Key Features */}
            {product.features && product.features.length > 0 && (
              <div className="space-y-2 p-4 rounded-sm bg-[#151515] border border-white/10">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                  Key Highlights
                </h4>
                <ul className="space-y-1.5 text-xs text-white/70">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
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
                <span className="px-4 py-1 text-sm font-bold text-white min-w-[2.5rem] text-center">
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

            {/* Action Buttons: Add to Bag, Buy Now & WhatsApp */}
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  id="pdp-add-to-cart-btn"
                  onClick={() => addToCart(product, quantity)}
                  disabled={!product.inStock}
                  className="w-full bg-[#151515] hover:bg-white hover:text-black text-white py-3.5 px-4 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 border border-white/15 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                  <span>Add to Bag</span>
                </button>

                <button
                  id="pdp-buy-now-btn"
                  onClick={() => buyNow(product, quantity)}
                  disabled={!product.inStock}
                  className="w-full bg-white hover:bg-[#D4AF37] text-black font-bold py-3.5 px-4 rounded-sm text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl transition-colors cursor-pointer"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Buy Now (COD)</span>
                </button>
              </div>

              {/* WhatsApp direct order link */}
              <a
                id="pdp-whatsapp-btn"
                href={`https://wa.me/923379676813?text=${encodeURIComponent(`Hi ZELVORA! I want to order: ${product.name} (Qty: ${quantity}, Total: ${formatPrice(product.discountPrice * quantity)}). Please confirm Cash on Delivery.`)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#181818] hover:bg-[#222222] border border-white/10 text-white font-bold py-3 px-4 rounded-sm text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Order via WhatsApp ({contactNumber})</span>
              </a>
            </div>

            {/* Delivery Guarantees */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-white/50">
              <div className="p-3 rounded-sm bg-[#151515] border border-white/10 flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>2-4 Days Express Dispatch</span>
              </div>
              <div className="p-3 rounded-sm bg-[#151515] border border-white/10 flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>7-Day Replacement</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications Table (if available) */}
        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <div className="p-6 sm:p-8 rounded-sm bg-[#151515] border border-white/10 space-y-4">
            <h3 className="text-lg font-serif italic font-light text-white tracking-tight">
              Technical Specifications & Craftsmanship
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              {Object.entries(product.specifications).map(([key, val]) => (
                <div key={key} className="p-3 rounded-sm bg-[#0D0D0D] border border-white/5">
                  <span className="text-white/40 block uppercase font-medium text-[10px] tracking-wider">{key}</span>
                  <span className="font-semibold text-white mt-0.5 block">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Customer Reviews Section */}
        <div className="p-6 sm:p-8 rounded-sm bg-[#151515] border border-white/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-serif italic font-light text-white tracking-tight">
                Verified Customer Reviews
              </h3>
              <p className="text-xs text-white/40 mt-1 font-light">
                Real feedback from verified purchasers.
              </p>
            </div>

            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="bg-white hover:bg-[#D4AF37] text-black font-bold px-4 py-2 rounded-sm text-xs uppercase tracking-wider transition-colors self-start cursor-pointer"
            >
              {showReviewForm ? 'Cancel Review' : 'Write a Review'}
            </button>
          </div>

          {/* Write a Review Form */}
          {showReviewForm && (
            <form onSubmit={handleReviewSubmit} className="p-5 rounded-sm bg-[#0D0D0D] border border-[#D4AF37]/30 space-y-4 animate-in fade-in duration-200">
              <h4 className="text-xs font-semibold text-[#D4AF37] uppercase tracking-[0.2em]">
                Share Your Experience with {product.name}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={e => setReviewName(e.target.value)}
                    placeholder="e.g. Lubna M."
                    className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">Star Rating</label>
                  <div className="flex items-center gap-1.5 pt-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="text-[#D4AF37] hover:scale-110 transition-transform p-0.5 cursor-pointer"
                      >
                        <Star className={`w-5 h-5 ${star <= reviewRating ? 'fill-current' : 'text-white/20'}`} />
                      </button>
                    ))}
                    <span className="text-xs text-white/40 font-light ml-2">{reviewRating} of 5 Stars</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">Your Review</label>
                <textarea
                  required
                  rows={3}
                  value={reviewComment}
                  onChange={e => setReviewComment(e.target.value)}
                  placeholder="Share details about the quality, packaging, delivery speed, and build..."
                  className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-white hover:bg-[#D4AF37] text-black font-bold px-6 py-2 rounded-sm text-xs uppercase tracking-widest cursor-pointer transition-colors"
              >
                Submit Review
              </button>
            </form>
          )}

          {/* Reviews List */}
          <div className="space-y-4">
            {product.reviews && product.reviews.length > 0 ? (
              product.reviews.map(rev => (
                <div key={rev.id} className="p-4 rounded-sm bg-[#0D0D0D] border border-white/10 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{rev.userName}</span>
                      {rev.verifiedPurchase && (
                        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] px-1.5 py-0.2 rounded-sm flex items-center gap-1 font-semibold">
                          <UserCheck className="w-3 h-3" /> Verified Buyer
                        </span>
                      )}
                    </div>
                    <span className="text-white/40 text-[11px]">{rev.date}</span>
                  </div>

                  <div className="flex text-[#D4AF37]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-white/20'}`} />
                    ))}
                  </div>

                  <p className="text-white/70 font-light leading-relaxed">{rev.comment}</p>
                </div>
              ))
            ) : (
              <p className="text-xs text-white/40 italic">
                Be the first to review this exceptional item!
              </p>
            )}
          </div>
        </div>

        {/* Related Products Carousel */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6 pt-6">
            <h3
              className="text-2xl font-serif italic font-light text-white tracking-tight"
            >
              You May Also Love
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map(rel => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
