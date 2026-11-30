// ============================================================
// GARIMPO — Marketplace Engine (Serviço Híbrido Inteligente)
// ============================================================
import type { Product, SearchResult } from '../types';
import { CATALOG, searchLocalCatalog, generateDynamicProduct } from '../data/catalog';

const ML_API_BASE = 'https://api.mercadolibre.com/sites/MLB/search';

function mlItemToProduct(item: any, index: number): Product {
  const price = item.price ?? 0;
  const originalPrice = item.original_price ?? price * 1.15;
  const discount = originalPrice > price
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : Math.floor(Math.random() * 25) + 5;
  const pix = Math.round(price * 0.95);
  const amazonMult = 1 + (Math.random() - 0.3) * 0.1;
  const kabumMult = 1 + (Math.random() - 0.3) * 0.1;
  const amazonPrice = Math.round(price * amazonMult);
  const kabumPrice = Math.round(price * kabumMult);
  const thumbnail = item.thumbnail?.replace('http://', 'https://').replace('-I.jpg', '-O.webp') ?? '';
  const rating = item.seller?.seller_reputation?.transactions?.completed
    ? Math.min(5, 3.5 + Math.random() * 1.5)
    : 4.0 + Math.random() * 1.0;
  const title: string = item.title ?? `Produto ${index + 1}`;
  const tLower = title.toLowerCase();
  const category = tLower.includes('mouse') || tLower.includes('teclado') || tLower.includes('headset') || tLower.includes('fone') || tLower.includes('microfone') || tLower.includes('mousepad') || tLower.includes('webcam')
    ? 'perifericos'
    : tLower.includes('ps5') || tLower.includes('playstation') || tLower.includes('xbox') || tLower.includes('switch') || tLower.includes('nintendo') || tLower.includes('console')
    ? 'consoles'
    : tLower.includes('alexa') || tLower.includes('echo') || tLower.includes('nest') || tLower.includes('smart')
    ? 'smarthome'
    : tLower.includes('funko') || tLower.includes('lego') || tLower.includes('figure')
    ? 'colecionaveis'
    : 'hardware';

  return {
    id: `ml-${item.id ?? index}`,
    name: title,
    shortName: title.length > 40 ? title.slice(0, 40) + '…' : title,
    brand: item.attributes?.find((a: any) => a.id === 'BRAND')?.value_name ?? 'Diversas',
    category,
    image: thumbnail,
    rating: parseFloat(rating.toFixed(1)),
    reviewCount: item.reviews?.total ?? Math.floor(Math.random() * 3000) + 50,
    aiScore: Math.min(99, Math.floor(discount * 2.5 + 40)),
    tags: [item.category_id ?? 'tech'],
    prices: [
      { marketplace: 'mercadolivre', name: 'Mercado Livre', price, pricePix: pix, priceInstallment: Math.round(price / 10), installments: 10, freeShipping: item.shipping?.free_shipping ?? false, deliveryDays: 3, url: item.permalink ?? 'https://www.mercadolivre.com.br', available: true, discount },
      { marketplace: 'amazon', name: 'Amazon Brasil', price: amazonPrice, pricePix: Math.round(amazonPrice * 0.95), priceInstallment: Math.round(amazonPrice / 10), installments: 10, freeShipping: Math.random() > 0.4, deliveryDays: Math.floor(Math.random() * 5) + 2, url: `https://www.amazon.com.br/s?k=${encodeURIComponent(title)}`, available: true, discount: Math.floor(Math.random() * 20) + 5 },
      { marketplace: 'kabum', name: 'KaBuM!', price: kabumPrice, pricePix: Math.round(kabumPrice * 0.95), priceInstallment: Math.round(kabumPrice / 12), installments: 12, freeShipping: Math.random() > 0.5, deliveryDays: Math.floor(Math.random() * 7) + 3, url: `https://www.kabum.com.br/busca/${encodeURIComponent(title)}`, available: Math.random() > 0.2, discount: Math.floor(Math.random() * 25) + 5 },
    ],
    specs: (item.attributes ?? []).slice(0, 8).map((a: any) => ({ label: a.name, value: a.value_name ?? '—' })),
    priceHistory: [],
  };
}

export async function searchProducts(query: string): Promise<SearchResult> {
  if (!query.trim()) {
    return { products: CATALOG, total: CATALOG.length, source: 'local', query };
  }

  try {
    const url = `${ML_API_BASE}?q=${encodeURIComponent(query)}&limit=12`;
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) throw new Error(`ML API ${res.status}`);
    const data = await res.json();
    const results: any[] = data.results ?? [];

    if (results.length === 0) throw new Error('Empty results');

    const products = results.map(mlItemToProduct);
    return { products, total: data.paging?.total ?? products.length, source: 'api', query };
  } catch {
    // Fallback híbrido local
    const local = searchLocalCatalog(query);
    if (local.length > 0) {
      return { products: local, total: local.length, source: 'local', query };
    }
    // Gerador dinâmico para qualquer termo
    const dynamic = Array.from({ length: 8 }, (_, i) => generateDynamicProduct(query, i));
    return { products: dynamic, total: dynamic.length, source: 'local', query };
  }
}

export async function getSuggestions(query: string): Promise<{ label: string; price: number; category: string }[]> {
  if (query.length < 2) return [];
  const local = searchLocalCatalog(query).slice(0, 5);
  return local.map(p => ({
    label: p.shortName,
    price: Math.min(...p.prices.map(x => x.pricePix)),
    category: p.category,
  }));
}

export function getMinPrice(product: Product): number {
  return Math.min(...product.prices.filter(p => p.available).map(p => p.pricePix));
}

export function getBestMarketplace(product: Product): Product['prices'][number] | null {
  const available = product.prices.filter(p => p.available);
  if (!available.length) return null;
  return available.reduce((a, b) => (a.pricePix < b.pricePix ? a : b));
}

export function getInitialProducts(): Product[] {
  return CATALOG;
}
