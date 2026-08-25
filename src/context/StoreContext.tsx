import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import {
  Product,
  CartItem,
  Order,
  OrderStatus,
  User,
  Category,
  Currency,
  PromoVideoConfig,
  ProductReview
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_PROMO_VIDEO
} from '../data/initialProducts';

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  type?: 'success' | 'info' | 'warning' | 'error';
}

export type PageView = 'home' | 'shop' | 'about' | 'contact' | 'track' | 'account' | 'product-detail' | 'admin';

interface StoreContextType {
  // Brand & Business Info
  brandName: string;
  tagline: string;
  contactNumber: string;
  contactEmail: string;
  whatsAppUrl: string;

  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetToDefaultProducts: () => void;
  addProductReview: (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => void;
  
  // Navigation & Views
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  selectedProductId: string | null;
  openProductDetail: (id: string) => void;
  selectedCategory: Category;
  setSelectedCategory: (category: Category) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedColor?: string, selectedSize?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  deliveryFee: number;
  freeShippingThreshold: number;
  total: number;

  // Quick Buy
  buyNow: (product: Product, quantity?: number) => void;

  // Wishlist
  wishlist: string[]; // product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Orders & Checkout
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'status'>) => Order;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  deleteOrder: (orderId: string) => void;
  latestOrder: Order | null;
  setLatestOrder: (order: Order | null) => void;
  getWhatsAppOrderMessage: (order: Order) => string;

  // Currency
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (amountInUSD: number) => string;

  // User / Auth
  currentUser: User | null;
  login: (email: string, pass: string) => boolean;
  register: (name: string, email: string, pass: string, phone?: string) => boolean;
  loginWithGoogle: () => void;
  loginAsDemoAdmin: () => void;
  loginAsDemoCustomer: () => void;
  logout: () => void;

  // Promo Video
  promoVideo: PromoVideoConfig;
  updatePromoVideo: (updates: Partial<PromoVideoConfig>) => void;

  // Modals & Drawers
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  isOrderSuccessOpen: boolean;
  setIsOrderSuccessOpen: (open: boolean) => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (title: string, message?: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const CURRENCY_RATES: Record<Currency, { symbol: string; rate: number; prefix: boolean }> = {
  USD: { symbol: '$', rate: 1, prefix: true },
  PKR: { symbol: 'Rs. ', rate: 278, prefix: true },
  EUR: { symbol: '€', rate: 0.92, prefix: true },
  GBP: { symbol: '£', rate: 0.79, prefix: true },
  AED: { symbol: 'AED ', rate: 3.67, prefix: true }
};

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const brandName = 'ZELVORA';
  const tagline = 'Discover More. Live Better.';
  const contactNumber = '03379676813';
  const contactEmail = 'lubnamariyam33@gmail.com';
  const whatsAppUrl = `https://wa.me/923379676813`;

  // LocalStorage state initialization
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('zelvora_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('zelvora_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('zelvora_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('zelvora_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('zelvora_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [promoVideo, setPromoVideo] = useState<PromoVideoConfig>(() => {
    try {
      const saved = localStorage.getItem('zelvora_promo_video');
      return saved ? JSON.parse(saved) : INITIAL_PROMO_VIDEO;
    } catch {
      return INITIAL_PROMO_VIDEO;
    }
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    try {
      const saved = localStorage.getItem('zelvora_currency');
      return (saved as Currency) || 'USD';
    } catch {
      return 'USD';
    }
  });

  // UI state
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState(false);
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);

  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('zelvora_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('zelvora_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('zelvora_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('zelvora_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('zelvora_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('zelvora_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('zelvora_promo_video', JSON.stringify(promoVideo));
  }, [promoVideo]);

  useEffect(() => {
    localStorage.setItem('zelvora_currency', currency);
  }, [currency]);

  // Toast System
  const addToast = (title: string, message?: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Price Formatter
  const formatPrice = (amountInUSD: number) => {
    const conf = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
    const converted = amountInUSD * conf.rate;
    if (currency === 'PKR') {
      return `${conf.symbol}${Math.round(converted).toLocaleString()}`;
    }
    return `${conf.symbol}${converted.toFixed(2)}`;
  };

  // Product Operations
  const addProduct = (productData: Omit<Product, 'id' | 'createdAt'>): Product => {
    const newProduct: Product = {
      ...productData,
      id: `zlv-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString()
    };
    setProducts(prev => [newProduct, ...prev]);
    addToast('Product Published', `${newProduct.name} is now live on ZELVORA.`, 'success');
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        const updated = { ...p, ...updates };
        // Recalculate discount percentage if prices change
        if (updates.originalPrice !== undefined || updates.discountPrice !== undefined) {
          const orig = updates.originalPrice ?? p.originalPrice;
          const disc = updates.discountPrice ?? p.discountPrice;
          if (orig > 0) {
            updated.discountPercentage = Math.round(((orig - disc) / orig) * 100);
          }
        }
        return updated;
      }
      return p;
    }));
    addToast('Product Updated', 'Changes saved successfully.', 'info');
  };

  const deleteProduct = (id: string) => {
    const target = products.find(p => p.id === id);
    setProducts(prev => prev.filter(p => p.id !== id));
    // Also remove from cart if present
    setCart(prev => prev.filter(item => item.product.id !== id));
    addToast('Product Deleted', target?.name ? `${target.name} has been removed.` : 'Item deleted', 'warning');
  };

  const resetToDefaultProducts = () => {
    setProducts(INITIAL_PRODUCTS);
    localStorage.setItem('zelvora_products', JSON.stringify(INITIAL_PRODUCTS));
    addToast('Catalog Restored', 'Reset to factory luxury demo catalog.', 'info');
  };

  const addProductReview = (productId: string, reviewData: Omit<ProductReview, 'id' | 'date'>) => {
    const newReview: ProductReview = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };

    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const updatedReviews = [newReview, ...(p.reviews || [])];
        const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
        const avgRating = Number((totalRating / updatedReviews.length).toFixed(1));
        return {
          ...p,
          reviews: updatedReviews,
          reviewCount: updatedReviews.length,
          rating: avgRating
        };
      }
      return p;
    }));
    addToast('Review Submitted', 'Thank you for your valuable feedback!', 'success');
  };

  // Navigation Helpers
  const openProductDetail = (id: string) => {
    setSelectedProductId(id);
    setCurrentPage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart Calculations
  const addToCart = (product: Product, quantity = 1, selectedColor?: string, selectedSize?: string) => {
    if (!product.inStock || product.stockQuantity <= 0) {
      addToast('Out of Stock', 'This item is currently unavailable.', 'error');
      return;
    }

    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(newQty, product.stockQuantity)
        };
        return updated;
      } else {
        return [...prev, {
          product,
          quantity: Math.min(quantity, product.stockQuantity),
          selectedColor,
          selectedSize
        }];
      }
    });

    addToast('Added to Bag', `${product.name} (x${quantity}) added to cart.`, 'success');
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    addToast('Item Removed', 'Item was removed from your bag.', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const safeQty = Math.min(quantity, item.product.stockQuantity);
        return { ...item, quantity: safeQty };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  const buyNow = (product: Product, quantity = 1) => {
    addToCart(product, quantity);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const cartCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.product.discountPrice * item.quantity), 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    if (appliedCoupon === 'ZELVORA10') {
      return subtotal * 0.10;
    }
    if (appliedCoupon === 'VIP20') {
      return subtotal * 0.20;
    }
    return 0;
  }, [subtotal, appliedCoupon]);

  const freeShippingThreshold = 100; // Free shipping over $100
  const deliveryFee = useMemo(() => {
    if (subtotal === 0) return 0;
    if (appliedCoupon === 'FREESHIP') return 0;
    return subtotal >= freeShippingThreshold ? 0 : 9.99;
  }, [subtotal, appliedCoupon]);

  const total = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + deliveryFee);
  }, [subtotal, discountAmount, deliveryFee]);

  const applyCoupon = (code: string) => {
    const formatted = code.trim().toUpperCase();
    if (formatted === 'ZELVORA10') {
      setAppliedCoupon('ZELVORA10');
      addToast('Coupon Applied', '10% discount has been applied to your order!', 'success');
      return { success: true, message: '10% discount applied!' };
    }
    if (formatted === 'VIP20') {
      setAppliedCoupon('VIP20');
      addToast('VIP Coupon Applied', '20% VIP privilege discount applied!', 'success');
      return { success: true, message: '20% VIP discount applied!' };
    }
    if (formatted === 'FREESHIP') {
      setAppliedCoupon('FREESHIP');
      addToast('Free Shipping Applied', 'Standard delivery fee waived!', 'success');
      return { success: true, message: 'Free shipping applied!' };
    }
    addToast('Invalid Coupon', 'Please enter a valid promotion code.', 'error');
    return { success: false, message: 'Invalid promo code. Try ZELVORA10 or FREESHIP' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Coupon Removed', 'Promotion discount was removed.', 'info');
  };

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast('Wishlist', 'Item removed from your saved list.', 'info');
        return prev.filter(id => id !== productId);
      } else {
        addToast('Wishlist', 'Item added to your saved luxury favorites!', 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Orders
  const createOrder = (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'status'>): Order => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const orderNumber = `ZLV-${randomNum}`;
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      trackingNumber: `TRK-${Date.now().toString().slice(-8)}`
    };

    setOrders(prev => [newOrder, ...prev]);
    setLatestOrder(newOrder);

    // Reduce stock quantities
    setProducts(prev => prev.map(prod => {
      const orderItem = orderData.items.find(item => item.product.id === prod.id);
      if (orderItem) {
        const remaining = Math.max(0, prod.stockQuantity - orderItem.quantity);
        return {
          ...prod,
          stockQuantity: remaining,
          inStock: remaining > 0
        };
      }
      return prod;
    }));

    clearCart();
    setAppliedCoupon(null);
    setIsCheckoutOpen(false);
    setIsOrderSuccessOpen(true);
    addToast('Order Placed Successfully!', `Order #${orderNumber} is confirmed.`, 'success');

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    addToast('Order Status Updated', `Order set to ${newStatus}.`, 'info');
  };

  const deleteOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
    addToast('Order Deleted', 'Order record removed.', 'warning');
  };

  const getWhatsAppOrderMessage = (order: Order) => {
    const itemsList = order.items
      .map(i => `• ${i.product.name} (Qty: ${i.quantity}) - ${formatPrice(i.product.discountPrice * i.quantity)}`)
      .join('\n');

    const msg = `*NEW ORDER INQUIRY - ZELVORA*\n` +
      `*Order ID:* ${order.orderNumber}\n` +
      `*Customer:* ${order.customer.fullName}\n` +
      `*Phone:* ${order.customer.phoneNumber}\n` +
      `*Address:* ${order.customer.address}, ${order.customer.city}\n\n` +
      `*Items:*\n${itemsList}\n\n` +
      `*Total Amount:* ${formatPrice(order.totalAmount)} (Cash on Delivery)\n` +
      `*Status:* ${order.status}\n\n` +
      `Please confirm my dispatch timeline. Thank you!`;

    return encodeURIComponent(msg);
  };

  // Auth
  const login = (email: string, pass: string) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    const isAdmin = cleanEmail.includes('admin') || 
      cleanEmail === 'baiga3849@gmail.com' || 
      cleanEmail === 'lubnamariyam33@gmail.com' || 
      pass === 'admin123' ||
      pass === 'zelvora_admin_2026';

    if (isAdmin) {
      const adminUser: User = {
        id: 'usr-admin-1',
        name: cleanEmail === 'baiga3849@gmail.com' ? 'Admin (Baig)' : 'ZELVORA Executive Admin',
        email: email || 'admin@zelvora.com',
        phone: '03379676813',
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
      };
      setCurrentUser(adminUser);
      setIsAuthModalOpen(false);
      addToast('Admin Authenticated', 'Secure access granted to store management.', 'success');
      return true;
    }

    const customerUser: User = {
      id: `usr-${Date.now().toString().slice(-4)}`,
      name: (email.split('@')[0] || 'VIP Member').toUpperCase(),
      email,
      phone: '03379676813',
      role: 'customer'
    };
    setCurrentUser(customerUser);
    setIsAuthModalOpen(false);
    addToast('Welcome Back', `Glad to see you again, ${customerUser.name}!`, 'success');
    return true;
  };

  const register = (name: string, email: string, _pass: string, phone = '03379676813') => {
    const newUser: User = {
      id: `usr-${Date.now().toString().slice(-4)}`,
      name,
      email,
      phone,
      role: 'customer'
    };
    setCurrentUser(newUser);
    setIsAuthModalOpen(false);
    addToast('Account Created', `Welcome to ZELVORA VIP Club, ${name}!`, 'success');
    return true;
  };

  const loginWithGoogle = () => {
    const googleUser: User = {
      id: 'usr-google-88',
      name: 'Lubna Mariyam',
      email: 'lubnamariyam33@gmail.com',
      phone: '03379676813',
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
    };
    setCurrentUser(googleUser);
    setIsAuthModalOpen(false);
    addToast('Google Sign-In Successful', 'Authenticated securely with Google.', 'success');
  };

  const loginAsDemoAdmin = () => {
    const adminUser: User = {
      id: 'usr-admin-master',
      name: 'Zelvora Admin Officer',
      email: 'admin@zelvora.com',
      phone: '03379676813',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
    };
    setCurrentUser(adminUser);
    setIsAuthModalOpen(false);
    setCurrentPage('admin');
    addToast('Admin Portal Activated', 'You have full access to product management and orders.', 'success');
  };

  const loginAsDemoCustomer = () => {
    const demoUser: User = {
      id: 'usr-demo-customer',
      name: 'Mariyam Lubna',
      email: 'lubnamariyam33@gmail.com',
      phone: '03379676813',
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop'
    };
    setCurrentUser(demoUser);
    setIsAuthModalOpen(false);
    addToast('VIP Customer Demo Active', 'Logged in as VIP customer.', 'success');
  };

  const logout = () => {
    setCurrentUser(null);
    if (currentPage === 'admin' || currentPage === 'account') {
      setCurrentPage('home');
    }
    addToast('Logged Out', 'You have been signed out securely.', 'info');
  };

  // Promo Video
  const updatePromoVideo = (updates: Partial<PromoVideoConfig>) => {
    setPromoVideo(prev => ({ ...prev, ...updates }));
    addToast('Video Settings Updated', 'Promotional showcase video refreshed.', 'success');
  };

  return (
    <StoreContext.Provider
      value={{
        brandName,
        tagline,
        contactNumber,
        contactEmail,
        whatsAppUrl,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetToDefaultProducts,
        addProductReview,
        currentPage,
        setCurrentPage,
        selectedProductId,
        openProductDetail,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        subtotal,
        discountAmount,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        deliveryFee,
        freeShippingThreshold,
        total,
        buyNow,
        wishlist,
        toggleWishlist,
        isInWishlist,
        orders,
        createOrder,
        updateOrderStatus,
        deleteOrder,
        latestOrder,
        setLatestOrder,
        getWhatsAppOrderMessage,
        currency,
        setCurrency,
        formatPrice,
        currentUser,
        login,
        register,
        loginWithGoogle,
        loginAsDemoAdmin,
        loginAsDemoCustomer,
        logout,
        promoVideo,
        updatePromoVideo,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        quickViewProduct,
        setQuickViewProduct,
        isOrderSuccessOpen,
        setIsOrderSuccessOpen,
        toasts,
        addToast,
        removeToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
