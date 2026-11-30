// ============================================================
// GARIMPO — App Root (Orquestrador Principal)
// ============================================================
import { useState, useEffect, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, AlertCircle, RefreshCw, Wifi, WifiOff } from 'lucide-react';

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { AlertModal } from './components/AlertModal';
import { CompareBar, CompareModal } from './components/Comparator';
import { Filters } from './components/Filters';
import { Footer } from './components/Footer';
import { ToastProvider, useToast } from './components/Toast';

import { searchProducts, getInitialProducts, getMinPrice, getBestMarketplace } from './services/marketplaceEngine';
import type { Product, FilterState, PriceAlert } from './types';

// ── Persistent alerts ────────────────────────────────────────
function loadAlerts(): PriceAlert[] {
  try {
    return JSON.parse(localStorage.getItem('garimpo_alerts') ?? '[]');
  } catch {
    return [];
  }
}
function saveAlerts(alerts: PriceAlert[]) {
  localStorage.setItem('garimpo_alerts', JSON.stringify(alerts));
}

const DEFAULT_FILTERS: FilterState = {
  categories: [],
  minPrice: 0,
  maxPrice: 50000,
  marketplace: 'all',
  freeShipping: false,
  minDiscount: 0,
  sortBy: 'ai_score',
};

// ── Main App (inner) ─────────────────────────────────────────
function AppInner() {
  const { showToast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [dataSource, setDataSource] = useState<'api' | 'local'>('local');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [showFilters, setShowFilters] = useState(false);

  // Modals
  const [analyzeProduct, setAnalyzeProduct] = useState<Product | null>(null);
  const [alertProduct, setAlertProduct] = useState<Product | null>(null);
  const [showAlerts, setShowAlerts] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  // Compare list
  const [compareList, setCompareList] = useState<string[]>([]);

  // Alerts
  const [alerts, setAlerts] = useState<PriceAlert[]>(loadAlerts);

  // ── Load initial products ────────────────────────────────
  useEffect(() => {
    const initial = getInitialProducts();
    setProducts(initial);
  }, []);

  // ── Search ───────────────────────────────────────────────
  const handleSearch = useCallback(async (q: string) => {
    setQuery(q);
    setLoading(true);
    setError(null);
    try {
      const result = await searchProducts(q);
      setProducts(result.products);
      setDataSource(result.source);
      if (result.source === 'api') {
        showToast('success', 'Busca em tempo real', `${result.total.toLocaleString()} resultados do Mercado Livre para "${q}"`);
      }
    } catch (e) {
      setError('Falha na busca. Tente novamente.');
      showToast('error', 'Erro na busca', 'Usando dados locais do catálogo.');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // ── Filtered & sorted products ───────────────────────────
  const displayedProducts = useMemo(() => {
    let list = [...products];

    // Category filter
    if (filters.categories.length > 0) {
      list = list.filter(p => filters.categories.includes(p.category));
    }

    // Price filter
    list = list.filter(p => {
      const min = getMinPrice(p);
      return min >= filters.minPrice && min <= filters.maxPrice;
    });

    // Marketplace filter
    if (filters.marketplace !== 'all') {
      list = list.filter(p => {
        const best = getBestMarketplace(p);
        return best?.marketplace === filters.marketplace;
      });
    }

    // Free shipping
    if (filters.freeShipping) {
      list = list.filter(p => p.prices.some(mp => mp.freeShipping && mp.available));
    }

    // Min discount
    if (filters.minDiscount > 0) {
      list = list.filter(p => {
        const best = getBestMarketplace(p);
        return (best?.discount ?? 0) >= filters.minDiscount;
      });
    }

    // Sort
    list.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price_asc': return getMinPrice(a) - getMinPrice(b);
        case 'discount': return (getBestMarketplace(b)?.discount ?? 0) - (getBestMarketplace(a)?.discount ?? 0);
        case 'ai_score': return b.aiScore - a.aiScore;
        case 'reviews': return b.reviewCount - a.reviewCount;
        default: return 0;
      }
    });

    return list;
  }, [products, filters]);

  // ── Compare ──────────────────────────────────────────────
  const toggleCompare = (id: string) => {
    setCompareList(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 3) {
        showToast('warning', 'Limite atingido', 'Você pode comparar no máximo 3 produtos.');
        return prev;
      }
      return [...prev, id];
    });
  };

  // ── Alerts ───────────────────────────────────────────────
  const addAlert = (data: Omit<PriceAlert, 'id' | 'createdAt'>) => {
    const alert: PriceAlert = { ...data, id: Date.now().toString(), createdAt: new Date().toISOString() };
    const updated = [...alerts, alert];
    setAlerts(updated);
    saveAlerts(updated);
    showToast('success', 'Alerta criado!', `Você será notificado quando ${data.productName} chegar a R$${data.targetPrice.toLocaleString()}`);
    setAlertProduct(null);
  };

  const deleteAlert = (id: string) => {
    const updated = alerts.filter(a => a.id !== id);
    setAlerts(updated);
    saveAlerts(updated);
    showToast('info', 'Alerta removido', 'O alerta foi excluído com sucesso.');
  };

  // ── Active filter count ──────────────────────────────────
  const activeFilterCount = useMemo(() => {
    let n = 0;
    if (filters.categories.length > 0) n++;
    if (filters.minPrice > 0 || filters.maxPrice < 50000) n++;
    if (filters.marketplace !== 'all') n++;
    if (filters.freeShipping) n++;
    if (filters.minDiscount > 0) n++;
    return n;
  }, [filters]);

  const allProducts = getInitialProducts();

  return (
    <div className="min-h-screen flex flex-col bg-bg-gray">
      {/* Header */}
      <Header
        onSearch={handleSearch}
        alerts={alerts}
        onOpenAlerts={() => setShowAlerts(true)}
        compareCount={compareList.length}
        onOpenCompare={() => setShowCompare(true)}
        initialQuery={query}
      />

      {/* Hero — only show when no search */}
      {!query && products.length > 0 && (
        <HeroSection products={allProducts} onSearch={handleSearch} />
      )}

      {/* Main content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-6">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            {query ? (
              <div>
                <h2 className="font-brand font-bold text-navy text-lg">
                  Resultados para "<span className="text-primary">{query}</span>"
                </h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  {loading ? 'Buscando…' : `${displayedProducts.length} produto${displayedProducts.length !== 1 ? 's' : ''} encontrado${displayedProducts.length !== 1 ? 's' : ''}`}
                  {dataSource === 'api' && (
                    <span className="ml-2 inline-flex items-center gap-1 text-xs text-green-600 font-medium">
                      <Wifi className="w-3 h-3" /> Mercado Livre ao vivo
                    </span>
                  )}
                  {dataSource === 'local' && !loading && (
                    <span className="ml-2 inline-flex items-center gap-1 text-xs text-amber-600 font-medium">
                      <WifiOff className="w-3 h-3" /> Catálogo local
                    </span>
                  )}
                </p>
              </div>
            ) : (
              <div>
                <h2 className="font-brand font-bold text-navy text-lg">🔥 Melhores Ofertas Agora</h2>
                <p className="text-sm text-gray-500">Comparando {allProducts.length} produtos em 3 marketplaces</p>
              </div>
            )}
          </div>

          <button
            onClick={() => setShowFilters(v => !v)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-brand font-semibold transition-all border-2 ${showFilters || activeFilterCount > 0
                ? 'bg-primary text-white border-primary shadow-orange'
                : 'bg-white text-navy border-gray-200 hover:border-primary hover:text-primary'
              }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filtros
            {activeFilterCount > 0 && (
              <span className={`text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center ${showFilters ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="hidden lg:block w-64 flex-shrink-0"
              >
                <div className="sticky top-24">
                  <Filters filters={filters} onChange={setFilters} onClose={() => setShowFilters(false)} />
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Mobile filters overlay */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="lg:hidden fixed inset-0 z-50 bg-black/50 flex items-end"
                onClick={e => { if (e.target === e.currentTarget) setShowFilters(false); }}
              >
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                  className="w-full max-h-[90vh] overflow-y-auto rounded-t-3xl"
                >
                  <Filters filters={filters} onChange={setFilters} onClose={() => setShowFilters(false)} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Product grid */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-bg-gray border-t-primary animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-6 h-6 rounded-full bg-primary/20 animate-pulse" />
                  </div>
                </div>
                <div className="text-center">
                  <p className="font-brand font-semibold text-navy">Garimpando ofertas…</p>
                  <p className="text-sm text-gray-400 mt-1">Consultando Amazon, Mercado Livre e KaBuM!</p>
                </div>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-16 gap-4">
                <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center">
                  <AlertCircle className="w-8 h-8 text-red-400" />
                </div>
                <div className="text-center">
                  <p className="font-brand font-semibold text-gray-800">{error}</p>
                  <button onClick={() => handleSearch(query)} className="mt-3 flex items-center gap-2 text-sm text-primary hover:text-primary-light font-medium">
                    <RefreshCw className="w-4 h-4" /> Tentar novamente
                  </button>
                </div>
              </div>
            ) : displayedProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <div className="text-5xl">🔍</div>
                <p className="font-brand font-semibold text-gray-800">Nenhum produto encontrado</p>
                <p className="text-sm text-gray-500 text-center">Tente ajustar os filtros ou busque por outro termo.</p>
                <button onClick={() => setFilters(DEFAULT_FILTERS)} className="text-sm text-primary hover:text-primary-light font-medium mt-1">
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className={`grid gap-4 ${showFilters ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'}`}>
                {displayedProducts.map((product, i) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={i}
                    onAnalyze={p => setAnalyzeProduct(p)}
                    onAlert={p => setAlertProduct(p)}
                    compareList={compareList}
                    onToggleCompare={toggleCompare}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />

      {/* ── Modals ── */}
      <ProductModal
        product={analyzeProduct}
        onClose={() => setAnalyzeProduct(null)}
        onAlert={p => { setAnalyzeProduct(null); setAlertProduct(p); }}
      />

      <AnimatePresence>
        {(showAlerts || alertProduct) && (
          <AlertModal
            product={alertProduct}
            alerts={alerts}
            onSave={addAlert}
            onDelete={deleteAlert}
            onClose={() => { setShowAlerts(false); setAlertProduct(null); }}
          />
        )}
      </AnimatePresence>

      {/* Compare bottom bar */}
      <AnimatePresence>
        {compareList.length > 0 && (
          <CompareBar
            compareList={compareList}
            products={allProducts}
            onOpen={() => setShowCompare(true)}
            onToggle={toggleCompare}
          />
        )}
      </AnimatePresence>

      {/* Compare Modal */}
      <CompareModal
        products={allProducts}
        compareList={compareList}
        onToggleCompare={toggleCompare}
        onOpenModal={() => setShowCompare(true)}
        isModalOpen={showCompare && compareList.length >= 2}
        onClose={() => setShowCompare(false)}
      />
    </div>
  );
}

// ── Root with providers ──────────────────────────────────────
function App() {
  return (
    <ToastProvider>
      <AppInner />
    </ToastProvider>
  );
}

export default App;
