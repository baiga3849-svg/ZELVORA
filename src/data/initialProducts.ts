import { Product, PromoVideoConfig } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'zlv-101',
    name: 'Zelvora Chrono Royale Automatic Watch',
    tagline: 'Surgical-grade 316L Stainless Steel & Sapphire Glass',
    description: 'Masterfully crafted luxury chronograph with a self-winding mechanical movement, scratch-resistant sapphire crystal glass, and 100m water resistance. Designed for distinguished everyday sophistication and enduring durability.',
    category: 'Luxury Watches',
    originalPrice: 249.00,
    discountPrice: 129.00,
    discountPercentage: 48,
    stockQuantity: 18,
    inStock: true,
    isNewArrival: true,
    isBestSeller: true,
    isFeatured: true,
    saleBadge: 'LIMITED DROP',
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1547996160-71dfa635826f?q=80&w=1000&auto=format&fit=crop'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-wrist-watch-close-up-40618-large.mp4',
    rating: 4.9,
    reviewCount: 142,
    sku: 'ZLV-WCH-01',
    features: [
      'Genuine 316L solid stainless steel casing',
      'Anti-reflective scratch-proof sapphire crystal',
      'Japanese automatic self-winding movement',
      '10 ATM / 100M Water resistant depth'
    ],
    specifications: {
      'Case Diameter': '42 mm',
      'Movement': 'Automatic Calibre 8215',
      'Band Width': '22 mm',
      'Water Resistance': '100 Meters / 10 ATM',
      'Glass': 'Double-domed Sapphire'
    },
    createdAt: '2026-01-10T08:00:00Z',
    reviews: [
      {
        id: 'rev-1',
        userName: 'Alexander Wright',
        rating: 5,
        date: '2026-02-14',
        comment: 'Exceptional build quality. The weight feels substantial and the sapphire crystal is crystal clear. Delivery came in 3 days!',
        verifiedPurchase: true
      },
      {
        id: 'rev-2',
        userName: 'Hamza Malik',
        rating: 5,
        date: '2026-02-19',
        comment: 'Ordered via Cash on Delivery in Lahore. Package arrived impeccably packed with authenticity card. 10/10 recommend Zelvora.',
        verifiedPurchase: true
      }
    ]
  },
  {
    id: 'zlv-102',
    name: 'AcousticPure Spatial ANC Wireless Headphones',
    tagline: 'Lossless Hi-Res Audio & 45dB Active Noise Cancellation',
    description: 'Immerse in studio-grade acoustic clarity. Equipped with dual 40mm beryllium drivers, active hybrid noise cancellation, memory foam ear cups, and 65 hours of non-stop battery life with fast USB-C charge.',
    category: 'Audio & Tech',
    originalPrice: 199.00,
    discountPrice: 89.00,
    discountPercentage: 55,
    stockQuantity: 24,
    inStock: true,
    isNewArrival: false,
    isBestSeller: true,
    isFeatured: true,
    saleBadge: '55% OFF',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1000&auto=format&fit=crop'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-putting-on-a-pair-of-headphones-42777-large.mp4',
    rating: 4.8,
    reviewCount: 98,
    sku: 'ZLV-AUD-02',
    features: [
      'Hybrid ANC with 4 adaptive microphone arrays',
      '65 Hours total playback on single charge',
      'Ultra-soft protein leather ear cushions',
      'Bluetooth 5.4 with multipoint pairing'
    ],
    specifications: {
      'Driver Size': '40mm Custom Beryllium',
      'Battery Life': 'Up to 65 hours (ANC off)',
      'Charging Time': '10 min quick charge for 6 hours',
      'Weight': '248g'
    },
    createdAt: '2026-01-15T10:00:00Z',
    reviews: [
      {
        id: 'rev-3',
        userName: 'Sophia Laurent',
        rating: 5,
        date: '2026-02-02',
        comment: 'The noise cancellation completely blocks out my commuter train. Very comfortable even after 6 hours on Zoom calls.',
        verifiedPurchase: true
      }
    ]
  },
  {
    id: 'zlv-103',
    name: 'Venezia Handcrafted Full-Grain Leather Weekender',
    tagline: 'Top-tier Italian Vegetable Tanned Leather',
    description: 'Engineered for the discerning traveler. Features a dedicated aerated shoe compartment, reinforced brass hardware, waterproof nylon lining, and detachable padded shoulder strap.',
    category: 'Leather & Bags',
    originalPrice: 289.00,
    discountPrice: 149.00,
    discountPercentage: 48,
    stockQuantity: 12,
    inStock: true,
    isNewArrival: true,
    isBestSeller: false,
    isFeatured: true,
    saleBadge: 'HANDMADE',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 5.0,
    reviewCount: 64,
    sku: 'ZLV-LEA-03',
    features: [
      '100% Genuine vegetable tanned full-grain cowhide',
      'Dedicated zippered shoe & laundry compartment',
      'YKK antique brass heavy-duty zippers',
      'Meets all airline carry-on size standards'
    ],
    specifications: {
      'Dimensions': '52cm x 28cm x 30cm',
      'Capacity': '45 Liters',
      'Material': 'Full Grain Artisan Leather',
      'Hardware': 'Antique Solid Brass'
    },
    createdAt: '2026-01-20T12:00:00Z',
    reviews: [
      {
        id: 'rev-4',
        userName: 'Zaid Khan',
        rating: 5,
        date: '2026-02-18',
        comment: 'Smells like authentic high-end leather. The shoe section is genius. Highly recommended for business trips.',
        verifiedPurchase: true
      }
    ]
  },
  {
    id: 'zlv-104',
    name: 'TitanRing Gen-3 Smart Health & Sleep Tracker',
    tagline: 'Aerospace Grade Titanium with 7-Day Battery',
    description: 'Discreet, lightweight biometric tracking right on your finger. Monitors heart rate variability (HRV), skin temperature, sleep stages, SpO2 blood oxygen, and daily recovery scores without any monthly subscription fees.',
    category: 'Smart Living',
    originalPrice: 179.00,
    discountPrice: 99.00,
    discountPercentage: 45,
    stockQuantity: 28,
    inStock: true,
    isNewArrival: true,
    isBestSeller: true,
    isFeatured: true,
    saleBadge: 'TRENDING #1',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-checking-her-smart-watch-41131-large.mp4',
    rating: 4.9,
    reviewCount: 112,
    sku: 'ZLV-SMR-04',
    features: [
      'Aerospace grade titanium with medical hypoallergenic inner resin',
      '50m Water resistant - suitable for swimming and showering',
      'Zero monthly subscriptions forever',
      'iOS & Android instant sync'
    ],
    specifications: {
      'Weight': 'Only 2.8 grams',
      'Battery': '7 Days continuous monitoring',
      'Connectivity': 'Bluetooth Low Energy 5.3',
      'Waterproof': '5 ATM / 50M'
    },
    createdAt: '2026-01-22T14:00:00Z',
    reviews: []
  },
  {
    id: 'zlv-105',
    name: 'AuraMist Ultrasonic Flame Atmosphere Diffuser',
    tagline: 'Realistic Ambient LED Fireplace & Essential Oil Humidifier',
    description: 'Transform your living or work space into a soothing sanctuary. Uses high-frequency ultrasonic vibrations to atomize water and essential oils with a safe, mesmerizing realistic flame lighting effect.',
    category: 'Smart Living',
    originalPrice: 79.00,
    discountPrice: 39.00,
    discountPercentage: 51,
    stockQuantity: 45,
    inStock: true,
    isNewArrival: false,
    isBestSeller: true,
    isFeatured: false,
    saleBadge: 'HOT DEAL',
    images: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.7,
    reviewCount: 230,
    sku: 'ZLV-LIV-05',
    features: [
      'Realistic dual-tone flame LED lighting (Warm Amber & Ice Blue)',
      'Whisper-quiet operation (<25dB)',
      'Automatic waterless auto-shutoff safety sensor',
      'Type-C powered with 250ml reservoir'
    ],
    specifications: {
      'Tank Volume': '250 ml',
      'Working Time': '8-10 Hours continuous',
      'Noise Level': '< 25 dB',
      'Power': '5V 2A USB Type-C'
    },
    createdAt: '2026-01-18T16:00:00Z',
    reviews: []
  },
  {
    id: 'zlv-106',
    name: 'Luminess 24K Gold & Rose Quartz Facial Sculpting Set',
    tagline: 'Microcurrent & Thermal Lymphatic Contouring Device',
    description: 'Professional at-home beauty spa routine. Combines 6,000 sonic vibrations per minute with natural Brazilian rose quartz and 24K gold ions to firm skin, reduce puffiness, and enhance serum absorption.',
    category: 'Beauty & Grooming',
    originalPrice: 119.00,
    discountPrice: 59.00,
    discountPercentage: 50,
    stockQuantity: 19,
    inStock: true,
    isNewArrival: true,
    isBestSeller: false,
    isFeatured: true,
    saleBadge: '50% OFF',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 77,
    sku: 'ZLV-BEA-06',
    features: [
      'Natural A-grade Brazilian rose quartz head',
      '6,000 VPM sonic micro-pulsation motor',
      'IPX7 100% waterproof for in-shower use',
      'Luxury velvet travel pouch included'
    ],
    specifications: {
      'Material': 'Rose Quartz & 24K Gold Plated Zinc Alloy',
      'Vibration': '6,000 RPM',
      'Power': '1x AA Battery (included)',
      'Waterproof': 'IPX7'
    },
    createdAt: '2026-01-25T11:00:00Z',
    reviews: []
  },
  {
    id: 'zlv-107',
    name: 'Celestial Moissanite Solitaire Pendant Necklace',
    tagline: '18K White Gold Plated Sterling Silver & VVS1 Clarity',
    description: 'Dazzling fire exceeding traditional diamonds. Features a certified 2.0 Carat round brilliant cut Moissanite stone set in hypoallergenic S925 sterling silver with triple-layer platinum electroplating.',
    category: 'Jewelry & Accessories',
    originalPrice: 189.00,
    discountPrice: 95.00,
    discountPercentage: 50,
    stockQuantity: 15,
    inStock: true,
    isNewArrival: false,
    isBestSeller: true,
    isFeatured: false,
    saleBadge: 'CERTIFIED',
    images: [
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611591477281-497bf66d7650?q=80&w=1000&auto=format&fit=crop'
    ],
    rating: 5.0,
    reviewCount: 88,
    sku: 'ZLV-JWL-07',
    features: [
      '2.0 Carat D-Color VVS1 clarity Moissanite stone',
      'Passes thermal diamond testers guaranteed',
      'Solid 925 sterling silver with 18K white gold finish',
      'Includes GRA Authenticity Certificate & luxury gift box'
    ],
    specifications: {
      'Main Stone': '2.0ct Lab Moissanite',
      'Clarity / Color': 'VVS1 / D Color',
      'Chain Length': '45cm + 5cm extension',
      'Base Metal': '925 Sterling Silver'
    },
    createdAt: '2026-01-12T09:00:00Z',
    reviews: []
  },
  {
    id: 'zlv-108',
    name: 'ApexCraft 4K Gimbal Pocket Cinema Camera',
    tagline: '3-Axis Mechanical Stabilization & Face Tracking',
    description: 'Shoot buttery-smooth 4K 60fps cinematic video anywhere. Ultra-compact pocket stabilizer with 1/1.7-inch CMOS sensor, AI subject tracking, wireless smartphone preview, and directional dual-stereo microphones.',
    category: 'Audio & Tech',
    originalPrice: 349.00,
    discountPrice: 219.00,
    discountPercentage: 37,
    stockQuantity: 9,
    inStock: true,
    isNewArrival: true,
    isBestSeller: false,
    isFeatured: true,
    saleBadge: 'CREATOR PICK',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1000&auto=format&fit=crop'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-filmmaker-handling-a-camera-42861-large.mp4',
    rating: 4.8,
    reviewCount: 43,
    sku: 'ZLV-TECH-08',
    features: [
      'True 4K at 60fps & 64MP ultra-sharp still captures',
      '3-Axis motorized brushless mechanical gimbal',
      'Smart AI ActiveTrack 4.0 follows faces automatically',
      '140 minutes battery life on continuous recording'
    ],
    specifications: {
      'Resolution': '4K UHD (3840 x 2160) @ 60fps',
      'Sensor': '1/1.7" CMOS 64MP',
      'Weight': '117g Ultra-portable',
      'FOV': '93° f/1.8 Wide Angle'
    },
    createdAt: '2026-02-01T15:00:00Z',
    reviews: []
  }
];

export const INITIAL_PROMO_VIDEO: PromoVideoConfig = {
  title: 'Unrivaled Elegance. Hand-Picked Perfection.',
  subtitle: 'Watch how ZELVORA curates world-class luxury goods directly from top artisan workshops to your doorstep.',
  badge: 'NEW SEASON SHOWCASE',
  videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-wrist-watch-close-up-40618-large.mp4',
  posterUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
  buttonText: 'Shop Featured Collection',
  buttonLinkCategory: 'Luxury Watches',
  description: 'Each piece undergoes strict 4-point quality inspection before worldwide dispatch with insured express handling.'
};

export const INITIAL_CATEGORIES = [
  {
    id: 'Luxury Watches',
    name: 'Luxury Watches',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=600&auto=format&fit=crop',
    count: '18 Items',
    tagline: 'Automatic & Chronograph Masterpieces'
  },
  {
    id: 'Audio & Tech',
    name: 'Audio & Tech',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop',
    count: '24 Items',
    tagline: 'Next-Gen Sound & Innovation'
  },
  {
    id: 'Leather & Bags',
    name: 'Leather & Bags',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop',
    count: '14 Items',
    tagline: 'Artisan Full-Grain Craftsmanship'
  },
  {
    id: 'Smart Living',
    name: 'Smart Living',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=600&auto=format&fit=crop',
    count: '32 Items',
    tagline: 'Modern Atmosphere & Biometrics'
  },
  {
    id: 'Jewelry & Accessories',
    name: 'Jewelry & Accessories',
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=600&auto=format&fit=crop',
    count: '19 Items',
    tagline: 'Fine Silver, Gold & Moissanite'
  },
  {
    id: 'Beauty & Grooming',
    name: 'Beauty & Grooming',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop',
    count: '16 Items',
    tagline: 'At-Home Sculpting & Rituals'
  }
];

export const INITIAL_ORDERS = [
  {
    id: 'ord-8831',
    orderNumber: 'ZLV-88310',
    customer: {
      fullName: 'Amina Tariq',
      phoneNumber: '03001234567',
      email: 'amina.tariq@example.com',
      address: 'House 42-B, Sector F-7/2',
      city: 'Islamabad',
      postalCode: '44000',
      notes: 'Please ring the doorbell, COD payment ready.'
    },
    items: [
      {
        product: INITIAL_PRODUCTS[0],
        quantity: 1
      },
      {
        product: INITIAL_PRODUCTS[4],
        quantity: 1
      }
    ],
    subtotal: 168.00,
    discountAmount: 0,
    deliveryFee: 0,
    totalAmount: 168.00,
    paymentMethod: 'Cash on Delivery' as const,
    status: 'Confirmed' as const,
    createdAt: '2026-02-23T10:30:00Z',
    estimatedDelivery: '2026-02-27',
    trackingNumber: 'TRK-PK-981244'
  },
  {
    id: 'ord-8832',
    orderNumber: 'ZLV-88321',
    customer: {
      fullName: 'Shahbaz Qureshi',
      phoneNumber: '03217654321',
      email: 'shahbaz.q@example.com',
      address: 'Apartment 504, Ocean Heights, Clifton Block 2',
      city: 'Karachi',
      postalCode: '75600',
      notes: 'Call before dispatch.'
    },
    items: [
      {
        product: INITIAL_PRODUCTS[1],
        quantity: 1
      }
    ],
    subtotal: 89.00,
    discountAmount: 8.90,
    couponCode: 'ZELVORA10',
    deliveryFee: 0,
    totalAmount: 80.10,
    paymentMethod: 'Cash on Delivery' as const,
    status: 'Shipped' as const,
    createdAt: '2026-02-22T14:15:00Z',
    estimatedDelivery: '2026-02-26',
    trackingNumber: 'TRK-PK-774120'
  }
];
