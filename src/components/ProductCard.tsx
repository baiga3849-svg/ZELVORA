import React, { useState } from 'react';
import {
  ShoppingBag,
  Zap,
  Eye,
  Heart,
  Star,
  CheckCircle2,
  AlertCircle,
  Video
} from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const {
    formatPrice,
    addToCart,
    buyNow,
    toggleWishlist,
    isInWishlist,
    setQuickViewProduct,
    openProductDetail
  } = useStore();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const isFavorited = isInWishlist(product.id);

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    } else {
      setQuickViewProduct(product);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    buyNow(product, 1);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const images = product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop'];

  const displayImage = isHovered && images.length > 1 ? images[1] : images[0];

  return (
    <div
      id={`product-card-${product.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => openProductDetail(product.id)}
      className="group relative flex flex-col bg-[#151515] hover:bg-[#181818] border border-white/10 hover:border-[#D4AF37]/40 rounded-sm overflow-hidden transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/5 cursor-pointer"
    >
      {/* Media Box */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0D0D0D]">
        <img
          src={displayImage}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {product.isNewArrival && (
            <span className="bg-[#D4AF37] text-black text-[9px] font-bold px-2 py-0.5 uppercase tracking-tighter shadow-md">
              New Arrival
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-white text-black text-[9px] font-bold px-2 py-0.5 uppercase tracking-tighter shadow-md">
              Best Seller
            </span>
          )}
          {product.discountPercentage > 0 && (
            <span className="bg-black text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-tighter border border-white/20">
              Sale -{product.discountPercentage}%
            </span>
          )}
        </div>

        {/* Top Right Wishlist & Video Indicator */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
          <button
            id={`wishlist-btn-${product.id}`}
            onClick={handleToggleWishlist}
            className={`p-2 rounded-full backdrop-blur-md transition-all shadow-md ${
              isFavorited
                ? 'bg-rose-500 text-white'
                : 'bg-black/60 text-white/70 hover:text-white hover:bg-black/90'
            }`}
            title="Save to Wishlist"
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-current' : ''}`} />
          </button>

          {product.videoUrl && (
            <div className="p-2 rounded-full bg-black/60 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/30 shadow-md">
              <Video className="w-3.5 h-3.5" />
            </div>
          )}
        </div>

        {/* Slide-up Dark Luxury Hover Action Bar */}
        <div className="absolute bottom-0 inset-x-0 bg-black/85 backdrop-blur-md h-12 flex translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
          <button
            id={`add-to-cart-btn-${product.id}`}
            onClick={handleAddToCart}
            disabled={!product.inStock || product.stockQuantity <= 0}
            className="flex-1 h-full text-[10px] font-bold uppercase tracking-widest text-white/90 hover:text-[#D4AF37] transition-colors flex items-center justify-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Add to Cart</span>
          </button>
          <div className="w-px h-6 bg-white/10 self-center" />
          <button
            id={`quickview-btn-${product.id}`}
            onClick={handleQuickViewClick}
            className="flex-1 h-full text-[10px] font-bold uppercase tracking-widest text-white/90 hover:text-[#D4AF37] transition-colors flex items-center justify-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5 text-white/60" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3 bg-[#151515]">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs mb-1">
            <p className="text-[10px] text-white/50 uppercase tracking-widest font-medium">
              {product.category}
            </p>
            <div className="flex items-center gap-1 text-[#D4AF37]">
              <Star className="w-3 h-3 fill-current" />
              <span className="text-white/80 font-semibold text-[11px]">{product.rating}</span>
            </div>
          </div>

          {/* Product Name */}
          <h3 className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Tagline / Subtitle */}
          {product.tagline && (
            <p className="text-[11px] text-white/40 line-clamp-1 mt-0.5 font-light">
              {product.tagline}
            </p>
          )}
        </div>

        {/* Pricing & Stock Section */}
        <div className="pt-2 border-t border-white/5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {/* Discounted Price */}
              <span className="text-base font-bold text-white tracking-tight">
                {formatPrice(product.discountPrice)}
              </span>
              {/* Original Price */}
              {product.originalPrice > product.discountPrice && (
                <span className="text-xs text-white/40 line-through font-normal">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Stock Badge */}
            {product.inStock && product.stockQuantity > 0 ? (
              <span className="text-[9px] font-bold text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded tracking-tighter uppercase">
                {product.stockQuantity <= 5 ? 'LOW STOCK' : 'IN STOCK'}
              </span>
            ) : (
              <span className="text-[9px] font-bold text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded tracking-tighter uppercase">
                OUT OF STOCK
              </span>
            )}
          </div>

          {/* Buy Now / Quick COD Button */}
          <div className="pt-2.5">
            <button
              id={`buy-now-btn-${product.id}`}
              onClick={handleBuyNow}
              disabled={!product.inStock || product.stockQuantity <= 0}
              className="w-full bg-white/5 hover:bg-[#D4AF37] text-white hover:text-black border border-white/10 hover:border-[#D4AF37] font-bold py-2 px-2 rounded-sm text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Zap className="w-3 h-3 fill-current text-[#D4AF37] group-hover:text-black" />
              <span>Instant Buy / COD</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
