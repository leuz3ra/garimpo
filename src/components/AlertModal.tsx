// ============================================================
// GARIMPO — Alerta de Preço Modal
// ============================================================
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, Trash2, TrendingDown, Plus } from 'lucide-react';
import type { Product, PriceAlert } from '../types';
import { getMinPrice } from '../services/marketplaceEngine';
import { ProductVisual } from './ProductVisual';

interface AlertModalProps {
  product?: Product | null;
  alerts: PriceAlert[];
  onSave: (alert: Omit<PriceAlert, 'id' | 'createdAt'>) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

export const AlertModal: React.FC<AlertModalProps> = ({ product, alerts, onSave, onDelete, onClose }) => {
  const currentPrice = product ? getMinPrice(product) : 0;
  const [targetPrice, setTargetPrice] = useState(
    product ? Math.round(currentPrice * 0.9) : 0
  );

  const handleSave = () => {
    if (!product) return;
    if (targetPrice <= 0 || targetPrice >= currentPrice) return;
    onSave({
      productId: product.id,
      productName: product.shortName,
      productImage: product.image,
      targetPrice,
      currentPrice,
    });
  };

  const formatPrice = (p: number) => p.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4"
        style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
        onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              <h2 className="font-brand font-bold text-navy text-base">Alertas de Preço</h2>
              {alerts.length > 0 && (
                <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">{alerts.length}</span>
              )}
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <X className="w-4 h-4 text-gray-600" />
            </button>
          </div>

          <div className="overflow-y-auto scrollbar-thin flex-1 p-5 space-y-5">
            {/* New alert form */}
            {product && (
              <div className="bg-bg-gray rounded-2xl p-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center p-1 flex-shrink-0">
                    <ProductVisual
                      id={product.id}
                      name={product.name}
                      category={product.category}
                      image={product.image}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-brand font-semibold text-sm text-gray-900 line-clamp-2">{product.shortName}</p>
                    <p className="text-xs text-gray-500 mt-0.5">Preço atual: <strong className="text-green-600">{formatPrice(currentPrice)}</strong></p>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                    Preço alvo (PIX) — receba alerta quando chegar abaixo de:
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">R$</span>
                    <input
                      type="number"
                      value={targetPrice}
                      min={1}
                      max={currentPrice - 1}
                      onChange={e => setTargetPrice(Number(e.target.value))}
                      className="w-full pl-9 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary outline-none text-sm font-price font-bold text-gray-900 transition-colors"
                    />
                  </div>
                  {targetPrice > 0 && (
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <TrendingDown className="w-3 h-3 text-green-500" />
                      Economia de {formatPrice(currentPrice - targetPrice)} ({Math.round((1 - targetPrice / currentPrice) * 100)}% abaixo)
                    </p>
                  )}
                  {targetPrice >= currentPrice && (
                    <p className="text-xs text-red-500 mt-1">O preço alvo deve ser menor que o preço atual.</p>
                  )}
                </div>

                {/* Sugestões rápidas */}
                <div className="flex gap-2 mb-4">
                  {[0.95, 0.9, 0.8].map(mult => (
                    <button
                      key={mult}
                      onClick={() => setTargetPrice(Math.round(currentPrice * mult))}
                      className="flex-1 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-primary text-xs font-medium text-gray-600 hover:text-primary transition-colors"
                    >
                      -{Math.round((1 - mult) * 100)}%
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleSave}
                  disabled={targetPrice <= 0 || targetPrice >= currentPrice}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-white text-sm font-brand font-semibold hover:bg-primary-light transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                >
                  <Plus className="w-4 h-4" /> Criar Alerta
                </button>
              </div>
            )}

            {/* Existing alerts */}
            {alerts.length > 0 && (
              <div>
                <h3 className="font-brand font-semibold text-sm text-gray-700 mb-3">
                  Alertas Ativos ({alerts.length})
                </h3>
                <div className="space-y-2">
                  {alerts.map(alert => {
                    const diff = alert.currentPrice - alert.targetPrice;
                    const pct = Math.round((diff / alert.currentPrice) * 100);
                    const hit = alert.currentPrice <= alert.targetPrice;
                    return (
                      <div key={alert.id} className={`flex items-center gap-3 p-3 rounded-xl border ${hit ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100'}`}>
                        <div className="w-10 h-10 bg-bg-gray rounded-lg flex-shrink-0 flex items-center justify-center p-0.5">
                          <ProductVisual
                            id={alert.productId}
                            name={alert.productName}
                            image={alert.productImage}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-brand font-semibold text-gray-900 line-clamp-1">{alert.productName}</p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            {hit ? (
                              <span className="text-[10px] text-green-600 font-semibold">🎉 Meta atingida!</span>
                            ) : (
                              <span className="text-[10px] text-gray-500">
                                Alvo: <strong className="text-primary">{formatPrice(alert.targetPrice)}</strong>
                                <span className="text-gray-400"> · faltam {formatPrice(diff)} (-{pct}%)</span>
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => onDelete(alert.id)}
                          className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-400 hover:text-red-600 transition-colors flex-shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {!product && alerts.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Nenhum alerta criado ainda.</p>
                <p className="text-xs mt-1">Clique em "Criar Alerta de Preço" em qualquer produto.</p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
