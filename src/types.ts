export type Category = 
  | 'All'
  | 'Luxury Watches'
  | 'Audio & Tech'
  | 'Smart Living'
  | 'Leather & Bags'
  | 'Beauty & Grooming'
  | 'Jewelry & Accessories';

export interface ProductReview {
  id: string;
  userName: string;
  userEmail?: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  avatarUrl?: string;
}

export interface Product {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  category: Category;
  originalPrice: number;
  discountPrice: number;
  discountPercentage: number;
  stockQuantity: number;
  inStock: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isFeatured?: boolean;
  saleBadge?: string; // e.g. 'HOT SALE', '50% OFF', 'BEST DEAL', 'LIMITED'
  images: string[];
  videoUrl?: string;
  rating: number;
  reviewCount: number;
  sku: string;
  features: string[];
  specifications?: Record<string, string>;
  createdAt: string;
  reviews?: ProductReview[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export type OrderStatus = 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface OrderCustomer {
  fullName: string;
  phoneNumber: string;
  email: string;
  address: string;
  city: string;
  postalCode?: string;
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: OrderCustomer;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  deliveryFee: number;
  totalAmount: number;
  paymentMethod: 'Cash on Delivery' | 'Card on Delivery' | 'Direct Bank Transfer';
  status: OrderStatus;
  createdAt: string;
  estimatedDelivery: string;
  trackingNumber?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'customer';
  avatar?: string;
  addresses?: Array<{
    id: string;
    label: string;
    street: string;
    city: string;
    phone: string;
  }>;
}

export interface PromoVideoConfig {
  title: string;
  subtitle: string;
  badge: string;
  videoUrl: string;
  posterUrl: string;
  buttonText: string;
  buttonLinkCategory: Category | 'All';
  description: string;
}

export type Currency = 'USD' | 'PKR' | 'EUR' | 'GBP' | 'AED';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  rate: number; // multiplier relative to USD
}
