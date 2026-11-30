// ============================================================
// GARIMPO — Product Card com Score, Termômetro e Comparativo
// ============================================================
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ExternalLink, BarChart3, ShoppingCart, Bell, Plus, Check, Truck, Clock } from 'lucide-react';
import type { Product } from '../types';
import { getMinPrice, getBestMarketplace } from '../services/marketplaceEngine';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  index: number;
  onAnalyze: (p: Product) => void;
  onAlert: (p: Product) => void;
  compareList: string[];
  onToggleCompare: (id: string) => void;
}

const marketplaceColors: Record<string, string> = {
  amazon: '#FF9900',
  mercadolivre: '#2D6CDF',
  kabum: '#FF6500',
};
const marketplaceNames: Record<string, string> = {
  amazon: 'Amazon',
  mercadolivre: 'Mercado Livre',
  kabum: 'KaBuM!',
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <svg key={s} className="w-3 h-3" viewBox="0 0 12 12" fill={rating >= s ? '#FBBF24' : rating >= s - 0.5 ? 'url(#half)' : '#E5E7EB'}>
          <defs>
            <linearGradient id="half" x1="0" x2="1" y1="0" y2="0">
              <stop offset="50%" stopColor="#FBBF24" />
              <stop offset="50%" stopColor="#E5E7EB" />
            </linearGradient>
          </defs>
          <path d="M6 1l1.39 2.82L10.5 4.27l-2.25 2.19.53 3.09L6 8.02 3.22 9.55l.53-3.09L1.5 4.27l3.11-.45L6 1z" />
        </svg>
      ))}
    </div>
  );
}

function AIThermometer({ score }: { score: number }) {
  const color = score >= 80 ? '#16A34A' : score >= 60 ? '#FF6500' : '#EF4444';
  const label = score >= 80 ? 'Excelente' : score >= 60 ? 'Bom' : 'Regular';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
        />
      </div>
      <span className="text-[10px] font-price font-bold whitespace-nowrap" style={{ color }}>{score} · {label}</span>
    </div>
  );
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  onAnalyze,
  onAlert,
  compareList,
  onToggleCompare,
}) => {
  const minPrice = getMinPrice(product);
  const best = getBestMarketplace(product);
  const isComparing = compareList.includes(product.id);

  const formatPrice = (p: number) =>
    p.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-2xl card-shadow hover:card-shadow-hover transition-all duration-300 overflow-hidden group flex flex-col"
    >
      {/* Image area */}
      <div className="relative bg-bg-gray p-4 flex items-center justify-center" style={{ height: 200 }}>
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isHot && (
            <span className="bg-primary text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
              <Zap className="w-2.5 h-2.5" /> HOT
            </span>
          )}
          {product.isBestPrice && (
            <span className="bg-green-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
              ✓ MELHOR PREÇO
            </span>
          )}
          {product.badge && !product.isHot && !product.isBestPrice && (
            <span className="bg-navy text-white text-[9px] font-bold px-2 py-0.5 rounded-full max-w-[80px] leading-tight">
              {product.badge}
            </span>
          )}
        </div>

        {/* Discount badge */}
        {best && best.discount > 0 && (
          <span className="absolute top-3 right-3 bg-primary text-white text-[11px] font-price font-black px-2 py-1 rounded-xl z-10">
            -{best.discount}%
          </span>
        )}

        {/* Compare toggle */}
        <button
          onClick={() => onToggleCompare(product.id)}
          title={isComparing ? 'Remover da comparação' : 'Adicionar à comparação'}
          className={`absolute bottom-3 right-3 w-7 h-7 rounded-lg flex items-center justify-center transition-all z-10 ${
            isComparing
              ? 'bg-primary text-white shadow-orange'
              : 'bg-white text-gray-400 hover:text-primary border border-gray-200 hover:border-primary'
          }`}
        >
          {isComparing ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        </button>

        <ProductVisual
          id={product.id}
          name={product.name}
          category={product.category}
          image={product.image}
          className="max-h-40 max-w-full group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col gap-3">
        {/* Name + rating */}
        <div>
          <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-0.5">{product.brand}</p>
          <h3 className="font-brand font-semibold text-gray-900 text-sm leading-snug line-clamp-2 group-hover:text-navy transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mt-1.5">
            <Stars rating={product.rating} />
            <span className="text-xs text-gray-400">{product.rating.toFixed(1)} ({product.reviewCount.toLocaleString()})</span>
          </div>
        </div>

        {/* AI Score */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-gray-500 font-medium flex items-center gap-1">
              <BarChart3 className="w-3 h-3 text-primary" /> IA Score
            </span>
          </div>
          <AIThermometer score={product.aiScore} />
        </div>

        {/* Price */}
        <div>
          <p className="text-[10px] text-gray-400 mb-0.5">Menor preço no PIX</p>
          <p className="text-2xl font-price font-black text-green-600 leading-none">
            {formatPrice(minPrice)}
          </p>
          {best && (
            <p className="text-xs text-gray-500 mt-0.5">
              12x de {formatPrice(best.priceInstallment)} sem juros
            </p>
          )}
        </div>

        {/* Mini comparativo 3 lojas */}
        <div className="space-y-1.5">
          {product.prices.map(mp => {
            const isBest = best?.marketplace === mp.marketplace;
            return (
              <div
                key={mp.marketplace}
                className={`flex items-center justify-between p-1.5 rounded-lg transition-colors ${isBest ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}
              >
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: marketplaceColors[mp.marketplace] }} />
                  <span className="text-[10px] font-medium text-gray-600">{marketplaceNames[mp.marketplace]}</span>
                  {mp.freeShipping && (
                    <span title="Frete Grátis" className="flex items-center">
                      <Truck className="w-2.5 h-2.5 text-green-500" />
                    </span>
                  )}
                  {!mp.available && <span className="text-[9px] text-red-500">Indisponível</span>}
                </div>
                <div className="flex items-center gap-1">
                  {isBest && <span className="text-[8px] font-bold text-green-600 bg-green-100 px-1 rounded">MENOR</span>}
                  <span className={`text-[11px] font-price font-bold ${isBest ? 'text-green-700' : 'text-gray-700'}`}>
                    {formatPrice(mp.pricePix)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Delivery info */}
        {best && (
          <div className="flex items-center gap-1 text-[10px] text-gray-400">
            <Clock className="w-3 h-3" />
            <span>Entrega em {best.deliveryDays}d · {best.freeShipping ? '✅ Frete Grátis' : '📦 Com frete'}</span>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-2 mt-auto pt-1">
          <a
            href={best?.url ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-primary hover:bg-primary-light text-white text-xs font-brand font-semibold transition-all active:scale-95 shadow-orange"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Ir para a loja
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>
          <button
            onClick={() => onAnalyze(product)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-navy/15 hover:border-navy/30 text-navy text-xs font-brand font-semibold transition-all active:scale-95"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Analisar
          </button>
        </div>

        {/* Alert button */}
        <button
          onClick={() => onAlert(product)}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-secondary text-xs font-medium transition-colors"
        >
          <Bell className="w-3 h-3" /> Criar Alerta de Preço
        </button>
      </div>
    </motion.div>
  );
};
