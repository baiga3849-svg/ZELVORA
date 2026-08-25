import React, { useState } from 'react';
import {
  Package,
  Plus,
  Edit2,
  Trash2,
  Image as ImageIcon,
  Video,
  DollarSign,
  TrendingUp,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Truck,
  XCircle,
  MessageCircle,
  Printer,
  Sparkles,
  ArrowLeft,
  RotateCcw,
  Search,
  UploadCloud,
  Film,
  Layers,
  Save,
  Tag,
  AlertCircle,
  Lock,
  ShieldCheck
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product, Category, Order, OrderStatus, PromoVideoConfig } from '../../types';

export const AdminDashboard: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetToDefaultProducts,
    orders,
    updateOrderStatus,
    deleteOrder,
    promoVideo,
    updatePromoVideo,
    formatPrice,
    setCurrentPage,
    brandName,
    contactNumber,
    currentUser,
    login,
    loginAsDemoAdmin
  } = useStore();

  const [adminPasscode, setAdminPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'promo-video' | 'settings'>('products');
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('All');

  // Product Form State (For Add & Edit)
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  const [formName, setFormName] = useState('');
  const [formTagline, setFormTagline] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formCategory, setFormCategory] = useState<Category>('Luxury Watches');
  const [formOriginalPrice, setFormOriginalPrice] = useState<number>(199);
  const [formDiscountPrice, setFormDiscountPrice] = useState<number>(99);
  const [formStockQuantity, setFormStockQuantity] = useState<number>(20);
  const [formInStock, setFormInStock] = useState(true);
  const [formIsNewArrival, setFormIsNewArrival] = useState(false);
  const [formIsBestSeller, setFormIsBestSeller] = useState(false);
  const [formSaleBadge, setFormSaleBadge] = useState('50% OFF');
  const [formImages, setFormImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop'
  ]);
  const [formImageInput, setFormImageInput] = useState('');
  const [formVideoUrl, setFormVideoUrl] = useState('');
  const [formFeatures, setFormFeatures] = useState<string>('Premium grade materials\nInspected for perfection\n100% Guaranteed authentic');
  const [formSku, setFormSku] = useState('');

  // Promo Video Form State
  const [promoTitle, setPromoTitle] = useState(promoVideo.title);
  const [promoSubtitle, setPromoSubtitle] = useState(promoVideo.subtitle);
  const [promoBadge, setPromoBadge] = useState(promoVideo.badge);
  const [promoUrl, setPromoUrl] = useState(promoVideo.videoUrl);
  const [promoPoster, setPromoPoster] = useState(promoVideo.posterUrl);
  const [promoButtonText, setPromoButtonText] = useState(promoVideo.buttonText);
  const [promoLinkCategory, setPromoLinkCategory] = useState<Category>(promoVideo.buttonLinkCategory as Category);

  // Auto-calculated discount percentage
  const autoDiscountPct = formOriginalPrice > 0 && formDiscountPrice < formOriginalPrice
    ? Math.round(((formOriginalPrice - formDiscountPrice) / formOriginalPrice) * 100)
    : 0;

  // Open Form for Adding New Product
  const handleOpenAddProduct = () => {
    setEditingProductId(null);
    setFormName('');
    setFormTagline('');
    setFormDescription('');
    setFormCategory('Luxury Watches');
    setFormOriginalPrice(199);
    setFormDiscountPrice(99);
    setFormStockQuantity(25);
    setFormInStock(true);
    setFormIsNewArrival(true);
    setFormIsBestSeller(false);
    setFormSaleBadge('SPECIAL DROP');
    setFormImages([
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop'
    ]);
    setFormImageInput('');
    setFormVideoUrl('https://assets.mixkit.co/videos/preview/mixkit-wrist-watch-close-up-40618-large.mp4');
    setFormFeatures('Surgical-grade construction\nWater & shock resistant\nIncludes warranty and gift box');
    setFormSku(`ZLV-${Math.floor(100 + Math.random() * 900)}`);
    setIsFormOpen(true);
  };

  // Open Form for Editing Existing Product
  const handleOpenEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    setFormName(prod.name);
    setFormTagline(prod.tagline || '');
    setFormDescription(prod.description);
    setFormCategory(prod.category);
    setFormOriginalPrice(prod.originalPrice);
    setFormDiscountPrice(prod.discountPrice);
    setFormStockQuantity(prod.stockQuantity);
    setFormInStock(prod.inStock);
    setFormIsNewArrival(prod.isNewArrival);
    setFormIsBestSeller(prod.isBestSeller);
    setFormSaleBadge(prod.saleBadge || '');
    setFormImages(prod.images.length > 0 ? prod.images : ['']);
    setFormImageInput('');
    setFormVideoUrl(prod.videoUrl || '');
    setFormFeatures(prod.features ? prod.features.join('\n') : '');
    setFormSku(prod.sku);
    setIsFormOpen(true);
  };

  // Image Upload handler (supports browser file picker converting to base64 URL)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setFormImages(prev => [...prev, uploadEvent.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddImageUrl = () => {
    if (formImageInput.trim()) {
      setFormImages(prev => [...prev, formImageInput.trim()]);
      setFormImageInput('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setFormImages(prev => prev.filter((_, i) => i !== index));
  };

  // Save product (Add or Edit)
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const featuresList = formFeatures
      .split('\n')
      .map(f => f.trim())
      .filter(f => f.length > 0);

    const imagesToSave = formImages.length > 0
      ? formImages
      : ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop'];

    if (editingProductId) {
      // Update
      updateProduct(editingProductId, {
        name: formName,
        tagline: formTagline,
        description: formDescription,
        category: formCategory,
        originalPrice: Number(formOriginalPrice),
        discountPrice: Number(formDiscountPrice),
        discountPercentage: autoDiscountPct,
        stockQuantity: Number(formStockQuantity),
        inStock: formInStock && formStockQuantity > 0,
        isNewArrival: formIsNewArrival,
        isBestSeller: formIsBestSeller,
        saleBadge: formSaleBadge.trim() || undefined,
        images: imagesToSave,
        videoUrl: formVideoUrl.trim() || undefined,
        features: featuresList,
        sku: formSku || `ZLV-${editingProductId.slice(-4)}`
      });
    } else {
      // Create new
      addProduct({
        name: formName,
        tagline: formTagline,
        description: formDescription,
        category: formCategory,
        originalPrice: Number(formOriginalPrice),
        discountPrice: Number(formDiscountPrice),
        discountPercentage: autoDiscountPct,
        stockQuantity: Number(formStockQuantity),
        inStock: formInStock && formStockQuantity > 0,
        isNewArrival: formIsNewArrival,
        isBestSeller: formIsBestSeller,
        isFeatured: true,
        saleBadge: formSaleBadge.trim() || undefined,
        images: imagesToSave,
        videoUrl: formVideoUrl.trim() || undefined,
        rating: 5.0,
        reviewCount: 1,
        sku: formSku || `ZLV-${Date.now().toString().slice(-4)}`,
        features: featuresList,
        specifications: {
          'Origin': 'Artisan Workshop',
          'Inspection': '100% Quality Inspected',
          'Packaging': 'Luxury Gift Box'
        },
        reviews: []
      });
    }

    setIsFormOpen(false);
  };

  // Save Promo Video Config
  const handleSavePromoVideo = (e: React.FormEvent) => {
    e.preventDefault();
    updatePromoVideo({
      title: promoTitle,
      subtitle: promoSubtitle,
      badge: promoBadge,
      videoUrl: promoUrl,
      posterUrl: promoPoster,
      buttonText: promoButtonText,
      buttonLinkCategory: promoLinkCategory
    });
  };

  // Analytics
  const totalRevenue = orders.reduce((sum, o) => o.status !== 'Cancelled' ? sum + o.totalAmount : sum, 0);
  const activeOrdersCount = orders.filter(o => o.status === 'Pending' || o.status === 'Confirmed' || o.status === 'Shipped').length;
  const inStockProductsCount = products.filter(p => p.inStock && p.stockQuantity > 0).length;

  // Filtered Products
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.sku.toLowerCase().includes(productSearch.toLowerCase())
  );

  // Filtered Orders
  const filteredOrders = orders.filter(o => {
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer.fullName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer.phoneNumber.includes(orderSearch) ||
      o.customer.city.toLowerCase().includes(orderSearch.toLowerCase());

    const matchesStatus = orderStatusFilter === 'All' || o.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const categoriesList: Category[] = [
    'Luxury Watches',
    'Audio & Tech',
    'Leather & Bags',
    'Smart Living',
    'Beauty & Grooming',
    'Jewelry & Accessories'
  ];

  // Security Gate: Restrict access if not logged in as admin
  if (!currentUser || currentUser.role !== 'admin') {
    const handleUnlock = (e: React.FormEvent) => {
      e.preventDefault();
      const success = login(
        adminPasscode.includes('@') ? adminPasscode : 'admin@zelvora.com',
        adminPasscode
      );
      if (!success) {
        setAuthError('Incorrect passcode or unauthorized admin credentials.');
      }
    };

    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-md w-full bg-[#151515] border border-white/10 p-8 rounded-sm text-center space-y-6 shadow-2xl animate-in zoom-in-95">
          <div className="w-16 h-16 rounded-sm bg-[#0A0A0A] border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center mx-auto shadow-inner">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.25em]">Restricted Personnel</span>
            <h2 className="text-2xl font-serif italic font-light text-white tracking-tight">Executive Management Portal</h2>
            <p className="text-xs text-white/50 font-light leading-relaxed">
              This system is strictly reserved for the store owner. Please enter your administrator passcode or email to proceed.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4 text-left">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5">
                Admin Passcode or Email
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-white/30 absolute left-3 top-3" />
                <input
                  type="password"
                  value={adminPasscode}
                  onChange={e => {
                    setAdminPasscode(e.target.value);
                    setAuthError('');
                  }}
                  placeholder="Enter administrator passcode..."
                  className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm pl-9 pr-3 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                  autoFocus
                />
              </div>
              {authError && (
                <p className="text-[11px] text-rose-400 mt-1.5 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{authError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-white hover:bg-[#D4AF37] text-black font-bold py-3 rounded-sm text-xs uppercase tracking-widest transition-colors cursor-pointer shadow-lg"
            >
              Unlock Dashboard
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
            <button
              onClick={() => setCurrentPage('home')}
              className="text-xs text-white/50 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Store</span>
            </button>

            <button
              onClick={loginAsDemoAdmin}
              className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 cursor-pointer font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Owner 1-Click Access</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Navigation & Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentPage('home')}
              className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-700/60 transition-colors flex items-center gap-2 text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Store</span>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white tracking-tight">
                  {brandName} Executive Control Center
                </h1>
                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                  Live Master Admin
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Manage live products, prices, discounts, media uploads, and customer orders in real time.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="admin-add-product-main-btn"
              onClick={handleOpenAddProduct}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-black px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl hover:shadow-amber-500/20 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          </div>
        </div>

        {/* Analytics Snapshot Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
            <div className="flex items-center justify-between text-zinc-400 text-xs mb-2">
              <span className="font-semibold uppercase tracking-wider">Gross Orders Volume</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-black text-amber-400">{formatPrice(totalRevenue)}</p>
            <p className="text-[11px] text-zinc-500 mt-1">{orders.length} total orders recorded</p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
            <div className="flex items-center justify-between text-zinc-400 text-xs mb-2">
              <span className="font-semibold uppercase tracking-wider">Active Deliveries</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-2xl font-black text-white">{activeOrdersCount}</p>
            <p className="text-[11px] text-zinc-500 mt-1">Pending / Confirmed / Shipped</p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
            <div className="flex items-center justify-between text-zinc-400 text-xs mb-2">
              <span className="font-semibold uppercase tracking-wider">Catalog Inventory</span>
              <Package className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-2xl font-black text-white">{products.length}</p>
            <p className="text-[11px] text-emerald-400 mt-1">{inStockProductsCount} In-Stock items active</p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
            <div className="flex items-center justify-between text-zinc-400 text-xs mb-2">
              <span className="font-semibold uppercase tracking-wider">Support WhatsApp</span>
              <MessageCircle className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-sm font-bold text-zinc-200 truncate">{contactNumber}</p>
            <p className="text-[11px] text-zinc-500 mt-1">Direct customer dispatch line</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800 pb-2">
          <button
            id="tab-btn-products"
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
              activeTab === 'products'
                ? 'bg-amber-500 text-zinc-950 shadow-md'
                : 'bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Product Catalog ({products.length})</span>
          </button>

          <button
            id="tab-btn-orders"
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
              activeTab === 'orders'
                ? 'bg-amber-500 text-zinc-950 shadow-md'
                : 'bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Customer Orders ({orders.length})</span>
            {activeOrdersCount > 0 && (
              <span className="bg-emerald-400 text-zinc-950 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                {activeOrdersCount}
              </span>
            )}
          </button>

          <button
            id="tab-btn-promo-video"
            onClick={() => setActiveTab('promo-video')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
              activeTab === 'promo-video'
                ? 'bg-amber-500 text-zinc-950 shadow-md'
                : 'bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
          >
            <Film className="w-4 h-4" />
            <span>Promotional Video Showcase</span>
          </button>

          <button
            id="tab-btn-settings"
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
              activeTab === 'settings'
                ? 'bg-amber-500 text-zinc-950 shadow-md'
                : 'bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Store Reset & Backup</span>
          </button>
        </div>

        {/* TAB 1: PRODUCT CATALOG MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            {/* Search & Actions Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={e => setProductSearch(e.target.value)}
                  placeholder="Search products by name, SKU or category..."
                  className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <button
                  onClick={handleOpenAddProduct}
                  className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Product</span>
                </button>
              </div>
            </div>

            {/* Products Table */}
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-950/80 text-zinc-400 uppercase tracking-wider text-[10px] border-b border-zinc-800">
                    <tr>
                      <th className="p-4">Product Info</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Original Price</th>
                      <th className="p-4">Sale Price</th>
                      <th className="p-4">Discount</th>
                      <th className="p-4">Stock</th>
                      <th className="p-4">Badges</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    {filteredProducts.map(product => (
                      <tr key={product.id} className="hover:bg-zinc-800/40 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-12 h-12 rounded-xl object-cover border border-zinc-700 bg-zinc-950 shrink-0"
                            />
                            <div className="min-w-0 max-w-xs">
                              <p className="font-bold text-zinc-200 truncate">{product.name}</p>
                              <p className="text-[11px] text-zinc-500 font-mono">{product.sku}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-medium">
                            {product.category}
                          </span>
                        </td>
                        <td className="p-4 text-zinc-400 line-through font-medium">
                          {formatPrice(product.originalPrice)}
                        </td>
                        <td className="p-4 font-black text-amber-400 text-sm">
                          {formatPrice(product.discountPrice)}
                        </td>
                        <td className="p-4">
                          {product.discountPercentage > 0 ? (
                            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold">
                              -{product.discountPercentage}%
                            </span>
                          ) : (
                            <span className="text-zinc-500">-</span>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1.5">
                            {product.inStock && product.stockQuantity > 0 ? (
                              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {product.stockQuantity} in stock
                              </span>
                            ) : (
                              <span className="text-rose-400 font-semibold flex items-center gap-1">
                                <AlertCircle className="w-3.5 h-3.5" />
                                Out of Stock
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-wrap gap-1">
                            {product.saleBadge && (
                              <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-1.5 py-0.5 rounded">
                                {product.saleBadge}
                              </span>
                            )}
                            {product.isNewArrival && (
                              <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-bold px-1.5 py-0.5 rounded">
                                NEW
                              </span>
                            )}
                            {product.isBestSeller && (
                              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-1.5 py-0.5 rounded">
                                BEST SELLER
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              id={`admin-edit-prod-${product.id}`}
                              onClick={() => handleOpenEditProduct(product)}
                              className="p-1.5 rounded-lg bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 text-zinc-300 transition-colors"
                              title="Edit product"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              id={`admin-delete-prod-${product.id}`}
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete "${product.name}"?`)) {
                                  deleteProduct(product.id);
                                }
                              }}
                              className="p-1.5 rounded-lg bg-zinc-800 hover:bg-rose-500 hover:text-white text-zinc-400 transition-colors"
                              title="Delete product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CUSTOMER ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {/* Filters Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={e => setOrderSearch(e.target.value)}
                  placeholder="Search by Order ID, customer, phone, city..."
                  className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
                {['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map(st => (
                  <button
                    key={st}
                    onClick={() => setOrderStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                      orderStatusFilter === st
                        ? 'bg-amber-500 text-zinc-950 font-bold'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Orders Cards Grid */}
            <div className="space-y-4">
              {filteredOrders.length === 0 ? (
                <div className="p-12 text-center bg-zinc-900/40 border border-zinc-800 rounded-2xl">
                  <p className="text-zinc-400 text-sm">No customer orders matching your search.</p>
                </div>
              ) : (
                filteredOrders.map(order => (
                  <div
                    key={order.id}
                    className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-all space-y-4 shadow-lg"
                  >
                    {/* Order Top Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-zinc-800">
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-black text-amber-400 text-sm">
                          {order.orderNumber}
                        </span>
                        <span className="text-xs text-zinc-500">
                          {new Date(order.createdAt).toLocaleString()}
                        </span>
                        <span className="bg-zinc-800 text-zinc-300 text-[11px] px-2 py-0.5 rounded font-medium">
                          {order.paymentMethod}
                        </span>
                      </div>

                      {/* Status Selector */}
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-zinc-400">Status:</span>
                        <select
                          value={order.status}
                          onChange={e => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border focus:outline-none ${
                            order.status === 'Confirmed'
                              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                              : order.status === 'Shipped'
                                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                : order.status === 'Delivered'
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                  : order.status === 'Cancelled'
                                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                                    : 'bg-zinc-800 text-zinc-200 border-zinc-700'
                          }`}
                        >
                          <option value="Pending" className="bg-zinc-950 text-white">Pending</option>
                          <option value="Confirmed" className="bg-zinc-950 text-white">Confirmed</option>
                          <option value="Shipped" className="bg-zinc-950 text-white">Shipped</option>
                          <option value="Delivered" className="bg-zinc-950 text-white">Delivered</option>
                          <option value="Cancelled" className="bg-zinc-950 text-white">Cancelled</option>
                        </select>

                        {/* WhatsApp Customer Button */}
                        <a
                          href={`https://wa.me/${order.customer.phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi ${order.customer.fullName}, this is ZELVORA store regarding your Order #${order.orderNumber}. Your delivery status is currently: ${order.status}.`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600 hover:text-white rounded-lg transition-colors"
                          title="Message customer on WhatsApp"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>

                        <button
                          onClick={() => {
                            if (confirm(`Delete record for Order #${order.orderNumber}?`)) {
                              deleteOrder(order.id);
                            }
                          }}
                          className="p-1.5 bg-zinc-800 hover:bg-rose-500 hover:text-white text-zinc-400 rounded-lg transition-colors"
                          title="Delete order"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Customer Info & Items Breakdown */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
                      {/* Customer Info (5 cols) */}
                      <div className="md:col-span-5 p-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80 space-y-1.5">
                        <div className="font-bold text-zinc-200 flex items-center justify-between">
                          <span>{order.customer.fullName}</span>
                          <span className="text-amber-400 font-mono">{order.customer.phoneNumber}</span>
                        </div>
                        <p className="text-zinc-400">{order.customer.email}</p>
                        <p className="text-zinc-300 leading-relaxed">
                          {order.customer.address}, <strong className="text-white">{order.customer.city}</strong>
                        </p>
                        {order.customer.notes && (
                          <p className="text-amber-300/80 italic pt-1 border-t border-zinc-800">
                            Notes: "{order.customer.notes}"
                          </p>
                        )}
                      </div>

                      {/* Purchased Items (7 cols) */}
                      <div className="md:col-span-7 flex flex-col justify-between">
                        <div className="space-y-2">
                          {order.items.map(item => (
                            <div key={item.product.id} className="flex items-center justify-between text-xs">
                              <div className="flex items-center gap-2 min-w-0">
                                <img
                                  src={item.product.images[0]}
                                  alt=""
                                  className="w-8 h-8 rounded object-cover border border-zinc-800"
                                />
                                <span className="text-zinc-200 truncate max-w-xs">
                                  {item.product.name} (x{item.quantity})
                                </span>
                              </div>
                              <span className="font-bold text-amber-400 shrink-0">
                                {formatPrice(item.product.discountPrice * item.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 border-t border-zinc-800 flex items-center justify-between font-bold text-sm">
                          <span className="text-zinc-400">Total COD Amount:</span>
                          <span className="text-amber-400 text-base">{formatPrice(order.totalAmount)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PROMO VIDEO SETTINGS */}
        {activeTab === 'promo-video' && (
          <div className="max-w-3xl bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white">Promotional Video Section Settings</h2>
              <p className="text-xs text-zinc-400 mt-1">
                Customize the video showcase featured on your homepage without touching code.
              </p>
            </div>

            <form onSubmit={handleSavePromoVideo} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">Badge Tagline</label>
                <input
                  type="text"
                  value={promoBadge}
                  onChange={e => setPromoBadge(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">Headline</label>
                <input
                  type="text"
                  value={promoTitle}
                  onChange={e => setPromoTitle(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">Subtitle Description</label>
                <textarea
                  rows={2}
                  value={promoSubtitle}
                  onChange={e => setPromoSubtitle(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 rounded-xl px-3 py-2 text-xs text-white resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">
                  Video URL (Direct MP4 or Web Video Stream)
                </label>
                <input
                  type="url"
                  value={promoUrl}
                  onChange={e => setPromoUrl(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 rounded-xl px-3 py-2 text-xs text-white"
                />
                <div className="flex gap-2 mt-2">
                  <button
                    type="button"
                    onClick={() => setPromoUrl('https://assets.mixkit.co/videos/preview/mixkit-wrist-watch-close-up-40618-large.mp4')}
                    className="text-[11px] text-amber-400 bg-zinc-800 px-2 py-1 rounded hover:bg-zinc-700"
                  >
                    Preset 1: Luxury Watch Close-Up
                  </button>
                  <button
                    type="button"
                    onClick={() => setPromoUrl('https://assets.mixkit.co/videos/preview/mixkit-putting-on-a-pair-of-headphones-42777-large.mp4')}
                    className="text-[11px] text-amber-400 bg-zinc-800 px-2 py-1 rounded hover:bg-zinc-700"
                  >
                    Preset 2: Studio Audio
                  </button>
                  <button
                    type="button"
                    onClick={() => setPromoUrl('https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-filmmaker-handling-a-camera-42861-large.mp4')}
                    className="text-[11px] text-amber-400 bg-zinc-800 px-2 py-1 rounded hover:bg-zinc-700"
                  >
                    Preset 3: 4K Tech Camera
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">Poster Image URL (Placeholder)</label>
                <input
                  type="url"
                  value={promoPoster}
                  onChange={e => setPromoPoster(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700/80 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">Button CTA Text</label>
                  <input
                    type="text"
                    value={promoButtonText}
                    onChange={e => setPromoButtonText(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-700/80 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">Target Category</label>
                  <select
                    value={promoLinkCategory}
                    onChange={e => setPromoLinkCategory(e.target.value as Category)}
                    className="w-full bg-zinc-950 border border-zinc-700/80 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {categoriesList.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg"
              >
                <Save className="w-4 h-4" />
                <span>Save Video Showcase Settings</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: STORE SETTINGS & BACKUP */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white">Catalog Backup & Reset</h2>
              <p className="text-xs text-zinc-400 mt-1">
                You can easily restore the initial luxury demo catalog or export your current catalog to JSON.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-zinc-200">Restore Factory Luxury Demo Catalog</h4>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Resets all product items, photos, and demo orders to the initial luxury state.
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (confirm('Reset store catalog to factory demo products?')) {
                      resetToDefaultProducts();
                    }
                  }}
                  className="bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 text-zinc-200 font-semibold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore Catalog</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCT ADD / EDIT MODAL */}
        {isFormOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden my-8 p-6 sm:p-8 animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col justify-between">
              {/* Modal Top */}
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">
                      {editingProductId ? 'Edit Product Details' : 'Publish New Product'}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      Set pricing, discount percentage, images, video and stock in real time.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsFormOpen(false)}
                  className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800"
                >
                  <Trash2 className="w-5 h-5 hidden" />
                  <span>✕</span>
                </button>
              </div>

              {/* Form Body */}
              <form id="product-admin-form" onSubmit={handleSaveProduct} className="flex-1 overflow-y-auto py-6 space-y-6 pr-1">
                {/* 1. Basic Info */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                    1. Product Title & Category
                  </h4>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">Product Name *</label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={e => setFormName(e.target.value)}
                      placeholder="e.g. Zelvora Royal Chrono Automatic Watch"
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">Category *</label>
                      <select
                        value={formCategory}
                        onChange={e => setFormCategory(e.target.value as Category)}
                        className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                      >
                        {categoriesList.map(c => (
                          <option key={c} value={c} className="bg-zinc-950 text-white">
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">SKU / Model Code</label>
                      <input
                        type="text"
                        value={formSku}
                        onChange={e => setFormSku(e.target.value)}
                        placeholder="ZLV-WCH-09"
                        className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">Tagline / Short Subtitle</label>
                    <input
                      type="text"
                      value={formTagline}
                      onChange={e => setFormTagline(e.target.value)}
                      placeholder="e.g. Surgical-grade 316L Stainless Steel & Sapphire Glass"
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">Detailed Description *</label>
                    <textarea
                      required
                      rows={3}
                      value={formDescription}
                      onChange={e => setFormDescription(e.target.value)}
                      placeholder="Comprehensive details about materials, craftsmanship, benefits, and specifications..."
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 resize-none"
                    />
                  </div>
                </div>

                {/* 2. Pricing & Automatic Discount */}
                <div className="space-y-4 pt-4 border-t border-zinc-800">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center justify-between">
                    <span>2. Pricing & Discount Calculation</span>
                    <span className="text-emerald-400 lowercase font-normal text-[11px]">
                      Automatic discount calculation
                    </span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Original Price (USD $) *
                      </label>
                      <input
                        type="number"
                        min="1"
                        step="0.01"
                        required
                        value={formOriginalPrice}
                        onChange={e => setFormOriginalPrice(parseFloat(e.target.value) || 0)}
                        className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Sale / Discounted Price (USD $) *
                      </label>
                      <input
                        type="number"
                        min="1"
                        step="0.01"
                        required
                        value={formDiscountPrice}
                        onChange={e => setFormDiscountPrice(parseFloat(e.target.value) || 0)}
                        className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-xs text-amber-400 focus:outline-none focus:border-amber-400 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Calculated Discount %
                      </label>
                      <div className="bg-zinc-950 border border-emerald-500/30 rounded-xl px-3.5 py-2.5 text-xs text-emerald-400 font-black flex items-center justify-between">
                        <span>-{autoDiscountPct}% OFF</span>
                        <Tag className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Stock & Badges */}
                <div className="space-y-4 pt-4 border-t border-zinc-800">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                    3. Stock Quantity & Badges
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">Available Stock Units *</label>
                      <input
                        type="number"
                        min="0"
                        required
                        value={formStockQuantity}
                        onChange={e => {
                          const qty = parseInt(e.target.value) || 0;
                          setFormStockQuantity(qty);
                          setFormInStock(qty > 0);
                        }}
                        className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">Custom Sale Badge Text</label>
                      <input
                        type="text"
                        value={formSaleBadge}
                        onChange={e => setFormSaleBadge(e.target.value)}
                        placeholder="e.g. HOT DEAL, LIMITED, 50% OFF"
                        className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-zinc-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formInStock}
                        onChange={e => setFormInStock(e.target.checked)}
                        className="accent-amber-400 w-4 h-4 rounded"
                      />
                      <span>In Stock Status</span>
                    </label>

                    <label className="flex items-center gap-2 text-xs font-semibold text-zinc-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formIsNewArrival}
                        onChange={e => setFormIsNewArrival(e.target.checked)}
                        className="accent-amber-400 w-4 h-4 rounded"
                      />
                      <span>Mark as "New Arrival"</span>
                    </label>

                    <label className="flex items-center gap-2 text-xs font-semibold text-zinc-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formIsBestSeller}
                        onChange={e => setFormIsBestSeller(e.target.checked)}
                        className="accent-amber-400 w-4 h-4 rounded"
                      />
                      <span>Mark as "Best Seller"</span>
                    </label>
                  </div>
                </div>

                {/* 4. Media Upload (Images & Video) */}
                <div className="space-y-4 pt-4 border-t border-zinc-800">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center justify-between">
                    <span>4. Product Images & Video</span>
                    <span className="text-zinc-400 font-normal text-[11px]">
                      Upload local files or paste image URLs
                    </span>
                  </h4>

                  {/* Upload via local file picker */}
                  <div className="border-2 border-dashed border-zinc-700 hover:border-amber-400/60 rounded-2xl p-4 text-center bg-zinc-900/40">
                    <UploadCloud className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-zinc-200">
                      Drag and drop product photos or click to browse
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-1">PNG, JPG, WebP supported</p>
                    <label className="mt-3 inline-block bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold px-4 py-1.5 rounded-lg cursor-pointer">
                      Select Files
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Add via URL */}
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={formImageInput}
                      onChange={e => setFormImageInput(e.target.value)}
                      placeholder="Or paste external image URL (Unsplash, CDN, etc.)..."
                      className="flex-1 bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold px-4 py-2 rounded-xl"
                    >
                      Add Image
                    </button>
                  </div>

                  {/* Uploaded Images Preview list */}
                  <div className="flex items-center gap-3 overflow-x-auto pb-2">
                    {formImages.map((img, idx) => (
                      <div key={idx} className="relative w-20 h-20 rounded-xl overflow-hidden border border-zinc-700 shrink-0 bg-zinc-950 group">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1 right-1 bg-black/80 hover:bg-rose-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ✕
                        </button>
                        {idx === 0 && (
                          <span className="absolute bottom-0 inset-x-0 bg-amber-500 text-zinc-950 text-[9px] font-bold text-center">
                            Cover
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Product Video URL */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Product Video URL (MP4 Stream or Web Video)
                    </label>
                    <input
                      type="url"
                      value={formVideoUrl}
                      onChange={e => setFormVideoUrl(e.target.value)}
                      placeholder="https://assets.mixkit.co/videos/preview/...mp4"
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* 5. Bullet Highlights */}
                <div className="space-y-2 pt-4 border-t border-zinc-800">
                  <label className="block text-xs font-bold text-amber-400 uppercase tracking-widest">
                    5. Key Bullet Features (One feature per line)
                  </label>
                  <textarea
                    rows={3}
                    value={formFeatures}
                    onChange={e => setFormFeatures(e.target.value)}
                    placeholder="Surgical-grade 316L casing&#10;Scratch resistant sapphire glass&#10;100m Water resistance"
                    className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400 font-mono resize-none"
                  />
                </div>
              </form>

              {/* Modal Footer Actions */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  form="product-admin-form"
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-black px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl hover:shadow-amber-500/25 transition-all cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingProductId ? 'Save Product Changes' : 'Publish Product to Live Store'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
