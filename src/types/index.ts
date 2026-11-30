// ============================================================
// GARIMPO — Types & Interfaces
// ============================================================

export type Marketplace = 'amazon' | 'mercadolivre' | 'kabum';

export type Category =
  | 'hardware'
  | 'perifericos'
  | 'consoles'
  | 'smarthome'
  | 'colecionaveis';

export interface MarketplacePrice {
  marketplace: Marketplace;
  name: string;
  price: number;
  pricePix: number;
  priceInstallment: number;
  installments: number;
  freeShipping: boolean;
  deliveryDays: number;
  url: string;
  available: boolean;
  discount: number; // percentage
}

export interface PriceHistoryPoint {
  date: string;
  price: number;
  marketplace: Marketplace;
}

export interface TechSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  brand: string;
  category: Category;
  image: string;
  imageAlt?: string;
  rating: number;
  reviewCount: number;
  aiScore: number; // 0-100
  prices: MarketplacePrice[];
  specs: TechSpec[];
  priceHistory: PriceHistoryPoint[];
  tags: string[];
  isHot?: boolean;
  isBestPrice?: boolean;
  badge?: string;
}

export interface SearchResult {
  products: Product[];
  total: number;
  source: 'api' | 'local';
  query: string;
}

export interface PriceAlert {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  targetPrice: number;
  currentPrice: number;
  createdAt: string;
  marketplace?: Marketplace;
}

export interface FilterState {
  categories: Category[];
  minPrice: number;
  maxPrice: number;
  marketplace: Marketplace | 'all';
  freeShipping: boolean;
  minDiscount: number;
  sortBy: 'price_asc' | 'discount' | 'ai_score' | 'reviews';
}

export interface BannerSlide {
  id: string;
  headline: string;
  subheadline: string;
  productId: string;
  accentColor: string;
  badge: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
}
