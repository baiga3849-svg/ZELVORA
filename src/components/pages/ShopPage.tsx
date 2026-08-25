import React, { useState, useMemo } from 'react';
import {
  SlidersHorizontal,
  X,
  Sparkles,
  ArrowUpDown,
  Grid3X3,
  Grid2X2,
  CheckCircle2,
  Tag
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../ProductCard';
import { Category } from '../../types';

export const ShopPage: React.FC = () => {
  const {
    products,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    formatPrice
  } = useStore();

  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'discount' | 'rating' | 'newest'>('featured');
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(500);
  const [discountFilter, setDiscountFilter] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [columns, setColumns] = useState<3 | 4>(3);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const categories: Category[] = [
    'All',
    'Luxury Watches',
    'Audio & Tech',
    'Leather & Bags',
    'Smart Living',
    'Jewelry & Accessories',
    'Beauty & Grooming'
  ];

  // Filtering & Sorting Logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          product.name.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q);
        if (!matches) return false;
      }
      // Price range
      if (product.discountPrice < minPrice || product.discountPrice > maxPrice) {
        return false;
      }
      // Discount filter
      if (discountFilter > 0 && product.discountPercentage < discountFilter) {
        return false;
      }
      // In stock
      if (inStockOnly && (!product.inStock || product.stockQuantity <= 0)) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.discountPrice - b.discountPrice;
      if (sortBy === 'price-high') return b.discountPrice - a.discountPrice;
      if (sortBy === 'discount') return b.discountPercentage - a.discountPercentage;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, selectedCategory, searchQuery, minPrice, maxPrice, discountFilter, inStockOnly, sortBy]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setMinPrice(0);
    setMaxPrice(500);
    setDiscountFilter(0);
    setInStockOnly(false);
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Title Banner */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1 rounded-sm text-[#D4AF37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Luxury Catalog</span>
          </div>
          <h1
            className="text-3xl sm:text-5xl font-serif italic font-light text-white tracking-tight"
          >
            {selectedCategory === 'All' ? 'The ZELVORA Collection' : selectedCategory}
          </h1>
          <p className="text-xs text-white/50 font-light max-w-md mx-auto">
            Direct artisan manufacturing with rigorous quality certification and nationwide Cash on Delivery.
          </p>
        </div>

        {/* Category Horizontal Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start lg:justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-black shadow-lg'
                  : 'bg-[#151515] hover:bg-[#202020] text-white/50 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Control Bar: Filters, Sorting, View toggles */}
        <div className="p-4 rounded-sm bg-[#151515] border border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          {/* Left: Active Results Count */}
          <div className="flex items-center gap-3">
            <span className="text-white/60 font-light">
              Showing <strong className="text-white font-bold">{filteredProducts.length}</strong> products
            </span>

            {searchQuery && (
              <span className="bg-[#0A0A0A] border border-white/15 text-[#D4AF37] px-2.5 py-1 rounded-sm flex items-center gap-1.5 font-medium">
                <span>"{searchQuery}"</span>
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchQuery('')} />
              </span>
            )}
          </div>

          {/* Right: Sort & Filter Controls */}
          <div className="flex items-center gap-3 flex-wrap ml-auto">
            {/* Sort dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-white/40 hidden sm:inline uppercase text-[10px] tracking-wider">Sort:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as any)}
                className="bg-[#0A0A0A] border border-white/15 rounded-sm px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] font-medium cursor-pointer"
              >
                <option value="featured">Featured Picks</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="discount">Highest Discount %</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>

            {/* In-Stock Filter Toggle */}
            <label className="flex items-center gap-2 bg-[#0A0A0A] border border-white/15 px-3 py-1.5 rounded-sm cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={e => setInStockOnly(e.target.checked)}
                className="accent-[#D4AF37] rounded-sm"
              />
              <span className="text-white/70 font-medium text-xs">In Stock Only</span>
            </label>

            {/* Discount Filter */}
            <select
              value={discountFilter}
              onChange={e => setDiscountFilter(Number(e.target.value))}
              className="bg-[#0A0A0A] border border-white/15 rounded-sm px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] cursor-pointer"
            >
              <option value="0">All Discounts</option>
              <option value="20">20% OFF or more</option>
              <option value="40">40% OFF or more</option>
              <option value="50">50% OFF or more</option>
            </select>

            {/* Grid Toggle */}
            <div className="hidden sm:flex items-center border border-white/15 rounded-sm overflow-hidden bg-[#0A0A0A]">
              <button
                onClick={() => setColumns(3)}
                className={`p-1.5 cursor-pointer ${columns === 3 ? 'bg-[#202020] text-[#D4AF37]' : 'text-white/40 hover:text-white'}`}
                title="3 Columns"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setColumns(4)}
                className={`p-1.5 cursor-pointer ${columns === 4 ? 'bg-[#202020] text-[#D4AF37]' : 'text-white/40 hover:text-white'}`}
                title="4 Columns"
              >
                <Grid2X2 className="w-4 h-4" />
              </button>
            </div>

            {/* Reset Filters */}
            {(selectedCategory !== 'All' || searchQuery || discountFilter > 0 || inStockOnly || sortBy !== 'featured') && (
              <button
                onClick={clearFilters}
                className="text-[#D4AF37] hover:underline font-semibold text-xs ml-1 cursor-pointer uppercase tracking-wider"
              >
                Reset All
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#151515] border border-white/10 rounded-sm space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#0A0A0A] flex items-center justify-center text-white/30 mx-auto border border-white/5">
              <Tag className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-serif italic font-light text-white">No products matched your criteria</h3>
              <p className="text-xs text-white/40 mt-1 max-w-sm mx-auto font-light">
                Try clearing search terms or relaxing category and discount filters.
              </p>
            </div>
            <button
              onClick={clearFilters}
              className="bg-white hover:bg-[#D4AF37] text-black font-bold px-6 py-2.5 rounded-sm text-xs uppercase tracking-widest cursor-pointer transition-colors"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-6`}>
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
