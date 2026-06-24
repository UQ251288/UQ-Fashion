export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'men' | 'women' | 'kids' | 'accessories';
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  isNew?: boolean;
  isSale?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Classic Linen Blazer',
    price: 1299000,
    originalPrice: 1799000,
    category: 'men',
    rating: 4.8,
    reviewsCount: 124,
    image: 'https://images.unsplash.com/photo-1505022610485-0249ba5b3675?w=600&auto=format&fit=crop&q=80',
    description: 'Crafted from premium European flax, this lightweight linen blazer offers a relaxed yet refined silhouette. Perfect for smart-casual warm weather dressing, featuring a two-button closure, notch lapels, and patch pockets.',
    images: [
      'https://images.unsplash.com/photo-1505022610485-0249ba5b3675?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Oatmeal', hex: '#EAE6DF' },
      { name: 'Navy Blue', hex: '#1C2E4A' },
      { name: 'Olive Green', hex: '#556B2F' }
    ],
    isSale: true,
    isNew: false
  },
  {
    id: 'p2',
    name: 'Silk Wrap Midi Dress',
    price: 1899000,
    category: 'women',
    rating: 4.9,
    reviewsCount: 89,
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80',
    description: 'Elegance in motion. Made from 100% mulberry silk, this dress features an adjustable wrap silhouette, a flattering V-neckline, and subtle balloon sleeves. Flows beautifully from daytime events to evening dinners.',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Champagne Gold', hex: '#E6D3B6' },
      { name: 'Emerald', hex: '#004B23' },
      { name: 'Ruby Red', hex: '#9E0A22' }
    ],
    isNew: true
  },
  {
    id: 'p3',
    name: 'Luxury Cotton Cable Knit',
    price: 949000,
    category: 'men',
    rating: 4.7,
    reviewsCount: 56,
    image: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=600&auto=format&fit=crop&q=80',
    description: 'An essential layer made of breathable organic cotton. Featuring a traditional cable knit pattern, ribbed cuffs, and hem. Soft, comfortable, and highly durable for daily luxury wear.',
    images: [
      'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Cream White', hex: '#FFFDD0' },
      { name: 'Heather Grey', hex: '#9AA0A6' },
      { name: 'Crimson', hex: '#7A1C1C' }
    ],
    isNew: true
  },
  {
    id: 'p4',
    name: 'Cashmere Trench Coat',
    price: 2999000,
    originalPrice: 3499000,
    category: 'women',
    rating: 5.0,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80',
    description: 'Our signature trench coat re-imagined in an ultra-soft cashmere-wool blend. Tailored double-breasted closure, storm flaps, and a waist-cinching belt. An investment piece that lasts a lifetime.',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Charcoal Black', hex: '#1C1C1C' }
    ],
    isSale: true
  },
  {
    id: 'p5',
    name: 'Kid Organic Cotton Romper',
    price: 349000,
    category: 'kids',
    rating: 4.6,
    reviewsCount: 31,
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&auto=format&fit=crop&q=80',
    description: 'Super soft, 100% organic cotton romper with easy snap buttons for diaper changes. Designed with cute animal prints and flatlock seams to ensure no irritation on baby\'s skin.',
    images: [
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['3M', '6M', '12M', '24M'],
    colors: [
      { name: 'Peach', hex: '#FFDAB9' },
      { name: 'Sky Blue', hex: '#87CEEB' },
      { name: 'Mint', hex: '#AAF0D1' }
    ]
  },
  {
    id: 'p6',
    name: 'Saffiano Leather Tote Bag',
    price: 1599000,
    category: 'accessories',
    rating: 4.8,
    reviewsCount: 77,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80',
    description: 'An elegant work-to-weekend bag. Made of durable scratch-resistant Saffiano leather. Featuring a spacious central compartment, zipped pockets, and protective metal feet.',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Classic Black', hex: '#0D0D0D' },
      { name: 'Tan Brown', hex: '#B5651D' },
      { name: 'Burgundy', hex: '#800020' }
    ],
    isNew: true
  },
  {
    id: 'p7',
    name: 'Minimalist Suede Sneakers',
    price: 1199000,
    category: 'accessories',
    rating: 4.5,
    reviewsCount: 112,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=80',
    description: 'Clean design and unmatched comfort. Handcrafted with premium Italian suede and soft calfskin lining. Features a durable Margom rubber sole and ortholite comfort insole.',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['40', '41', '42', '43', '44'],
    colors: [
      { name: 'Stone Grey', hex: '#B2BEB5' },
      { name: 'Off-White', hex: '#FAF9F6' }
    ]
  },
  {
    id: 'p8',
    name: 'Kid Denim Jacket',
    price: 499000,
    originalPrice: 599000,
    category: 'kids',
    rating: 4.7,
    reviewsCount: 22,
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop&q=80',
    description: 'Classic denim jacket built for play. Stretch cotton blend ensures comfort and freedom of movement. Metal buttons and buttoned chest pockets complete the authentic look.',
    images: [
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['2Y', '4Y', '6Y', '8Y'],
    colors: [
      { name: 'Light Wash', hex: '#A9C3EC' },
      { name: 'Dark Indigo', hex: '#263D69' }
    ],
    isSale: true
  },
  {
    id: 'p9',
    name: 'Tailored Wool Trousers',
    price: 849000,
    category: 'men',
    rating: 4.6,
    reviewsCount: 49,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80',
    description: 'Smartly tailored slim-fit trousers made from 100% fine merino wool. Features a clean flat-front design, belt loops, and button-through welt pockets at the back.',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['29', '30', '32', '34', '36'],
    colors: [
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Tan', hex: '#D2B48C' }
    ]
  },
  {
    id: 'p10',
    name: 'Pleated Chiffon Blouse',
    price: 649000,
    category: 'women',
    rating: 4.4,
    reviewsCount: 65,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop&q=80',
    description: 'Flowy pleated chiffon blouse featuring a mock neck and elasticated puff sleeves. Easy to dress up with a skirt or pair with jeans for an effortless feminine weekend outfit.',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Blush Pink', hex: '#FFD1DC' },
      { name: 'Ivory', hex: '#FFFFF0' },
      { name: 'Classic Black', hex: '#0D0D0D' }
    ],
    isNew: true
  },
  {
    id: 'p11',
    name: 'Gold Link Chain Necklace',
    price: 1399000,
    category: 'accessories',
    rating: 4.9,
    reviewsCount: 104,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80',
    description: '18k gold-plated sterling silver link chain necklace. Bold yet minimalist design that elevates any basic outfit. Hypoallergenic, water-resistant, and tarnish-free.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['40cm', '45cm'],
    colors: [
      { name: '18K Gold', hex: '#D4AF37' }
    ]
  },
  {
    id: 'p12',
    name: 'Kid Cozy Fleece Hoodie',
    price: 399000,
    originalPrice: 499000,
    category: 'kids',
    rating: 4.8,
    reviewsCount: 18,
    image: 'https://images.unsplash.com/photo-1622323565985-be142bbcfdf8?w=600&auto=format&fit=crop&q=80',
    description: 'Perfect for chilly days. Made from plush sherpa fleece that feels like a soft cloud. Features a roomy hood, front kangaroo pocket, and rib-knit cuffs.',
    images: [
      'https://images.unsplash.com/photo-1622323565985-be142bbcfdf8?w=600&auto=format&fit=crop&q=80'
    ],
    sizes: ['2Y', '4Y', '6Y', '8Y'],
    colors: [
      { name: 'Teddy Brown', hex: '#967969' },
      { name: 'Cream', hex: '#FFFDD0' }
    ],
    isSale: true
  }
];

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
}

export interface Voucher {
  code: string;
  discountAmount: number;
  description: string;
  minSpend: number;
  expiry: string;
}

export const VOUCHERS: Voucher[] = [
  { code: 'UQFASHION200', discountAmount: 200000, description: 'Rp200.000 off on minimum spend of Rp1.500.000', minSpend: 1500000, expiry: '31 Dec 2026' },
  { code: 'UQWELCOME100', discountAmount: 100000, description: 'Rp100.000 off on minimum spend of Rp500.000 for new users', minSpend: 500000, expiry: '31 Aug 2026' },
  { code: 'UQGOLD500', discountAmount: 500000, description: 'Rp500.000 off on minimum spend of Rp3.000.000', minSpend: 3000000, expiry: '15 Jul 2026' }
];

export interface Order {
  id: string;
  date: string;
  items: { productName: string; price: number; quantity: number; size: string; color: string; image: string }[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  trackingNumber: string;
  eta: string;
}

export const ORDERS: Order[] = [
  {
    id: 'ORD-9827361',
    date: '20 Jun 2026',
    items: [
      { productName: 'Classic Linen Blazer', price: 1299000, quantity: 1, size: 'M', color: 'Oatmeal', image: 'https://images.unsplash.com/photo-1505022610485-0249ba5b3675?w=100&auto=format&fit=crop&q=80' }
    ],
    total: 1299000,
    status: 'Shipped',
    trackingNumber: 'JKT-99882211',
    eta: '25 Jun 2026'
  },
  {
    id: 'ORD-7629103',
    date: '12 May 2026',
    items: [
      { productName: 'Silk Wrap Midi Dress', price: 1899000, quantity: 1, size: 'S', color: 'Emerald', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=100&auto=format&fit=crop&q=80' },
      { productName: 'Gold Link Chain Necklace', price: 1399000, quantity: 1, size: '40cm', color: '18K Gold', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=100&auto=format&fit=crop&q=80' }
    ],
    total: 3298000,
    status: 'Delivered',
    trackingNumber: 'JKT-77226611',
    eta: '14 May 2026'
  }
];

// Reactive Store Singletons
class AppState {
  private cartItems: CartItem[] = [];
  private wishlistItems: Product[] = [];
  private cartListeners: Set<() => void> = new Set();
  private wishlistListeners: Set<() => void> = new Set();

  getCart() {
    return [...this.cartItems];
  }

  getCartTotal() {
    return this.cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }

  getCartCount() {
    return this.cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }

  addToCart(product: Product, size: string, color: { name: string; hex: string }, quantity: number = 1) {
    const existingIndex = this.cartItems.findIndex(
      item => item.product.id === product.id && item.selectedSize === size && item.selectedColor.name === color.name
    );

    if (existingIndex > -1) {
      this.cartItems[existingIndex].quantity += quantity;
    } else {
      this.cartItems.push({ product, quantity, selectedSize: size, selectedColor: color });
    }
    this.notifyCart();
  }

  updateCartQuantity(productId: string, size: string, colorName: string, quantity: number) {
    const index = this.cartItems.findIndex(
      item => item.product.id === productId && item.selectedSize === size && item.selectedColor.name === colorName
    );
    if (index > -1) {
      if (quantity <= 0) {
        this.cartItems.splice(index, 1);
      } else {
        this.cartItems[index].quantity = quantity;
      }
      this.notifyCart();
    }
  }

  removeFromCart(productId: string, size: string, colorName: string) {
    this.cartItems = this.cartItems.filter(
      item => !(item.product.id === productId && item.selectedSize === size && item.selectedColor.name === colorName)
    );
    this.notifyCart();
  }

  clearCart() {
    this.cartItems = [];
    this.notifyCart();
  }

  subscribeCart(listener: () => void) {
    this.cartListeners.add(listener);
    return () => this.cartListeners.delete(listener);
  }

  private notifyCart() {
    this.cartListeners.forEach(listener => listener());
  }

  // Wishlist operations
  getWishlist() {
    return [...this.wishlistItems];
  }

  isInWishlist(productId: string) {
    return this.wishlistItems.some(item => item.id === productId);
  }

  toggleWishlist(product: Product) {
    const exists = this.isInWishlist(product.id);
    if (exists) {
      this.wishlistItems = this.wishlistItems.filter(item => item.id !== product.id);
    } else {
      this.wishlistItems.push(product);
    }
    this.notifyWishlist();
  }

  subscribeWishlist(listener: () => void) {
    this.wishlistListeners.add(listener);
    return () => this.wishlistListeners.delete(listener);
  }

  private notifyWishlist() {
    this.wishlistListeners.forEach(listener => listener());
  }
}

export const GlobalStore = new AppState();
