import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ShoppingBag,
  Heart,
  User as UserIcon,
  Menu,
  X,
  Phone,
  Mail,
  ShieldCheck,
  ChevronDown,
  Sparkles,
  SlidersHorizontal,
  ArrowRight,
  Truck
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';
import { Currency, Category } from '../types';

export const Header: React.FC = () => {
  const {
    brandName,
    contactNumber,
    contactEmail,
    whatsAppUrl,
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsAuthModalOpen,
    currentUser,
    currency,
    setCurrency,
    currentPage,
    setCurrentPage,
    setSelectedCategory,
    products,
    openProductDetail,
    formatPrice
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Filtered search suggestions
  const searchResults = query.trim()
    ? products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const currencies: Currency[] = ['USD', 'PKR', 'EUR', 'GBP', 'AED'];

  const handleNavClick = (page: 'home' | 'shop' | 'about' | 'contact' | 'track' | 'account' | 'product-detail' | 'admin', category?: Category) => {
    if (category) {
      setSelectedCategory(category);
    }
    setCurrentPage(page);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="zelvora-main-header" className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#0A0A0A]/90 border-b border-white/10 transition-all glass">
      {/* Top Announcement & Quick Contact Bar */}
      <div className="bg-[#0D0D0D] border-b border-white/10 text-xs py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: Contact Info */}
          <div className="flex items-center gap-4 text-white/60 text-[11px] tracking-wider uppercase font-medium">
            <a
              id="header-phone-link"
              href={`tel:${contactNumber}`}
              className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{contactNumber}</span>
            </a>
            <span className="text-white/20 hidden sm:inline">|</span>
            <a
              id="header-email-link"
              href={`mailto:${contactEmail}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors normal-case"
            >
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{contactEmail}</span>
            </a>
          </div>

          {/* Center Promo */}
          <div className="hidden md:flex items-center gap-2 text-[#D4AF37] text-[11px] tracking-widest uppercase font-semibold">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span>Discover More. Live Better. • Cash on Delivery Nationwide</span>
          </div>

          {/* Right: Currency & Track */}
          <div className="flex items-center gap-4 text-white/60 text-[11px] ml-auto md:ml-0">
            <button
              id="header-track-order-btn"
              onClick={() => handleNavClick('track')}
              className="flex items-center gap-1.5 hover:text-white transition-colors tracking-widest uppercase font-medium"
            >
              <Truck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Track Order</span>
            </button>

            {/* Currency Selector */}
            <div className="relative">
              <button
                id="header-currency-toggle"
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-1 bg-[#151515] hover:bg-[#202020] px-2 py-0.5 border border-white/10 text-white text-[11px] font-semibold tracking-wider"
              >
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3 text-white/50" />
              </button>

              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-1 w-24 bg-[#151515] border border-white/10 shadow-2xl z-50 py-1">
                  {currencies.map(curr => (
                    <button
                      key={curr}
                      onClick={() => {
                        setCurrency(curr);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-[11px] uppercase tracking-wider hover:bg-white/5 hover:text-[#D4AF37] transition-colors ${
                        currency === curr ? 'text-[#D4AF37] font-bold bg-white/[0.04]' : 'text-white/70'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Admin Portal Badge - Only visible to authenticated Admin */}
            {currentUser?.role === 'admin' && (
              <button
                id="header-admin-quick-btn"
                onClick={() => handleNavClick('admin')}
                className="flex items-center gap-1 text-[10px] font-bold tracking-[0.2em] uppercase text-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/30 px-2 py-0.5 rounded-sm transition-all cursor-pointer"
                title="Store Admin Panel"
              >
                <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
                <span>ADMIN</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Mobile Menu Button */}
        <div className="flex items-center lg:hidden">
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white/70 hover:text-white hover:bg-white/5 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Logo */}
        <Logo
          size="md"
          showTagline={false}
          variant="light"
          onClick={() => handleNavClick('home')}
        />

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-widest font-medium text-white/70">
          <button
            id="nav-link-home"
            onClick={() => handleNavClick('home')}
            className={`transition-colors pb-1 ${
              currentPage === 'home'
                ? 'text-white border-b border-[#D4AF37]'
                : 'hover:text-white'
            }`}
          >
            Home
          </button>
          <button
            id="nav-link-shop"
            onClick={() => handleNavClick('shop', 'All')}
            className={`transition-colors pb-1 ${
              currentPage === 'shop'
                ? 'text-white border-b border-[#D4AF37]'
                : 'hover:text-white'
            }`}
          >
            Shop
          </button>
          <button
            id="nav-link-watches"
            onClick={() => handleNavClick('shop', 'Luxury Watches')}
            className="hover:text-white transition-colors"
          >
            Watches
          </button>
          <button
            id="nav-link-audio"
            onClick={() => handleNavClick('shop', 'Audio & Tech')}
            className="hover:text-white transition-colors"
          >
            Audio & Tech
          </button>
          <button
            id="nav-link-leather"
            onClick={() => handleNavClick('shop', 'Leather & Bags')}
            className="hover:text-white transition-colors"
          >
            Leather
          </button>
          <button
            id="nav-link-about"
            onClick={() => handleNavClick('about')}
            className={`transition-colors pb-1 ${
              currentPage === 'about'
                ? 'text-white border-b border-[#D4AF37]'
                : 'hover:text-white'
            }`}
          >
            About
          </button>
          <button
            id="nav-link-contact"
            onClick={() => handleNavClick('contact')}
            className={`transition-colors pb-1 ${
              currentPage === 'contact'
                ? 'text-white border-b border-[#D4AF37]'
                : 'hover:text-white'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right Actions: Search, Wishlist, User, Cart */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Search Trigger */}
          <div className="relative">
            <button
              id="header-search-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-1.5 text-white/60 hover:text-white transition-colors"
              title="Search products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Quick Search Popover */}
            {searchOpen && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-[#151515] border border-white/10 shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95">
                <div className="relative flex items-center">
                  <Search className="w-4 h-4 text-white/40 absolute left-3" />
                  <input
                    ref={searchInputRef}
                    id="search-input-field"
                    type="text"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Search watches, tech, leather, audio..."
                    className="w-full bg-[#0A0A0A] border border-white/15 pl-9 pr-8 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                  />
                  {query && (
                    <button
                      onClick={() => setQuery('')}
                      className="absolute right-2.5 text-white/50 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Search Results Preview */}
                {query.trim() && (
                  <div className="mt-3 divide-y divide-white/5 max-h-64 overflow-y-auto">
                    {searchResults.length > 0 ? (
                      searchResults.map(product => (
                        <div
                          key={product.id}
                          onClick={() => {
                            openProductDetail(product.id);
                            setSearchOpen(false);
                            setQuery('');
                          }}
                          className="flex items-center gap-3 p-2 hover:bg-white/[0.04] cursor-pointer transition-colors"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-11 h-11 object-cover border border-white/10"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-white/90 truncate">{product.name}</p>
                            <p className="text-xs text-[#D4AF37] font-bold">{formatPrice(product.discountPrice)}</p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-white/40" />
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-white/50 py-3 text-center">No products found matching "{query}"</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Account / Login */}
          <button
            id="header-user-btn"
            onClick={() => {
              if (currentUser) {
                if (currentUser.role === 'admin') {
                  handleNavClick('admin');
                } else {
                  handleNavClick('account');
                }
              } else {
                setIsAuthModalOpen(true);
              }
            }}
            className="flex items-center gap-1.5 text-white/60 hover:text-white transition-colors relative"
            title={currentUser ? `Logged in as ${currentUser.name}` : 'Login / Register'}
          >
            {currentUser?.avatar ? (
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-5 h-5 rounded-full border border-[#D4AF37] object-cover"
              />
            ) : (
              <UserIcon className="w-5 h-5" />
            )}
            {currentUser && (
              <span className="hidden sm:inline text-xs font-medium text-[#D4AF37] max-w-[90px] truncate">
                {currentUser.name.split(' ')[0]}
              </span>
            )}
          </button>

          {/* Shopping Cart Trigger */}
          <button
            id="header-cart-btn"
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[#D4AF37] text-black text-[9px] font-bold px-1.5 py-0.2 rounded-full min-w-[16px] text-center">
                  {cartCount}
                </span>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-zinc-950 border-b border-zinc-800 px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-1 text-sm font-medium">
            <button
              onClick={() => handleNavClick('home')}
              className="text-left px-3 py-2.5 rounded-lg text-zinc-200 hover:bg-zinc-900 hover:text-amber-400"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('shop', 'All')}
              className="text-left px-3 py-2.5 rounded-lg text-zinc-200 hover:bg-zinc-900 hover:text-amber-400"
            >
              Explore All Products
            </button>
            <button
              onClick={() => handleNavClick('shop', 'Luxury Watches')}
              className="text-left px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-amber-400 pl-6"
            >
              • Luxury Watches
            </button>
            <button
              onClick={() => handleNavClick('shop', 'Audio & Tech')}
              className="text-left px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-amber-400 pl-6"
            >
              • Audio & Tech
            </button>
            <button
              onClick={() => handleNavClick('shop', 'Leather & Bags')}
              className="text-left px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-amber-400 pl-6"
            >
              • Leather & Bags
            </button>
            <button
              onClick={() => handleNavClick('shop', 'Smart Living')}
              className="text-left px-3 py-2 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-amber-400 pl-6"
            >
              • Smart Living
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="text-left px-3 py-2.5 rounded-lg text-zinc-200 hover:bg-zinc-900 hover:text-amber-400"
            >
              About Us
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-left px-3 py-2.5 rounded-lg text-zinc-200 hover:bg-zinc-900 hover:text-amber-400"
            >
              Contact Us & WhatsApp
            </button>
            <button
              onClick={() => handleNavClick('track')}
              className="text-left px-3 py-2.5 rounded-lg text-zinc-200 hover:bg-zinc-900 hover:text-amber-400 flex items-center justify-between"
            >
              <span>Track My Order</span>
              <Truck className="w-4 h-4 text-amber-400" />
            </button>
            {currentUser?.role === 'admin' && (
              <button
                onClick={() => handleNavClick('admin')}
                className="text-left px-3 py-2.5 rounded-sm text-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 font-semibold flex items-center justify-between"
              >
                <span>Admin Management Dashboard</span>
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              </button>
            )}
          </div>

          <div className="pt-3 border-t border-zinc-800 flex flex-col gap-2 text-xs text-zinc-400">
            <a href={`tel:${contactNumber}`} className="flex items-center gap-2 text-amber-300 font-semibold">
              <Phone className="w-3.5 h-3.5" /> Call/WhatsApp: {contactNumber}
            </a>
            <a href={`mailto:${contactEmail}`} className="flex items-center gap-2 hover:text-zinc-200">
              <Mail className="w-3.5 h-3.5 text-zinc-400" /> {contactEmail}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
